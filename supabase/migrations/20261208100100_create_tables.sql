-- A session is one talk. The audience joins it with a short code, e.g. SUPA26.
create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{4,8}$'),
  title text not null check (char_length(title) between 3 and 120),
  created_at timestamptz not null default now()
);

create table public.questions (
  id bigint generated always as identity primary key,
  session_id uuid not null references public.sessions (id) on delete cascade,
  body text not null check (char_length(body) between 3 and 280),
  status text not null default 'open' check (status in ('open', 'answered')),
  votes_count int not null default 0,
  created_at timestamptz not null default now()
);

create table public.polls (
  id bigint generated always as identity primary key,
  session_id uuid not null references public.sessions (id) on delete cascade,
  question text not null check (char_length(question) between 3 and 200),
  is_open boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.poll_options (
  id bigint generated always as identity primary key,
  poll_id bigint not null references public.polls (id) on delete cascade,
  label text not null check (char_length(label) between 1 and 80),
  position int not null default 0,
  votes_count int not null default 0,
  unique (id, poll_id)
);

create index on public.questions (session_id);
create index on public.polls (session_id);
create index on public.poll_options (poll_id);

-- The API only sees what you GRANT: everyone can read,
-- and can only fill these two columns when asking a question.
grant select on public.sessions, public.questions, public.polls, public.poll_options
  to anon, authenticated;
grant insert (session_id, body) on public.questions to anon, authenticated;
