# Script de la démo live (50 minutes)

De 0:30 à 1:20. Pour chaque étape : ce que vous tapez, ce que vous dites, ce que la salle doit voir, et quoi faire si ça casse.

Règle d’or : **ne tapez que les lignes « ⌨️ »**. Le reste arrive avec `scripts/demo.sh <étape>`, qui saute au tag git et remet la base au bon état. Vous montrez le fichier et vous l’expliquez.

---

## L’installation sur scène

**Le dossier de scène.** Une copie à part, pour que `main` (et ce dossier `talk/`) ne bougent jamais :

```bash
cd ~/Desktop/supabase-live-qa
git worktree add ../qa-stage 01-setup
cd ../qa-stage && npm install && cp ../supabase-live-qa/.env.local .
npx supabase link --project-ref tmwtzrvsafritjaxbevn   # pour l'étape 08
```

**VS Code** ouvert sur `qa-stage`, zoom `Cmd +` deux fois, thème sombre, barre latérale fermée. Trois terminaux intégrés, police 20 :

| Terminal | Commande | Rôle |
| --- | --- | --- |
| T1 « supabase » | `npx supabase start` | Les commandes de la démo |
| T2 « functions » | `npx supabase functions serve` | Les Edge Functions, **à laisser tourner tout le talk** |
| T3 « app » | `npm run dev` | L’app sur <http://localhost:3000> |

**Navigateur (fenêtre projetée), dans cet ordre :**

1. Slides (`talk/slides.html`, touche `p` pour la vue présentateur)
2. **Prod** · écran : `https://supabase-live-qa.vercel.app/s/<CODE>/screen`
3. Local · téléphone : <http://localhost:3000/s/SUPA26> (DevTools → mode appareil iPhone)
4. Local · écran : <http://localhost:3000/s/SUPA26/screen>
5. Local · speaker (fenêtre normale, pas privée) : <http://localhost:3000/speaker>
6. Studio : <http://127.0.0.1:54323>
7. Mailpit (boîte mail locale) : <http://127.0.0.1:54324>

**Votre téléphone :** connecté comme speaker sur la prod (`/speaker`, lien magique fait le matin), ouvert sur la salle `/s/<CODE>`. C’est de là que vous lancez les sondages et marquez les questions « Répondu ».

**Après chaque `scripts/demo.sh`, rechargez les onglets locaux** (la base vient d’être recréée).

---

## 01 · Setup · 0:30 → 0:35 (5 min)

`scripts/demo.sh 01` a été lancé avant le talk.

🗣️ « Je pars d’un projet Next.js vide. Je vous montre les commandes, mais je les ai lancées avant, pour ne pas dépendre du Wi-Fi. »

Montrer, sans les lancer (slide 29 ou terminal) :

```bash
npx create-next-app@latest supabase-live-qa
npm install @supabase/supabase-js @supabase/ssr
npx supabase init
```

⌨️ T1 :

```bash
npx supabase status
```

✅ La liste des services : API, base, Studio, Mailpit, les clés.
🗣️ « Tout Supabase tourne sur ce laptop, dans Docker, sans internet : Postgres, l’Auth, le Storage, le Realtime, les Edge Functions. »

Montrer 3 fichiers, 20 secondes chacun :

- `.env.local` : l’URL et la clé **publique** (« elle finira dans le navigateur, retenez ça »).
- `lib/supabase/client.ts` : le client du navigateur, 5 lignes.
- `proxy.ts` : copié de la doc, il rafraîchit la session à chaque requête.

Onglet Studio : aucune table. Onglet local : la page d’accueil.

🛟 `status` échoue → `npx supabase start` (30 s, les images sont déjà là). Docker mort → montrez les slides des étapes et la prod.

---

## 02 · Database · 0:35 → 0:42 (7 min)

⌨️ T1 : `scripts/demo.sh 02`

Montrer `supabase/migrations/…_create_tables.sql` :

