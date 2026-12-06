---
name: astro-dev
description: Conventions de développement Astro de JHD Kreativ sur la base starter-astro - structure, composants ui/ et sections/, tokens CSS, adaptateurs de contenu, images, performance, SEO technique, déploiement statique sur Hostinger. À charger en P2 (faisabilité), P5 (tokens), P6, P7 et P9 pour tout code Astro.
---

# Développement Astro (starter JHD Kreativ)

## Socle
- Astro 7 (`astro@^7.4`), sortie `static` par défaut. En voie B, Astro 5 ou 7 uniquement : l'intégration Wix ne supporte pas Astro 6.
- Node ≥ 22.23 pour Astro 7 ; ≥ 24.22.1 si la Wix CLI est utilisée.
- Le starter build et passe `npm run qa` dès sa copie. Garde-le vert à chaque lot.

## Structure
```text
src/
├── site.config.ts          nom, navigation, CTA principal, e-mail (rempli depuis CONTENT.md)
├── styles/tokens.css       seule source des valeurs (couleurs, typo, espacements, rayons, durées)
├── styles/global.css       reset + bases typographiques
├── layouts/BaseLayout.astro head SEO complet, lien d'évitement, header, footer
├── components/ui/          atomes : Container, Button, SectionHeading…
├── components/sections/    blocs de page : Header, Footer, Hero, CardGrid, CtaBand…
├── content.config.ts       collections (voie A)
├── content/                contenus Markdown (voie A)
├── lib/content/            adaptateurs lus par les pages (voie A)
├── lib/wix/                adaptateurs Wix (voie B), mêmes signatures
└── pages/                  pages minces : elles assemblent des sections
tests/                      routes.ts + smoke.spec.ts (Playwright + axe)
scripts/gate.mjs            gates ; scripts/serve-dist.mjs serveur de recette
```

## Règles de code
1. **Une page = un assemblage de sections.** Pas de CSS de mise en page dans les pages, hormis l'espacement entre sections.
2. **Tokens uniquement.** Aucune couleur, taille, espacement, rayon, durée en dur dans src/components et src/layouts. Le contrôle G5 bloque les couleurs en dur.
3. **Props typées** (`interface Props`) et textes passés en props depuis la page ou l'adaptateur : aucun texte de contenu en dur dans un composant de section.
4. **Sémantique et accessibilité** : un H1 par page (dans le Hero ou le titre de page), sections avec `aria-labelledby` quand elles ont un titre, listes pour les grilles de cartes, liens et boutons distincts (un lien navigue, un bouton agit), cibles tactiles ≥ 44 px, focus visible hérité de global.css.
5. **JavaScript** : uniquement pour l'interaction indispensable (menu mobile, formulaire). Script inline de composant ou îlot `client:visible` / `client:idle`. Aucune bibliothèque d'animation.
6. **Images** : `import { Image } from 'astro:assets'` avec largeur, hauteur, `alt` issu de CONTENT.md, `loading="eager"` et `fetchpriority="high"` seulement pour l'image du premier écran.
7. **Polices** : fichiers woff2 auto-hébergés dans public/fonts, `font-display: swap`, préchargement de la seule graisse du H1.
8. **Données** : les pages appellent `src/lib/content/*` ; passer en voie B = changer l'implémentation de l'adaptateur, pas les pages.
9. **Nouvelle route** : l'ajouter dans tests/routes.ts (les pages générées sont découvertes par le sitemap).

## Ajouter une section (P7)
1. Vérifier dans docs/DESIGN.md le composant prévu et ses états.
2. Créer `src/components/sections/<Nom>.astro` avec `interface Props`, styles scoped en tokens.
3. L'utiliser dans la page avec les textes de CONTENT.md.
4. `npm run qa`. Corriger avant le lot suivant.

## Performance (budget)
- Lighthouse ≥ 95 sur les 4 axes, LCP < 2,5 s, CLS < 0,1.
- Pas de JavaScript tiers avant consentement. Mesure d'audience sans cookie de préférence.
- Images du premier écran ≤ 200 Ko, dimensions explicites partout.

## SEO technique (déjà dans BaseLayout)
title, meta description, canonical, Open Graph, `noindex` paramétrable, données structurées Organization, sitemap (`@astrojs/sitemap`), robots.txt généré. Renseigner `SITE_URL` (fichier .env ou variable d'environnement de l'hébergeur).

## Déploiement voie A (Hostinger)
- Statique : `npm run build`, puis dépôt GitHub relié dans hPanel (déploiement à chaque push) ou envoi du contenu de dist/ dans public_html.
- Rendu serveur seulement si nécessaire (`npx astro add node`) : Hostinger arrête un processus Node inactif et le relance à la requête suivante, d'où un premier affichage plus lent.
- Après déploiement : `npm run qa` local vert + vérification manuelle de l'URL publique (HTTPS, redirections, 404).

## Pièges connus
- `astro preview` peut se lancer en arrière-plan selon le terminal (Astro 7) : les tests utilisent `scripts/serve-dist.mjs`.
- Navigateur de test : `npx playwright install chromium`, ou `PW_CHROMIUM_PATH=/chemin/vers/chrome` pour un Chrome déjà installé.
