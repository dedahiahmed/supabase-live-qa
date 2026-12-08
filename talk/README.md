# Le talk : déroulé, slides et script

**« From Zero to Backend in 90 Minutes: Understanding Supabase »** · Supabase Builder, Nouakchott · **en ligne, sur Google Meet**.

| Fichier | Rôle |
| --- | --- |
| [`slides.md`](slides.md) | Les slides (Marp), avec les notes du speaker sous chaque slide |
| [`slides.html`](slides.html) | Pour présenter : ouvrir dans Chrome, touche `p` = vue présentateur (notes + chrono) |
| En ligne | <https://supabase-live-qa.vercel.app/slides> : la même version, depuis n’importe quel ordinateur |
| [`slides.pdf`](slides.pdf) | Le plan B, avec les notes |
| [`demo-script.md`](demo-script.md) | Les démos, étape par étape : quoi taper, quoi dire, quoi faire si ça casse |
| [`../postman/`](../postman/) | La collection Postman et `books.sql`, pour la démo Studio + Postman |
| [`diagrams/`](diagrams/) | Les schémas |

Régénérer les exports après une modification des slides :

```bash
cd talk
npx @marp-team/marp-cli@4.5.1 slides.md --html --allow-local-files -o slides.html
npx @marp-team/marp-cli@4.5.1 slides.md --html --allow-local-files --pdf-notes -o slides.pdf
```

Puis `git push` : Vercel republie <https://supabase-live-qa.vercel.app/slides>.

---

## Le déroulé (90 minutes)

| Temps | Partie | Ce qui se passe |
| --- | --- | --- |
| 0:00 → 0:03 | Ouverture | Le lien de la session dans le chat Meet, l’écran de la session partagé. **Sondage 1** |
| 0:03 → 0:07 | 1 · Backend-as-a-Service | La cuisine du restaurant, les 6 choses d’un backend, louer au lieu de construire |
| 0:07 → 0:11 | 2 · Classique vs Supabase | Les deux schémas, « vous écrivez les tables, Supabase écrit l’API ». **Sondage 2** |
| 0:11 → 0:14 | 3 · Rien de nouveau à tester | PostgreSQL, PostgREST, GoTrue, S3, Elixir, Deno : des briques éprouvées |
| 0:14 → 0:16 | 4 · Open source | Code public, cloud / votre serveur / votre laptop, on part quand on veut |
| 0:16 → 0:27 | 5 · Comment ça marche | Postgres, **Studio**, **démo `books` + Postman** (5 min), Auth, RLS, Storage, Realtime, Edge Functions |
| 0:27 → 0:30 | 6 · Sécurité | Supabase gère les serveurs, chiffrement, la rumeur « l’IA a cassé RSA », le post-quantique |
| 0:30 → 0:33 | 7 · L’IA et votre base | MCP Supabase, MCP Postgres. **Sondage 3** |
| 0:33 → 0:35 | Récap | Six modules autour de Postgres |
| 0:35 → 1:20 | 8 · Live | 8 étapes, de zéro à en ligne : voir [`demo-script.md`](demo-script.md) |
| 1:20 → 1:28 | Questions | Les plus votées dans l’app, marquées « Répondu » en direct |
| 1:28 → 1:30 | Fin | Liens dans le chat. **Sondage 4** |

Théorie : 35 min (dont 5 min de démo Studio + Postman) · live : 45 min · questions : 10 min.

## Faire participer en ligne

1. **Un seul lien dans le chat** : <https://supabase-live-qa.vercel.app/qa> (il ouvre la session la plus récente, WCECUV). Ordinateur ou téléphone, chacun ouvre, pose ses questions et vote.
2. **4 sondages**, lancés depuis votre téléphone de speaker (textes à coller ci-dessous).
3. **Le chat Meet** pour les réactions rapides : « écrivez combien de ces 6 choses vous avez déjà codées ».
4. **La démo Studio + Postman** : une table créée, et son API répond tout de suite. C’est le moment qui fait comprendre Supabase.
5. **L’attaque en direct** (étape 04) : `hack.sh` efface tout, puis quelques lignes de SQL, et il n’efface plus rien.
6. **Toutes les langues** : questions en arabe, en hassaniya, en français. L’arabe s’affiche de droite à gauche tout seul.
7. **La fin du live** : le lien de l’app déployée en direct, et leurs questions qui arrivent.

## Les 4 sondages (à copier-coller)