- la table `questions` : « des contraintes `check` : la base refuse une question vide, même si le frontend a un bug » ;
- les 2 lignes `grant` en bas : « une table est privée tant qu’on ne la partage pas ».

Puis `…_private_by_default.sql`, 10 secondes : « le même réglage que les nouveaux projets cloud, pour que le local se comporte comme la prod ».

⌨️ T1, l’API sans écrire d’API :

```bash
source .env.local; URL=$NEXT_PUBLIC_SUPABASE_URL; KEY=$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
curl "$URL/rest/v1/questions?select=body,votes_count&order=votes_count.desc" -H "apikey: $KEY"
```

✅ Le JSON des questions (français et arabe).
🗣️ « Zéro ligne d’API. PostgREST a lu la table et a créé la route. »

⌨️ Essayer de tout effacer :

```bash
curl -X DELETE "$URL/rest/v1/questions?id=gt.0" -H "apikey: $KEY"
```

✅ `permission denied for table questions`.
🗣️ « Première couche de sécurité : GRANT. Le visiteur peut lire et poser une question, rien d’autre. »

Montrer ensuite :

- Studio → Table editor → `questions` : les données de démo.
- `npm run db:types` puis `lib/database.types.ts` : « les types TypeScript sortent de la base ». Dans `lib/use-questions.ts`, taper `.from("` montre l’autocomplétion des tables.
- Onglet local téléphone : la liste ; poser une question, elle apparaît. Onglet écran : le QR code et le top 5.

🛟 Quoi qu’il arrive : `scripts/demo.sh 02` et rechargez.

---

## 03 · Auth · 0:42 → 0:48 (6 min)

⌨️ T1 : `scripts/demo.sh 03`

Montrer `supabase/migrations/…_auth_profiles_votes.sql`, en 4 points :

1. `profiles` + le trigger `on_auth_user_created` : « chaque nouvel utilisateur reçoit un profil, automatiquement ».
2. `author_id … default auth.uid()` : « l’auteur est rempli par la base, avec l’identité du jeton. L’utilisateur ne peut pas le choisir : il n’a pas de GRANT sur cette colonne. »
3. `primary key (question_id, user_id)` : « un seul vote par personne, garanti par la base ».
4. Les triggers qui comptent les votes.

Montrer `lib/use-user.ts` : `getUser()`, sinon `signInAnonymously()`.

✅ Onglet téléphone (rechargé) : « Anonyme », votez ▲, répondez au sondage. Studio → Authentication → Users : l’utilisateur anonyme apparaît.

Le lien magique, onglet speaker :

1. Saisir `speaker@example.com` → « Recevoir le lien magique ».
2. Onglet Mailpit : l’email est là → cliquer le lien.
3. ✅ « Mes sessions » → SUPA26 → « Salle » : « vous êtes le speaker », avec les boutons Répondu ✓ / Supprimer et « + Nouveau sondage ».

Montrer `app/auth/callback/route.ts` : le code du lien est échangé contre une session, côté serveur.

🗣️ « Tout marche… trop bien. Les boutons sont cachés aux autres, mais l’API, elle, n’a rien de caché. Personne ne protège encore les lignes. »

🛟 Pas d’email dans Mailpit → vérifier l’adresse ; sinon `scripts/demo.sh 03` et recommencer.

---

## 04 · RLS · 0:48 → 0:55 (7 min) · le moment fort

On reste sur le tag 03.

⌨️ T1 :

```bash
scripts/hack.sh
```

✅ `=> 5 questions deleted.` Rechargez l’onglet téléphone : plus rien.
🗣️ « Un visiteur. La clé publique. Deux requêtes. Toutes les questions de toutes les sessions ont disparu. » *(laisser 3 secondes de silence)*

⌨️ On répare, en vrai, à la main :

```bash
npx supabase db reset
npx supabase migration new rls_live
```

Ouvrir le fichier créé dans `supabase/migrations/` et taper :

```sql
alter table questions enable row level security;

create policy "Anyone can read questions"
  on questions for select to anon, authenticated
  using (true);

create policy "Authors delete their questions"
  on questions for delete to authenticated
  using (author_id = (select auth.uid()));
```

