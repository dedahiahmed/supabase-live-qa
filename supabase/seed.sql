-- Demo data, loaded by `npx supabase db reset` (local only).

-- The speaker signs in with a magic link: open http://127.0.0.1:54324 to read the email.
insert into auth.users (
  instance_id, id, aud, role, email, email_confirmed_at, is_anonymous,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  encrypted_password, confirmation_token, recovery_token, email_change_token_new, email_change
) values (
  '00000000-0000-0000-0000-000000000000', '00000000-0000-4000-8000-000000000001',
  'authenticated', 'authenticated', 'speaker@example.com', now(), false,
  '{"provider": "email", "providers": ["email"]}', '{}', now(), now(),
  '', '', '', '', ''
);

insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values (
  '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000001',
  '{"sub": "00000000-0000-4000-8000-000000000001", "email": "speaker@example.com", "email_verified": true}',
  'email', now(), now(), now()
);

-- 15 anonymous people from the audience.
insert into auth.users (
  instance_id, id, aud, role, is_anonymous, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change
)
select '00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated',
  true, '{}', '{}', now(), now(), '', '', '', ''
from generate_series(1, 15);

create temporary table audience as
  select id, row_number() over (order by id) as n from auth.users where is_anonymous;

-- Profiles are created by the trigger. Give some of them a name.
update public.profiles set display_name = 'Speaker' where id = '00000000-0000-4000-8000-000000000001';
update public.profiles p set display_name = names.name
from audience a, (values (1, 'Aïcha'), (2, 'Mohamed'), (3, 'Fatimetou'), (4, 'Sidi')) as names (n, name)
where p.id = a.id and a.n = names.n;

insert into public.sessions (code, title, owner_id)
values ('SUPA26', 'Supabase Builder Nouakchott', '00000000-0000-4000-8000-000000000001');

-- Questions, each with a number of votes from the audience.
create temporary table demo_questions (author_n int, body text, votes int);
insert into demo_questions values
  (1, 'Supabase est-il gratuit pour un projet étudiant ?', 12),
  (2, 'Comment protéger mes données si la clé est visible dans le navigateur ?', 9),
  (3, 'هل يمكن استعمال Supabase مع Flutter؟', 7),
  (4, 'Peut-on héberger Supabase sur notre propre serveur ?', 4),
  (5, 'ما الفرق بين Supabase و Firebase؟', 2);

insert into public.questions (session_id, author_id, body)
select s.id, a.id, q.body
from demo_questions q
join audience a on a.n = q.author_n
cross join public.sessions s
where s.code = 'SUPA26';

insert into public.question_votes (question_id, user_id)
select qu.id, a.id
from demo_questions q
join public.questions qu on qu.body = q.body
join audience a on a.n <= q.votes;

-- A poll with a few votes already in.
with poll as (
  insert into public.polls (session_id, question)
  select id, 'Avez-vous déjà construit un backend ?' from public.sessions where code = 'SUPA26'
  returning id
)
insert into public.poll_options (poll_id, label, position)
select poll.id, o.label, o.position
from poll, (values ('Jamais', 1), ('Un peu', 2), ('Oui, souvent', 3)) as o (label, position);

insert into public.poll_votes (poll_id, option_id, user_id)
select o.poll_id, o.id, a.id
from audience a
join public.poll_options o
  on o.position = case when a.n <= 5 then 1 when a.n <= 12 then 2 else 3 end;
