# Le talk : déroulé, slides et script

**« From Zero to Backend in 90 Minutes: Understanding Supabase »** · Supabase Builder, Nouakchott.

| Fichier | Rôle |
| --- | --- |
| [`slides.md`](slides.md) | Les slides (Marp), avec les notes du speaker sous chaque slide |
| [`slides.pdf`](slides.pdf) | La version PDF : le plan B, à copier sur une clé USB et sur le téléphone |
| [`slides.html`](slides.html) | Pour présenter : ouvrir dans Chrome, touche `p` = vue présentateur (notes + chrono) |
| En ligne | <https://supabase-live-qa.vercel.app/slides> : la même version, depuis n’importe quel ordinateur (`p` = vue présentateur) |
| [`demo-script.md`](demo-script.md) | Le live, étape par étape : quoi taper, quoi dire, quoi faire si ça casse |
| [`diagrams/`](diagrams/) | Les schémas : backend classique, Supabase, RLS |

Régénérer les exports après une modification des slides :

```bash
cd talk
npx @marp-team/marp-cli@4.5.1 slides.md --html --allow-local-files -o slides.html
npx @marp-team/marp-cli@4.5.1 slides.md --html --allow-local-files --pdf-notes -o slides.pdf
```

---

## Le déroulé (90 minutes)

| Temps | Partie | Ce qui se passe |
| --- | --- | --- |
| 0:00 → 0:03 | Ouverture | QR code à l’écran : le public rejoint l’app finale (déjà en ligne). **Sondage 1** : « Avez-vous déjà construit un backend ? » |
| 0:03 → 0:09 | 1 · BaaS | Les 6 jobs d’un backend, le problème, BaaS = louer au lieu de construire, pourquoi ça compte ici |
| 0:09 → 0:15 | 2 · Classique vs Supabase | Les deux schémas, le tableau « construire vs recevoir », les limites. **Sondage 2** : « Qu’est-ce qui vous prend le plus de temps ? » |
| 0:15 → 0:30 | 3 · Comment ça marche | Postgres, API auto, GRANT, Auth, **RLS** (avec le **quiz**, sondage 3), Storage, Realtime, Edge Functions |
| 0:30 → 1:20 | 4 · Live | 8 étapes, de zéro à en ligne : voir [`demo-script.md`](demo-script.md) |
| 1:20 → 1:28 | Questions | Les plus votées dans l’app, marquées « Répondu » en direct |
| 1:28 → 1:30 | Fin | **Sondage 4** : « Vous essayez Supabase cette semaine ? », ressources, QR du dépôt |

Théorie : 30 min · live : 50 min · questions : 10 min.

## Faire participer la salle

1. **Ils utilisent le produit dès la 1re minute.** Les questions du talk passent par l’app qu’ils verront construire.
2. **4 sondages** aux transitions, lancés depuis votre téléphone (préparez les textes dans vos notes pour les coller).
3. **Le quiz RLS** : « Aïcha lance `delete from questions`, combien disparaissent ? » La moitié de la salle se trompe : parfait pour expliquer.
4. **L’attaque en direct** (étape 04) : `hack.sh` efface tout, puis 6 lignes de SQL, et il n’efface plus rien.
5. **Toutes les langues** : invitez à poser les questions en arabe, en hassaniya, en français. Le texte arabe s’affiche de droite à gauche tout seul.
6. **La révélation finale** : le QR code de l’app déployée en direct, et leurs questions qui arrivent.
7. En option, un petit cadeau pour l’auteur de la question la plus votée.

## Les risques et les plans B