⌨️ T1 :

```bash
npx supabase db reset
scripts/hack.sh
```

✅ `=> 0 questions deleted.` *(applaudissements, en général)*
🗣️ « Même clé, même requête. Mais maintenant Postgres ajoute la règle à chaque requête : l’attaquant ne voit que ses lignes à lui, et il n’en a aucune. »

⌨️ T1, la version complète :

```bash
scripts/demo.sh 04
```

(Votre fichier tapé est rangé dans `git stash`, la version complète arrive.)

Montrer `…_row_level_security.sql` en 30 secondes : chaque table a sa règle ; seuls les vrais comptes (non anonymes, `is_anonymous`) créent une session ; seul le speaker modère et lance les sondages.

⌨️ T1 :

```bash
npm run db:test
```

✅ `All tests successful`.
🗣️ « Les règles de sécurité sont testées, comme du code. »

🛟 Le hack affiche encore 5 → la migration n’a pas été appliquée : `npx supabase db reset`. Rien ne marche → `scripts/demo.sh 04`, puis `scripts/hack.sh` pour montrer le 0.

---

## 05 · Realtime · 0:55 → 1:02 (7 min)

⏰ À 0:55, commencez cette étape quoi qu’il arrive.

⌨️ T1 : `scripts/demo.sh 05`, puis rechargez les onglets.

Montrer `…_realtime.sql` : une ligne, `alter publication … add table`. 🗣️ « La RLS s’applique aussi au temps réel : chacun ne reçoit que ce qu’il a le droit de lire. »

Montrer `lib/use-questions.ts`, le bloc « Realtime » : trois cas, INSERT (on va chercher le nom de l’auteur), UPDATE (on remplace la ligne), DELETE (on l’enlève).

Mettre **côte à côte** l’onglet téléphone et l’onglet écran (deux fenêtres). Puis :

1. Téléphone : votez ▲ pour « ما الفرق بين Supabase و Firebase؟ ». ✅ Le compteur de l’écran passe de 2 à 3, sans recharger.
2. Onglet speaker (salle SUPA26) : « Répondu ✓ » sur la 1re question. ✅ Elle quitte l’écran en direct.
3. Téléphone : posez une question. ✅ Elle arrive en 5e position à l’écran.
4. Speaker : « + Nouveau sondage », par exemple « Le temps réel, ça marche ? » / Oui / Non. ✅ Le sondage apparaît sur le téléphone sans recharger ; le téléphone vote, la barre de l’écran bouge.

Montrer dans `app/s/[code]/screen/page.tsx` le commentaire de `LivePoll` : « seul l’écran écoute chaque vote : un vote = un message, pas un par téléphone. Le plan gratuit, c’est 100 messages par seconde. »

🛟 Rien ne bouge → rechargez les deux onglets (le jeton a changé après le reset).

---

## 06 · Storage · 1:02 → 1:07 (5 min) · à sauter si en retard

⏰ À 1:07, si l’étape 07 n’a pas commencé, sautez celle-ci : `scripts/demo.sh 07`.

⌨️ T1 : `scripts/demo.sh 06`, puis rechargez.

Montrer `…_storage_avatars.sql` : le bucket (images, 1 Mo max), la règle « mon dossier » (`storage.foldername(name)[1] = auth.uid()`), et le `check` sur `avatar_path`.

Montrer `components/profile-bar.tsx`, `uploadPhoto` : `upload()` dans `avatars/<user id>/…`, puis on enregistre le chemin. Et `lib/resize-image.ts` : « la photo du téléphone fait 4 Mo ; on l’envoie en 256 px, environ 10 Ko. Important sur le Wi-Fi d’une salle. »

✅ Téléphone : « + Ajouter une photo » → choisir `~/Desktop/avatar.jpg` (préparé) → la photo apparaît. Studio → Storage → `avatars` : le fichier, dans le dossier de l’utilisateur.

