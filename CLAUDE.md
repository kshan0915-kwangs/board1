# 우리집 한마디 보드 — 작업 규칙

## 말투
- 설명은 **한국어로 쉽게** 한다. 어려운 용어는 한 줄로 풀어 쓴다.

## 비밀 값(열쇠)
- Supabase URL·publishable key·secret(service role) key 같은 **열쇠 값은 어떤 파일에도 직접 적지 않는다.**
  (CLAUDE.md, SPEC.md, 코드, 커밋 메시지, 대화 답변 모두 포함)
- 값은 `.env.local` 에만 두고, 코드에서는 `process.env.NEXT_PUBLIC_SUPABASE_URL`,
  `process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` 처럼 **이름으로만** 부른다.
- 예시가 필요하면 `여기에_값_넣기` 같은 가짜 값을 쓴다.
- service role key 는 이 프로젝트에서 쓰지 않는다.

## 올리지 않을 파일
- `.env.local` 은 **git 에 올리지 않는다.** `.gitignore` 에 반드시 넣는다.
- Vercel 에는 파일이 아니라 Vercel 화면의 환경 변수 설정으로 값을 넣는다.

## 진행 방식
- 단계는 사용자가 하나씩 넘긴다. 지금 단계가 끝나면 멈추고 다음 지시를 기다린다.
- 기능 범위는 `SPEC.md` 를 기준으로 한다. 제외 목록에 있는 것은 만들지 않는다.
