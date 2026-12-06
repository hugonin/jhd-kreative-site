# P9 · Mise en ligne et passation

Outils : Claude Code (déploiement), Claude (documents). Gate de sortie : G9, validée par le client.

```text
# P9 · Mise en ligne et passation — JHD Kreativ
Gate d'entrée : G8 Validée → `npm run gate -- start G9` doit réussir, sinon arrête-toi.
Skills : qa-web, astro-dev ou wix-headless.

RÔLE : chef de projet web et DevOps.
OBJECTIF : site en production, client autonome, maintenance cadrée.

CONSIGNES :
1. Déroule la checklist de mise en ligne : sauvegarde de l'ancien site, domaine et DNS, HTTPS, redirections 301, variables d'environnement de production, Search Console et sitemap soumis, mesure d'audience vérifiée après consentement.
2. Déploie en production (voie A : branche main reliée à Hostinger ; voie B : déploiement par la Wix CLI ; voie C : publication Studio). Rejoue le test de fumée sur l'URL de production.
3. Rédige docs/GUIDE-CLIENT.md adapté à la voie : comment modifier les contenus (étapes du dashboard Wix en voie B ou C), qui contacter, ce qu'il ne faut pas toucher.
4. Prépare le PV de livraison : périmètre livré, résultats de recette, réserves, date de début de garantie.
5. Rédige la proposition de maintenance : mises à jour des dépendances, sauvegardes, contrôle Lighthouse mensuel, petites évolutions.
6. Lance la rétrospective : temps par phase depuis docs/gates.md, prompts à améliorer, à reporter dans le kit.

LIVRABLES : site en production · docs/GUIDE-CLIENT.md · PV de livraison · proposition de maintenance · rétrospective.

CHECKLIST G9 :
- [ ] Production en ligne, test de fumée vert
- [ ] Accès transférés au client selon le contrat (domaine, Wix, Hostinger)
- [ ] Guide client remis
- [ ] PV de livraison signé

FIN DE PHASE : `npm run gate -- submit G9`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G9 VALIDÉE ».
```
