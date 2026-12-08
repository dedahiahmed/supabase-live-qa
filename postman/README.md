# Postman : toutes les tables, sans écrire d’API

Supabase crée l’API de chaque table tout seul. Cette collection le montre : aucune route n’a été codée.

## Importer

1. Postman → **Import** → glissez les trois fichiers de ce dossier :
   `live-qa.postman_collection.json`, `local.postman_environment.json`, `production.postman_environment.json`.
2. En haut à droite, choisissez l’environnement **Live Q&A · Local** (ou **Production**).
3. Pour la production, la variable `supabaseKey` contient déjà la *Publishable key*
   (la même que dans l’app : elle est publique). Toujours choisir un environnement « Live Q&A » avant d’envoyer.

## Les dossiers

| Dossier | Ce qu’il montre |
| --- | --- |
| 1 · Ma nouvelle table (books) | Créez la table avec [`books.sql`](books.sql) dans Studio → SQL Editor : son API existe déjà. Lire, ajouter, chercher, modifier, supprimer. |
| 2 · Lire l’app (sans compte) | Les sessions, les questions avec leur auteur, les sondages avec leurs réponses. |
| 3 · Se connecter | Connexion du speaker (mot de passe) ou connexion anonyme. Le jeton est gardé pour la suite. |
| 4 · Agir (connecté) | Changer son nom, poser une question (Edge Function), voter. **Écrit pour de vrai** dans la session choisie. |
| 5 · La sécurité dit non | Chaque requête se connecte comme un nouveau visiteur et tente une attaque : la base refuse. |

## La table de la démo

```sql
create table books (
  id bigint generated always as identity primary key,
  title text not null,
  description text
);

grant select, insert, update, delete on books to anon, authenticated;
```

Sans règles RLS, pour garder la démo simple : n’importe qui avec la clé publique peut lire et écrire dans `books`.
Créez-la en **local**, pas sur la base de production.

## En ligne de commande

```bash
npx newman run postman/live-qa.postman_collection.json -e postman/local.postman_environment.json
```
