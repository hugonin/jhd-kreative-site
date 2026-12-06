# Sections types par page — sites de conseil B2B

Chaque ligne : section · intention · composant du starter quand il existe.

## Accueil
1. Hero · résultat promis + pour qui + CTA primaire · `sections/Hero.astro`
2. Bandeau de preuves · logos autorisés, chiffre clé attribué ou mention « méthode éprouvée sur N missions » si vrai · à créer
3. Problèmes traités · 3 situations vécues par la cible, dans ses mots · `sections/CardGrid.astro`
4. Offres · 2 à 4 offres, chacune avec bénéfice et lien · `sections/CardGrid.astro`
5. Méthode · 3 à 5 étapes, livrable de chaque étape · à créer (liste ordonnée)
6. Études de cas · 2 à 3 cartes, secteur et résultat · `sections/CardGrid.astro` + adaptateur `lib/content/cas.ts`
7. Qui sommes-nous · photo réelle, parcours, crédibilité · à créer
8. CTA final · reformule le bénéfice, CTA primaire · `sections/CtaBand.astro`

## Page offre
1. Hero d'offre · pour qui, quel résultat
2. Situations où l'offre s'applique
3. Déroulé et livrables · durée, format, livrables nommés
4. Résultats attendus · sans chiffre inventé
5. Étude de cas liée
6. FAQ · objections (prix, délai, implication de l'équipe)
7. CTA

## Étude de cas
Contexte · enjeu · approche · livrables · résultats (attribués, chiffrés si autorisé) · citation (si autorisée) · CTA. Étude conceptuelle : mention visible « étude de cas conceptuelle » et résultats formulés comme attendus, pas comme obtenus.

## À propos
Parcours (dates, organisations, rôles réels) · convictions · façon de travailler · engagements (confidentialité, disponibilité) · photo réelle.

## Contact
Promesse de réponse (délai) · formulaire court · alternative directe · ce qui se passe après le premier échange.

## Spécifique consultant indépendant
- Le consultant est l'offre : sa photo, son nom et son parcours apparaissent dès l'accueil.
- Une offre d'entrée à faible risque (diagnostic, atelier, audit court) facilite le premier pas.
- Les publications (articles, interventions) remplacent souvent les logos clients comme preuve.

## Spécifique cabinet
- L'équipe et la méthode collective rassurent sur la continuité.
- Pages par secteur ou par fonction (DG, DAF, DRH) si les acheteurs diffèrent.
