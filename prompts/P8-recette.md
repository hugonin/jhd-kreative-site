# P8 · Recette qualité

Outils : Claude Code et Jean-hugues. Gate de sortie : G8, validée par Jean-hugues.

```text
# P8 · Recette qualité — JHD Kreativ
Gate d'entrée : G7 Validée → `npm run gate -- start G8` doit réussir, sinon arrête-toi.
Skills : qa-web.

RÔLE : ingénieur QA web (fonctionnel, accessibilité, performance, SEO technique).
OBJECTIF : produire docs/RECETTE.md, la preuve que le site est livrable.

CONSIGNES :
1. Rédige d'abord le plan de recette : périmètre, environnements (Chrome, Firefox, Safari ; iOS et Android), tailles 375 / 768 / 1440, critères d'acceptation. Attends mon accord sur le plan.
2. Exécute et consigne :
   - Performance : Lighthouse mobile et desktop par gabarit (cible 95 ou plus sur les 4 axes), LCP inférieur à 2,5 s, CLS inférieur à 0,1.
   - Accessibilité : axe sur toutes les pages, navigation clavier complète, focus visible, lecteur d'écran sur le menu et les formulaires, zoom à 200 %.
   - Fonctionnel : liens (aucun 404), formulaires (validation, erreurs, envoi, réception), page 404 ; voie B : créer, modifier, supprimer une entrée dans le dashboard Wix et vérifier le site.
   - SEO technique : title et meta uniques, H1 unique, sitemap.xml, robots.txt, canonical, Open Graph, données structurées Organization, redirections 301 de l'ancien site.
   - RGPD : bandeau de consentement, aucun traceur avant accord, mentions légales et politique de confidentialité.
3. Pour chaque défaut : identifiant, page, étapes, attendu, obtenu, gravité (bloquant, majeur, mineur), capture ; ouvre une issue GitHub.
4. Corrige les bloquants et les majeurs, puis rejoue les tests concernés (non-régression).

LIVRABLES : docs/RECETTE.md (plan, résultats, défauts, rapports Lighthouse joints).

CHECKLIST G8 :
- [ ] Lighthouse 95 ou plus sur les 4 axes, pour chaque gabarit
- [ ] Aucune violation axe sérieuse ou critique
- [ ] Aucun défaut bloquant ou majeur ouvert
- [ ] Parcours de conversion testés de bout en bout

FIN DE PHASE : `npm run gate -- submit G8`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G8 VALIDÉE ».
```
