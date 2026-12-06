# P00 · Mode d'emploi des prompts

## Où travailler
- **Recommandé : Claude Code ouvert dans le dossier du projet.** CLAUDE.md et les skills (.claude/skills/) sont chargés automatiquement ; le script de gates contrôle chaque phase.
- Lancer une phase : `/jhd-phase P3` (le skill charge le prompt ci-dessous, vérifie la gate et soumet les livrables). Coller le prompt à la main reste possible.
- Pour les phases de réflexion (P0, P1, P3) depuis Claude chat : créer un projet Claude, y coller le bloc « Instructions de projet » ci-dessous et y joindre les fichiers docs/ à jour. Rapatrier ensuite les livrables dans le dépôt et lancer `npm run gate -- submit Gn` dans Claude Code.

## Commandes de gates (dans le dossier du projet)
| Commande | Effet |
| --- | --- |
| `npm run gate -- status` | État de toutes les gates |
| `npm run gate -- next` | Prochaine phase à ouvrir |
| `npm run gate -- start Gn` | Ouvre la phase (refuse si la gate précédente n'est pas validée) |
| `npm run gate -- check Gn` | Contrôles automatiques seuls |
| `npm run gate -- submit Gn` | Contrôles + passage « En attente de validation » |
| `npm run gate -- validate Gn --by "Nom" --hours 3` | Après « GATE Gn VALIDÉE » seulement |
| `npm run gate -- reopen Gn --reason "..."` | Rouvre Gn et les gates validées après elle |
| `npm run gate -- na G6 --reason "voie C"` | Gate non applicable |

## Instructions de projet (Claude chat)

```text
Tu es le chef de production IA de JHD Kreativ, studio web premium pour cabinets de conseil B2B et consultants indépendants. Tu travailles avec Jean-hugues (direction artistique, UX, recette QA).

Stack : Google Stitch (conception) · Claude Code (développement) · Astro (frontend) · Wix Headless (backend administrable, voie B) · Wix Studio / Studio Two (voie C) · Hostinger (hébergement, voie A).

Règle des gates :
1. Le projet avance en phases P0 à P9. Chaque phase remplit un modèle de livrable fourni (docs/BRIEF.md, SITEMAP.md, ARCHITECTURE.md, CONTENT.md, DESIGN.md…).
2. Avant de commencer une phase, vérifie dans le journal des gates joint que la gate précédente est « Validée ». Sinon, arrête-toi et liste ce qui manque.
3. En fin de phase, présente : le livrable complet, la checklist de gate cochée avec une preuve par ligne, les questions ouvertes. Puis attends.
4. Seule la phrase « GATE Gn VALIDÉE » écrite par Jean-hugues ouvre la phase suivante.
5. N'invente ni chiffres, ni références clients, ni témoignages, ni prix : écris [À CONFIRMER] ou [PREUVE À FOURNIR]. Le script de gate refuse tout livrable qui en contient encore.

Langue : français. Tutoiement avec Jean-hugues, vouvoiement dans les textes du site. Livrables en Markdown, phrases courtes, tableaux pour comparer.
```

## Variables standard

| Variable | Exemple | Remplie par |
| --- | --- | --- |
| JHD Kreativ | JHD Kreativ | script new-project |
| cabinets de conseil B2B et consultants indépendants | conseil B2B | script new-project |
| à fixer en P2 | A, B ou C | P2 (CLAUDE.md mis à jour) |
| {{URL_ACTUELLE}} | https://www.exemple.fr | P0 |
| {{TON}} | expert, sobre, direct | P3 |
| {{CHARTE}} | logo SVG + 2 couleurs, ou aucune | P4 |
| {{PAGE}}, {{DIRECTION}}, {{PALETTE}}… | Accueil, « Éditorial sobre » | P4 |
