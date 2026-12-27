# ko-cat-01-address — 대본 (2026-12-26, 완성)

큐 K4「외운 뜻이 지문에서 안 통한다」 + 함정 단어 `address`. 구조 기준 3호.

**한 줄:** 단어시험 100점짜리 아이가 원서에서 "고양이에게 주소했다"를 만난다.

## 렌더 전 점검

```
첫 3초   인지충돌 + 비주얼 훅 — 카메라를 빤히 보는 고양이. 자막 "고양이에게 주소했다?"
반전     14초쯤 — "주소를 물어봤나 보다" 하고 납득하고 넘어간다. 그런데 그게 틀렸다.
         모르는 단어가 아니라서 찾아보지도 않았다. 100점 맞은 단어였다
해소     지연이가 웃으며 말한다 (20초쯤)
결말     미러링 — 같은 앵글, 같은 고양이. 이번엔 지연이가 고양이에게 말을 건다
CTA      영상 안에 없음. 캡션에만
```

## 책 속 문장 (직접 쓴 문장)

> *He bowed, and **addressed** the cat as though it were a king.*
> 그는 허리를 숙이고, 왕이라도 되는 듯 고양이에게 **말을 걸었다**.

**뜻 확인함** — Merriam-Webster `address` 동사: *"to speak or write directly to"*.
발음은 동사 [어드레스 /əˈdres/]. 대사 발음과 어긋나지 않는다 (`close` 때의 문제 없음).

## 장면

| # | 길이 | 화면 | 대사 | 자막 |
|---|---|---|---|---|
| 1 | 3.0 | 책상 위, 펼친 책 옆의 고양이가 카메라를 빤히 본다. 사람 없음 | | **고양이에게 ‘주소’했다?** |
| 2 | 3.5 | 책을 읽던 지연이가 고개를 갸웃, 옆의 고양이를 본다 | "고양이한테… 주소를?" | 대사 그대로 |
| 3 | 3.0 | 책장 클로즈업 (문장은 합성, `addressed` 형광펜) | | 분명히 아는 단어였다 |
| 4 | 2.5 | 단어시험지 (합성: `address 주소` ⭕ · 100) | | 시험에서도 맞은 단어 |
| 5 | 4.0 | 혼자 납득하고 책장을 넘긴다 → 멈칫, 다시 앞장으로 | "아, 주소를 물어봤나 보다." | 대사 → **그럴듯했다. 그래서 안 찾아봤다** |
| 6 | 3.5 | 폰을 들어 책을 찍는다. **화면은 카메라 반대쪽** | | 이번엔 **IM VOCA로 찾아봤다** |
| – | 2.6 | 앱 화면 (HTML 합성): 사전 `주소` / 이 지문에서는 `말을 걸다` | | |
| 7 | 5.0 | 웃음이 터진다 | "아, address가 ‘주소’가 아니라 여기선 ‘말을 걸다’라는 뜻이었네!" | 대사 두 줄로 나눠서 |
| 8 | 4.0 | 1번과 같은 앵글. 지연이가 고양이에게 꾸벅 인사한다 | "안녕하십니까." | **고양이에게 말을 걸었다** |
| – | 4.0 | 의미 카드 | | |
| – | 2.0 | 복습 카드 | | |
| – | 2.8 | 엔드카드 `/yt` · `/ig` | | 모르는 단어가 아니었다. |

합계 약 40초. 본편을 다듬어 **37초 안쪽**으로 맞춘다.

첫 자막과 마지막 자막이 한 쌍이다: **고양이에게 ‘주소’했다? → 고양이에게 말을 걸었다.**

## `close` 편에서 틀린 것 → 이번엔 미리 막은 것

| 지난번 | 이번 |
|---|---|
| 폰 화면 글자가 깨짐 | 폰 화면이 카메라에 안 보인다 (6번) |
| 책이 한글로 인쇄됨 | 3번은 **빈 종이**로 찍고 문장을 얹는다. 나머지는 책장이 흐리거나 뒤에서 보인다 |
| 앱 쓰는 장면이 없었음 | 6번이 그 장면 |
| 대사 발음이 뜻과 안 맞음 | 동사 발음을 먼저 확인했다 |
| 결말 달라짐이 책 두께라 안 나왔음 | 달라지는 것이 **사람의 등장**이라 못 그릴 수가 없다 |

