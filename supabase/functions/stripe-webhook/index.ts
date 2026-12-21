// ============================================================
// IM VOCA — stripe-webhook (결제 완료를 받아 적는 유일한 곳)
//
// ⚠️ 2026-12-21: 이 파일은 운영에 2026-05-25 부터 있던 웹훅을 덮어쓴 것이다.
//    레포에 없길래 "없다"고 판단한 내 실수다. 옛 소스는 복구하지 못했다.
//    아래 두 경로는 옛 동작을 되살린 것이다 — 특히 Payment Link 는 metadata 가
//    없어서 이메일/고객ID 로 찾아야 한다. 이게 빠지면 결제가 반영되지 않는다.
//
// 개인 결제의 두 경로:
//   (A) pricing.html → Stripe Payment Link (buy.stripe.com/...)  ← 실제로 쓰는 길
//   (B) create-checkout { kind:'personal' }                       ← 나중에 붙일 길
//
// members.plan 은 _members_guard 가 지킨다 — service_role 만 바꿀 수 있고,
// 가드 메시지가 "결제 웹훅 전용"이라고 적고 있다. 여기가 그 웹훅이다.
//
// 배포: supabase functions deploy stripe-webhook --no-verify-jwt
//   ⚠️ --no-verify-jwt 필수. Stripe 는 Supabase JWT 를 보내지 않는다.
//      대신 아래에서 Stripe 서명으로 검증한다. 검증 실패는 400.
//
// env: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_URL, SB_SERVICE_ROLE_KEY
//
// Stripe 엔드포인트(creative-dream, API 2026-04-22.dahlia)가 실제로 보내는 이벤트:
//   checkout.session.completed    첫 결제
//   invoice.payment_succeeded     🔴 갱신 — premium_until 을 여기서 민다
//   customer.subscription.deleted 해지
// 켜면 더 좋은 것(지금은 안 보냄):
//   customer.subscription.updated 요금제 변경
//   invoice.payment_failed        카드 실패 기록
// ============================================================
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
  apiVersion: '2023-10-16',
  httpClient: Stripe.createFetchHttpClient(),
})
const cryptoProvider = Stripe.createSubtleCryptoProvider()

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SB_SERVICE_ROLE_KEY') ?? '',
)

const ok = (body: unknown = { received: true }) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })

const unixToIso = (s: number | null | undefined) =>
  s ? new Date(s * 1000).toISOString() : null

// 구독의 기간 끝. Stripe 신 API(2025+)에서 current_period_end 가 subscription 에서
// items 로 내려갔다. 이 엔드포인트는 2026-04-22.dahlia 를 쓰므로 양쪽을 다 본다.
// 한쪽만 읽으면 갱신일이 null 이 되고, expire-premium 이 결제자를 내려버린다.
function subPeriodEnd(sub: any): string | null {
  return unixToIso(sub?.current_period_end ?? sub?.items?.data?.[0]?.current_period_end)
}

/** Stripe 고객 ID 로 회원을 찾는다. Payment Link 구독에는 member_id 가 없다. */
async function memberByCustomer(customer: string | { id: string } | null): Promise<string | null> {
  const cid = typeof customer === 'string' ? customer : customer?.id
  if (!cid) return null
  const { data } = await supabase
    .from('members').select('id').eq('stripe_customer_id', cid).limit(1)
  return data?.[0]?.id ?? null
}

/** 등급 변경은 전부 여기를 지난다 — 감사 로그를 남기고 members 를 고친다 */
async function setMemberPlan(
  memberId: string,
  toPlan: 'premium' | 'free',
  reason: string,
  details: Record<string, unknown>,
  patch: Record<string, unknown> = {},
) {
  const { data: before } = await supabase
    .from('members').select('plan').eq('id', memberId).single()

  await supabase.from('members_plan_log').insert({
    member_id: memberId,
    from_plan: before?.plan ?? null,
    to_plan: toPlan,
    reason,
    details,
  })

  const { error } = await supabase
    .from('members').update({ plan: toPlan, ...patch }).eq('id', memberId)
  if (error) throw new Error(`members update failed: ${error.message}`)
}

