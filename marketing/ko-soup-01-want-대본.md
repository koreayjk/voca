# ko-soup-01-want — 대본 (2026-12-26, **보류**)

> 보류: 사용자가 시험 페이지를 앱으로 스캔했지만 `wanted` 뜻을 확인하지 못했다. 앱이 못 하는 것은 찍지 않는다.
> 대신 `ko-bear-01-bear-대본.md` 로 간다.

큐 K7 + 함정 단어 `want`. **기준 영상(`ko-cat-01-address`) 틀 그대로**, 주인공·장소·물건만 바꿨다.

**한 줄:** 원서에서 "수프가 소금을 원했다"를 만난 아이가 말하는 수프 이야기인 줄 안다.

## 렌더 전 점검

```
첫 3초   인지충돌 + 비주얼 훅 — 우연히 얼굴처럼 보이는 수프가 소금통을 올려다본다
반전     "말하는 수프인가 보다" 하고 납득한다. 그래서 안 찾아봤다. 초등학교 때 뗀 단어였다
해소     지연이가 웃으며 말한다
결말     미러링 — 같은 수프. 지연이가 한 숟갈 먹어 보고 소금을 친다. "진짜 싱겁네."
CTA      영상 안에 없음. 캡션에만
```

## 책 속 문장 (직접 쓴 문장)

> *The soup **wanted** salt, but no one dared to say so.*
> 수프에는 소금이 **부족했지만**, 아무도 감히 그렇게 말하지 못했다.

**뜻 확인함** — Merriam-Webster `want` 타동사: *"to fail to possess especially in customary
or required amount : lack"*, 예문 *"the answer wanted courtesy"*. 사물 주어도 맞다.
Wiktionary 는 이 계열 뜻을 "드묾·예스러움"으로 표시한다 — **소설에서 만나는 뜻**이라 우리 이야기와 맞다.
일상 회화 표현으로 가르치지 않는다. 설명란에 "소설에서 쓰이는 예스러운 뜻"이라고 적는다.

## 장면

| # | 길이 | 화면 | 대사 | 자막 |
|---|---|---|---|---|
| 1 | 3.0 | 식탁 위 수프. 당근 두 조각이 눈, 파 한 줄이 입처럼 떠 있다. 옆에 소금통. 사람 없음 | | **수프가 소금을 ‘원했다’?** |
| 2 | 3.5 | 식탁에서 책을 읽던 지연이가 고개를 갸웃, 앞의 수프를 본다 | "수프가… 소금을 원했다고?" | 대사 그대로 |
| 3 | 3.0 | 책장 클로즈업 (문장 합성, `wanted` 형광펜) | | 너무 **쉬운 단어**였다 |
| 4 | 2.5 | 모서리가 닳은 단어 카드 (합성: `want / 원하다`) | | 초등학교 때 뗀 단어 |
| 5 | 4.0 | 혼자 납득하고 책장을 넘긴다 → 멈칫 | "아, 말하는 수프인가 보다." | 대사 → **그럴듯했다. 그래서 안 찾아봤다** |
| 6 | 4.0 | 폰으로 책을 찍는다. 폰 뒷면만 보인다 | | 이번엔 **IM VOCA로 찾아봤다** |
| – | 3.1 | 뷰파인더 → 플래시 → 앱 화면: 사전 `원하다` / 이 지문에서는 `부족하다` | | |
| 7 | 5.5 | 웃음이 터진다 | "아, want가 ‘원하다’가 아니라 여기선 ‘부족하다’라는 뜻이었네!" | 두 줄로 나눠서 |
| 8 | 4.5 | 1번과 같은 수프. 지연이가 한 숟갈 먹고, 멈칫하고, 소금을 친다 | "진짜 싱겁네." | **수프에 소금이 부족했다** → 대사 |
| – | 8.8 | 의미 카드 4.0 · 복습 카드 2.0 · 엔드카드 2.8 | | 너무 쉬운 단어라서 몰랐다. |

합계 37초 안팎 (고양이 편과 같다).
자막 한 쌍: **수프가 소금을 ‘원했다’? → 수프에 소금이 부족했다.**

고양이 편과 달라지는 것: 고양이 → **수프 얼굴**, 책상 → **부엌 식탁**, 100점 시험지 → **초등 단어 카드**,
오해의 웃음 포인트가 "주소를 물어봤나" → **"말하는 수프인가"** 로 더 엉뚱하다.

## 🔴 촬영 전에 할 것

