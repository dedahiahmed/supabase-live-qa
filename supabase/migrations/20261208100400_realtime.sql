-- Realtime: send every change of these tables to the connected browsers.
-- RLS still applies: each person only receives the rows they are allowed to read.
alter publication supabase_realtime add table public.questions, public.polls, public.poll_options;
