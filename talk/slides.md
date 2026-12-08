---
marp: true
lang: fr
title: De zéro à un backend en 90 minutes · Comprendre Supabase
description: Supabase Builder Nouakchott
theme: default
class: invert
paginate: true
size: 16:9
style: |
  :root { --green: #3ecf8e; --muted: #a1a1aa; }
  section {
    background: #0b0b0c;
    color: #f4f4f5;
    font-family: Inter, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-size: 33px;
    padding: 56px 72px;
  }
  section::after { color: #52525b; font-size: 18px; }
  h1 { color: #fff; font-size: 62px; line-height: 1.1; margin-bottom: 16px; }
  h2 { color: var(--green); font-size: 48px; margin-bottom: 20px; }
  h3 { color: var(--muted); font-size: 28px; font-weight: 500; }
  strong { color: var(--green); }
  em { color: #fbbf24; font-style: normal; }
  a { color: var(--green); }
  code { background: #18181b; color: #e4e4e7; border-radius: 6px; padding: 2px 8px; }
  pre { background: #18181b !important; border-radius: 16px; font-size: 25px; line-height: 1.45; }
  pre code { background: transparent; padding: 0; }
  blockquote { border-left: 6px solid var(--green); color: #e4e4e7; padding-left: 24px; }
  table { font-size: 25px; border-collapse: collapse; }
  th { background: #18181b; color: var(--green); border: 1px solid #27272a; }
  td { background: #111113; border: 1px solid #27272a; }
  ul, ol { line-height: 1.5; }
  img[alt~="center"] { display: block; margin: 0 auto; }
  section.lead { justify-content: center; }
  section.part { justify-content: center; background: radial-gradient(circle at 80% 20%, #12382a 0%, #0b0b0c 55%); }
  section.part h1 { font-size: 80px; }
  section.step h2::before { content: "LIVE · "; color: #fbbf24; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
  .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
  .card { background: #18181b; border: 1px solid #27272a; border-radius: 18px; padding: 18px 22px; }
  .card b { color: var(--green); display: block; font-size: 28px; }
  .card span { color: var(--muted); font-size: 22px; }
  .small { font-size: 24px; color: var(--muted); }
  .big { font-size: 44px; font-weight: 700; line-height: 1.25; }
---

<!-- _class: lead invert -->
<!-- _paginate: false -->

# De zéro à un backend en 90 minutes

## Comprendre Supabase

### Supabase Builder · Nouakchott · @dedahiahmed

<!--
⏱ 0:00 → 0:01

Bonjour à tous, merci d'être là.
Aujourd'hui on part d'un dossier vide et on finit avec une vraie application en ligne, avec une base de données, des comptes, de la sécurité, du temps réel et des fichiers.
Avant de commencer : sortez vos téléphones.

ACTION : passer à l'onglet du navigateur « écran du projecteur » (https://supabase-live-qa.vercel.app/s/<CODE>/screen).
-->

---

<!-- _class: lead invert -->

# Sortez vos téléphones 📱

<div class="big">

Scannez le QR code à l'écran
Posez vos questions **pendant tout le talk**
Votez pour les meilleures

</div>

### Français · العربية · English : toutes les langues marchent

<!--
⏱ 0:01 → 0:03

ACTION : afficher l'onglet « écran » (QR code + questions). Laisser 30 secondes pour scanner.
ACTION : depuis votre téléphone (vous êtes le speaker), lancer le sondage 1 :
  « Avez-vous déjà construit un backend ? » → Jamais / Un peu / Oui, souvent

À dire :
« Les questions que vous posez maintenant, on y répond à la fin. Votez pour celles qui vous intéressent : les plus votées passent en premier. »
Quand les barres bougent : « Ce que vous voyez bouger, c'est une base de données qui pousse les changements en direct vers l'écran. Cette application, je vais la reconstruire devant vous, de zéro, dans une heure. »
-->

---

## Le programme

1. **Le BaaS** : c'est quoi, pourquoi ça compte · *6 min*
2. **Backend classique vs Supabase** · *6 min*
3. **Comment marche Supabase**, module par module · *15 min*
4. **Live** : on construit l'app, de zéro jusqu'en ligne · *50 min*
5. **Vos questions** · *10 min*

<!--
⏱ 0:03 → 0:04

Rapide. « Un peu de théorie, beaucoup de code. Si vous connaissez déjà une partie, restez : la démo va plus loin que le tutoriel habituel, surtout sur la sécurité. »
-->

---

<!-- _class: part invert -->

# 1 · Backend-as-a-Service

### Louer son backend au lieu de le construire

<!--
⏱ 0:04
Transition, 5 secondes.
-->

---

## Un backend, c'est quoi ?

Ce que l'utilisateur ne voit pas, mais sans quoi rien ne marche :

<div class="cols">
<div>

1. 🗄️ **Stocker** les données
2. 🔌 Une **API** pour les lire et les écrire
3. 🔑 Savoir **qui vous êtes**

</div>
<div>

4. 🛡️ Décider **qui a le droit** de faire quoi
5. 🖼️ Garder les **fichiers**
6. ⚡ Prévenir **en direct**

</div>
</div>

<p class="small">+ votre logique à vous : paiement, email, IA…</p>

<!--
⏱ 0:04 → 0:06

Image simple : un restaurant. La salle, c'est le frontend (ce que le client voit). La cuisine, c'est le backend : le stock (les données), le serveur qui prend la commande (l'API), le videur à l'entrée (qui vous êtes), les règles de la maison (qui a le droit), la réserve (les fichiers), la cloche « commande prête ! » (le temps réel).

Question à la salle : « Qui a déjà codé au moins une de ces 6 choses ? Levez la main. » Puis : « Et qui en a codé les 6 ? » (en général, peu de mains).
-->

---

## Le problème

Avant de coder **votre idée**, vous passez des semaines sur la plomberie :

- mots de passe, emails de confirmation, sessions
- routes, validation, permissions sur chaque route
- serveur, sauvegardes, sécurité, mises à jour

> Votre idée, la partie unique, arrive en dernier.

<!--
⏱ 0:06 → 0:07

Exemple concret : « Un projet de fin d'études : 3 semaines pour la connexion et les mots de passe, 1 semaine pour l'idée. Ça vous parle ? »
Le message : ce n'est pas du temps perdu pour apprendre, mais c'est du temps perdu pour livrer.
-->

---

## BaaS = Backend-as-a-Service

<div class="big">

On **loue** le backend
au lieu de le **construire**.

</div>

Comme l'électricité : on ne construit pas une centrale pour allumer une lampe.

<p class="small">Exemples : Firebase (Google), <b>Supabase</b>, Appwrite, AWS Amplify…</p>

<!--
⏱ 0:07 → 0:08

Les 6 briques sont déjà prêtes, testées, sécurisées. Vous les configurez au lieu de les coder.
Firebase est le plus connu. Supabase est la version « open source et SQL ».
-->

---

## Pourquoi ça compte ici

- Petites équipes, étudiants, freelances : **livrer en jours**, pas en mois
- Un **plan gratuit** pour apprendre et lancer un premier produit
- Supabase = **Postgres** : du SQL standard, une compétence qui reste
- **Open source** : on peut l'héberger soi-même si besoin

<!--
⏱ 0:08 → 0:09

Contexte local : les startups et freelances ici ont peu de temps et peu de budget. Le BaaS enlève les deux freins.
Le SQL que vous apprenez avec Supabase sert partout : banques, télécoms, administrations utilisent Postgres ou des bases SQL.
-->

---

<!-- _class: part invert -->

# 2 · Backend classique vs Supabase

<!--
⏱ 0:09
Transition.
-->

---

## Le backend classique

![w:1060 center](diagrams/traditional.svg)

<!--
⏱ 0:09 → 0:11

Lire le schéma de gauche à droite.
« Votre app parle à VOTRE serveur. Dans ce serveur, vous écrivez tout : les routes, la connexion, les permissions avec des if partout, l'upload, les WebSockets… Et derrière, vous hébergez encore une base, un stockage de fichiers, un service d'emails. »
Insister sur la phrase en bas : chaque boîte = du code à écrire, un serveur à payer, une faille possible, une mise à jour à faire.
-->

---

## Avec Supabase

![w:1060 center](diagrams/supabase.svg)

<!--
⏱ 0:11 → 0:13

« Tout tourne autour de Postgres. Les modules autour sont déjà là : l'API, la connexion, le temps réel, les fichiers, le code serveur. »
« Votre travail : le schéma SQL (les tables), les règles (qui a le droit), et l'interface. »
Important : l'app parle directement à Supabase avec une clé PUBLIQUE. Garder cette idée en tête : on y revient avec la sécurité.
-->

---

## Ce que vous construisez vs ce que vous recevez

| Besoin | Backend classique | Supabase |
| --- | --- | --- |
| API | Écrire chaque route | **Générée** depuis vos tables |
| Connexion | Mots de passe, emails, sessions | **Auth prête** : email, Google, anonyme… |
| Permissions | Des `if` dans chaque route | **Règles RLS** dans la base |
| Fichiers | Serveur S3 + droits | **Storage** + les mêmes règles |
| Temps réel | Serveur WebSocket | **Realtime** : un abonnement |
| Code serveur | Votre serveur | **Edge Functions** |

<!--
⏱ 0:13 → 0:14

Ne pas lire tout le tableau. Prendre 2 lignes : l'API (zéro ligne de code) et les permissions (dans la base, pas dans chaque route).
-->

---

## Soyons honnêtes : les limites

- Le **coût** monte avec beaucoup d'utilisateurs : comparez avant de lancer en grand
- Logique très complexe ? **Edge Functions**, ou votre propre serveur à côté
- Il faut **comprendre SQL et la RLS** : c'est le prix de la simplicité
- Dépendance ? **Faible** : c'est du Postgres, open source, exportable

<!--
⏱ 0:14 → 0:15

La crédibilité vient d'ici : ne pas vendre de la magie.
Quand NE PAS l'utiliser : traitement lourd et long (vidéo, calcul), besoin d'un contrôle total de l'infrastructure, ou contraintes légales d'hébergement (mais auto-hébergeable).

ACTION : lancer le sondage 2 depuis votre téléphone :
  « Qu'est-ce qui vous prend le plus de temps ? » → La connexion / Les permissions / L'API / Le déploiement
Commenter le résultat en une phrase au début de la partie 3.
-->

---

<!-- _class: part invert -->

# 3 · Comment marche Supabase

### Postgres au centre, puis chaque module

<!--
⏱ 0:15
Transition. Commenter le sondage 2 en une phrase.
-->

---

## Tout part de Postgres

- Une **vraie base PostgreSQL**, à vous
- Tables, relations, contraintes, triggers, fonctions : **tout le SQL**
- Les autres modules sont des services **autour** de Postgres
- Vos données restent du SQL standard : un `pg_dump`, et vous partez quand vous voulez

<!--
⏱ 0:15 → 0:17

Postgres a plus de 35 ans, il est utilisé partout, il est gratuit. Supabase ne réinvente pas la base : il ajoute des outils autour.
Mentionner Supabase Studio : l'interface web pour voir et modifier les tables (on la verra dans la démo).
-->

---

## Database + API automatique

<div class="cols">
<div>

Vous écrivez une table :

```sql
create table questions (
  id bigint generated always
    as identity primary key,
  body text not null
);
```

</div>
<div>

L'API existe déjà :

```js
const { data } = await supabase
  .from('questions')
  .select('*')
```

<p class="small">PostgREST lit votre schéma et crée l'API REST. Zéro ligne d'API à écrire.</p>

</div>
</div>

<!--
⏱ 0:17 → 0:18:30

« Une table = une route REST. Les filtres, le tri, la pagination, les jointures : tout est inclus. »
« On le verra en vrai à l'étape 2, avec un simple curl. »
-->

---

## Une table est privée tant que vous ne la partagez pas

```sql
grant select on questions to anon, authenticated;
grant insert (session_id, body) on questions
  to authenticated;
```

- `anon` = visiteur **non connecté** · `authenticated` = **connecté**
- On choisit même les **colonnes** : personne ne peut écrire `votes_count`

<!--
⏱ 0:18:30 → 0:19:30

Nouveauté : sur les nouveaux projets Supabase, une table créée en SQL n'est plus visible par l'API tant qu'on ne fait pas GRANT.
C'est la première couche : quelles TABLES et quelles COLONNES. La RLS, plus tard, décide quelles LIGNES.
-->

---

## Auth : savoir qui vous êtes

- Email + mot de passe, **lien magique**, téléphone, Google, GitHub… et **anonyme**
- Chaque requête porte un jeton (JWT) : « je suis l'utilisateur X »
- Dans la base, `auth.uid()` = l'utilisateur qui fait la requête

```js
await supabase.auth.signInAnonymously()      // le public
await supabase.auth.signInWithOtp({ email }) // le speaker
```

<!--
⏱ 0:19:30 → 0:21:30

La connexion anonyme est parfaite pour un événement : pas d'email, pas de mot de passe, et pourtant chaque personne a un vrai identifiant. On peut la convertir en vrai compte plus tard.
Le lien magique : on reçoit un email, on clique, on est connecté. Pas de mot de passe à oublier.
Le point clé : auth.uid() dans le SQL. C'est le pont entre la connexion et la base.
-->

---

<!-- _class: lead invert -->

## Le vrai sujet

<div class="big">

La clé publique est dans le navigateur.
N'importe qui peut la voir (F12).

**Alors qui empêche quelqu'un
d'effacer toutes les questions ?**

</div>

<!--
⏱ 0:21:30 → 0:22

Laisser 3 secondes de silence après la question.
« Dans un backend classique, c'est votre serveur qui vérifie. Ici, l'app parle directement à la base. Donc c'est la base qui doit vérifier. »
-->

---

## Row Level Security = un WHERE automatique

![w:1100 center](diagrams/rls.svg)

<!--
⏱ 0:22 → 0:23:30

Lire le schéma : Aïcha envoie « delete from questions ». Postgres ajoute tout seul « where author_id = auth.uid() ». Résultat : seule sa question part. Les autres sont invisibles pour elle.
La même règle protège l'API, le temps réel et les fichiers. On l'écrit une seule fois, dans la base.
-->

---

## Une règle RLS

```sql
alter table questions enable row level security;

create policy "Chacun supprime ses questions"
  on questions for delete to authenticated
  using (author_id = auth.uid());
```

> RLS activée = **tout est interdit**, sauf ce qu'une règle autorise.

<!--
⏱ 0:23:30 → 0:24:30

Lire la règle à voix haute comme une phrase : « sur la table questions, pour supprimer, quand on est connecté, seulement si author_id est égal à moi ».
Le piège classique : oublier d'activer la RLS. Supabase affiche un avertissement dans le dashboard (Security Advisor).
-->

---

<!-- _class: lead invert -->

## Quiz ⚡

<div class="big">

Aïcha est connectée et lance :
`delete from questions;`

Combien de questions disparaissent ?

</div>

### A. Toutes · B. Seulement les siennes · C. Aucune → répondez sur votre téléphone

<!--
⏱ 0:24:30 → 0:26

ACTION : lancer le sondage 3 depuis votre téléphone :
  « Aïcha lance delete from questions. Combien disparaissent ? » → Toutes / Seulement les siennes / Aucune
Attendre 30-40 secondes, montrer l'écran.
Réponse : B. Seulement les siennes (avec la règle de la slide précédente). Sans RLS : A, toutes. Avec la RLS activée mais aucune règle de suppression : C, aucune.
C'est une bonne occasion de redire : RLS activée sans règle = tout interdit.
-->

---

## Storage : les fichiers

- Des **buckets** (des dossiers) pour les photos, PDF, vidéos
- **Les mêmes règles RLS** : « chacun écrit dans son dossier »

```sql
create policy "Mon dossier" on storage.objects
  for insert to authenticated
  with check (
    (storage.foldername(name))[1] = auth.uid()::text
  );
```

<!--
⏱ 0:26 → 0:27

Les fichiers sont décrits dans une table (storage.objects), donc la même RLS s'applique.
Bucket public = lisible par URL (photos de profil). Bucket privé = lien signé temporaire (factures, documents).
-->

---

## Realtime : en direct

- **Postgres Changes** : être prévenu quand une ligne change
- **Broadcast** : messages entre clients · **Presence** : qui est en ligne

```js
supabase.channel('questions')
  .on('postgres_changes',
      { event: '*', schema: 'public', table: 'questions' },
      (change) => render(change))
  .subscribe()
```

<p class="small">Chaque changement part vers chaque écran connecté : 1 vote × 100 téléphones = 100 messages. Plan gratuit : 100 messages/seconde.</p>

<!--
⏱ 0:27 → 0:28:30

La RLS s'applique aussi : chacun ne reçoit que les lignes qu'il a le droit de lire.
Le piège de l'échelle : un changement est envoyé à chaque abonné. Dans notre app, seul l'écran du projecteur écoute chaque vote de sondage ; les téléphones écoutent les questions. On le verra à l'étape 5.
-->

---

## Edge Functions : votre code serveur

- Du **TypeScript côté serveur**, près de la base (Deno)
- Pour ce qui ne doit **pas** être dans le navigateur :
  clés secrètes, paiements, emails, IA, webhooks
- Notre exemple : `ask` filtre les gros mots et le spam **avant** d'enregistrer

<!--
⏱ 0:28:30 → 0:29

« Tout ne peut pas être une règle SQL. Quand il faut une clé secrète ou de la logique (appeler une API de paiement, envoyer un email, vérifier un contenu), on écrit une Edge Function. »
-->

---

## Récap : 6 modules autour de Postgres

<div class="grid3">
<div class="card"><b>Database</b><span>vos tables + API automatique</span></div>
<div class="card"><b>Auth</b><span>qui vous êtes : auth.uid()</span></div>
<div class="card"><b>RLS</b><span>qui a le droit, ligne par ligne</span></div>
<div class="card"><b>Storage</b><span>les fichiers, mêmes règles</span></div>
<div class="card"><b>Realtime</b><span>les changements en direct</span></div>
<div class="card"><b>Edge Functions</b><span>le code serveur</span></div>
</div>

<!--
⏱ 0:29 → 0:30

30 secondes. « Maintenant, on construit. »
ACTION : passer à VS Code (dossier qa-stage), police agrandie.
-->

---

<!-- _class: part invert -->

# 4 · Live : de zéro à en ligne

### 8 étapes · un tag git par étape

<!--
⏱ 0:30
Suivre talk/demo-script.md. Les slides suivantes sont le filet de sécurité : si une étape casse, montrez la slide de l'étape et expliquez à partir d'elle.
-->

---

## Le plan du live

| Étape | Module | Cible |
| --- | --- | --- |
| 01 · Setup | Next.js + Supabase en local | 0:30 → 0:35 |
| 02 · Database | Tables, GRANT, API automatique | → 0:42 |
| 03 · Auth | Anonyme + lien magique | → 0:48 |
| 04 · RLS | L'attaque, puis la défense | → 0:55 |
| 05 · Realtime | Tout en direct | → 1:02 |
| 06 · Storage | Photos de profil | → 1:07 |
| 07 · Edge Function | Filtre anti-spam | → 1:13 |
| 08 · Deploy | En ligne, vous testez | → 1:20 |

<!--
Montrer cette slide 10 secondes au début du live, puis rester dans VS Code.
Règles de temps : à 0:55 commencer l'étape 05 quoi qu'il arrive ; à 1:07 si l'étape 07 n'a pas commencé, sauter la 06 ; à 1:13 commencer la 08.
-->

---

<!-- _class: step invert -->

## 01 · Setup

```bash
npx create-next-app@latest supabase-live-qa
npm install @supabase/supabase-js @supabase/ssr
npx supabase init
npx supabase start   # tout Supabase, en local
```

- `lib/supabase/client.ts` · `lib/supabase/server.ts` · `proxy.ts` : copiés de la doc
- Studio : <http://127.0.0.1:54323>

<!--
Filet de sécurité de l'étape 01 (voir demo-script.md pour le détail).
Message clé : Supabase complet tourne sur ce laptop, sans internet.
-->

---

<!-- _class: step invert -->

## 02 · Database

```bash
npx supabase migration new create_tables
npx supabase db reset   # migrations + données de démo

curl "$URL/rest/v1/questions?select=body" \
     -H "apikey: $KEY"
```

- Les tables sont privées jusqu'au `GRANT`
- `npm run db:types` : les types TypeScript générés depuis la base

<!--
Message clé : zéro ligne d'API, et le JSON arrive.
-->

---

<!-- _class: step invert -->

## 03 · Auth

```js
await supabase.auth.signInAnonymously()      // le public
await supabase.auth.signInWithOtp({ email }) // le speaker
```

```sql
alter table questions add column author_id uuid
  not null default auth.uid() references profiles (id);
```

<p class="small">Un trigger crée un profil pour chaque nouvel utilisateur. La clé primaire (question_id, user_id) = un seul vote par personne.</p>

<!--
Message clé : auth.uid() remplit l'auteur tout seul, et l'utilisateur ne peut pas le changer.
Attention : à cette étape, AUCUNE protection des lignes. C'est voulu : étape 4.
-->

---

<!-- _class: step invert -->

## 04 · RLS : l'attaque, puis la défense

```bash
scripts/hack.sh      # => 5 questions deleted 😱
```

```sql
alter table questions enable row level security;
create policy "Authors delete their questions"
  on questions for delete to authenticated
  using (author_id = (select auth.uid()));
```

```bash
scripts/hack.sh   # => 0 questions deleted ✅
npm run db:test   # les règles, testées
```

<!--
Le moment fort du talk. Prendre son temps.
-->

---

<!-- _class: step invert -->

## 05 · Realtime

```sql
alter publication supabase_realtime add table questions, polls, poll_options;
```

```js
supabase.channel('questions')
  .on('postgres_changes', {
      event: 'UPDATE', schema: 'public', table: 'questions',
      filter: `session_id=eq.${sessionId}`,
    },
    ({ new: row }) => replaceQuestion(row))
  .subscribe()
```

<!--
Message clé : l'événement contient la nouvelle ligne. On met juste à jour la liste.
Montrer deux fenêtres côte à côte : téléphone et écran.
-->

---

<!-- _class: step invert -->

## 06 · Storage

```sql
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true);
```

```js
const path = `${userId}/${Date.now()}.jpg`
await supabase.storage.from('avatars').upload(path, await toSmallJpeg(file))
supabase.storage.from('avatars').getPublicUrl(path)
```

<p class="small">Photo réduite à 256 px dans le navigateur avant l'envoi : 139 Ko → 9 Ko.</p>

<!--
Message clé : même RLS que les tables. Essayer d'écrire dans le dossier d'un autre → refusé (test pgTAP).
-->

---

<!-- _class: step invert -->

## 07 · Edge Function

```ts
export default {
  fetch: withSupabase({ auth: 'user' }, async (req, ctx) => {
    // 1. longueur  2. politesse  3. anti-spam (1 question / 20 s)
    await ctx.supabaseAdmin.from('questions')
      .insert({ session_id, body, author_id: ctx.userClaims.id })
  }),
}
```

```js
await supabase.functions.invoke('ask', { body: { sessionId, body } })
```

<!--
Message clé : on retire le droit d'insérer aux utilisateurs (revoke insert). La fonction devient la seule porte d'entrée.
-->

---

<!-- _class: step invert -->

## 08 · Deploy

```bash
npx supabase link --project-ref <ref>
npx supabase db push --remote   # le schéma
npx supabase functions deploy ask
git push                        # Vercel publie
```

<div class="big">À vous : scannez le nouveau QR code 👀</div>

<!--
Message clé : 4 commandes. Le code que vous avez vu naître tourne maintenant sur internet.
-->

---

<!-- _class: lead invert -->

# Vos questions

### Les plus votées d'abord

<!--
⏱ 1:20 → 1:28

ACTION : afficher l'écran du projecteur (prod). Prendre les questions dans l'ordre des votes.
Après chaque réponse : la marquer « Répondu ✓ » depuis votre téléphone : elle descend en direct.
Si une question est hors sujet ou impolie : la supprimer en un tap (vous êtes le speaker).
-->

---

## Pour aller plus loin

<div class="cols">
<div>

- L'app : **supabase-live-qa.vercel.app**
- Le code du talk : **github.com/dedahiahmed/supabase-live-qa**
- Docs : **supabase.com/docs**
- Next.js + Supabase : *Server-Side Auth*
- RLS : *Row Level Security* (guide + perf)
- Realtime : limites et bonnes pratiques
- `npx supabase start` : tout en local, gratuit

</div>
<div>

![w:340 center](diagrams/qr-repo.svg)

<p class="small" style="text-align:center">Le code, les slides et le script de la démo</p>

</div>
</div>

<!--
⏱ 1:28 → 1:29

ACTION : lancer le sondage 4 : « Vous essayez Supabase cette semaine ? » → Oui ! / Peut-être / Pas encore
« Chaque étape du live est un tag git : clonez le dépôt et refaites la démo chez vous, étape par étape. »
-->

---

<!-- _class: lead invert -->
<!-- _paginate: false -->

# Merci ! 🙏

### L'app : supabase-live-qa.vercel.app · le code : github.com/dedahiahmed/supabase-live-qa

<!--
⏱ 1:29 → 1:30

Remercier les organisateurs, la communauté Supabase, le public.
Rappeler : l'app reste en ligne ce soir, posez vos dernières questions, je réponds dans le dépôt.
-->