- [ ] `test-assets/want-page.png` 를 **실제 앱으로 스캔**한다 (로그인 계정 필요 → 사용자).
      `wanted` 가 목록에 나오고 문맥 뜻이 `부족하다` 계열이어야 한다.
      기존 기록(`voca_words`)의 `want` 6건은 전부 "원하다·욕구" 쪽이라 **증거가 없다.**
      안 나오면 이 편은 찍지 않고 문장이나 단어를 바꾼다 — 앱이 못 하는 걸 보여주지 않는다
- [ ] 카드 2장·앱 화면·단어 카드·책장 HTML (크레딧 0)

## 비용

`magi_2` 30초 1080p 75 + 음악·분석 약 6 = **약 81 크레딧**. 현재 잔액 2,837.60.

## 렌더 프롬프트

설정: `magi_2` · 30초 · 1080p · 9:16 · `generate_audio: true` · `enhance_prompt: false`

```
JIYEON is a 16-year-old Korean girl with a short black bob, round wire glasses and an oversized cream knit cardigan over a white t-shirt. Keep her identical in every shot. THE SOUP is a creamy pale-orange soup in a wide round white bowl. Floating on it, by pure accident, are two round carrot slices side by side like two wide eyes, and below them one curved sliver of green onion like a small wistful mouth. Keep the soup identical in every shot. A small clear glass salt shaker with a silver lid stands beside the bowl. Warm morning sunlight through a window. A round pale wooden table in a cosy home kitchen.

JIYEON IS RELAXED, CURIOUS AND AMUSED THROUGHOUT — she never looks stressed, tired or unhappy, and she smiles easily. The tone is gentle comedy.

NO on-screen text, NO captions, NO logos, NO subtitles, NO watermarks. NO music.

Shot 1 (3 seconds). High-angle close-up of the white bowl of creamy soup on the pale wooden table. THE TWO CARROT SLICES AND THE CURVED GREEN ONION LOOK LIKE A LITTLE FACE GAZING LONGINGLY AT THE SALT SHAKER beside the bowl. It is ordinary food, not a cartoon. A thin curl of steam rises. Warm side light from the left. No people, no hands in frame. Camera locked off, completely still.

Shot 2 (3.5 seconds). Medium shot of Jiyeon sitting at the kitchen table, holding an open paperback up in both hands so that we see only its plain back cover. The white bowl of soup and the salt shaker are on the table in front of her. She tilts her head, puzzled, lowers her eyes to the soup and says slowly in Korean: "수프가… 소금을 원했다고?"

Shot 3 (3 seconds). Overhead close-up of a single open book page filling the frame. THE PAGE IS COMPLETELY BLANK, plain cream paper with nothing printed on it. Warm side light from the left with a soft shadow at the edge. No people, no hands in frame. Camera locked off, completely still.

Shot 4 (2.5 seconds). Overhead close-up of one large old flash card lying flat on the pale wooden table, filling most of the frame. Its rounded corners are worn soft from years of use. THE CARD IS COMPLETELY BLANK, plain white with nothing written on it. No people, no hands in frame. Camera locked off, completely still.

Shot 5 (4 seconds). Medium close-up of Jiyeon at the kitchen table holding an open paperback in both hands so that we see only its plain back cover. She nods, satisfied with herself, and says lightly in Korean: "아, 말하는 수프인가 보다." She turns a page. Then she stops, raises her eyebrows and turns the page back again.

Shot 6 (4 seconds). Side view of Jiyeon at the kitchen table with an open paperback lying flat in front of her. She holds a smartphone above the book with both hands, pointing it down at the page to take a photograph. WE SEE ONLY THE PLAIN DARK BACK OF THE PHONE; ITS SCREEN FACES AWAY FROM THE CAMERA. The book pages are soft and out of focus. The white bowl of soup steams on the far side of the table. She has a small expectant smile.

Shot 7 (5.5 seconds). Close-up of Jiyeon's face in warm side light. Understanding arrives and she bursts into a delighted laugh, then says brightly in Korean: "아, 원트가 원하다가 아니라, 여기선 부족하다라는 뜻이었네!"

Shot 8 (4.5 seconds). Medium close-up across the kitchen table. The white bowl of soup with the two carrot slices sits at the bottom of the frame, the salt shaker beside it. JIYEON IS NOW BEHIND THE BOWL, FACING THE CAMERA, holding a spoon. She tastes one spoonful, pauses, looks down at the soup with a sympathetic little smile and says in Korean: "진짜 싱겁네." Then she picks up the salt shaker and gently shakes salt into the bowl. Warm side light from the left. Camera locked off, completely still.
```
