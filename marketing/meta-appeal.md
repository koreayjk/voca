# 메타 이의제기 — `imvoca.app.en`

**제출일 체크리스트.** 위에서부터 순서대로. (문구 작성 2026-12-20 · 제출 준비 2026-12-22)

```
제재일      2026-12-10
제재 내용   You can't send messages  (DM 발송 금지, 2027-01-09 까지)
메타의 사유  "The account, or activity on it, may deceive others to take
             their money, property or personal information."
             → prohibited commercial practices (Community Standards)
기한        2027-01-09 — 오늘(12-22) 기준 18일 남음
```

---

# ① 먼저 — 메타에서 Mirr 권한을 끊습니다 (안 하면 제출하지 마십시오)

아래 문구에 **"접근 권한을 회수했다"** 는 문장이 들어갑니다.
제출 시점에 그게 **사실이어야 합니다.**

> 🔴 **2026-12-22 정정: 인스타그램 앱이 아니라 페이스북입니다.**
> 인스타 앱 설정에 `웹사이트 권한 / Website permissions` 가 없다는 보고를 받고 찾아봤습니다.
> Mirr 는 DM 발송과 게시를 했으므로 **페이스북 페이지를 거치는 Graph API 연결**이고,
> 그 토큰은 **페이스북의 비즈니스 통합 목록**에 있습니다. 인스타 앱의
> `Apps and websites` 는 다른 종류(Basic Display)만 담습니다.

### 🔴 어느 계정에서 하는가 — 인스타 계정이 아니다

비즈니스 통합은 **"내가 어떤 앱에 권한을 줬는가"** 의 목록이고,
그건 **IM VOCA 를 관리하는 개인 페이스북 로그인 계정**에 붙어 있다.

```
❌  인스타 imvoca.app / imvoca.app.en 계정 설정
❌  페이스북 IM VOCA 페이지 설정
🟢  페이스북 개인 로그인 → 설정 → 내 활동 → 비즈니스 통합
```

**그래서 한 번만 제거하면 될 수 있다.** 권한을 준 주체가 그 계정 하나라면
거기서 Mirr 를 지우는 것으로 **인스타 두 계정이 같이 끊긴다.**
미라에 5개 계정이 붙어 있었으니 한 로그인으로 전부 승인했을 가능성이 크다.
→ 제거 전에 **Mirr 항목을 눌러 어느 계정·페이지에 접근 중인지 확인**한다.

### 🟢 2026-12-22 확인 — 거기 있었다. 이름은 `Mirra-Fabk`

페이스북 개인 설정 → 비즈니스 통합(활성 13개)에서 찾았다.

```
Metricool     2026.12.20 에 추가됨   🟢 유지 — 우리 발행 도구. 지우면 자동 발행이 죽는다
Mirra-Fabk    2026.11.26 에 추가됨   🔴 삭제 대상
Canva         2016.3.24   (일부 권한 만료)
싸이월드       2018.7.19   (일부 권한 만료)   ← 오래된 것들. 오늘은 그냥 둔다
tyle.io       2017.5.23   (일부 권한 만료)
세컨웨어       2016.9.28   (일부 권한 만료)
```

🔴 **추가 날짜가 원인 추정을 뒷받침한다.**

```
2026-11-26   Mirra-Fabk 권한 부여 = 자동 DM 을 전체 게시물에 적용한 날
2026-12-10   영어 계정 DM 발송 금지
```

같은 날이다. 추정이 아니라 날짜가 맞아떨어진다.

⚠️ **`Metricool` 과 `Mirra-Fabk` 가 목록에서 바로 위아래이고 삭제 버튼이 똑같다.**
잘못 누르면 발행이 죽는다. **이름을 보고 누른다.**

### 1순위 — 페이스북 비즈니스 통합 (여기에 있을 가능성이 높다)

**PC 브라우저가 제일 빠릅니다:**

```
https://facebook.com/settings?tab=business_tools
```

또는 메뉴로:

```
페이스북  →  설정 및 개인정보  →  설정
          →  왼쪽 메뉴에서 아래로 스크롤  →  내 활동 (Your activity)
          →  비즈니스 통합 (Business integrations)
          →  Mirr 옆의  제거 (Remove)
```

> 페이스북 안내: 제거해도 **이미 가져간 정보는 남지만, 이후 API 호출은 작동하지 않습니다.**
> 우리가 원하는 것이 정확히 이것입니다 — 자동화가 더 돌지 않게 하는 것.

