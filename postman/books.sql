-- La table de la démo : à coller dans Supabase Studio → SQL Editor → Run.
create table books (
  id bigint generated always as identity primary key,
  title text not null,
  description text
);

-- On ouvre la table à l'API. (Pour la démo, sans règles : on sécurise à l'étape 4.)
grant select, insert, update, delete on books to anon, authenticated;
