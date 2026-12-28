# 지연이 — 시리즈 기준 인물 (2026-12-28 고정)

사용자 지시 2026-12-28: *"얼굴 고정하기"*. 기준은 **오리 편**(`ko-duck-01-bank`)의 지연이.

**실제 인물이 아니다.** 글 설명만으로 AI(MAGI-2)가 만든 가상 인물이고, 실제 사람 사진은 쓰지 않았다.

| 파일 | 내용 |
|---|---|
| `ref-1-front.png` | 정면, 옅은 미소 |
| `ref-2-smile.png` | 정면, 활짝 웃음 |
| `ref-3-bust.png` | 상반신 |
| `ref-4-side.png` | 옆모습 |
| `voice-ref.mp3` | 목소리 (8.9초) |

## 렌더에 넣는 법 (시험 통과 2026-12-28)

`magi_2` 의 `medias` 에 다섯 개를 전부 넣는다. 크레딧은 참고자료가 없을 때와 같다.

| media_id | role | 내용 |
|---|---|---|
| `50aed3b4-59b3-465b-8536-90c54184c9a5` | `image_references` | 정면 |
| `c9b871aa-bff4-449d-b0aa-9efaf1141001` | `image_references` | 웃음 |
| `1508dfb9-4ea8-4ee7-abe7-7db13d577f24` | `image_references` | 상반신 |
| `03988270-65bb-4021-b9d7-e13fce4ab58a` | `image_references` | 옆모습 |
| `f1180d14-47c7-4dee-abb2-5e24ab3c38a7` | `audio_references` | 목소리 |

프롬프트 첫머리에 넣는 문단 (옷과 장소만 바꾼다):

> JIYEON is the 16-year-old Korean girl shown in the reference images: the same face, the same short black bob with a soft fringe, the same thin round wire glasses. KEEP HER FACE, HAIR AND GLASSES EXACTLY AS IN THE REFERENCE IMAGES in every shot. Her voice is the voice in the reference audio. ONLY HER CLOTHES AND THE PLACE ARE NEW: she wears [옷]. Do not copy the yellow sweater or the background of the reference images.

### 시험 결과 (8초, 20크레딧, 남색 맨투맨 · 학교 도서관)

`test-2026-12-28.jpg` — 1·3번째 칸이 기준, 2·4번째 칸이 시험 영상.

- 얼굴·앞머리·안경: 정면, 옆모습, 클로즈업 세 컷 모두 기준과 같은 사람으로 보인다 (눈으로 비교)
- 노란 스웨터와 방 배경은 따라오지 않았다
- 두 대사 모두 같은 목소리이고 입 모양이 맞는다 (영상 분석 도구의 판정)
- ⚠️ 옆모습 컷에서 맨투맨 가슴에 글자 같은 무늬가 생겼다 → 옷에 `completely plain, NO PRINT, NO LETTERS` 를 꼭 쓴다
- ⚠️ 흐린 창가 빛에서는 피부가 푸르고 창백하다 → `warm natural skin tone` 을 쓰고 빛은 따뜻하게
- ⚠️ "자가"는 소리만 들으면 "작아"와 같다 → 자막에 ‘자’를 반드시 같이 띄운다
