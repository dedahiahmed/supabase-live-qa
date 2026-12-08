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
  h2 { color: var(--green); font-size: 46px; margin-bottom: 24px; }
  h3 { color: var(--muted); font-size: 28px; font-weight: 500; }
  strong { color: var(--green); }
  a { color: var(--green); }
  code { background: #18181b; color: #e4e4e7; border-radius: 6px; padding: 2px 8px; }
  pre { background: #18181b !important; border-radius: 16px; font-size: 25px; line-height: 1.45; }
  pre code { background: transparent; padding: 0; }
  table { font-size: 25px; border-collapse: collapse; }
  th { background: #18181b; color: var(--green); border: 1px solid #27272a; }
  td { background: #111113; border: 1px solid #27272a; }
  ul, ol { line-height: 1.5; }
  img[alt~="center"] { display: block; margin: 0 auto; }
  section.lead { justify-content: center; }
  section.part { justify-content: center; background: radial-gradient(circle at 80% 20%, #12382a 0%, #0b0b0c 55%); }
  section.part h1 { font-size: 80px; }
  section.step h2::before { content: "LIVE · "; color: #fbbf24; }
  .big { font-size: 56px; font-weight: 800; line-height: 1.2; color: #fff; }
  .sub { font-size: 30px; color: var(--muted); margin-top: 24px; line-height: 1.4; }
  .link { font-size: 50px; font-weight: 800; color: var(--green); word-break: break-all; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
  .card { background: #18181b; border: 1px solid #27272a; border-radius: 20px; padding: 22px 26px; }
  .card b { color: var(--green); display: block; font-size: 30px; margin-bottom: 6px; }
  .card span { color: #d4d4d8; font-size: 26px; line-height: 1.35; display: block; }
  .card i { color: var(--muted); font-size: 22px; font-style: normal; display: block; margin-top: 8px; }
  .word { background: #18181b; border: 1px solid #27272a; border-radius: 20px; padding: 26px; text-align: center; font-size: 36px; font-weight: 700; }
  .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; counter-reset: step; }
  .steps div { background: #18181b; border: 1px solid #27272a; border-radius: 20px; padding: 24px; font-size: 28px; line-height: 1.3; }
  .steps div::before { counter-increment: step; content: counter(step); display: block; color: var(--green); font-size: 44px; font-weight: 800; }
  .small { font-size: 24px; color: var(--muted); }
---

<!-- _class: lead invert -->
<!-- _paginate: false -->

# De zéro à un backend en 90 minutes

## Comprendre Supabase

### Supabase Builder · Nouakchott

<!--
Temps : 0:00 → 0:01

Bonjour à tous, merci d'être là.
Aujourd'hui on part d'un dossier vide, et on finit avec une vraie application en ligne : base de données, comptes, sécurité, temps réel, fichiers.
Et vous allez l'utiliser pendant tout le talk.
-->

---

<!-- _class: lead invert -->

## Participez

<div class="sub">Ouvrez le lien dans le chat de Google Meet :</div>

<div class="link">supabase-live-qa.vercel.app/qa</div>

<div class="sub">Posez vos questions, votez pour les meilleures.<br>En français, en arabe ou en anglais.</div>

<!--
Temps : 0:01 → 0:03

ACTION : coller dans le chat Meet : https://supabase-live-qa.vercel.app/qa (ouvre la session WCECUV, la plus récente)
ACTION : partager l'onglet de l'écran de la session (/s/WCECUV/screen) pendant 1 minute.
ACTION : depuis votre téléphone (speaker), lancer le sondage 1 : « Avez-vous déjà construit un backend ? » → Jamais / Un peu / Oui, souvent

À dire : « Les questions que vous posez maintenant, on y répond à la fin. Votez : les plus votées passent en premier. »
Quand les barres bougent : « Ce que vous voyez bouger, c'est une base de données qui envoie les changements en direct. Cette application, je vais la reconstruire devant vous, de zéro. »
-->

---

## Le programme

1. Le Backend-as-a-Service
2. Backend classique vs Supabase
3. Rien de nouveau à tester
4. Open source
5. Comment ça marche, avec Supabase Studio
6. La sécurité
7. L'IA et votre base
8. **Live** : on construit l'app, de zéro jusqu'en ligne

<!--
Temps : 0:03

10 secondes. « Peu de théorie, beaucoup de démo. »
-->

---

<!-- _class: part invert -->

# 1 · Backend-as-a-Service

<!--
Temps : 0:03
-->

---

<!-- _class: lead invert -->

<div class="big">Un backend, c'est la cuisine du restaurant.</div>

<div class="sub">Le client voit la salle. Tout le travail se fait en cuisine.</div>

<!--
Temps : 0:03 → 0:04

La salle = le frontend (l'écran, les boutons).
La cuisine = le backend : là où on garde, on prépare et on contrôle.
-->

---

## Six choses que tout backend doit faire

<div class="grid3">
<div class="word">Données</div>
<div class="word">API</div>
<div class="word">Connexion</div>
<div class="word">Droits</div>
<div class="word">Fichiers</div>
<div class="word">Temps réel</div>
</div>

<!--
Temps : 0:04 → 0:05

Données : garder les informations. API : les lire et les écrire depuis l'app. Connexion : savoir qui vous êtes. Droits : qui a le droit de faire quoi. Fichiers : photos, PDF. Temps réel : prévenir tout de suite quand quelque chose change.
Question à la salle (chat) : « Écrivez dans le chat combien de ces 6 choses vous avez déjà codées. »
-->

---

<!-- _class: lead invert -->

<div class="big">Le problème : des semaines de plomberie avant d'écrire votre idée.</div>

<!--
Temps : 0:05 → 0:06

Exemple : un projet de fin d'études. Trois semaines pour la connexion et les mots de passe. Une semaine pour l'idée.
-->

---

<!-- _class: lead invert -->

<div class="big">Backend-as-a-Service : on loue le backend au lieu de le construire.</div>

<div class="sub">Comme l'électricité : personne ne construit sa centrale pour allumer une lampe.</div>

<!--
Temps : 0:06 → 0:07

Les 6 briques sont déjà prêtes, testées, sécurisées. Vous les configurez au lieu de les coder.
Exemples : Firebase (Google), Supabase, Appwrite.
-->

---

<!-- _class: part invert -->

# 2 · Backend classique vs Supabase

<!--
Temps : 0:07
-->

---

## Le backend classique

![w:1060 center](diagrams/traditional.svg)

<!--
Temps : 0:07 → 0:09

Lire de gauche à droite : votre app parle à VOTRE serveur. Dans ce serveur, vous écrivez tout. Et derrière, vous hébergez encore une base, des fichiers, des emails.
Chaque boîte : du code à écrire, un serveur à payer, une faille possible.
-->

---

## Avec Supabase

![w:1060 center](diagrams/supabase.svg)

<!--
Temps : 0:09 → 0:10

Tout tourne autour de Postgres. Les modules sont déjà là.
Votre travail : les tables, les règles, et l'interface.
-->

---

<!-- _class: lead invert -->

<div class="big">Vous écrivez les tables.<br>Supabase écrit l'API.</div>

<!--
Temps : 0:10 → 0:11

La phrase à retenir du talk. On va la voir en vrai dans quelques minutes, avec Postman.
-->

---

<!-- _class: part invert -->

# 3 · Rien de nouveau à tester

<!--
Temps : 0:11
-->

---

<!-- _class: lead invert -->

<div class="big">Supabase n'invente rien.<br>C'est sa force.</div>

<div class="sub">Il assemble des outils open source qui tournent en production depuis des années.</div>

<!--
Temps : 0:11 → 0:12

Un point qui rassure : on ne vous demande pas de faire confiance à une technologie toute neuve.
-->

---

## Des briques éprouvées

<div class="grid3">
<div class="card"><b>PostgreSQL</b><span>La base de données</span><i>depuis 1996</i></div>
<div class="card"><b>PostgREST</b><span>L'API automatique</span><i>depuis 2014</i></div>
<div class="card"><b>GoTrue</b><span>La connexion</span><i>créé par Netlify</i></div>
<div class="card"><b>S3</b><span>Le stockage de fichiers</span><i>le standard du cloud</i></div>
<div class="card"><b>Elixir</b><span>Le temps réel</span><i>sur la machine Erlang, celle de WhatsApp</i></div>
<div class="card"><b>Deno</b><span>Les fonctions serveur</span><i>du créateur de Node.js</i></div>
</div>

<!--
Temps : 0:12 → 0:14

Prendre 2 ou 3 cartes, pas toutes.
PostgreSQL : utilisé par des banques, des télécoms, des administrations. PostgREST : lit votre base et en fait une API. GoTrue : le service de connexion, venu de Netlify. Le stockage parle S3, le standard du cloud.
Message : ce sont des outils connus, testés par des millions de développeurs. Supabase les assemble et les rend simples.
-->

---

<!-- _class: part invert -->

# 4 · Open source

<!--
Temps : 0:14
-->

---

<!-- _class: lead invert -->

<div class="big">Tout le code est public.</div>

<div class="sub">github.com/supabase · licences libres (Apache 2.0, MIT, PostgreSQL)</div>

<!--
Temps : 0:14 → 0:15

Vous pouvez lire le code, le corriger, proposer des améliorations. Des milliers de contributeurs le font.
-->

---

## Hébergez-le où vous voulez

<div class="grid3">
<div class="card"><b>Le cloud</b><span>supabase.com</span><i>gratuit pour commencer</i></div>
<div class="card"><b>Votre serveur</b><span>avec Docker</span><i>vos données chez vous</i></div>
<div class="card"><b>Votre laptop</b><span>npx supabase start</span><i>même sans internet</i></div>
</div>

<!--
Temps : 0:15 → 0:16

Le même Supabase, à trois endroits. La démo live de tout à l'heure tourne sur mon laptop.
Pour une administration ou une entreprise qui doit garder ses données en Mauritanie : l'auto-hébergement est possible.
-->

---

<!-- _class: lead invert -->

<div class="big">Vous partez quand vous voulez.</div>

<div class="sub">Vos données restent du Postgres standard.</div>

<!--
Temps : 0:16

La peur classique avec un BaaS : être enfermé. Ici, un export Postgres et vous partez.
-->

---

<!-- _class: part invert -->

# 5 · Comment ça marche

<!--
Temps : 0:16
-->

---

<!-- _class: lead invert -->

<div class="big">Tout part de Postgres.</div>

<div class="sub">Une vraie base de données. Les autres modules tournent autour.</div>

<!--
Temps : 0:16 → 0:17
-->

---

<!-- _class: lead invert -->

<div class="big">Supabase Studio : votre backend dans le navigateur.</div>

<div class="sub">On en fait le tour en direct.</div>

<!--
Temps : 0:17 → 0:18

ACTION : passer à l'onglet Studio et faire le tour : Table Editor, SQL Editor, Authentication, Storage, Logs, API Docs.
Celui-ci tourne sur mon laptop. Le même existe dans le cloud, sur supabase.com.
-->

---

## Démo : une table, et l'API existe déjà

<div class="steps">
<div>Je crée la table <strong>books</strong> dans Studio</div>
<div>J'ajoute des livres, comme dans un tableur</div>
<div>Je les lis et j'en ajoute depuis <strong>Postman</strong></div>
</div>

<!--
Temps : 0:18 → 0:23  (5 min, voir demo-script.md, « Démo Studio + Postman »)

1. Studio local (http://127.0.0.1:54323) → SQL Editor → coller postman/books.sql → Run.
2. Table Editor → books → Insert row : « Le Petit Prince », puis « ألف ليلة وليلة ».
3. Postman (collection et environnement « Local » importés avant le talk) → dossier « 1 · Ma nouvelle table (books) » → « Lire tous les livres » → Send : le JSON arrive.
4. « Ajouter un livre » → Send. Retour dans Studio, rafraîchir : le livre est là.

À dire : « Je n'ai écrit aucune ligne d'API. La table existe, donc l'API existe. »
-->

---

<!-- _class: lead invert -->

<div class="big">Zéro ligne d'API.</div>

<div class="sub">Lire, ajouter, chercher, modifier, supprimer : tout est déjà là.</div>

<!--
Temps : 0:23

Laisser 2 secondes. Puis : « Et la connexion des utilisateurs ? Aussi simple. »
-->

---

## Connexion en une ligne

```js
await supabase.auth.signInAnonymously()
```

<div class="sub">Email, lien magique, mot de passe, Google, GitHub, téléphone, ou anonyme.</div>

<!--
Temps : 0:23 → 0:24

La connexion anonyme : parfaite pour un événement. Pas d'email, pas de mot de passe, et pourtant chaque personne a son identifiant.
C'est ce que vous utilisez en ce moment dans l'app.
-->

---

<!-- _class: lead invert -->

<div class="big">La clé est dans le navigateur.<br>Alors qui protège les données ?</div>

<!--
Temps : 0:24

3 secondes de silence. « Dans un backend classique, c'est votre serveur. Ici, c'est la base elle-même. »
-->

---

## Row Level Security : une règle sur chaque ligne

![w:1100 center](diagrams/rls.svg)

<!--
Temps : 0:24 → 0:26

Aïcha demande d'effacer toutes les questions. Postgres ajoute tout seul la règle « seulement les siennes ». Résultat : une seule ligne effacée.
Une règle écrite une fois, dans la base, qui protège tout. On la verra en vrai à l'étape 4 du live.
-->

---

<!-- _class: lead invert -->

<div class="big">Des fichiers, avec les mêmes règles.</div>

<div class="sub">Photos, PDF, vidéos : chacun écrit dans son dossier.</div>

<!--
Temps : 0:26
Storage. Une phrase suffit, la démo vient à l'étape 6.
-->

---

<!-- _class: lead invert -->

<div class="big">Une ligne change.<br>Tous les écrans le voient.</div>

<!--
Temps : 0:26 → 0:27
Realtime. Vous l'avez vu au début avec le sondage.
-->

---

<!-- _class: lead invert -->

<div class="big">Votre code serveur, sans serveur.</div>

<div class="sub">Edge Functions : paiements, emails, IA, tout ce qui ne doit pas être dans le navigateur.</div>

<!--
Temps : 0:27
Dans notre app : une fonction vérifie que les questions sont polies avant de les enregistrer.
-->

---

<!-- _class: part invert -->

# 6 · La sécurité

<!--
Temps : 0:27
-->

---

<!-- _class: lead invert -->

<div class="big">Supabase s'occupe des serveurs.</div>

<div class="sub">Maintenance du système, infrastructure, sauvegardes, surveillance.<br>Vous : vos règles et vos clés.</div>

<!--
Temps : 0:27 → 0:28

C'est le « modèle de responsabilité partagée » de Supabase : eux l'infrastructure, vous votre application.
Les mises à jour de Postgres se font en un clic depuis le dashboard.
-->

---

<!-- _class: lead invert -->

<div class="big">Chiffré partout.</div>

<div class="sub">Sur le disque (AES-256) et sur le réseau (TLS).<br>SOC 2 Type 2 · HIPAA · ISO 27001</div>

<!--
Temps : 0:28

AES-256 : le même chiffrement que les banques pour les données stockées. TLS : le cadenas du navigateur.
SOC 2, HIPAA, ISO 27001 : des audits externes, faits chaque année.
-->

---

<!-- _class: lead invert -->

<div class="big">« L'IA a cassé RSA » ?</div>

<div class="sub">Non. Rumeur de novembre 2026, sans preuve publique.<br>Le 2 décembre, les agences américaines ont dit : des découvertes faites avec l'IA touchent une partie de la cryptographie actuelle, sans menace immédiate.</div>

<!--
Temps : 0:28 → 0:29

Vous avez peut-être vu passer ce titre. La réalité :
- aucune preuve publique que RSA-2048 soit cassé ;
- le 2 décembre 2026, la Maison-Blanche (ONCD), la NSA et la CISA ont publié une déclaration : des découvertes de développeurs d'IA américains touchent « une partie de la cryptographie utilisée aujourd'hui », sans nommer d'algorithme, et sans « menace immédiate et généralisée ».
Le vrai sujet : préparer la cryptographie « post-quantique ». Et Supabase s'y prépare déjà.
-->

---

## Supabase est déjà en route

<div class="grid3">
<div class="card"><b>2025</b><span>Jetons signés par des clés asymétriques</span><i>changeables sans coupure</i></div>
<div class="card"><b>Aujourd'hui</b><span>Connexions protégées par un échange de clés post-quantique</span><i>TLS 1.3, clients récents</i></div>
<div class="card"><b>Ensuite</b><span>Signatures post-quantiques (ML-DSA)</span><i>sans casser les projets</i></div>
</div>

<!--
Temps : 0:29

Source : blog Supabase du 4 décembre 2026, « Post-quantum cryptography and your Supabase project ».
- 2025 : fin du secret partagé ; les jetons sont signés par des clés asymétriques (ES256 par défaut), qu'on peut changer sans coupure.
- Aujourd'hui : les API du projet négocient déjà un échange de clés hybride post-quantique avec les clients compatibles (TLS 1.3).
- Ensuite : des courbes plus grandes (ES384, ES512), puis les signatures post-quantiques (ML-DSA). Chaque changement sera annoncé avec une période de migration.
Les données chiffrées sur le disque (AES-256) ne sont pas concernées.
-->

---

<!-- _class: lead invert -->

<div class="big">Votre part : garder vos outils à jour.</div>

<div class="sub">CLI, bibliothèques, Node.js. Le reste, c'est leur travail.</div>

<!--
Temps : 0:29 → 0:30

La phrase de Supabase : « Pour votre projet, la migration, c'est une mise à jour de version de votre côté, et une rotation de clés du nôtre. »
Ce qu'il ne faut PAS faire : paniquer, rechiffrer ses données, ou revenir à un secret partagé.
-->

---

<!-- _class: part invert -->

# 7 · L'IA et votre base

<!--
Temps : 0:30
-->

---

<!-- _class: lead invert -->

<div class="big">MCP : une prise standard entre l'IA et vos outils.</div>

<div class="sub">Claude, Cursor, VS Code, ChatGPT… se branchent sur votre projet.</div>

<!--
Temps : 0:30 → 0:31

MCP (Model Context Protocol) : un standard ouvert. Comme l'USB : une seule prise, et tous les assistants IA peuvent parler à vos outils.
-->

---

## Deux façons de brancher l'IA

<div class="grid2">
<div class="card"><b>MCP Supabase</b><span>L'IA voit votre projet : tables, migrations, logs, documentation.</span><i>officiel, cloud et local</i></div>
<div class="card"><b>MCP Postgres</b><span>L'IA lit le schéma et les données de n'importe quelle base Postgres.</span><i>Supabase ou pas</i></div>
</div>

<!--
Temps : 0:31 → 0:32

Le serveur MCP Supabase est officiel. En local, `npx supabase start` l'expose même directement (adresse affichée par `npx supabase status`).
Conseil : brancher l'IA sur un projet de développement, ou en lecture seule sur la production.
-->

---

<!-- _class: lead invert -->

<div class="big">« Crée une table books avec un titre et une description. »</div>

<div class="sub">Vous le demandez en français. L'IA le fait dans votre projet.</div>

<!--
Temps : 0:32 → 0:33

Optionnel, 1 minute, seulement si c'est répété : montrer votre assistant IA branché sur le MCP local, et lui demander de lister les tables ou de compter les questions.
Le message : apprendre Supabase aujourd'hui, c'est aussi apprendre à travailler avec l'IA.
-->

---

## Récap : six modules autour de Postgres

<div class="grid3">
<div class="card"><b>Database</b><span>vos tables + l'API automatique</span></div>
<div class="card"><b>Auth</b><span>qui vous êtes</span></div>
<div class="card"><b>RLS</b><span>qui a le droit, ligne par ligne</span></div>
<div class="card"><b>Storage</b><span>les fichiers</span></div>
<div class="card"><b>Realtime</b><span>les changements en direct</span></div>
<div class="card"><b>Edge Functions</b><span>le code serveur</span></div>
</div>

<!--
Temps : 0:33 → 0:35

30 secondes. « Maintenant, on construit l'app que vous utilisez depuis le début. »
ACTION : partager la fenêtre VS Code (dossier qa-stage).
-->

---

<!-- _class: part invert -->

# 8 · Live : de zéro à en ligne

### 8 étapes, une par module

<!--
Temps : 0:35
Suivre talk/demo-script.md. Les slides suivantes sont le filet de sécurité : si une étape casse, montrez sa slide et expliquez à partir d'elle.
-->

---

## Le plan du live

| Étape | Module | Fin visée |
| --- | --- | --- |
| 01 · Setup | Next.js + Supabase en local | 0:38 |
| 02 · Database | Les tables de l'app | 0:43 |
| 03 · Auth | Anonyme + lien magique | 0:49 |
| 04 · RLS | L'attaque, puis la défense | 0:56 |
| 05 · Realtime | Tout en direct | 1:02 |
| 06 · Storage | Photos de profil | 1:06 |
| 07 · Edge Function | Filtre anti-spam | 1:12 |
| 08 · Deploy | En ligne, vous testez | 1:20 |

<!--
10 secondes, puis VS Code.
Règles de temps : à 0:56 commencer l'étape 05 quoi qu'il arrive ; à 1:06 si l'étape 07 n'a pas commencé, sauter la 06 ; à 1:12 commencer la 08.
-->

---

<!-- _class: step invert -->

## 01 · Setup

```bash
npx create-next-app@latest supabase-live-qa
npx supabase init
npx supabase start   # tout Supabase, en local
```

<div class="sub">Tout tourne sur ce laptop, dans Docker.</div>

<!--
Message : Supabase complet sur un laptop, sans internet.
-->

---

<!-- _class: step invert -->

## 02 · Database

```bash
npx supabase migration new create_tables
npx supabase db reset   # les tables + des données de démo
```

<div class="sub">Les tables de l'app : sessions, questions, sondages.</div>

<!--
Message : le schéma est dans des fichiers SQL, versionnés avec le code.
-->

---

<!-- _class: step invert -->

## 03 · Auth

```js
await supabase.auth.signInAnonymously()      // le public
await supabase.auth.signInWithOtp({ email }) // le speaker
```

<div class="sub">La base remplit l'auteur toute seule : auth.uid()</div>

<!--
Message : chaque question connaît son auteur, sans que l'app puisse tricher.
Attention : à cette étape, AUCUNE protection des lignes. C'est voulu : étape 4.
-->

---

<!-- _class: step invert -->

## 04 · RLS : l'attaque, puis la défense

```bash
scripts/hack.sh   # => 5 questions deleted
```

```sql
alter table questions enable row level security;
create policy "Authors delete their questions"
  on questions for delete to authenticated
  using (author_id = (select auth.uid()));
```

```bash
scripts/hack.sh   # => 0 questions deleted
```

<!--
Le moment fort. Prendre son temps.
-->

---

<!-- _class: step invert -->

## 05 · Realtime

```sql
alter publication supabase_realtime add table questions, polls, poll_options;
```

<div class="sub">Une ligne de SQL, un abonnement dans l'app : tous les écrans bougent.</div>

<!--
Montrer deux fenêtres côte à côte : téléphone et écran.
-->

---

<!-- _class: step invert -->

## 06 · Storage

```js
await supabase.storage.from('avatars').upload(path, photo)
```

<div class="sub">La photo est réduite dans le navigateur : 4 Mo deviennent 10 Ko.</div>

<!--
Message : même RLS que les tables, chacun écrit dans son dossier.
-->

---

<!-- _class: step invert -->

## 07 · Edge Function

```js
await supabase.functions.invoke('ask', { body: { sessionId, body } })
```

<div class="sub">La fonction vérifie : longueur, politesse, une question toutes les 20 secondes.</div>

<!--
Message : les utilisateurs ne peuvent plus écrire de question eux-mêmes. La fonction est la seule porte d'entrée.
-->

---

<!-- _class: step invert -->

## 08 · Deploy

```bash
npx supabase db push --remote
npx supabase functions deploy ask
git push   # Vercel publie
```

<div class="sub">À vous : ouvrez le nouveau lien dans le chat.</div>

<!--
Message : trois commandes, et l'app que vous avez vue naître est en ligne.
-->

---

<!-- _class: lead invert -->

# Vos questions

### Les plus votées d'abord

<!--
Temps : 1:20 → 1:28

ACTION : partager l'écran de la session (/s/WCECUV/screen). Prendre les questions dans l'ordre des votes.
Après chaque réponse : « Répondu ✓ » depuis votre téléphone, elle descend en direct.
-->

---

## Pour aller plus loin

- L'app : **supabase-live-qa.vercel.app**
- Le code, les slides et la collection Postman :
  **github.com/dedahiahmed/supabase-live-qa**
- La documentation : **supabase.com/docs**
- Sur votre laptop : `npx supabase start`

<!--
Temps : 1:28 → 1:29

ACTION : coller les deux liens dans le chat Meet.
ACTION : sondage 4 : « Vous essayez Supabase cette semaine ? » → Oui / Peut-être / Pas encore
« Chaque étape du live est un tag git : clonez le dépôt et refaites la démo chez vous, étape par étape. »
-->

---

<!-- _class: lead invert -->
<!-- _paginate: false -->

# Merci

### supabase-live-qa.vercel.app · github.com/dedahiahmed/supabase-live-qa

<!--
Temps : 1:29 → 1:30

Remercier les organisateurs, la communauté Supabase, le public.
L'app reste en ligne ce soir : posez vos dernières questions.
-->