### 2순위 — Meta Business Suite (페이지를 포트폴리오로 묶었다면)

개인 설정에 안 보이면 여기를 본다.

```
business.facebook.com  →  설정  →  비즈니스 통합
```

### 3순위 — 인스타그램 쪽 목록도 확인

메뉴 이름이 버전마다 다릅니다. **설정에서 `apps` 를 검색**하는 게 가장 빠릅니다.

```
Settings → (검색창에 apps) → Apps and websites → Active 탭 → Mirr → Remove
```

`Active` / `Expired` / `Removed` 탭이 있으면 **Active** 를 봅니다.
목록에 없으면 거기엔 애초에 없었던 것이니 1순위만 하면 됩니다.

> ⚠️ 두 곳은 **별개의 연결**일 수 있습니다. 페이스북 쪽을 끊어도 인스타에 직접
> 붙은 연결은 남을 수 있으므로 **둘 다 봅니다.**

> ⚠️ **페이지 연결 해제(Linked accounts → Instagram → Disconnect)는 하지 마십시오.**
> 그건 Mirr 가 아니라 **우리 페이스북 페이지와 인스타의 연결**을 끊는 것이고,
> Metricool 자동 발행까지 같이 죽습니다. 우리가 끊을 것은 **앱 하나**입니다.

🔴 **두 계정 모두 아직입니다** — `imvoca.app.en` **그리고** `imvoca.app`(한국어).
자동 DM 은 "전체 게시물 적용"이었으므로 한국어 계정에도 같은 장치가 달려 있을 수
있습니다. 한국어 계정은 지금 멀쩡하지만 **장치가 남아 있으면 같은 판정을 받습니다.**

> **미라에서 계정을 지운 것(12-20 완료)과는 다릅니다.**
> 전자는 미라의 장부, 후자는 **토큰 자체의 무효화**입니다.
> 미라가 Free 라 MCP 가 막혔어도 **서버의 규칙은 남아 있을 수 있습니다.**
> 확실한 쪽은 메타에서 끊는 것입니다. Metricool 은 별도 연결이라 영향 없습니다.

> ⚠️ `Mirr` 가 목록에 **이미 없다면** 그것도 괜찮습니다 — 이미 끊긴 것이므로
> 문구가 사실입니다. 그 경우 바로 ②로 갑니다.

---

# ② 이의제기 화면으로 들어갑니다

```
인스타그램 앱  →  설정 및 개인정보  →  계정 상태  (Account Status)
  → 해당 제한 항목을 누름
  → "동의하지 않음" / "Disagree with decision" / "검토 요청"
```

⚠️ **기회가 한 번일 수 있습니다.** 메타는 재심을 넉넉히 주지 않습니다.
①을 끝낸 뒤에 누르십시오.

---

# ③ 붙여넣을 문구 (영문)

입력란이 넉넉할 때:

```
IM VOCA is a free English-learning web app for students in Korea.
We do not collect payments, sell anything, or request financial or
personal information. Creating an account requires only an email
address, and there are no ads and no in-app purchases.

We believe this restriction was triggered by an automated comment-reply
feature in a third-party scheduling tool (Mirr), which sent a link to our
free level test when someone commented on a post. We understand this
pattern can resemble prohibited behavior. We have disconnected that tool
from this account and revoked its access.

We ask you to review this decision and restore messaging on the account.
```

입력란이 짧을 때:

```
IM VOCA is a free English-learning app. We collect no payments and
request no financial information. The flagged activity came from an
automated reply in a third-party scheduling tool, which we have now
disconnected and whose access we have revoked. Please review and
restore this account.
```

### 한국어 뜻 (확인용 — 제출하지 않습니다)

> IM VOCA 는 한국 학생을 위한 무료 영어 학습 웹앱입니다. 결제를 받지 않고,
> 무언가를 판매하지 않으며, 금융 정보나 개인정보를 요구하지 않습니다.
> 가입에는 이메일만 필요하고 광고도 인앱 결제도 없습니다.
>
> 이번 제한은 서드파티 예약 도구(Mirr)의 자동 댓글 응답 기능 때문으로 보입니다.
> 누군가 댓글을 달면 무료 레벨 테스트 링크를 보내는 기능이었습니다. 이 패턴이
> 금지된 행위와 닮아 보일 수 있다는 점을 이해합니다. 해당 도구를 이 계정에서
> 연결 해제했고 접근 권한도 회수했습니다.
>
> 결정을 재검토하고 메시지 기능을 복구해 주시기 바랍니다.

