// ============================================================
// IM VOCA — sync-quantity (학원 좌석 수 동기화 + 무료 부여 만료 처리)
//
// 매달 말일 pg_cron(`sync-org-quantity`)이 호출한다.
//   · Stripe 결제 학원  → 승인 학생 수로 구독 수량을 맞춘다 (일할청구 없음)
//   · 무료 부여 학원    → free_until 이 지났으면 billing_active = false
//
// 🔴 2026-12-21: 레포에 없이 라이브에만 있던 함수를 가져오면서 두 가지를 고쳤다.
//   ① verify_jwt 가 true 였다. 크론은 x-cron-secret 만 보내므로 게이트웨이가
//      401 UNAUTHORIZED_NO_AUTH_HEADER 로 막았고 **함수는 실행조차 되지 않았다.**
//      pg_cron 은 요청을 큐에 넣는 데 성공했으니 "Succeeded" 로 기록해서 몰랐다.
//      증거: E&M 학원(free_until 2026-10-08)·어웨이크닝(2026-10-15)이 두 달 넘게
//      billing_active 로 남아 있었다. → verify_jwt=false 로 배포한다.
//   ② 시크릿 검사가 `if (secret && got !== secret)` 이라 CRON_SECRET 이
//      비어 있으면 **아무나 통과**했다. → 설정이 없으면 막는다(fail-closed).
//
// 배포: supabase functions deploy sync-quantity --no-verify-jwt
// env: STRIPE_SECRET_KEY, SUPABASE_URL, SB_SERVICE_ROLE_KEY, CRON_SECRET
// ============================================================
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
  apiVersion: '2023-10-16',
  httpClient: Stripe.createFetchHttpClient(),
})

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SB_SERVICE_ROLE_KEY') ?? ''
)

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

serve(async (req) => {
  // 보안: 크론만 부를 수 있다. 설정이 없으면 통과시키지 않는다.
  const secret = Deno.env.get('CRON_SECRET') ?? ''
  if (!secret) return json({ error: 'not_configured' }, 503)
  if ((req.headers.get('x-cron-secret') ?? '') !== secret) {
    return json({ error: 'forbidden' }, 403)
  }

  const results: any[] = []

  try {
    // 활성(billing_active) 학원 전체 (Stripe 결제 + 무료 부여 둘 다)
    const { data: orgs, error } = await supabase
      .from('orgs')
      .select('id, name, stripe_subscription_id, billing_active, free_until')
      .eq('billing_active', true)

    if (error) throw error

    const today = new Date().toISOString().slice(0, 10) // YYYY-MM-DD

    for (const org of orgs ?? []) {
      try {
        // (1) 무료 부여 학원: Stripe 구독 없음 → free_until 만료 검사
        if (!org.stripe_subscription_id) {
          if (org.free_until && org.free_until < today) {
            await supabase.from('orgs').update({ billing_active: false }).eq('id', org.id)
            results.push({ org: org.name, free_expired: true, until: org.free_until })
          } else {
            results.push({ org: org.name, free_until: org.free_until || null, kept: true })
          }
          continue // 무료 학원은 Stripe 수량 동기화 대상 아님
        }
        // (2) Stripe 결제 학원: 수량 동기화
        // 1) 현재 승인된 학생 수
        const { count } = await supabase
          .from('members')
          .select('id', { count: 'exact', head: true })
          .eq('org_id', org.id)
          .eq('org_role', 'student')
          .eq('org_status', 'approved')
        const quantity = Math.max(1, count ?? 1)

        // 2) 구독의 item id 가져오기
        const sub = await stripe.subscriptions.retrieve(org.stripe_subscription_id) as any
        const itemId = sub?.items?.data?.[0]?.id
        const currentQty = sub?.items?.data?.[0]?.quantity
        if (!itemId) { results.push({ org: org.name, error: 'no item' }); continue }

        // 3) 수량이 달라졌으면 갱신 (다음 청구 때 반영, 중간 일할청구 없이)
        if (currentQty !== quantity) {
          await stripe.subscriptionItems.update(itemId, {
            quantity,
            proration_behavior: 'none', // 중간 증감은 일할청구 안 함 → 다음 1일에 그대로 반영
          })
          results.push({ org: org.name, from: currentQty, to: quantity, updated: true })
        } else {
          results.push({ org: org.name, qty: quantity, updated: false })
        }
      } catch (e) {
        results.push({ org: org.name, error: String(e?.message || e) })
      }
    }

    console.log('sync-quantity:', JSON.stringify(results))
    return json({ ok: true, results }, 200)
  } catch (e) {
    console.error('sync-quantity error:', e)
    return json({ error: String(e?.message || e) }, 500)
  }
})
