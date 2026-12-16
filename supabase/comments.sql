-- 우리집 한마디 보드: 댓글 (SPEC.md 5-3)
-- Supabase 대시보드 > SQL Editor > New query 에 전체를 붙여 넣고 [Run] 한 번.
-- 여러 번 실행해도 괜찮다 (이미 있으면 건너뛰거나 새로 덮어쓴다).
--
-- 고치기·지우기는 "그 댓글을 쓴 브라우저" 만 할 수 있다.
--   - 댓글을 달 때 브라우저가 무작위 비밀 표(64자)를 만들어 자기 저장소에 보관한다.
--   - 여기에는 그 비밀 표의 SHA-256 해시(owner_hash)만 저장한다. 해시에서 비밀 표를 되돌릴 수는 없다.
--   - 브라우저는 owner_hash 칸을 읽을 수 없고, 쓰기·고치기·지우기는 아래 함수로만 할 수 있다.
-- posts.id 가 uuid 인 표 기준이다 (지금 Supabase 의 posts 표).

create table if not exists public.comments (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts (id) on delete cascade,
  name       text not null check (char_length(btrim(name)) between 1 and 20),
  message    text not null check (char_length(btrim(message)) between 1 and 100),
  owner_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

-- 한마디마다 오래된 댓글부터 읽으니 (post_id, 시각) 에 색인
create index if not exists comments_post_id_created_at_idx on public.comments (post_id, created_at);

-- 보안 규칙(RLS): 누구나 읽기만. 직접 쓰기·고치기·지우기는 막힘 (정책을 안 만들면 막힌다)
alter table public.comments enable row level security;

drop policy if exists "누구나 읽기" on public.comments;
create policy "누구나 읽기" on public.comments
  for select to anon, authenticated using (true);

-- 브라우저(anon)는 owner_hash 를 뺀 칸만 읽을 수 있다
revoke all on public.comments from anon, authenticated;
grant select (id, post_id, name, message, created_at, updated_at) on public.comments to anon, authenticated;

-- 댓글 달기: 비밀 표의 해시를 함께 저장하고, 저장된 댓글 한 줄을 돌려준다
create or replace function public.add_comment(p_post_id uuid, p_name text, p_message text, p_token text)
returns table (id uuid, post_id uuid, name text, message text, created_at timestamptz, updated_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if p_token is null or char_length(p_token) < 32 then
    raise exception '비밀 표가 너무 짧아요' using errcode = '22023';
  end if;
  return query
    insert into public.comments as c (post_id, name, message, owner_hash)
    values (p_post_id, btrim(p_name), btrim(p_message), encode(sha256(convert_to(p_token, 'UTF8')), 'hex'))
    returning c.id, c.post_id, c.name, c.message, c.created_at, c.updated_at;
end;
$$;

-- 댓글 고치기: 비밀 표가 맞을 때만. 맞지 않으면 아무것도 돌려주지 않는다 (빈 결과)
create or replace function public.update_comment(p_id uuid, p_token text, p_message text)
returns table (id uuid, post_id uuid, name text, message text, created_at timestamptz, updated_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  return query
    update public.comments as c
       set message = btrim(p_message), updated_at = now()
     where c.id = p_id
       and c.owner_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex')
    returning c.id, c.post_id, c.name, c.message, c.created_at, c.updated_at;
end;
$$;

-- 댓글 지우기: 비밀 표가 맞을 때만. 지웠으면 true
create or replace function public.delete_comment(p_id uuid, p_token text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  removed integer;
begin
  delete from public.comments as c
   where c.id = p_id
     and c.owner_hash = encode(sha256(convert_to(coalesce(p_token, ''), 'UTF8')), 'hex');
  get diagnostics removed = row_count;
  return removed > 0;
end;
$$;

-- 함수는 브라우저(anon)와 로그인 사용자만 부를 수 있게
revoke all on function public.add_comment(uuid, text, text, text) from public;
revoke all on function public.update_comment(uuid, text, text) from public;
revoke all on function public.delete_comment(uuid, text) from public;
grant execute on function public.add_comment(uuid, text, text, text) to anon, authenticated;
grant execute on function public.update_comment(uuid, text, text) to anon, authenticated;
grant execute on function public.delete_comment(uuid, text) to anon, authenticated;