## 촬영 전에 할 것

- [x] 앱이 이 뜻을 실제로 주는지 확인 — 직접 스캔은 못 했다(로그인 필요). 대신
      `voca_words` 기록에 `addressed` → "말을 걸다, 호칭하다" 로 풀어 준 건이 있다
- [x] 카드 2장·앱 화면·시험지·책장 HTML 을 먼저 만든다 (크레딧 0)

## 비용

`magi_2` 30초 1080p **75** + 음악 약 6 = **약 81 크레딧**. 현재 잔액 2,918.81.

## 렌더 프롬프트

설정: `magi_2` · 30초 · 1080p · 9:16 · `generate_audio: true` · `enhance_prompt: false`

```
JIYEON is a 16-year-old Korean girl with a short black bob, round wire glasses and a soft grey school sweatshirt. Keep her identical in every shot. THE CAT is a plump cream-and-ginger shorthair cat with a round face and amber eyes. Keep the cat identical in every shot. Warm late-afternoon sunlight through a window. A pale wooden desk in a quiet bedroom.

JIYEON IS RELAXED, CURIOUS AND AMUSED THROUGHOUT — she never looks stressed, tired or unhappy, and she smiles easily. The tone is gentle comedy.

NO on-screen text, NO captions, NO logos, NO subtitles, NO watermarks. NO music.

Shot 1 (3 seconds). Eye-level close-up from the front edge of a pale wooden desk. A plump cream-and-ginger cat sits upright beside an open paperback, facing the lens and STARING STRAIGHT INTO THE CAMERA, perfectly dignified, like a king. It blinks once, slowly. The book pages are soft and out of focus. Warm side light from the left. No people, no hands in frame. Camera locked off, completely still.

Shot 2 (3.5 seconds). Medium shot of Jiyeon sitting at the pale wooden desk, holding an open paperback up in both hands so that we see only its plain back cover. The cream-and-ginger cat sits on the desk beside her. She tilts her head, puzzled, turns her eyes to the cat and says slowly in Korean: "고양이한테… 주소를?"

Shot 3 (3 seconds). Overhead close-up of a single open book page filling the frame. THE PAGE IS COMPLETELY BLANK, plain cream paper with nothing printed on it. Warm side light from the left with a soft shadow at the edge. No people, no hands in frame. Camera locked off, completely still.

Shot 4 (2.5 seconds). Overhead close-up of one sheet of plain white paper lying flat on a pale wooden desk, filling most of the frame. THE SHEET IS COMPLETELY BLANK with nothing written on it. A red pencil lies beside it. No people, no hands in frame. Camera locked off, completely still.

Shot 5 (4 seconds). Medium close-up of Jiyeon at the desk holding an open paperback in both hands so that we see only its plain back cover. She nods, satisfied with herself, and says lightly in Korean: "아, 주소를 물어봤나 보다." She turns a page. Then she stops, raises her eyebrows and turns the page back again.

Shot 6 (4 seconds). Side view of Jiyeon at the desk with an open paperback lying flat in front of her. She holds a smartphone above the book with both hands, pointing it down at the page to take a photograph. WE SEE ONLY THE PLAIN DARK BACK OF THE PHONE; ITS SCREEN FACES AWAY FROM THE CAMERA. The book pages are soft and out of focus. The cream-and-ginger cat watches from the far side of the desk. She has a small expectant smile.

Shot 7 (5.5 seconds). Close-up of Jiyeon's face in warm side light. Understanding arrives and she bursts into a delighted laugh, then says brightly in Korean: "아, 어드레스가 주소가 아니라, 여기선 말을 걸다라는 뜻이었네!"

Shot 8 (4.5 seconds). Eye-level close-up from the front edge of a pale wooden desk, SAME CAMERA ANGLE AND SAME LENS AS THE OPENING SHOT. A plump cream-and-ginger cat sits upright beside an open paperback on the right side of the frame. JIYEON IS NOW IN THE FRAME ON THE LEFT, her chin at desk height, face to face with the cat. She bows her head to the cat very politely, holding back a smile, and says in formal Korean: "안녕하십니까." The cat looks at her with great dignity. Warm side light from the left. Camera locked off, completely still.
```
