// ============================================================
// IM VOCA — create-portal-session (Stripe 구독 관리 포털 열기)
//
// 🔴 2026-12-21: 레포에 없이 라이브에만 있던 함수를 가져오면서 인증 구멍을 막았다.
//   이전 버전은 verify_jwt=false 인데 body 의 email 을 그대로 믿었다.
//   남의 이메일만 알면 그 사람의 청구서·카드 끝 4자리를 보고 구독을 해지할 수 있었다.
//   → 이제 호출자의 JWT 에서 이메일을 꺼낸다. body 의 email 은 쓰지 않는다.
//   (admin-set-plan 과 같은 방식)
//
// 배포: supabase functions deploy create-portal-session
//   verify_jwt 는 false 로 둔다 — 게이트웨이가 아니라 여기서 막아야
//   프런트에 의미 있는 에러(no_subscription)를 돌려줄 수 있다.
// env: STRIPE_SECRET_KEY, SUPABASE_URL, SB_SERVICE_ROLE_KEY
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
  Deno.env.get('SB_SERVICE_ROLE_KEY') ?? '',
)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    // 1) 호출자 인증. 이메일은 토큰에서만 꺼낸다 — body 는 믿지 않는다.
    //    anon 키로는 통과하지 못한다(getUser 가 사용자 토큰을 요구한다).
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
    if (!token) return json({ error: 'no_token' }, 401)

    const { data: ures, error: uerr } = await supabase.auth.getUser(token)
    if (uerr || !ures?.user?.email) return json({ error: 'invalid_token' }, 401)

    const email = ures.user.email.toLowerCase()

    // 2) 회원 찾기 → Stripe 고객 ID 확인
    const { data: members } = await supabase
      .from('members').select('stripe_customer_id').eq('email', email).limit(1)

    let customerId = members?.[0]?.stripe_customer_id

    // 저장된 ID가 없으면 Stripe에서 이메일로 검색
    if (!customerId) {
      const found = await stripe.customers.list({ email, limit: 1 })
      if (found.data.length > 0) {
        customerId = found.data[0].id
        await supabase.from('members').update({ stripe_customer_id: customerId }).eq('email', email)
      }
    }

    if (!customerId) return json({ error: 'no_subscription' }, 404)

    // 3) 포털 세션 생성
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: 'https://imvoca.app',
    })

    return json({ url: session.url }, 200)
  } catch (err) {
    console.error('Portal error:', err)
    return json({ error: String(err) }, 500)
  }
})
