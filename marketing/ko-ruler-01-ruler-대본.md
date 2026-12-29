# ko-ruler-01-ruler — 대본 (2026-12-28, 촬영 2026-12-29)

"아는 단어인데?" 시리즈 6호. 함정 단어 `ruler`. **지연이 얼굴·목소리 고정을 처음 쓰는 편** (`characters/jiyeon/`).

**한 줄:** 원서에서 "‘자’가 화를 냈다"를 만난 아이가, 맨날 떨어뜨려서 자가 삐진 줄 안다.

## 렌더 전 점검

```
첫 3초   인지충돌 + 비주얼 훅 — 종이 눈썹을 치켜올린 나무 자가 카메라를 노려본다
반전     "맨날 떨어뜨려서 화났나 보다" 하고 납득한다. 그래서 안 찾아봤다. 필통에 늘 있는 단어였다
해소     지연이가 웃으며 말한다
결말     미러링 — 같은 책상, 같은 자. 지연이가 종이 왕관을 쓰고 "짐은 몹시 화가 났노라!"
CTA      영상 안에 없음. 캡션에만
```

## 책 속 문장 (직접 쓴 문장)

> *The **ruler** was furious, and no one dared to speak.*
> **왕**은 몹시 화가 났고, 아무도 감히 입을 열지 못했다.

**뜻 확인함** — Merriam-Webster `ruler` 명사 1번: *"one that rules; specifically: sovereign"*.
**앱 확인함** — `voca_words`: `ruler` → "통치자 / 국가나 지역을 다스리는 사람".
카드에는 "통치자, 왕"으로 적는다. 대사는 아이 말투에 맞게 "왕"으로 한다(sovereign).

## 장면

| # | 길이 | 화면 | 대사 | 자막 |
|---|---|---|---|---|
| 1 | 3.0 | 책상 위 연필꽂이에 꽂힌 나무 자. 종이로 만든 눈과 화난 눈썹이 붙어 있다. 사람 없음 | | **‘자’가 화를 냈다?** |
| 2 | 3.5 | 책을 읽던 지연이가 갸웃, 옆의 자를 본다 | "자가… 화를 냈다고?" | 대사 그대로 |
| 3 | 3.0 | 책장 클로즈업 (문장 합성, `ruler` 형광펜) | | 분명히 **아는 단어**였다 |
| 4 | 2.5 | 빈 카드 (합성: 자 그림 + `ruler / 자`) | | 필통에 늘 있는 단어 |
| 5 | 4.5 | 혼자 납득하고 책장을 넘긴다 → 멈칫 | "아, 맨날 떨어뜨려서 화났나 보다." | 대사 → **그럴듯했다. 그래서 안 찾아봤다** |
| 6 | 3.5 | 폰으로 책을 찍는다. 폰 뒷면만 보인다 | | 이번엔 **IM VOCA로 찾아봤다** |
| – | 3.1 | 뷰파인더 → 플래시 → 앱 화면: 사전 `자` / 이 지문에서는 `통치자, 왕` | | |
| 7 | 5.5 | 웃음이 터진다 | "아, ruler가 ‘자’가 아니라 여기선 ‘왕’이라는 뜻이었네!" | 두 줄로 나눠서 |
| 8 | 4.5 | 1번과 같은 책상·자. 지연이가 종이 왕관을 쓰고 근엄하게 | "짐은 몹시 화가 났노라!" | **화를 낸 건 왕이었다** → 대사 |
| – | 8.8 | 의미 카드 4.0 · 복습 카드 2.0 · 엔드카드 2.8 | | 모르는 단어가 아니었다. |

합계 37초 안팎. 자막 한 쌍: **‘자’가 화를 냈다? → 화를 낸 건 왕이었다.**

기사 편(12-31) 결말에서 칼로 뽑았던 나무 자가 다음 편 주인공이 된다. 이어 보는 사람에게만 보이는 작은 연결이다.

## 비용

`magi_2` 30초 1080p 75 (기준 이미지를 넣어도 같음, 견적 확인) + 음악·분석 약 6 = **약 81 크레딧**.

## 렌더 프롬프트

설정: `magi_2` · 30초 · 1080p · 9:16 · `generate_audio: true` · `enhance_prompt: false`
medias (`image_references` ×4 · `audio_references` ×1):

