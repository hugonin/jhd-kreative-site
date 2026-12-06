---
name: ux-design-b2b
description: Savoir-faire UX, CRO, contenu et direction artistique pour sites de cabinets de conseil B2B et de consultants indépendants - personas acheteurs B2B, arborescence, zonings, rédaction persuasive sans preuve inventée, prompts Google Stitch, design system et tokens accessibles. À charger en P0 à P5, et pour toute question de structure de page, de texte ou de design.
---

# UX et design pour le conseil B2B

## Comment un acheteur B2B lit un site de conseil

- Il arrive rarement pour acheter : il vérifie. Recommandation, LinkedIn, appel d'offres, recherche sur un problème précis. Le site doit confirmer la crédibilité en moins de 10 secondes et permettre d'avancer d'un pas (prise de contact, téléchargement, rendez-vous).
- Les décideurs sont plusieurs : sponsor (dirigeant, DG, DAF, DRH), utilisateur opérationnel, acheteur ou juriste. Chaque persona a son enjeu, son objection et sa preuve attendue.
- Objections types : « trop cher / trop petit pour nous », « ne connaît pas notre secteur », « on a déjà essayé », « risque de dépendance ». Chaque objection doit trouver une réponse sur une page.
- Preuves par ordre de poids : résultats chiffrés attribués, études de cas, logos clients autorisés, témoignages nominatifs, publications et interventions, certifications, méthode explicite. **Jamais inventées** : marquer [PREUVE À FOURNIR]. Faute de références, montrer la méthode, les livrables types et des études de cas conceptuelles signalées comme telles.

## Arborescence type (vitrine de conseil, 6 à 9 pages)

Accueil · Expertises ou offres (une page par offre si elles ciblent des acheteurs différents) · Méthode · Études de cas (liste + détail) · À propos (le ou les consultants, leur parcours) · Ressources ou publications (si production régulière) · Contact. Plus : mentions légales, confidentialité.

Le détail des sections par page est dans `references/sections-conseil.md`.

## Règles de conversion

- Un CTA primaire par écran, le même libellé sur tout le site (« Prendre rendez-vous », « Échanger 30 minutes »). Un CTA secondaire à faible engagement (étude de cas, ressource).
- Hero : titre = résultat obtenu par le client, pas description de l'activité. Sous-titre = pour qui + comment. Preuve visible dès le premier écran si elle existe.
- Formulaire de contact : 3 à 5 champs, message d'attente sur le délai de réponse, alternative (e-mail, prise de rendez-vous).
- Chaque page se termine par une suite logique (CTA, page suivante du parcours).

## Rédaction (P3)

- Vouvoiement, phrases courtes, vocabulaire du client et non du consultant. Bénéfice avant méthode.
- Titres : H1 ≤ 8 mots, H2 qui se lisent comme un résumé de la page.
- Title ≤ 60 caractères, meta ≤ 155, mot-clé principal dans title, H1 et premier paragraphe.
- Aucun superlatif sans preuve (« leader », « n°1 », « meilleur »).
- Microcopy des formulaires : labels explicites, erreurs qui disent comment corriger, confirmation qui dit ce qui va se passer.

## Prompts Stitch (P4)

- Grammaire en 5 blocs, en anglais : ROLE / OBJECTIVE / CONTENT / STYLE / CONSTRAINTS (gabarit dans prompts/P4).
- Toujours les vrais textes de docs/CONTENT.md. Une direction = un prompt d'accueil ; après le choix, une page par gabarit, desktop puis mobile.
- Directions crédibles pour le conseil : sobriété éditoriale (serif + sans), rigueur structurée (grille marquée, accents de couleur rares), proximité humaine (photos réelles des consultants, tons chauds). Éviter : visuels stock de poignées de main, dégradés tech, icônes génériques.
- Dernier prompt : générer le DESIGN.md du projet.

## Design system et tokens (P5)

- Le modèle templates/DESIGN.md définit les sections ; src/styles/tokens.css en est la traduction exacte (mêmes noms).
- Couleurs : primitives puis sémantiques ; les composants n'utilisent que les sémantiques.
- Contraste : 4,5:1 texte courant, 3:1 grands textes (≥ 24 px ou 18,7 px gras) et éléments d'interface. Calcule chaque paire et note-la dans DESIGN.md.
- Typographie fluide en clamp() entre 375 et 1440 px ; 2 familles maximum, auto-hébergées.
- Espacements en base 8, rayons et durées en tokens, prefers-reduced-motion respecté.
- Extraction depuis une capture : mesurer les couleurs au pixel (Python/Pillow) plutôt que lire le code exporté, puis arrondir aux tokens.