1. **Avez-vous déjà construit un backend ?** · Jamais / Un peu / Oui, souvent
2. **Qu’est-ce qui vous prend le plus de temps ?** · La connexion / Les permissions / L’API / Le déploiement
3. **Vous utilisez déjà l’IA pour coder ?** · Oui, tous les jours / Parfois / Pas encore
4. **Vous essayez Supabase cette semaine ?** · Oui / Peut-être / Pas encore

## Les messages du chat (à préparer)

Au début :

```text
Participez ici, posez vos questions et votez : https://supabase-live-qa.vercel.app/qa
```

À l’étape 08 : le lien de la preview Vercel, suivi de `/qa` (voir le script).

À la fin :

```text
L'app : https://supabase-live-qa.vercel.app
Le code, les slides et la collection Postman : https://github.com/dedahiahmed/supabase-live-qa
```

---

## Les risques et les plans B

| Risque | Prévention | Si ça arrive |
| --- | --- | --- |
| Votre internet coupe (Meet tombe) | Câble Ethernet si possible ; partage de connexion du téléphone prêt ; un co-organisateur a le PDF des slides. | Reconnectez-vous par le téléphone ; le co-organisateur partage le PDF en attendant. |
| Le partage d’écran est flou | Polices déjà grandes ; partagez **une fenêtre** (pas tout l’écran) ; navigateur à 125 %, VS Code zoomé. | Demandez dans le chat « vous lisez bien ? » après le 1er partage. |
| Les notes du speaker visibles | Vue présentateur (`p`) sur votre écran, et ne partagez **que** la fenêtre des slides. | Arrêtez le partage, repartagez la bonne fenêtre. |
| Les limites du Realtime (plan gratuit) | **200 connexions, 100 messages/seconde.** Seul l’écran de la session écoute chaque vote de sondage. | Au-delà d’environ 100 participants : plan Pro pour le mois (25 $). |
| La connexion anonyme bloquée | Limite déjà montée à 1000 par heure. | — |
| Une erreur pendant le live | On ne tape que les lignes clés ; le reste vient des tags. 3 répétitions chronométrées. | `scripts/demo.sh <étape>` : de retour en 30 secondes. |
| Le push du live casse la prod | Le live pousse sur la branche `live` (preview Vercel), jamais sur `main`. | La prod reste sur le code répété. |
| Manque de temps | Règles de temps (0:56, 1:06, 1:12) ; l’étape 06 peut sauter ; la démo MCP est optionnelle. | `scripts/demo.sh` saute à l’étape suivante. |
| Questions impolies ou spam | L’Edge Function filtre ; le speaker supprime en un tap. | Supprimer depuis le téléphone. |

---

## Checklists

### J-7

- [ ] Répétition 1 complète, chronométrée, **enregistrée en vidéo** (la vidéo de secours).
- [ ] Nombre d’inscrits : au-delà d’environ 100, passer le projet en Pro pour le mois.
- [ ] Vercel → Settings → Deployment Protection : **désactiver la protection des previews** (sinon le lien de l’étape 08 demande un compte Vercel).
- [ ] Postman : importer `postman/live-qa.postman_collection.json` et `postman/local.postman_environment.json`.
- [ ] Optionnel : brancher votre assistant IA sur le MCP local (`http://127.0.0.1:54321/mcp`) et répéter la démo IA.

### La veille

- [ ] Répétitions 2 et 3, dont une **par Google Meet** avec un ami (lisibilité du partage).
- [ ] Docker : `npx supabase start` fonctionne ; l’Edge Function a tourné une fois.
- [ ] Une photo `~/Desktop/avatar.jpg` pour l’étape 06.
- [ ] Laptop branché, téléphone chargé, partage de connexion prêt.

### Le jour même, 1 heure avant

- [ ] Prod : connecté comme speaker sur votre téléphone, salle WCECUV ouverte. Ne créez pas d’autre session : `/qa` ouvre toujours la plus récente.
- [ ] Tester la prod depuis un autre téléphone : poser une question, voter. Puis la supprimer.
- [ ] Scène : dans `qa-stage`, `scripts/demo.sh 01`, puis T2 `npx supabase functions serve`, T3 `npm run dev`.
- [ ] Vérifier que la table `books` n’existe pas encore dans Studio local (on la crée en direct).
- [ ] `npx supabase link` fait dans `qa-stage` (pour l’étape 08).

### 15 minutes avant

- [ ] Mode « Ne pas déranger », fermer WhatsApp, Slack, mails.
- [ ] Meet : micro testé, caméra, partage de la fenêtre des slides essayé.
- [ ] Les onglets dans l’ordre (voir le début du script de démo), messages du chat prêts.
- [ ] De l’eau.
