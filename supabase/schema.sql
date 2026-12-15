-- 우리집 한마디 보드: posts 표 만들기 (SPEC.md 2번)
-- Supabase 대시보드 > SQL Editor 에 붙여 넣고 [Run] 한 번 누르면 된다.

create table if not exists public.posts (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(btrim(name)) between 1 and 20),
  message    text not null check (char_length(btrim(message)) between 1 and 200),
  created_at timestamptz not null default now()
);

-- 최신순으로 자주 읽으니 시각에 색인
create index if not exists posts_created_at_idx on public.posts (created_at desc);

-- 보안 규칙(RLS): 누구나 읽기·쓰기만. 고치기·지우기는 막힘 (정책을 안 만들면 막힌다)
alter table public.posts enable row level security;

drop policy if exists "누구나 읽기" on public.posts;
create policy "누구나 읽기" on public.posts
  for select to anon, authenticated using (true);

drop policy if exists "누구나 쓰기" on public.posts;
create policy "누구나 쓰기" on public.posts
  for insert to anon, authenticated with check (true);

-- 브라우저(anon)가 이 표를 읽고 쓸 수 있게 권한 주기
grant select, insert on public.posts to anon, authenticated;