```
50aed3b4-59b3-465b-8536-90c54184c9a5   정면
c9b871aa-bff4-449d-b0aa-9efaf1141001   웃는 얼굴
1508dfb9-4ea8-4ee7-abe7-7db13d577f24   상반신
03988270-65bb-4021-b9d7-e13fce4ab58a   옆모습
f1180d14-47c7-4dee-abb2-5e24ab3c38a7   목소리
```

```
JIYEON is the 16-year-old Korean girl shown in the reference images: the same face, the same short black bob with a soft fringe, the same thin round wire glasses. KEEP HER FACE, HAIR AND GLASSES EXACTLY AS IN THE REFERENCE IMAGES in every shot. Her voice is the voice in the reference audio. ONLY HER CLOTHES AND THE PLACE ARE NEW: she wears a completely plain soft coral-pink sweatshirt, NO PRINT, NO LETTERS, NO LOGO. Warm natural skin tone. Do not copy the yellow sweater or the background of the reference images. THE RULER is one plain wooden ruler with no numbers, standing upright in a small white pencil cup, with two round white paper eyes and two thick black paper eyebrows glued on, slanted down in a very cross frown, like a child's craft project. It is an object: IT NEVER MOVES. Keep it identical in every shot. Fresh bright morning sunlight from the left. A pale wooden desk in a tidy bedroom.

JIYEON IS RELAXED, CURIOUS AND AMUSED THROUGHOUT — she never looks stressed, tired, scared or unhappy, and she smiles easily. The tone is gentle, playful comedy.

NO on-screen text, NO captions, NO logos, NO brand marks on any object, NO numbers, NO subtitles, NO watermarks. NO music.

Shot 1 (3 seconds). Eye-level close-up from the front edge of the pale wooden desk. The wooden ruler with the cross paper eyebrows stands upright in the small white pencil cup in the middle of the frame, GLARING STRAIGHT INTO THE CAMERA. Nothing else moves except dust in the sunbeam. No people, no hands in frame. Camera locked off, completely still.

Shot 2 (3.5 seconds). Medium shot of Jiyeon sitting at the desk, holding an open paperback up in both hands so that we see only its plain back cover. The cross-looking ruler stands in its cup on the desk beside her. She tilts her head, puzzled, turns her eyes to the ruler and says slowly in Korean: "자가… 화를 냈다고?"

Shot 3 (3 seconds). Overhead close-up of a single open book page filling the frame. THE PAGE IS COMPLETELY BLANK, plain cream paper with nothing printed on it. Warm side light from the left with a soft shadow at the edge. No people, no hands in frame. Camera locked off, completely still.

Shot 4 (2.5 seconds). Overhead close-up of one large rectangular white card lying flat and upright on the pale wooden desk, filling most of the frame. THE CARD IS COMPLETELY BLANK with nothing drawn or written on it. No people, no hands in frame. Camera locked off, completely still.

Shot 5 (4.5 seconds). Medium close-up of Jiyeon at the desk holding an open paperback in both hands so that we see only its plain back cover. She nods, satisfied with herself, and says lightly in Korean: "아, 맨날 떨어뜨려서 화났나 보다." She turns a page. Then she stops, raises her eyebrows and turns the page back again.

Shot 6 (3.5 seconds). Side view of Jiyeon at the desk with an open paperback lying flat in front of her. She holds a smartphone above the book with both hands, pointing it down at the page to take a photograph. WE SEE ONLY THE PLAIN DARK BACK OF THE PHONE; ITS SCREEN FACES AWAY FROM THE CAMERA. The book pages are soft and out of focus. The ruler stands in its cup on the far side of the desk. She has a small expectant smile.

Shot 7 (5.5 seconds). Close-up of Jiyeon's face in warm side light. Understanding arrives and she bursts into a delighted laugh, then says brightly in Korean: "아, 룰러가 자가 아니라, 여기선 왕이라는 뜻이었네!"

Shot 8 (4.5 seconds). Eye-level close-up from the front edge of the pale wooden desk, SAME CAMERA ANGLE AS THE OPENING SHOT. The same cross-looking ruler stands in its white cup on the right side of the frame. JIYEON IS NOW BESIDE IT ON THE LEFT, WEARING A SIMPLE GOLD PAPER CROWN, chin raised, frowning with playful mock majesty exactly like the ruler's eyebrows, and she declares in a grand royal voice in Korean, trying not to laugh: "짐은 몹시 화가 났노라!" Warm side light from the left. Camera locked off, completely still.
```
