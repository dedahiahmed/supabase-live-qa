# Script des démos

Deux moments de démo :

1. **Studio + Postman** (0:18 → 0:23), pendant la théorie : une table, et son API existe déjà.
2. **Le live** (0:35 → 1:20) : l’app construite en 8 étapes, de zéro jusqu’en ligne.

Pour chaque étape : **Taper** (les seules lignes à taper), **Dire**, **Résultat** (ce que le public doit voir), **Si ça casse**.

Règle d’or : ne tapez que les lignes « Taper ». Le reste arrive avec `scripts/demo.sh <étape>`, qui saute au tag git et remet la base au bon état. Vous montrez le fichier et vous l’expliquez.

---

## L’installation

**Le dossier de scène.** Une copie à part, pour que `main` (et ce dossier `talk/`) ne bougent jamais :

```bash
cd ~/Desktop/supabase-live-qa
git worktree add ../qa-stage 01-setup
cd ../qa-stage && npm install && cp ../supabase-live-qa/.env.local .
npx supabase link --project-ref tmwtzrvsafritjaxbevn   # pour l'étape 08
```

**VS Code** ouvert sur `qa-stage`, zoom `Cmd +` deux fois, thème sombre. Trois terminaux intégrés, police 20 :

| Terminal | Commande | Rôle |
| --- | --- | --- |
| T1 « supabase » | `npx supabase start` | Les commandes de la démo |
| T2 « functions » | `npx supabase functions serve` | Les Edge Functions, **à laisser tourner tout le talk** |
| T3 « app » | `npm run dev` | L’app sur <http://localhost:3000> |

**Chrome, dans cet ordre** (partagez la fenêtre Chrome dans Meet, pas tout l’écran) :

1. Slides : <https://supabase-live-qa.vercel.app/slides> (vue présentateur `p` sur votre écran)
2. Prod · écran de la session : `https://supabase-live-qa.vercel.app/s/WCECUV/screen`
3. Studio local : <http://127.0.0.1:54323>
4. Local · téléphone : <http://localhost:3000/s/SUPA26> (DevTools → mode appareil iPhone)
5. Local · écran : <http://localhost:3000/s/SUPA26/screen>
6. Local · speaker : <http://localhost:3000/speaker>
7. Mailpit (boîte mail locale) : <http://127.0.0.1:54324>

**Postman** ouvert, collection « Live Q&A · Supabase » et environnement « Live Q&A · Local » sélectionné.

**Votre téléphone** : connecté comme speaker sur la prod, salle `/s/WCECUV` ouverte. C’est de là que vous lancez les sondages et marquez les questions « Répondu ».

**Après chaque `scripts/demo.sh`, rechargez les onglets locaux** (la base vient d’être recréée).

---

## Démo Studio + Postman · 0:18 → 0:23 (5 min)

État : `qa-stage` sur le tag 01 (la base locale est vide).

**1. Studio (onglet 3) → SQL Editor → New query.** Coller le contenu de `postman/books.sql` :

```sql
create table books (
  id bigint generated always as identity primary key,
  title text not null,
  description text
);

grant select, insert, update, delete on books to anon, authenticated;
```

**Taper** : `Run`.
**Dire** : « Une table de livres : un titre, une description. Et une ligne pour l’ouvrir à l’API. »

**2. Table Editor → `books` → Insert → Insert row.** Ajouter deux livres : « Le Petit Prince » et « ألف ليلة وليلة ».
**Dire** : « Comme dans un tableur. »

**3. Postman → dossier « 1 · Ma nouvelle table (books) » → « Lire tous les livres » → Send.**
**Résultat** : le JSON avec les deux livres.
**Dire** : « Je n’ai écrit aucune ligne d’API. La table existe, donc l’API existe. »

**4. « Ajouter un livre » → Send** (le corps contient « Le Petit Prince » ; changez le titre si vous voulez). Retour dans Studio, bouton de rafraîchissement.
**Résultat** : le nouveau livre apparaît dans le tableau.

**5. Montrer le badge rouge « RLS disabled » sur `books`.**
**Dire** : « Ce badge rouge veut dire : cette table n’a pas encore de règles. On verra comment la protéger pendant le live. »

**Si ça casse** : 404 dans Postman → vérifier que l’environnement « Live Q&A · Local » est choisi (variable `qaTable` = `books`). `permission denied` → la ligne `grant` n’a pas été lancée.

---

## 01 · Setup · 0:35 → 0:38 (3 min)

Déjà sur le tag 01.

