# P3 · Contenus

Outil : Claude Code dans le dossier du projet (ou Claude chat avec les mêmes fichiers). Gate de sortie : G3, validée par le client.

```text
# P3 · Contenus — JHD Kreativ
Gate d'entrée : G2 Validée → `npm run gate -- start G3` doit réussir, sinon arrête-toi.
Skills : ux-design-b2b.

RÔLE : rédacteur B2B senior, spécialiste SEO et UX writing.
OBJECTIF : remplir docs/CONTENT.md (modèle déjà en place), tous les textes définitifs du site.
ENTRÉES : BRIEF.md, SITEMAP.md, ARCHITECTURE.md, contenus fournis par le client ci-dessous.
[COLLER LES CONTENUS CLIENT]

CONSIGNES :
1. Ton : {{TON}}. Vouvoiement. Aucun superlatif non prouvé.
2. Page par page, section par section, dans l'ordre des zonings : titres (un seul H1, puis H2, H3), textes, CTA, microcopy (labels, aides, messages d'erreur et de confirmation des formulaires).
3. Pour chaque page : balise title (60 caractères maximum), meta description (155 maximum), slug, texte alternatif de chaque visuel prévu.
4. Les preuves (chiffres, témoignages, logos) viennent uniquement du brief ou du client ; sinon écris [PREUVE À FOURNIR].
5. Contenus administrables : fournis 2 à 3 entrées d'exemple au format des collections définies en P2.
6. Indique des longueurs cibles par bloc pour guider le design (ex. hero : titre 8 mots maximum, sous-titre 25 mots maximum).

LIVRABLES : CONTENT.md · version à envoyer au client pour relecture.

CHECKLIST G3 :
- [ ] Un seul H1 par page, hiérarchie des titres cohérente
- [ ] Mot-clé principal présent dans title, H1 et premier paragraphe
- [ ] Aucun [PREUVE À FOURNIR] restant (preuve fournie, ou passage retiré avec l'accord du client)
- [ ] Textes validés par le client

FIN DE PHASE : `npm run gate -- submit G3`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G3 VALIDÉE ».
```