| Risque | Prévention | Si ça arrive |
| --- | --- | --- |
| Pas d’internet sur scène | Le live est 100 % local (Docker, images déjà téléchargées, pas de Google Fonts, QR généré par l’app). PDF des slides en local. | Le public utilise la 4G. Si la prod ne répond pas : sondages à main levée, questions à l’oral, l’étape 08 expliquée sur sa slide. |
| Toute la salle derrière la même IP (Wi-Fi) | Connexions anonymes : la limite par défaut est **30 par heure et par IP**. Montez-la à 1000 la veille. La connexion se fait dans le navigateur, jamais depuis le serveur. | Dashboard → Authentication → Rate Limits : 1 minute. |
| Le lien magique du speaker | L’email intégré de Supabase n’envoie qu’aux membres de l’organisation, 2 emails par heure. Le public utilise la connexion anonyme. | Connectez-vous le matin et gardez la session. |
| Les limites du Realtime (plan gratuit) | **200 connexions, 100 messages/seconde.** Chaque changement part vers chaque téléphone. Un vote = 1 événement (le compteur est sur la question) ; seul l’écran écoute chaque vote de sondage. | Les clients se reconnectent seuls. Au-delà d’environ 100 personnes : plan Pro pour le mois de l’événement (25 $). |
| Une erreur pendant le live | On ne tape que les lignes clés ; le reste vient des tags. 3 répétitions chronométrées. | `scripts/demo.sh <étape>` : de retour en 30 secondes. |
| Le push du live casse la prod | Le live pousse sur la branche `live` (preview Vercel), jamais sur `main`. | La prod reste sur le code répété. |
| Manque de temps | Règles de temps (0:55, 1:07, 1:13) ; l’étape 06 peut sauter ; l’étape 07 peut être expliquée sans être tapée. | `scripts/demo.sh` saute à l’étape suivante. |
| Le laptop lâche | PDF sur clé USB et téléphone, dépôt sur GitHub, vidéo de la répétition. | Lire la vidéo, commenter en direct. |
| Questions impolies ou spam | L’Edge Function filtre ; le speaker supprime en un tap. | Supprimer depuis le téléphone. |

---

## Checklists

### J-7

- [ ] Répétition 1 complète, chronométrée, **enregistrée en vidéo** (QuickTime → nouvel enregistrement d’écran) : c’est la vidéo de secours.
- [ ] Nombre de participants attendu : au-delà d’environ 100, passer le projet en Pro pour le mois.
- [ ] Projet Vercel connecté au dépôt GitHub. Settings → Deployment Protection : **désactiver la protection des previews**, sinon le public ne peut pas ouvrir l’URL de l’étape 08.
- [ ] Supabase cloud : anonyme activé, limite anonyme à 1000/h, Site URL et Redirect URLs de Vercel.

### La veille

- [ ] Répétitions 2 et 3.
- [ ] Docker : `npx supabase start` fonctionne ; l’Edge Function a tourné une fois (son cache sert hors ligne). Pas de `supabase stop --no-backup` après.
- [ ] Exporter les slides (`slides.pdf`, `slides.html`), copier le PDF sur une clé USB et sur le téléphone.
- [ ] Une photo `~/Desktop/avatar.jpg` pour l’étape 06.
- [ ] Laptop et téléphone chargés, adaptateur HDMI/USB-C, rallonge.

### Le matin

- [ ] Prod : se connecter sur `/speaker` (lien magique), créer la session du jour, noter le **CODE**.
- [ ] Tester la prod avec deux téléphones (un en 4G, un sur le Wi-Fi de la salle) : poser une question, voter, sondage.
- [ ] Scène : `scripts/demo.sh 01` dans `qa-stage`, puis T2 `npx supabase functions serve`, T3 `npm run dev`.
- [ ] `npx supabase link` fait dans `qa-stage` (pour l’étape 08).

### 30 minutes avant

- [ ] Mode « Ne pas déranger », fermer WhatsApp, Slack, mails.
- [ ] Projecteur branché : vérifier l’écran `/screen` (lisible au fond de la salle ? QR scannable ?).
- [ ] VS Code zoomé, terminaux en police 20, navigateur à 125 %.
- [ ] Les onglets dans l’ordre (voir le début du script de démo).
- [ ] Téléphone : salle de prod ouverte en speaker, textes des 4 sondages prêts à coller.
- [ ] De l’eau.

## Les 4 sondages (à copier-coller)

1. **Avez-vous déjà construit un backend ?** · Jamais / Un peu / Oui, souvent
2. **Qu’est-ce qui vous prend le plus de temps ?** · La connexion / Les permissions / L’API / Le déploiement
3. **Aïcha lance « delete from questions ». Combien disparaissent ?** · Toutes / Seulement les siennes / Aucune
4. **Vous essayez Supabase cette semaine ?** · Oui ! / Peut-être / Pas encore
