-- posts 표에 길이 제한(SPEC.md 2번)을 다시 건다.
-- 이미 만든 표에 제한이 빠져 있을 때 SQL Editor 에서 한 번 실행한다. 여러 번 실행해도 괜찮다.

-- 1) 제한에 맞지 않는 글을 지운다 (공백만 있는 이름·한마디, 너무 긴 글).
--    이런 글이 남아 있으면 2) 에서 제한을 걸 수 없다.
--    지우기 전에 어떤 글인지 보려면 아래 select 만 먼저 실행해 본다.
-- select * from public.posts
--   where char_length(btrim(name)) not between 1 and 20
--      or char_length(btrim(message)) not between 1 and 200;
delete from public.posts
  where char_length(btrim(name)) not between 1 and 20
     or char_length(btrim(message)) not between 1 and 200;

-- 2) 길이 제한을 건다 (공백을 뺀 이름 1~20자, 한마디 1~200자).
alter table public.posts drop constraint if exists posts_name_check;
alter table public.posts drop constraint if exists posts_message_check;
alter table public.posts
  add constraint posts_name_check check (char_length(btrim(name)) between 1 and 20),
  add constraint posts_message_check check (char_length(btrim(message)) between 1 and 200);
