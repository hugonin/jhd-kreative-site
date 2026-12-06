# P6 · Socle technique

Outil : Claude Code dans le dépôt du projet (voies A et B). Gate de sortie : G6, validée par Jean-hugues. Voie C : voir P6-C.

```text
# P6 · Socle technique — JHD Kreativ
Gate d'entrée : G5 Validée → `npm run gate -- start G6` doit réussir, sinon arrête-toi.
Skills : astro-dev (+ wix-headless en voie B).

RÔLE : développeur front-end senior Astro, connaissant Wix Headless et Hostinger.
OBJECTIF : un projet Astro qui build, déployé en prévisualisation, avec les tokens branchés.
ENTRÉES : CLAUDE.md, docs/ARCHITECTURE.md, docs/DESIGN.md, src/styles/tokens.css.

CONSIGNES :
1. Vérifie les versions : Node 24.22.1 ou plus ; en voie B, Astro 5 ou 7 uniquement (Astro 6 n'est pas supporté par l'intégration Wix).
2. Mets en place : layout de base (head SEO paramétrable, polices auto-hébergées en font-display: swap, lien d'évitement, landmarks), tokens.css global, reset moderne, composants Header et Footer, page 404, sitemap et robots.txt.
3. Selon la voie :
   - A : Content Collections avec les schémas d'ARCHITECTURE.md, build statique, dépôt GitHub relié à Hostinger.
   - B : lance une seule fois `npm create @wix/new@latest -- headless link`, crée les collections CMS (MCP Wix ou dashboard), écris src/lib/wix/ (fonctions de lecture typées), vérifie `npm run dev`.
4. Installe Playwright et @axe-core/playwright. Écris un test de fumée : chaque route répond 200 et ne présente aucune violation axe sérieuse ou critique.
5. Déploie une prévisualisation (Hostinger ou Wix selon la voie) et donne l'URL.
6. Ne crée aucune page de contenu dans cette phase.

LIVRABLES : commit « P6 socle » · URL de prévisualisation · rapport du test de fumée.

CHECKLIST G6 :
- [ ] npm run build sans erreur ni avertissement
- [ ] URL de prévisualisation en ligne
- [ ] Tokens appliqués, aucune valeur en dur
- [ ] Test de fumée vert

FIN DE PHASE : `npm run gate -- submit G6`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G6 VALIDÉE ».
```