### 🔴 ①을 아직 못 했다면 — 이 문장을 쓰십시오

권한 회수를 확인하지 못한 채 제출해야 한다면, 마지막 문장을 **사실인 것으로만**
바꿉니다. 약해지지만 거짓보다 낫습니다.

```
We have disconnected that tool from this account.
```

---

# 이 문구를 이렇게 쓴 이유

메타가 건 혐의는 **"돈·재산·개인정보를 가로채려 할 수 있다"** 입니다.
그래서 반박의 핵심은 **가로챌 것이 없다는 사실**입니다.

| 혐의 | 반박 |
|---|---|
| 돈을 가로챈다 | 결제를 받지 않는다. 인앱 결제·광고 없음 |
| 재산을 가로챈다 | 판매하는 것이 없다 |
| 개인정보를 가로챈다 | 가입에 이메일만 받는다 |

> ⚠️ **2026-12-21 개인 프리미엄 결제를 붙였습니다** (`$3.99/월`, Stripe).
> 위 표의 첫 줄이 **앱 전체로는 더 이상 완전히 참이 아닙니다.**
> 다만 문구가 말하는 것은 **인스타그램 계정의 활동**이고, 그 계정은 결제를
> 받은 적도 유도한 적도 없습니다(Stripe 결제자 0명). 그래서 문구는 유지합니다.
> **단, "we never charge anything" 처럼 더 센 표현으로 바꾸지 마십시오.**
> 지금 문장("We do not collect payments")은 그 계정의 활동에 대한 진술입니다.

그다음 **원인을 스스로 밝히고 이미 고쳤다**고 말합니다. 숨기는 쪽보다 낫습니다 —
메타는 활동 기록을 이미 보고 있고, "원인을 찾아 제거했다"는 쪽이 재발 위험이
낮다고 판단됩니다.

### 쓰지 않은 것

- 억울하다는 호소 · 감정적 표현 — 자동 심사에 도움이 안 됩니다
- "실수였다"는 변명 — 무엇을 고쳤는지가 더 중요합니다
- 사실이 아닌 주장 — 확인되면 더 큰 제재로 돌아옵니다
- 정책 번호 인용 — 메타가 알려준 문구 그대로만 씁니다

### 판단이 필요한 부분

자동화를 **언급할지 말지**는 선택입니다. 언급하면 위반을 인정하는 모양이 되고,
언급하지 않으면 원인 제거를 증명할 수 없습니다. 저는 **언급하는 쪽**을 골랐습니다 —
메타는 어차피 그 활동을 보고 있고, 고쳤다는 사실이 복구 근거가 되기 때문입니다.
판단이 다르시면 두 번째 문단을 빼고 제출하셔도 됩니다.

---

# ④ 제출한 뒤

- **결과는 며칠 걸립니다.** 다시 누르지 마십시오 — 중복 제출은 도움이 안 됩니다
- **자동 DM 을 다시 켜지 않습니다.** 같은 패턴이면 같은 판정이고,
  두 번째는 영구 정지일 수 있습니다
- 결과가 오면 이 파일에 날짜와 함께 적습니다

```
자동 DM   댓글 → 봇이 DM 발송 → 링크         ← 메타가 막음
바이오     프로필 → 링크 한 줄 → 레벨 테스트   ← 제한 없음

한국어  https://imvoca.app/ig    (설정 확인됨 2026-12-20)
영어    https://imvoca.app/ige
```

끄는 것은 통로를 없애는 게 아니라 **안전한 통로로 바꾸는 것**입니다.

---

## 기록

| 날짜 | |
|---|---|
| 2026-12-10 | 제재 발생 (DM 금지, ~2027-01-09) |
| 2026-12-20 | 제재 확인 · 원인 추정 · 문구 작성 · 미라에서 계정 5개 삭제 |
| 2026-12-22 | 제출 준비 |
| 2026-12-22 | 🔴 **권한 제거는 아직 안 했다 — 두 계정 모두** |
| 2026-12-22 | 인스타 앱에 `웹사이트 권한` 이 없음 → **페이스북 비즈니스 통합**으로 경로 정정 |
| 2026-12-22 | 🟢 목록에서 **`Mirra-Fabk` (2026-11-26 추가)** 확인. 자동 DM 적용일과 같은 날 |
| | 제출일: |
| | 결과: |
