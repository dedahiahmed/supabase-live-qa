-- From now on, questions arrive only through the "ask" Edge Function,
-- which checks politeness and spam before saving.
drop policy "Users ask as themselves" on public.questions;
revoke insert on public.questions from authenticated;

-- The function uses the secret key (role service_role).
-- Like every role, it only gets what we GRANT.
grant select, insert on public.questions to service_role;
