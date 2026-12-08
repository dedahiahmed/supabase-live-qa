# Live Q&A · Supabase + Next.js

L’application construite en direct pendant le talk
**« From Zero to Backend in 90 Minutes: Understanding Supabase »** (Supabase Builder, Nouakchott).

Le public ouvre un lien (dans le chat de Google Meet, par exemple), pose ses questions, vote, répond aux sondages.
Le speaker modère, et l’écran partagé montre tout **en direct**.

| Écran partagé | Téléphone |
| --- | --- |
| ![Écran partagé](docs/screen.png) | ![Téléphone](docs/phone.png) |

Chaque fonctionnalité montre un module de Supabase :

| Module Supabase | Dans l’app |
| --- | --- |
| **Database** + API automatique | Tables `sessions`, `questions`, `polls`… lues et écrites sans écrire d’API |
| **Auth** | Connexion **anonyme** pour le public (un tap), **lien magique** par email pour le speaker |
| **Row Level Security** | Chacun modifie seulement ses questions ; seul le speaker modère et lance les sondages |
| **Realtime** | Questions, votes et sondages se mettent à jour sur tous les écrans |
| **Storage** | Photo de profil, rangée dans le dossier de l’utilisateur |
| **Edge Functions** | `ask` : filtre les gros mots (FR, AR, EN) et le spam avant d’enregistrer |

Stack : Next.js 16 (App Router, TypeScript), Tailwind CSS 4, `@supabase/ssr`, Supabase CLI (local + cloud), Vercel.

---

## Lancer le projet en local (sans internet après la première fois)

Prérequis : **Node.js 22+** (20.9 minimum), **Docker Desktop** démarré, Git.

```bash
git clone https://github.com/dedahiahmed/supabase-live-qa.git
cd supabase-live-qa
npm install
cp .env.example .env.local

npx supabase start            # 1re fois : télécharge les images Docker (quelques Go)
npx supabase functions serve  # dans un 2e terminal : les Edge Functions
npm run dev                   # dans un 3e terminal : l'app
```

Ensuite :

| Quoi | Où |
| --- | --- |
| L’app (code de session : **SUPA26**) | <http://localhost:3000> |
| Écran partagé | <http://localhost:3000/s/SUPA26/screen> |
| Espace speaker (email : `speaker@example.com`) | <http://localhost:3000/speaker> |
| Boîte mail locale (lien magique) | <http://127.0.0.1:54324> |
| Supabase Studio | <http://127.0.0.1:54323> |

`npx supabase db reset` recrée la base : migrations puis données de démo (`supabase/seed.sql`).

### Variables d’environnement

| Variable | Local | Production |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `http://127.0.0.1:54321` | `https://<ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | clé affichée par `npx supabase start` (déjà dans `.env.example`) | Dashboard → Project Settings → API Keys → *Publishable key* |

Les deux sont publiques (elles finissent dans le navigateur). C’est la RLS qui protège les données, pas le secret de la clé.
La clé secrète (`sb_secret_…`) ne va **jamais** dans l’app : seule l’Edge Function l’utilise, et Supabase la lui donne automatiquement.

### Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | L’app sur <http://localhost:3000> |
| `npm run db:types` | Régénère `lib/database.types.ts` depuis la base |
| `npm run db:test` | Tests pgTAP des règles de sécurité (`supabase/tests`) |
| `scripts/demo.sh 05` | Saute à l’étape 05 du live (et remet la base au bon état) |
| `scripts/hack.sh` | Joue l’attaquant : tente d’effacer toutes les questions avec la clé publique |

---

## Les étapes du live (tags git)

Chaque étape est un tag. `scripts/demo.sh list` les affiche, `scripts/demo.sh 04` saute à l’étape 4.

| Tag | Module | Ce qui change |
| --- | --- | --- |
| `01-setup` | — | Next.js + Supabase CLI en local, clients `@supabase/ssr`, `proxy.ts` |
| `02-database` | Database | Tables, `GRANT`, données de démo, API REST automatique, page salle + écran |
| `03-auth` | Auth | Connexion anonyme, lien magique, profils, votes, sondages (sans protection !) |
| `04-rls` | RLS | Politiques sur chaque table + tests pgTAP : `hack.sh` efface 0 ligne |
| `05-realtime` | Realtime | Questions, votes et sondages en direct |
| `06-storage` | Storage | Photos de profil (bucket `avatars`) |
| `07-edge-function` | Edge Functions | Fonction `ask` : politesse + anti-spam, seule porte d’entrée |
| `08-deploy` | — | Déploiement Supabase cloud + Vercel |

Pour répéter ou présenter, travaillez dans une copie à part, pour que `main` (et le dossier `talk/`) restent intacts :

```bash
git worktree add ../qa-stage 01-setup
cd ../qa-stage && npm install && cp ../supabase-live-qa/.env.local .
```

Le dossier [`talk/`](talk/) contient les slides, les notes du speaker et le script de la démo. Les slides sont aussi en ligne : <https://supabase-live-qa.vercel.app/slides>.

## Postman

Le dossier [`postman/`](postman/) contient une collection pour appeler **toutes les tables sans écrire d’API** : importez-la, créez une table `books` dans Studio ([`postman/books.sql`](postman/books.sql)), et son API répond déjà. Mode d’emploi : [`postman/README.md`](postman/README.md).

---

## Structure

```text
app/
  page.tsx                 accueil : entrer le code
  s/[code]/page.tsx        la salle (téléphone)
  s/[code]/screen/         l'écran partagé (lien + questions + sondage)
  speaker/page.tsx         connexion du speaker + ses sessions
  auth/callback/route.ts   retour du lien magique
