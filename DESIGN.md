# 우리집 한마디 보드 — DESIGN

느낌: 동네 아이스크림 가게. 알록달록, 굵은 글씨, 흘러내리는 시럽, 통통 튀는 그림자.
시안: `design-mockup.html`

코드에서는 아래 **토큰 이름(CSS 변수)** 만 쓴다. 화면 코드에 색·크기 숫자를 직접 쓰지 않는다.

---

## 1. 색

| 토큰 | 값 | 이름 | 쓰는 곳 |
|---|---|---|---|
| `--color-bg` | `#FFF6E9` | 바닐라 | 페이지 바탕 |
| `--color-surface` | `#FFFFFF` | 우유 | 카드, 입력칸 바탕 |
| `--color-text` | `#3B2418` | 초콜릿 | 본문 글씨, 테두리, 버튼 바탕 |
| `--color-text-muted` | `#8A6A57` | 밀크 초콜릿 | 시각, 빈 목록 문구 (흰·바닐라 바탕에서만. 레몬 위에서는 대비 부족) |
| `--color-strawberry` | `#FF6B8B` | 딸기 | 머리말 띠, 버튼 그림자, 입력 안내 바탕, 카드 스쿱 1 |
| `--color-mint` | `#7FD8BE` | 민트 | 카드 스쿱 2 |
| `--color-lemon` | `#FFD95A` | 레몬 | 쓰기 칸 바탕 |
| `--color-soda` | `#8EC5FF` | 소다 | 입력칸 포커스 링, 카드 스쿱 3 |
| `--color-waffle` | `#E9A85C` | 와플 | 바탕 점무늬 |
| `--color-line` | `#3B2418` | 초콜릿 | 테두리 선 |

카드 스쿱 색은 딸기 → 민트 → 소다 순서로 돌아가며 쓴다.

---

## 2. 글꼴

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--font-display` | `"Black Han Sans", "Pretendard", sans-serif` | 큰 제목, 소제목, 버튼, 스쿱 글자 |
| `--font-body` | `"Pretendard", system-ui, sans-serif` | 본문, 입력칸, 이름, 시각 |
| `--text-hero` | `clamp(2.4rem, 7vw, 4rem)` | 머리말 제목 |
| `--text-heading` | `1.6rem` | "한마디 남기기", "최근 한마디" |
| `--text-title` | `1.25rem` | 카드의 이름 |
| `--text-body` | `1.0625rem` (17px) | 본문 |
| `--text-small` | `0.875rem` (14px) | 시각, 글자 수, 라벨, 안내 문구 |
| `--leading-body` | `1.6` | 본문 줄 간격 |
| `--leading-hero` | `1.05` | 큰 제목 줄 간격 |

- 굵기: 이름 `800`, 라벨·시각 `600~700`

---

## 3. 간격

| 토큰 | 값 |
|---|---|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `24px` |
| `--space-6` | `32px` |
| `--space-7` | `48px` |
| `--content-width` | `640px` (본문 최대 폭) |

- 카드 사이: `--space-5`, 구역 사이: `--space-7`

---

## 4. 모양

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--radius-card` | `28px` | 카드, 쓰기 칸 |
| `--radius-input` | `18px` | 입력칸 |
| `--radius-pill` | `999px` | 버튼, 실패 알림, 태그 |
| `--border-width` | `3px` | 테두리 두께 |
| `--border` | `var(--border-width) solid var(--color-line)` | 카드, 입력칸, 버튼, 스쿱 |
| `--shadow-pop` | `0 6px 0 var(--color-line)` | 카드, 쓰기 칸 |
| `--shadow-pop-press` | `0 2px 0 var(--color-line)` | 눌린 상태 |
| `--shadow-hero-text` | `0 4px 0 var(--color-text)` | 머리말 큰 제목 글씨 |
| `--focus-ring` | `0 0 0 4px var(--color-soda)` | 입력칸 포커스 |
| `--shadow-button` | `0 6px 0 var(--color-strawberry)` | 버튼 |
| `--shadow-button-press` | `0 2px 0 var(--color-strawberry)` | 눌린 버튼 |
| `--scoop-size` | `44px` | 카드의 스쿱 동그라미 |

---

## 5. 움직임

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--motion-fast` | `0.1s` | 버튼 누름 |
| `--motion-base` | `0.2s` | 카드 들어올림 |
| `--button-hover` | `translateY(-2px) rotate(-2deg)` | 버튼에 마우스를 올렸을 때 |
| `--button-press` | `translateY(4px)` | 버튼을 눌렀을 때 (그림자는 `--shadow-button-press`) |
| `--card-tilt-1` / `-2` / `-3` | `rotate(-1deg)` / `rotate(0.8deg)` / `rotate(-0.5deg)` | 카드 평소 기울기 (차례로 돌아가며) |
| `--card-hover` | `rotate(0) translateY(-3px)` | 카드에 마우스를 올렸을 때 |

- 사용자가 "움직임 줄이기" 를 켜 두면 움직임을 모두 끈다.

---

## 6. 부품

| 부품 | 모양 |
|---|---|
| 머리말 | 딸기색 띠, 흰 큰 제목(초콜릿 그림자), 초콜릿색 환영 문구, 아래쪽에 시럽이 흘러내리는 물결(초콜릿 테두리) |
| 쓰기 칸 | 레몬색 바탕 + 테두리 + 그림자. 왼쪽 아래에 초콜릿색 글자 수 `0 / 200` |
| 버튼 | 초콜릿 바탕, 흰 글씨(display 글꼴), 알약 모양, 딸기색 그림자 |
| 글 카드 | 흰 바탕 + 테두리 + 그림자. 왼쪽에 이름 첫 글자가 든 스쿱(44px 원) |
| 빈 목록 | 밀크 초콜릿 점선 테두리, 🍦, 가운데 정렬 문구 |
| 정렬 버튼 | 목록 제목 오른쪽, 알약 두 개 [최신순][이름순]. 고른 것: 초콜릿 바탕 흰 글씨, 안 고른 것: 흰 바탕 초콜릿 글씨. 테두리 `--border` |
| 입력 안내 | 입력칸 바로 아래, 딸기색 알약 바탕에 초콜릿 굵은 작은 글씨 (레몬 위 딸기색 글씨는 대비가 2:1 이라 바꿈). 틀린 칸은 테두리도 딸기색 |
| 실패 알림 | 초콜릿 바탕, 흰 글씨, 알약 모양 |