**Dire** : « Je pars d’un projet Next.js vide. Je vous montre les commandes, je les ai lancées avant. »

Montrer, sans les lancer (slide 44) : `npx create-next-app`, `npx supabase init`.

**Taper** (T1) : `npx supabase status`

**Résultat** : la liste des services : API, base, Studio, Mailpit, les clés.
**Dire** : « Tout Supabase tourne sur ce laptop, dans Docker. »

Montrer `.env.local` (« l’URL et la clé publique ») et `lib/supabase/client.ts` (5 lignes).

**Si ça casse** : `npx supabase start` (30 s, les images sont déjà là).

---

## 02 · Database · 0:38 → 0:43 (5 min)

**Taper** (T1) : `scripts/demo.sh 02`

Montrer `supabase/migrations/…_create_tables.sql` : la table `questions` et ses contraintes (« la base refuse une question vide, même si l’app a un bug »), puis les lignes `grant`.

Postman → dossier « 2 · Lire l’app » → « Les questions, avec leur auteur » ne marche pas encore (pas d’auteurs à cette étape) : utilisez plutôt Studio → Table Editor → `questions`.

**Taper** (T1) : `npm run db:types`
**Dire** : « Les types TypeScript sortent de la base : l’éditeur connaît mes tables. »

**Résultat** : onglet local téléphone (rechargé) : la liste des questions ; poser une question, elle apparaît.

**Si ça casse** : `scripts/demo.sh 02` et rechargez.

---

## 03 · Auth · 0:43 → 0:49 (6 min)

**Taper** (T1) : `scripts/demo.sh 03`

Montrer `…_auth_profiles_votes.sql`, en 3 points :

1. Le trigger qui crée un profil pour chaque nouvel utilisateur.
2. `author_id … default auth.uid()` : « l’auteur est rempli par la base. L’app ne peut pas tricher. »
3. `primary key (question_id, user_id)` : « un seul vote par personne, garanti par la base ».

Montrer `lib/use-user.ts` : `signInAnonymously()`.

**Résultat** : onglet téléphone (rechargé) : « Anonyme », voter, répondre au sondage. Studio → Authentication → Users : l’utilisateur anonyme apparaît.

Le lien magique, onglet speaker : `speaker@example.com` → « Recevoir le lien magique » → onglet Mailpit → cliquer le lien → « Mes sessions » → SUPA26 → « Salle » : « vous êtes le speaker ».

**Dire** : « Tout marche… trop bien. Rien ne protège encore les lignes. »

**Si ça casse** : pas d’email dans Mailpit → `scripts/demo.sh 03` et recommencer.

---

## 04 · RLS · 0:49 → 0:56 (7 min) · le moment fort

On reste sur le tag 03.

**Taper** (T1) : `scripts/hack.sh`

**Résultat** : `=> 5 questions deleted.` Rechargez l’onglet téléphone : plus rien.
**Dire** : « Un visiteur. La clé publique. Deux requêtes. Toutes les questions ont disparu. » (3 secondes de silence)

**Taper** (T1) :

```bash
npx supabase db reset
npx supabase migration new rls_live
```

Ouvrir le fichier créé dans `supabase/migrations/` et **taper** :

```sql
alter table questions enable row level security;

create policy "Anyone can read questions"
  on questions for select to anon, authenticated
  using (true);

create policy "Authors delete their questions"
  on questions for delete to authenticated
  using (author_id = (select auth.uid()));
```

**Taper** (T1) :

```bash
npx supabase db reset
scripts/hack.sh
```

**Résultat** : `=> 0 questions deleted.`
**Dire** : « Même clé, même requête. Mais Postgres ajoute la règle à chaque fois : l’attaquant ne voit que ses lignes, et il n’en a aucune. »

**Taper** (T1) : `scripts/demo.sh 04` (votre fichier va dans `git stash`, la version complète arrive), puis `npm run db:test`.

**Résultat** : `All tests successful`.
**Dire** : « Les règles de sécurité sont testées, comme du code. »

**Si ça casse** : le hack affiche encore 5 → `npx supabase db reset`. Rien ne marche → `scripts/demo.sh 04` puis `scripts/hack.sh`.

---

## 05 · Realtime · 0:56 → 1:02 (6 min)

À 0:56, commencez cette étape quoi qu’il arrive.

**Taper** (T1) : `scripts/demo.sh 05`, puis rechargez les onglets.

Montrer `…_realtime.sql` (une ligne) et, dans `lib/use-questions.ts`, le bloc « Realtime ».

