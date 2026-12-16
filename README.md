# 우리집 한마디 보드 🍦

가족과 방문자가 이름과 한마디를 남기는 보드. Next.js + Supabase.

- 기능·범위: [SPEC.md](SPEC.md)
- 디자인 토큰: [DESIGN.md](DESIGN.md)
- 할 일과 진행 기록: [PLAN.md](PLAN.md)

---

## 되는 브라우저

Next.js 16 이 공식으로 지원하는 범위: **Safari 16.4+ (iOS 16.4+), Chrome·Edge·Firefox 111+**.
그보다 오래된 휴대폰(예: iOS 15)은 보장하지 않는다. 요청 시간 제한(10초)은 `AbortSignal.timeout` 이 없는 브라우저에서도 동작하도록 대신할 방법을 넣어 두었다.

## 1. Supabase 준비 (한 번만)

1. Supabase 에서 새 프로젝트를 만든다.
2. 대시보드 **SQL Editor** 에 [supabase/schema.sql](supabase/schema.sql) 내용을 붙여 넣고 **Run**.
   댓글을 쓰려면 이어서 [supabase/comments.sql](supabase/comments.sql) 도 같은 방법으로 **Run**.
   → `posts` 표, 글자 수 제한, 보안 규칙(누구나 읽기·쓰기만)이 한 번에 만들어진다.
3. 대시보드 **Project Settings → API** 에서 두 값을 확인한다.
   - Project URL
   - Publishable key (예전 프로젝트라면 anon public 키도 같은 자리에 넣으면 된다)
   - ⚠️ `service_role` / Secret key 는 쓰지 않는다

## 2. 내 컴퓨터에서 실행

```bash
cp .env.example .env.local   # 그다음 .env.local 에 위 두 값을 채운다 (git 에 안 올라감)
npm install
npm run dev                  # http://localhost:3000
```

확인: 한마디를 남기고 **새로고침** 했을 때 글이 그대로 맨 위에 있으면 끝.

## 3. Vercel 배포 메모

Vercel 프로젝트 → **Settings → Environment Variables** 에 아래 **이름** 두 개를 넣는다.
값은 `.env.local` 과 같은 값을 Vercel 화면에 직접 붙여 넣는다 (파일로 올리지 않는다).

| 이름 | 넣을 값 |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase Publishable key (또는 예전 anon public 키) |

- 환경: Production · Preview 둘 다 체크.
- `NEXT_PUBLIC_` 값은 **빌드할 때** 화면 코드에 들어간다. 값을 넣거나 바꾼 뒤에는 **Redeploy** 를 한 번 해야 반영된다.
- 이 키는 브라우저에 보이는 공개용 키다. 지키는 일은 Supabase 보안 규칙(RLS)이 한다: 한마디는 읽기·쓰기만 되고 고치기·지우기는 막혀 있다. 댓글 고치기·지우기는 그 댓글을 단 브라우저의 비밀 표가 맞을 때만 Supabase 함수가 해 준다.
- 값이 비어 있으면 화면은 멈추지 않고 "앗, 잠시 후 다시 시도해 주세요 🙏" 알림만 뜬다. 배포 후 이 알림이 보이면 환경 변수부터 확인.

배포 후 확인: 배포 주소에서 한마디 남기기 → 새로고침 → 글이 남아 있는지.
