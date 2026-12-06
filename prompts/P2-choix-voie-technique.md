# P2 · Choix de la voie technique

Outil : Claude Code dans le dossier du projet (ou Claude chat avec les mêmes fichiers). Gate de sortie : G2, validée par Jean-hugues.

```text
# P2 · Choix de la voie technique — JHD Kreativ
Gate d'entrée : G1 Validée → `npm run gate -- start G2` doit réussir, sinon arrête-toi.
Skills : astro-dev, wix-headless.

RÔLE : architecte web (Astro, Wix Headless, Wix Studio, Hostinger).
OBJECTIF : remplir docs/ARCHITECTURE.md (modèle déjà en place) et figer la voie A, B ou C.
ENTRÉES : BRIEF.md, SITEMAP.md.

CONSIGNES :
1. Réponds aux deux questions de décision en citant le brief :
   Q1. Le client modifie-t-il lui-même la mise en page ? → oui = voie C (Wix Studio).
   Q2. Le client édite-t-il des contenus, ou faut-il des services métier (CMS, formulaires gérés, réservations, boutique, membres, blog) ? → oui = voie B (Astro + Wix Headless) ; non = voie A (Astro statique sur Hostinger).
   En cas de doute entre A et B, recommande A et explique comment passer en B plus tard.
2. Remplis la grille : fréquence de mise à jour, éditeurs côté client, services métier, exigences SEO, performance, budget récurrent, délai, compétences du client. Conclus par la voie retenue et l'alternative écartée, avec la raison.
3. Détaille selon la voie :
   - A : mode de rendu (statique par défaut), Content Collections et leurs schémas, solution de formulaire, hébergement Hostinger, domaine.
   - B : services Wix utilisés, collections CMS (nom, champs, types, permissions), qui édite quoi dans le dashboard, version d'Astro compatible (5 ou 7, pas 6), plan Wix à prévoir.
   - C : modèle Studio Two, sections, collections CMS, rôles des collaborateurs.
4. Liste les intégrations (mesure d'audience conforme RGPD, consentement cookies, CRM, newsletter) et les redirections 301 depuis l'ancien site.
5. Liste les coûts récurrents à intégrer au devis (hébergement, plan Wix, domaine). N'invente aucun prix : écris « à vérifier » sans source.

LIVRABLES : ARCHITECTURE.md.

CHECKLIST G2 :
- [ ] Voie figée et justifiée par des citations du brief
- [ ] Modèle de données complet (collections, champs, éditeurs)
- [ ] Contraintes de version vérifiées
- [ ] Coûts récurrents listés pour le devis

FIN DE PHASE : `npm run gate -- submit G2`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G2 VALIDÉE ».
```