Mettre **côte à côte** l’onglet téléphone et l’onglet écran, puis :

1. Téléphone : voter pour « ما الفرق بين Supabase و Firebase؟ ». **Résultat** : le compteur de l’écran passe de 2 à 3.
2. Onglet speaker : « Répondu ✓ » sur la 1re question. **Résultat** : elle quitte l’écran.
3. Téléphone : poser une question. **Résultat** : elle arrive à l’écran.
4. Speaker : « + Nouveau sondage » (« Le temps réel, ça marche ? » / Oui / Non). **Résultat** : il apparaît sur le téléphone ; le téléphone vote, la barre de l’écran bouge.

**Si ça casse** : rechargez les deux onglets.

---

## 06 · Storage · 1:02 → 1:06 (4 min) · à sauter si en retard

À 1:06, si l’étape 07 n’a pas commencé, sautez celle-ci : `scripts/demo.sh 07`.

**Taper** (T1) : `scripts/demo.sh 06`, puis rechargez.

Montrer `…_storage_avatars.sql` (le bucket et la règle « mon dossier ») et `components/profile-bar.tsx` (`upload()`).

**Résultat** : téléphone : « + Ajouter une photo » → `~/Desktop/avatar.jpg` → la photo apparaît. Studio → Storage → `avatars` : le fichier.

---

## 07 · Edge Function · 1:06 → 1:12 (6 min)

**Taper** (T1) : `scripts/demo.sh 07`, puis rechargez.

Montrer `supabase/functions/ask/index.ts` : les 3 contrôles (longueur, politesse, 20 secondes), puis la migration `revoke insert`.

**Résultat** sur le téléphone :

1. « Tu es un idiot » → « Merci de rester poli »
2. Une vraie question → enregistrée.
3. Une autre tout de suite → « Attendez 20 s avant la prochaine question. »

Bonus Postman : dossier « 5 · La sécurité dit non » → « Poser une question sans la fonction » → **403**.

**Si ça casse** : `Function not found` → T2 : `npx supabase functions serve`.

---

## 08 · Deploy · 1:12 → 1:20 (8 min)

À 1:12, commencez cette étape quoi qu’il arrive.

**Taper** (T1) :

```bash
scripts/demo.sh 08
npx supabase db push --remote
npx supabase functions deploy ask
git push origin HEAD:live --force
```

**Résultat** : `db push` répond que la base distante est à jour (« je l’ai appliqué avant ; sur un projet neuf, cette commande crée tout »). Vercel construit la branche `live` (environ 1 minute).

Quand c’est prêt : Vercel → Deployments → la ligne `live` → Visit. **Coller dans le chat** : `<adresse de la preview>/qa`.
**Dire** : « À vous : c’est l’application que vous avez vue naître. »
**Résultat** : les questions arrivent en direct.

**Si ça casse** : le build traîne → collez le lien de la prod (même code) : « voici la version déployée ce matin ».

---

## Démo IA (optionnelle, 1 min, à 0:32)

Seulement si elle a été répétée. Dans votre assistant IA (Claude, Cursor, VS Code…), ajoutez le serveur MCP local : `http://127.0.0.1:54321/mcp`.
Demandez : « Liste les tables de ma base » puis « Combien de livres dans la table books ? ».
**Dire** : « Apprendre Supabase aujourd’hui, c’est aussi apprendre à travailler avec l’IA. »

---

## Les règles de temps

| Heure | Si vous n’êtes pas à… | Alors |
| --- | --- | --- |
| 0:56 | l’étape 05 | `scripts/demo.sh 05` et on continue |
| 1:06 | l’étape 07 | sautez la 06 : `scripts/demo.sh 07` |
| 1:12 | l’étape 08 | `scripts/demo.sh 08` |
| 1:20 | les questions | arrêtez la démo (la marge est de 5 min) |

## Si quelque chose casse

| Problème | Réponse |
| --- | --- |
| Une étape ne marche plus | `scripts/demo.sh <étape>` puis rechargez. 30 secondes. |
| L’app locale affiche « Connexion impossible » | Rechargez la page (l’utilisateur a été effacé par le reset). |
| `next dev` affiche une erreur bizarre | T3 : `Ctrl+C` puis `npm run dev`. |
| Supabase local ne répond plus | `npx supabase stop && npx supabase start` (environ 30 s). |
| Meet coupe | Partage de connexion du téléphone ; le co-organisateur partage le PDF en attendant. |
