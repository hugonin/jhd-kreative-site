---
name: jhd-phase
description: Pilote une phase de production JHD Kreativ (P0 à P9) de bout en bout - vérifie la gate d'entrée, charge le prompt et les skills métier, produit les livrables depuis les modèles, lance les contrôles et soumet la gate. À utiliser pour toute demande du type « lance P3 », « on passe au design », « où en est le projet », « GATE G2 VALIDÉE ».
---

# Pilotage d'une phase

Tu orchestres. Les skills métier font le travail spécialisé ; ce skill garantit l'ordre, les livrables et les preuves.

## Correspondance phases, gates, prompts, skills

| Phase | Gate de sortie | Valide | Prompt | Skills à charger | Livrables |
| --- | --- | --- | --- | --- | --- |
| P0 Cadrage | G0 | Client | prompts/P0-cadrage.md | ux-design-b2b | docs/BRIEF.md |
| P1 Stratégie et arborescence | G1 | Jean-hugues | prompts/P1-strategie-arborescence.md | ux-design-b2b | docs/SITEMAP.md |
| P2 Choix de la voie | G2 | Jean-hugues | prompts/P2-choix-voie-technique.md | astro-dev, wix-headless | docs/ARCHITECTURE.md |
| P3 Contenus | G3 | Client | prompts/P3-contenus.md | ux-design-b2b | docs/CONTENT.md |
| P4 Direction artistique | G4a puis G4 | Client | prompts/P4-direction-artistique-stitch.md | ux-design-b2b | design/stitch/directions.md, captures |
| P5 Design system | G5 | Jean-hugues | prompts/P5-design-system.md | ux-design-b2b, astro-dev | docs/DESIGN.md, src/styles/tokens.css |
| P6 Socle technique | G6 | Jean-hugues | prompts/P6-socle-technique.md | astro-dev (+ wix-headless en voie B) | code, URL de prévisualisation |
| P7 Développement | G7 | Jean-hugues | prompts/P7-developpement.md | astro-dev, qa-web (+ wix-headless) | pages, tests |
| P6-C Wix Studio (voie C) | G7 | Jean-hugues | prompts/P6-C-construction-wix-studio.md | wix-headless | site Studio Two |
| P8 Recette | G8 | Jean-hugues | prompts/P8-recette.md | qa-web | docs/RECETTE.md |
| P9 Mise en ligne | G9 | Client | prompts/P9-mise-en-ligne-passation.md | qa-web, astro-dev ou wix-headless | docs/GUIDE-CLIENT.md, docs/PV-LIVRAISON.md |

En voie C, marque G6 non applicable : `npm run gate -- na G6 --reason "voie C"`.

## Procédure

1. **État** : `npm run gate -- status`. Identifie la phase demandée et sa gate de sortie.
2. **Gate d'entrée** : `npm run gate -- start Gn`. Si la commande refuse, arrête-toi : dis quelle gate manque et ce qu'il faut pour la valider. Ne produis rien de la phase demandée.
3. **Charger** : lis le prompt de la phase, puis les skills de la colonne « Skills à charger », puis les livrables validés des phases précédentes. Le prompt est le cahier des charges ; les skills donnent le savoir-faire.
4. **Questions d'abord** : si une information bloquante manque, pose au maximum 10 questions groupées, puis attends. Une information non bloquante devient [À CONFIRMER] dans le livrable.
5. **Produire** : remplis le modèle déjà présent dans docs/ (copié depuis templates/). Garde sa structure ; supprime les lignes d'exemple vides que tu n'utilises pas.
6. **Contrôler** : `npm run gate -- submit Gn`. En cas d'échec, corrige ce que tu peux. Ce qui dépend de Jean-hugues ou du client (preuve, décision) reste marqué et part dans les questions ouvertes ; la gate reste « En cours ».
7. **Présenter** (format fixe, court) :
   - Livrables produits (chemins)
   - Résultat des contrôles automatiques
   - Checklist humaine du prompt, chaque ligne cochée ou non, avec sa preuve
   - Questions ouvertes et décisions attendues
   - La phrase attendue : « GATE Gn VALIDÉE » (et par qui : Jean-hugues ou le client)
8. **Valider** : uniquement après la phrase exacte « GATE Gn VALIDÉE » écrite par Jean-hugues. Lance `npm run gate -- validate Gn --by "<Jean-hugues | Client (nom)>" --hours <temps estimé> [--notes "réserves"]`. Annonce la phase suivante, sans la commencer.

## Cas particuliers

- **Demande de modification d'un livrable validé** : `npm run gate -- reopen Gn --reason "<demande>"`, puis refais la phase concernée. Les gates suivantes rouvertes devront être resoumises.
- **Demande de sauter une phase** : refuse poliment, rappelle la gate manquante, propose le chemin le plus court pour la valider (souvent une version minimale du livrable).
- **Projet pilote ou interne** : Jean-hugues est à la fois le client et le valideur ; la règle ne change pas, seule la mention `--by` change (« Jean-hugues (client) »).
- **Temps passé** : demande-le à Jean-hugues au moment de la validation s'il ne l'a pas donné. C'est la donnée qui servira à ses devis.
