-- Row Level Security: Postgres checks every row, on every request.
-- Once it is on, nothing is allowed until a policy allows it.
alter table public.sessions enable row level security;
alter table public.questions enable row level security;
alter table public.question_votes enable row level security;
alter table public.polls enable row level security;
alter table public.poll_options enable row level security;
alter table public.poll_votes enable row level security;
alter table public.profiles enable row level security;

-- Questions: everyone reads, you write as yourself, you change only your own.
create policy "Anyone can read questions"
  on public.questions for select to anon, authenticated
  using (true);

create policy "Users ask as themselves"
  on public.questions for insert to authenticated
  with check (author_id = (select auth.uid()));

create policy "Authors edit their questions"
  on public.questions for update to authenticated
  using (author_id = (select auth.uid()));

create policy "Authors delete their questions"
  on public.questions for delete to authenticated
  using (author_id = (select auth.uid()));

-- The speaker (owner of the session) moderates every question of the session.
create policy "Speaker moderates questions"
  on public.questions for update to authenticated
  using (session_id in (select id from public.sessions where owner_id = (select auth.uid())));

create policy "Speaker deletes questions"
  on public.questions for delete to authenticated
  using (session_id in (select id from public.sessions where owner_id = (select auth.uid())));

-- Sessions: everyone reads, only real (not anonymous) users create one.
create policy "Anyone can read sessions"
  on public.sessions for select to anon, authenticated
  using (true);

create policy "Speakers create sessions"
  on public.sessions for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and (select (auth.jwt() ->> 'is_anonymous')::boolean) is false
  );

-- Polls: everyone reads, only the speaker creates and closes them.
create policy "Anyone can read polls"
  on public.polls for select to anon, authenticated
  using (true);

create policy "Speaker creates polls"
  on public.polls for insert to authenticated
  with check (session_id in (select id from public.sessions where owner_id = (select auth.uid())));

create policy "Speaker closes polls"
  on public.polls for update to authenticated
  using (session_id in (select id from public.sessions where owner_id = (select auth.uid())));

create policy "Anyone can read poll options"
  on public.poll_options for select to anon, authenticated
  using (true);

create policy "Speaker adds poll options"
  on public.poll_options for insert to authenticated
  with check (
    poll_id in (
      select polls.id from public.polls
      join public.sessions on sessions.id = polls.session_id
      where sessions.owner_id = (select auth.uid())
    )
  );

-- Votes: you only see and change your own, and only in open polls.
create policy "Users see their votes"
  on public.question_votes for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Users vote as themselves"
  on public.question_votes for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "Users remove their vote"
  on public.question_votes for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "Users see their poll votes"
  on public.poll_votes for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Users vote in open polls"
  on public.poll_votes for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and poll_id in (select id from public.polls where is_open)
  );

-- Profiles: everyone reads names, you edit only yours.
create policy "Anyone can read profiles"
  on public.profiles for select to anon, authenticated
  using (true);

create policy "Users edit their profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()));
