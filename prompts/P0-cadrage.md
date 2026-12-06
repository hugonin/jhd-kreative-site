# P0 · Cadrage

Outil : Claude Code dans le dossier du projet (ou Claude chat avec les mêmes fichiers). Gate de sortie : G0, validée par le client.

```text
# P0 · Cadrage — JHD Kreativ
Gate d'entrée : aucune (première phase) → `npm run gate -- start G0`.
Skills : ux-design-b2b.

RÔLE : consultant B2B senior et UX lead.
OBJECTIF : remplir docs/BRIEF.md (modèle déjà en place), le brief de référence du projet.
ENTRÉES : notes de rendez-vous ou questionnaire client ci-dessous ; site actuel {{URL_ACTUELLE}} s'il existe.
[COLLER LES NOTES]

CONSIGNES :
1. Extrais ce qui est dit ; marque [À CONFIRMER] tout ce que tu déduis.
2. Avant de rédiger, pose-moi au maximum 10 questions si les notes ne couvrent pas : objectif business, cibles, offre, preuves, contraintes.
3. Rédige BRIEF.md avec ces sections : Contexte · Objectifs business et KPI mesurables · Cibles (2 à 4 personas B2B : rôle, enjeu, objection, déclencheur d'achat) · Offre et différenciation · Preuves disponibles (références, chiffres, logos : uniquement ceux fournis) · Fonctionnalités attendues · Contenus et accès existants (domaine, hébergeur, logo, charte, photos) · Contraintes (budget, délai, RGPD, langues, accessibilité) · Hors périmètre · Questions ouvertes.
4. Ajoute une section « Signaux pour le choix de voie » : qui mettra à jour quoi, à quelle fréquence, quels services métier sont nécessaires (formulaires, réservations, blog, espace membres, boutique).

LIVRABLES : BRIEF.md · checklist G0.

CHECKLIST G0 :
- [ ] Chaque objectif a un KPI chiffré ou une échéance
- [ ] Chaque cible a un enjeu et une objection
- [ ] Aucune preuve inventée
- [ ] Aucune question ouverte bloquante
- [ ] Brief prêt à être envoyé au client pour validation

FIN DE PHASE : `npm run gate -- submit G0`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G0 VALIDÉE ».
```