components/                questions, sondage, profil, formulaire…
lib/
  supabase/client.ts       client navigateur
  supabase/server.ts       client serveur (cookies)
  use-*.ts                 lecture des données + abonnements Realtime
proxy.ts                   rafraîchit la session à chaque requête
supabase/
  migrations/              le schéma, étape par étape
  functions/ask/           l'Edge Function
  tests/rls_test.sql       les règles de sécurité, testées
  seed.sql                 données de démo (local seulement)
```

## Les règles de sécurité (RLS)

| Table | Lire | Écrire |
| --- | --- | --- |
| `sessions` | tout le monde | créer : seulement un utilisateur **non anonyme** (le speaker) |
| `questions` | tout le monde | créer : seulement via l’Edge Function `ask` ; modifier/supprimer : l’auteur, ou le speaker de la session |
| `question_votes` | ses propres votes | voter/retirer son vote ; un seul vote par personne (clé primaire) |
| `polls`, `poll_options` | tout le monde | seulement le speaker de la session |
| `poll_votes` | ses propres votes | un vote par sondage, seulement s’il est ouvert |
| `profiles` | tout le monde | seulement son propre profil |
| `storage: avatars` | public (URL) | seulement dans son dossier `avatars/<user id>/` |

Les colonnes sensibles sont protégées par `GRANT` : personne ne peut écrire `votes_count` à la main, ce sont des triggers qui comptent.

---

## Déployer (Supabase cloud + Vercel)

**1. Supabase.** Créez un projet (région proche du public : Frankfurt `eu-central-1`), puis :

```bash
npx supabase login
npx supabase link --project-ref <ref>
npx supabase db push --remote          # applique les migrations (pas le seed)
npx supabase functions deploy ask
```

**2. Réglages Auth** (Dashboard → Authentication) :

- *Sign In / Providers* : activez **Allow anonymous sign-ins**.
- *Rate Limits* : montez **anonymous sign-ins** à `1000` par heure. Tout le public d’une salle partage souvent la même adresse IP (le Wi-Fi), et la limite par défaut est 30 par heure et par IP.
- *URL Configuration* : **Site URL** = `https://<votre-app>.vercel.app` (sans `/**` : ce champ refuse les jokers), puis ajoutez `https://<votre-app>.vercel.app/**` dans **Redirect URLs**.

**3. Vercel.** *Add New → Project*, importez le dépôt GitHub, ajoutez les deux variables `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, puis *Deploy*. Ensuite, chaque `git push` redéploie.

**4. Le speaker** se connecte sur `/speaker` et crée sa session. Le service d’email intégré de Supabase n’envoie qu’aux membres de l’organisation Supabase, et seulement 2 emails par heure : utilisez l’email d’un membre de l’équipe, ou configurez un SMTP (Resend, Brevo…).

### Le jour J : les limites à connaître (plan gratuit)

- **Realtime** : 200 connexions et 100 messages/seconde. Chaque changement est envoyé à chaque téléphone connecté. C’est pour ça que **seul l’écran partagé** écoute chaque vote de sondage : un vote = 1 message, pas 1 par téléphone. Au-delà d’environ 100 personnes, passez au plan Pro pour le mois de l’événement.
- **Edge Function hors-ligne** : la première exécution télécharge ses paquets (cache dans un volume Docker). Lancez-la une fois avec internet, et n’utilisez pas `supabase stop --no-backup` (il efface ce cache).

## Dépannage

| Symptôme | Cause et solution |
| --- | --- |
| `permission denied for table …` (42501) | Il manque un `GRANT` : les nouvelles tables sont privées par défaut. |
| `new row violates row-level security policy` | Une politique RLS refuse : c’est voulu, vérifiez qui fait la requête. |
| `Could not embed because more than one relationship was found` (PGRST201) | Deux chemins entre deux tables : précisez-le, ex. `profiles!author_id(...)`. |
| `Function not found` | Lancez `npx supabase functions serve`. |
| Connexion impossible après `db reset` | La session du navigateur vise un utilisateur effacé : rechargez la page. |
| `db.<ref>.supabase.co` injoignable | Cette adresse est en IPv6. Utilisez l’URL du *Session pooler* (Dashboard → Connect). |
