// ============================================================
// IM VOCA — expire-premium (만료된 프리미엄을 free 로 내린다)
//
// 왜 엣지 함수인가:
//   members.plan 은 _members_guard 트리거가 지킨다. service_role 만 바꿀 수 있고
//   그게 맞는 설계다. SQL 함수(SECURITY DEFINER)로는 통과할 수 없고, 통과하게
//   만드는 것은 가드를 우회하는 것이다. 그래서 서비스 키를 가진 여기서 한다.
//
// 배포: supabase functions deploy expire-premium
// env: SUPABASE_URL, SB_SERVICE_ROLE_KEY, CRON_SECRET 또는 EXPIRE_SECRET
//
// 호출: POST + 아래 둘 중 하나
//   x-cron-secret:   <CRON_SECRET>    ← pg_cron 용. 이 레포의 다른 크론들과 같은 방식
//   x-expire-secret: <EXPIRE_SECRET>  ← 손으로 돌릴 때(curl)
//   하루 한 번이면 충분하다. 여러 번 돌아도 안전하다(이미 free 면 대상이 아니다).
//
// 크론: pg_cron `expire-premium-daily` (0 0 * * * = 09:00 KST) 가 net.http_post 로 부른다.
//   ⚠️ pg_cron 의 "Succeeded" 는 HTTP 결과가 아니라 요청을 큐에 넣는 데 성공했다는 뜻이다.
//   실제 응답은 net._http_response 의 status_code 를 봐야 한다. 이걸 몰라서
//   앞선 `expire-free-premiums` 가 매일 밤 실패하는 걸 아무도 몰랐다.
// ============================================================
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SB_SERVICE_ROLE_KEY') ?? '',
)

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)

  // 설정이 안 된 것과 값이 틀린 것을 구분해서 돌려준다.
  // 둘 다 403 이면 밖에서 "시크릿을 넣었는지" 를 확인할 방법이 없다.
  // 503 은 비밀을 흘리지 않는다 — 값이 아니라 '설정 여부'만 말한다.
  const cronSecret   = Deno.env.get('CRON_SECRET') ?? ''
  const expireSecret = Deno.env.get('EXPIRE_SECRET') ?? ''
  if (!cronSecret && !expireSecret) return json({ error: 'not_configured' }, 503)

  const viaCron   = !!cronSecret   && (req.headers.get('x-cron-secret') ?? '')   === cronSecret
  const viaExpire = !!expireSecret && (req.headers.get('x-expire-secret') ?? '') === expireSecret
  if (!viaCron && !viaExpire) return json({ error: 'forbidden' }, 403)

  // 1) 내릴 대상을 먼저 읽는다 — 로그에 무엇을 적을지 알아야 한다
  const nowIso = new Date().toISOString()
  const { data: due, error: readErr } = await supabase
    .from('members')
    .select('id, plan, premium_until')
    .eq('plan', 'premium')
    .not('premium_until', 'is', null)
    .lt('premium_until', nowIso)

  if (readErr) return json({ error: readErr.message }, 500)
  if (!due || due.length === 0) return json({ downgraded: 0, ids: [] })

  // 2) 감사 로그 먼저. 내리고 나면 from_plan 을 알 수 없다
  const { error: logErr } = await supabase.from('members_plan_log').insert(
    due.map((m) => ({
      member_id: m.id,
      from_plan: m.plan,
      to_plan: 'free',
      reason: 'expired',
      details: { premium_until: m.premium_until },
    })),
  )
  if (logErr) return json({ error: 'log failed: ' + logErr.message }, 500)

  // 3) 내린다. 로그가 성공한 뒤에만 한다 — 되돌릴 근거를 먼저 남긴다
  const ids = due.map((m) => m.id)
  const { error: updErr } = await supabase
    .from('members')
    .update({ plan: 'free' })
    .in('id', ids)

  if (updErr) return json({ error: updErr.message, logged_but_not_applied: ids }, 500)

  return json({ downgraded: ids.length, ids })
})
