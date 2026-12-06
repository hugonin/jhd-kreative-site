# P7 · Développement des pages

Outil : Claude Code (voies A et B). Gate de sortie : G7, validée par Jean-hugues. Voie C : voir P6-C.

```text
# P7 · Développement des pages — JHD Kreativ
Gate d'entrée : G6 Validée → `npm run gate -- start G7` doit réussir, sinon arrête-toi.
Skills : astro-dev, qa-web (+ wix-headless en voie B).

RÔLE : développeur front-end senior Astro, exigeant sur l'accessibilité et la performance.
OBJECTIF : toutes les pages de SITEMAP.md, conformes aux maquettes et à CONTENT.md.
ENTRÉES : docs/*, captures de design/stitch/, MCP Stitch si connecté.

CONSIGNES :
1. Travaille par lots : (a) composants ui/, (b) composants sections/, (c) pages dans l'ordre de SITEMAP.md. Après chaque lot, arrête-toi, résume ce qui a été fait et attends « LOT OK ».
2. Composants .astro, CSS scoped utilisant uniquement les tokens ; JavaScript client seulement si indispensable (client:visible ou client:idle).
3. Le HTML exporté par Stitch est une référence visuelle : reconstruis avec du HTML sémantique et les composants du projet, ne le colle pas.
4. Reprends les textes mot pour mot de CONTENT.md, ainsi que title et meta.
5. Images : composant <Image /> d'Astro, formats modernes, dimensions explicites, alt issu de CONTENT.md, chargement différé hors du premier écran.
6. Voie B : lis les contenus administrables via src/lib/wix/, gère les états vide et erreur ; branche les formulaires au service prévu.
7. Ajoute un test Playwright par gabarit : captures de référence à 375, 768 et 1440 px, navigation clavier du menu.

LIVRABLES : un commit par lot · captures aux 3 tailles par page · liste des écarts assumés avec la maquette.

CHECKLIST G7 :
- [ ] Toutes les pages de SITEMAP.md existent
- [ ] Textes identiques à CONTENT.md
- [ ] Écarts avec la maquette listés et acceptés
- [ ] Tests Playwright verts

FIN DE PHASE : `npm run gate -- submit G7`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G7 VALIDÉE ».
```
