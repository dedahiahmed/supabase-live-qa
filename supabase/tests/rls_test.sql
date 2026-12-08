-- Run with: npx supabase test db
begin;
select plan(14);

-- Two people from the audience (anonymous) and the seeded speaker.
insert into auth.users (id, is_anonymous) values
  ('a0000000-0000-4000-8000-00000000000a', true),
  ('b0000000-0000-4000-8000-00000000000b', true);

insert into public.questions (session_id, author_id, body)
select s.id, q.author_id, q.body
from public.sessions s, (values
  ('a0000000-0000-4000-8000-00000000000a'::uuid, 'Question de A'),
  ('b0000000-0000-4000-8000-00000000000b'::uuid, 'Question de B')) as q (author_id, body)
where s.code = 'SUPA26';

-- Act as A, an anonymous user.
set local role authenticated;
set local request.jwt.claims to '{"sub": "a0000000-0000-4000-8000-00000000000a", "role": "authenticated", "is_anonymous": true}';

select isnt_empty($$ select * from public.questions $$, 'A can read questions');

select is_empty(
  $$ delete from public.questions where body = 'Question de B' returning id $$,
  'A cannot delete the question of B');

select is_empty(
  $$ update public.questions set body = 'piraté' where body = 'Question de B' returning id $$,
  'A cannot edit the question of B');

select throws_ok(
  $$ update public.questions set votes_count = 999 $$,
  '42501', null, 'A cannot change votes_count (no GRANT on that column)');

select throws_ok(
  $$ insert into public.questions (session_id, body) select id, 'En direct' from public.sessions where code = 'SUPA26' $$,
  '42501', null, 'A cannot insert a question directly: only the ask Edge Function can');

select isnt_empty(
  $$ delete from public.questions where body = 'Question de A' returning id $$,
  'A can delete their own question');

select throws_ok(
  $$ insert into public.sessions (code, title) values ('HACK1', 'Session pirate') $$,
  '42501', null, 'An anonymous user cannot create a session');

select throws_ok(
  $$ insert into public.polls (session_id, question) select id, 'Sondage pirate' from public.sessions where code = 'SUPA26' $$,
  '42501', null, 'A cannot create a poll in the speaker''s session');

select lives_ok(
  $$ insert into public.question_votes (question_id) select id from public.questions where body = 'Question de B' $$,
  'A can vote');

select throws_ok(
  $$ insert into public.question_votes (question_id) select id from public.questions where body = 'Question de B' $$,
  '23505', null, 'A cannot vote twice for the same question');

select lives_ok(
  $$ insert into storage.objects (bucket_id, name) values ('avatars', 'a0000000-0000-4000-8000-00000000000a/me.jpg') $$,
  'A can upload into their own avatar folder');

select throws_ok(
  $$ insert into storage.objects (bucket_id, name) values ('avatars', 'b0000000-0000-4000-8000-00000000000b/fake.jpg') $$,
  '42501', null, 'A cannot upload into the folder of B');

-- Act as the speaker (owner of SUPA26).
set local request.jwt.claims to '{"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "is_anonymous": false}';

select isnt_empty(
  $$ update public.questions set status = 'answered' where body = 'Question de B' returning id $$,
  'The speaker can mark any question of the session as answered');

-- Visitors who are not signed in (role anon) can still read, but not write.
reset role;
set local role anon;
select throws_ok(
  $$ insert into public.questions (session_id, body) select id, 'Sans compte' from public.sessions where code = 'SUPA26' $$,
  '42501', null, 'A visitor without an account cannot ask');

select * from finish();
rollback;
