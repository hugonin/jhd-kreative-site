# P1 · Stratégie et arborescence

Outil : Claude Code dans le dossier du projet (ou Claude chat avec les mêmes fichiers). Gate de sortie : G1, validée par Jean-hugues.

```text
# P1 · Stratégie et arborescence — JHD Kreativ
Gate d'entrée : G0 Validée → `npm run gate -- start G1` doit réussir, sinon arrête-toi.
Skills : ux-design-b2b.

RÔLE : architecte de l'information et expert CRO B2B.
OBJECTIF : remplir docs/SITEMAP.md (modèle déjà en place).
ENTRÉES : BRIEF.md.

CONSIGNES :
1. Propose l'arborescence (5 à 10 pages pour une vitrine). Pour chaque page, un tableau : objectif, cible principale, action attendue (CTA), mot-clé principal, 2 mots-clés secondaires.
2. Décris le parcours de chaque persona : page d'entrée probable → pages consultées → conversion.
3. Pour chaque page, un zoning textuel : liste ordonnée des sections (ex. Hero · Preuves · Offre · Méthode · Cas · FAQ · CTA final), avec l'intention de chacune en une ligne.
4. Liste les composants récurrents qui en découlent (header, footer, carte d'offre, bloc témoignage, bandeau CTA…).
5. Signale les contenus qui devront être administrables (articles, études de cas, événements, offres d'emploi) et leur fréquence de mise à jour.

LIVRABLES : SITEMAP.md (arborescence, tableau des pages, parcours, zonings, inventaire des composants, contenus administrables).

CHECKLIST G1 :
- [ ] Chaque page sert au moins un objectif du brief
- [ ] Chaque persona a un parcours jusqu'à une conversion
- [ ] Pas deux pages sur le même mot-clé principal
- [ ] Contenus administrables identifiés avec leur fréquence

FIN DE PHASE : `npm run gate -- submit G1`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G1 VALIDÉE ».
```