serve(async (req) => {
  if (req.method !== 'POST') return new Response('POST only', { status: 405 })

  const sig = req.headers.get('stripe-signature')
  const whSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? ''
  if (!sig || !whSecret) return new Response('missing signature', { status: 400 })

  const raw = await req.text()
  let event: Stripe.Event
  try {
    event = await stripe.webhooks.constructEventAsync(raw, sig, whSecret, undefined, cryptoProvider)
  } catch (e) {
    // 서명이 안 맞으면 Stripe 가 보낸 게 아니다. 400 으로 돌려보낸다.
    console.error('signature verification failed:', String((e as Error)?.message || e))
    return new Response('invalid signature', { status: 400 })
  }

  // 멱등 — Stripe 는 같은 이벤트를 여러 번 보낸다. 먼저 자리를 잡고, 중복이면 조용히 끝낸다.
  const { error: dupErr } = await supabase
    .from('stripe_events').insert({ id: event.id, type: event.type })
  if (dupErr) {
    if ((dupErr as { code?: string }).code === '23505') return ok({ duplicate: true })
    console.error('stripe_events insert failed:', dupErr.message)
    return new Response('store failed', { status: 500 })   // 재시도 받는다
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const s = event.data.object as Stripe.Checkout.Session
        const meta = (s.metadata ?? {}) as Record<string, string>
        const subId = typeof s.subscription === 'string' ? s.subscription : s.subscription?.id ?? null
        const custId = typeof s.customer === 'string' ? s.customer : s.customer?.id ?? null

        if (meta.type === 'org') {
          const orgId = meta.org_id || s.client_reference_id
          if (!orgId) throw new Error('org checkout without org_id')
          await supabase.from('orgs').update({
            billing_active: true,
            stripe_customer_id: custId,
            stripe_subscription_id: subId,
          }).eq('id', orgId)
          return ok({ handled: 'org_checkout', org_id: orgId })
        }

        // 개인 — 두 경로가 있다. 둘 다 받아야 한다.
        //  (A) pricing.html 의 Stripe Payment Link (buy.stripe.com/...)
        //      → metadata 도 client_reference_id 도 없다. 이메일로 찾는 수밖에 없다.
        //  (B) create-checkout { kind:'personal' } → member_id 를 넣어 보낸다.
        let memberId = meta.member_id || s.client_reference_id || null

        if (!memberId) {
          const email = (s.customer_details?.email || s.customer_email || '').trim().toLowerCase()
          if (!email) throw new Error('personal checkout: no member_id and no email')
          const { data: found } = await supabase
            .from('members').select('id').ilike('email', email).limit(2)
          if (!found || found.length === 0) {
            // 가입 전에 결제했거나 다른 이메일로 냈다. 돈은 들어왔으므로 조용히 넘기지 않는다.
            throw new Error(`personal checkout: no member for email ${email}`)
          }
          if (found.length > 1) throw new Error(`personal checkout: email not unique ${email}`)
          memberId = found[0].id
        }

        let until: string | null = null
        let interval: string | null = null
        if (subId) {
          const sub = await stripe.subscriptions.retrieve(subId)
          until = unixToIso(sub.current_period_end)
          interval = sub.items.data[0]?.price?.recurring?.interval ?? null
        }
        await setMemberPlan(memberId, 'premium', 'stripe_checkout',
          { session: s.id, subscription: subId },
          { premium_until: until, billing_interval: interval, stripe_customer_id: custId })
        return ok({ handled: 'personal_checkout', member_id: memberId })
      }

      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription
        const meta = (sub.metadata ?? {}) as Record<string, string>
        const until = subPeriodEnd(sub)

        if (meta.type === 'org' && meta.org_id) {
          // 살아 있는 상태만 결제중으로 본다. past_due 는 카드 재시도 중이라 아직 끊지 않는다.
          const alive = sub.status === 'active' || sub.status === 'trialing' || sub.status === 'past_due'
          await supabase.from('orgs')
            .update({ billing_active: alive, stripe_subscription_id: sub.id })
            .eq('id', meta.org_id)
          return ok({ handled: 'org_sub_updated', status: sub.status })
        }

        // Payment Link 로 산 구독에는 member_id 가 없다. 고객 ID 로 찾는다.
        const memberId = meta.member_id || await memberByCustomer(sub.customer)
        if (!memberId) return ok({ skipped: 'no member for this subscription' })
        // 기간 끝을 미룬다. 실제로 내리는 것은 expire-premium 이 한다.
        await supabase.from('members').update({ premium_until: until }).eq('id', memberId)
        return ok({ handled: 'personal_sub_updated', until })
      }

      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription
        const meta = (sub.metadata ?? {}) as Record<string, string>
        const until = subPeriodEnd(sub)

        if (meta.type === 'org' && meta.org_id) {
          await supabase.from('orgs').update({ billing_active: false }).eq('id', meta.org_id)
          return ok({ handled: 'org_sub_deleted' })
        }
        const memberId = meta.member_id || await memberByCustomer(sub.customer)
        if (!memberId) return ok({ skipped: 'no member for this subscription' })
        // 이미 낸 기간까지는 쓰게 둔다. premium_until 이 지나면 expire-premium 이 내린다.
        await supabase.from('members').update({ premium_until: until }).eq('id', memberId)
        return ok({ handled: 'personal_sub_deleted', until })
      }

      case 'invoice.payment_succeeded': {
        // 🔴 갱신 신호다. 이 엔드포인트가 실제로 구독 중인 이벤트이고,
        //    이것으로 premium_until 을 매달 미뤄야 한다. 안 미루면 결제자가
        //    첫 기간이 끝나는 날 expire-premium 에 의해 무료로 내려간다.
        const inv = event.data.object as any
        const subId = typeof inv.subscription === 'string'
          ? inv.subscription
          : (inv.subscription?.id ?? inv.parent?.subscription_details?.subscription ?? null)

        // 기간 끝은 청구서 줄에 들어 있다. 구독을 다시 불러올 필요가 없다.
        let until: string | null = unixToIso(inv.lines?.data?.[0]?.period?.end)
        let orgId: string | null = null
        let memberId: string | null = null

        if (subId) {
          const sub = await stripe.subscriptions.retrieve(subId) as any
          until = until || subPeriodEnd(sub)
          const m = (sub.metadata ?? {}) as Record<string, string>
          if (m.type === 'org' && m.org_id) orgId = m.org_id
          else memberId = m.member_id || null
        }

        if (orgId) {
          await supabase.from('orgs')
            .update({ billing_active: true, stripe_subscription_id: subId }).eq('id', orgId)
          return ok({ handled: 'org_renewed', until })
        }

        memberId = memberId || await memberByCustomer(inv.customer)
        if (!memberId) return ok({ skipped: 'renewal: no member for this customer' })

        // 결제가 됐으니 등급도 확실히 올려 둔다(해지 후 재결제 같은 경우).
        await setMemberPlan(memberId, 'premium', 'stripe_renewal',
          { invoice: inv.id, subscription: subId }, { premium_until: until })
        return ok({ handled: 'personal_renewed', member_id: memberId, until })
      }

      case 'invoice.payment_failed': {
        // 기록만 한다. 카드 재시도 기간이 있으므로 즉시 끊지 않는다.
        // (이 엔드포인트는 현재 이 이벤트를 보내지 않는다. 켜면 로그가 남는다.)
        const inv = event.data.object as Stripe.Invoice
        console.warn('payment_failed', { invoice: inv.id, customer: inv.customer, amount: inv.amount_due })
        return ok({ handled: 'payment_failed_logged' })
      }

      default:
        return ok({ ignored: event.type })
    }
  } catch (e) {
    const msg = String((e as Error)?.message || e)
    console.error('handler error', event.type, msg)
    // 처리 못 했으면 멱등 자리를 비워 Stripe 재시도가 다시 들어오게 한다.
    await supabase.from('stripe_events').delete().eq('id', event.id)
    return new Response(msg, { status: 500 })
  }
})
