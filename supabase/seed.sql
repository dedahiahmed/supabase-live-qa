-- Demo data, loaded by `npx supabase db reset` (local only).
insert into public.sessions (code, title)
values ('SUPA26', 'Supabase Builder Nouakchott');

insert into public.questions (session_id, body, votes_count)
select s.id, q.body, q.votes
from public.sessions s,
  (values
    ('Supabase est-il gratuit pour un projet étudiant ?', 12),
    ('Comment protéger mes données si la clé est visible dans le navigateur ?', 9),
    ('هل يمكن استعمال Supabase مع Flutter؟', 7),
    ('Peut-on héberger Supabase sur notre propre serveur ?', 4),
    ('ما الفرق بين Supabase و Firebase؟', 2)
  ) as q (body, votes)
where s.code = 'SUPA26';

with poll as (
  insert into public.polls (session_id, question)
  select id, 'Avez-vous déjà construit un backend ?' from public.sessions where code = 'SUPA26'
  returning id
)
insert into public.poll_options (poll_id, label, position)
select poll.id, o.label, o.position
from poll, (values ('Jamais', 1), ('Un peu', 2), ('Oui, souvent', 3)) as o (label, position);