🛟 Le sélecteur de fichier ne s’ouvre pas en mode appareil → passez en vue normale et réessayez.

---

## 07 · Edge Function · 1:07 → 1:13 (6 min)

⌨️ T1 : `scripts/demo.sh 07`, puis rechargez.

Montrer `supabase/functions/ask/index.ts`, de haut en bas :

- `withSupabase({ auth: "user" })` : « seuls les utilisateurs connectés peuvent l’appeler » ;
- les 3 contrôles : longueur, politesse (mots entiers, en français, arabe, anglais), anti-spam (20 secondes) ;
- `ctx.supabaseAdmin` : « la clé secrète, côté serveur ; elle ne quitte jamais Supabase ».

Montrer `…_ask_through_edge_function.sql` : `revoke insert`. 🗣️ « Les utilisateurs ne peuvent plus écrire de question eux-mêmes. La fonction est la seule porte d’entrée. »

Montrer `components/ask-form.tsx` : `supabase.functions.invoke("ask", …)`.

✅ Téléphone :

1. « Tu es un idiot » → « Merci de rester poli 🙏 »
2. Une vraie question → enregistrée, elle apparaît.
3. Une autre tout de suite → « Attendez 20 s avant la prochaine question. »

Le terminal T2 montre les appels de la fonction.

🛟 `Function not found` → T2 : `npx supabase functions serve`.

---

## 08 · Deploy · 1:13 → 1:20 (7 min)

⏰ À 1:13, commencez cette étape quoi qu’il arrive.

⌨️ T1 :

```bash
scripts/demo.sh 08
npx supabase db push --remote
npx supabase functions deploy ask
git push origin HEAD:live --force
```

✅ `db push` répond que la base distante est à jour. 🗣️ « Je l’ai appliqué ce matin ; sur un projet neuf, cette commande crée toutes les tables, les règles et le bucket. »
✅ `functions deploy` : la fonction est déployée.
✅ Le dashboard Vercel construit la branche `live` (environ 1 minute).

Pendant le build : montrer les 2 variables d’environnement dans Vercel (« les deux sont publiques ; la sécurité est dans la base »).

Quand c’est prêt : Vercel → *Deployments* → la ligne de la branche `live` → *Visit*, puis ajouter `/s/<CODE>/screen` à l’adresse → le QR code à l’écran.
🗣️ « À vous. Scannez : c’est l’application que vous avez vue naître il y a 45 minutes. »
✅ Les questions du public arrivent en direct.

🛟 Le build traîne ou échoue → ouvrez la prod (même code, déployé le matin) : « voici la version déployée ce matin, c’est exactement ce code ». Pas d’internet → slide 36, et l’URL de prod sur la slide des ressources.

---

## Les règles de temps

| Heure | Si vous n’êtes pas à… | Alors |
| --- | --- | --- |
| 0:55 | l’étape 05 | `scripts/demo.sh 05` et on continue |
| 1:07 | l’étape 07 | sautez la 06 : `scripts/demo.sh 07` |
| 1:13 | l’étape 08 | `scripts/demo.sh 08` |
| 1:20 | les questions | arrêtez la démo, passez aux questions (la marge est de 5 min) |

## Si quelque chose casse

| Problème | Réponse |
| --- | --- |
| Une étape ne marche plus | `scripts/demo.sh <étape>` puis rechargez. 30 secondes. |
| L’app locale affiche « Connexion impossible » | Rechargez la page (l’utilisateur a été effacé par le reset). |
| `next dev` affiche une erreur bizarre | T3 : `Ctrl+C` puis `npm run dev`. |
| Docker ou Supabase local ne répond plus | `npx supabase stop && npx supabase start` (≈ 30 s) ; sinon, continuez sur les slides des étapes. |
| Plus d’internet | Le live est 100 % local jusqu’à l’étape 08. Sondages à main levée. |
| Le laptop lâche | PDF des slides sur clé USB et téléphone, et la vidéo de la répétition. |
