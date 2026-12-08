-- Every user, anonymous or not, gets a public profile.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 40),
  created_at timestamptz not null default now()
);

create function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_profile_for_new_user();

-- auth.uid() is the id of the user who sends the request.
alter table public.sessions
  add column owner_id uuid not null default auth.uid()
  references public.profiles (id) on delete cascade;

alter table public.questions
  add column author_id uuid not null default auth.uid()
  references public.profiles (id) on delete cascade;

-- One vote per person and per question: the primary key guarantees it.
create table public.question_votes (
  question_id bigint references public.questions (id) on delete cascade,
  user_id uuid default auth.uid() references public.profiles (id) on delete cascade,
  primary key (question_id, user_id)
);

-- One vote per person and per poll, for an option of that poll.
create table public.poll_votes (
  poll_id bigint,
  option_id bigint not null,
  user_id uuid default auth.uid() references public.profiles (id) on delete cascade,
  primary key (poll_id, user_id),
  foreign key (option_id, poll_id) references public.poll_options (id, poll_id) on delete cascade
);

create index on public.sessions (owner_id);
create index on public.questions (author_id);
create index on public.question_votes (user_id);
create index on public.poll_votes (user_id);
create index on public.poll_votes (option_id, poll_id);

-- Keep votes_count up to date. "security definer" runs with the table owner's rights.
create function public.count_question_vote()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    update public.questions set votes_count = votes_count + 1 where id = new.question_id;
  else
    update public.questions set votes_count = votes_count - 1 where id = old.question_id;
  end if;
  return null;
end;
$$;

create trigger on_question_vote
  after insert or delete on public.question_votes
  for each row execute function public.count_question_vote();

create function public.count_poll_vote()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    update public.poll_options set votes_count = votes_count + 1 where id = new.option_id;
  else
    update public.poll_options set votes_count = votes_count - 1 where id = old.option_id;
  end if;
  return null;
end;
$$;

create trigger on_poll_vote
  after insert or delete on public.poll_votes
  for each row execute function public.count_poll_vote();

-- What signed-in users may touch. (Which ROWS they may touch comes in step 4.)
grant select on public.profiles to anon, authenticated;
grant update (display_name) on public.profiles to authenticated;

grant insert (code, title) on public.sessions to authenticated;

revoke insert on public.questions from anon;
grant update (body, status), delete on public.questions to authenticated;

grant select, insert (question_id), delete on public.question_votes to authenticated;
grant select, insert (poll_id, option_id) on public.poll_votes to authenticated;

grant insert (session_id, question), update (is_open) on public.polls to authenticated;
grant insert (poll_id, label, position) on public.poll_options to authenticated;
