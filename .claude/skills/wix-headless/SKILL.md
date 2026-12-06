---
name: wix-headless
description: Mise en œuvre de Wix chez JHD Kreativ - voie B (Astro + Wix Headless, contenus et services administrables par le client) et voie C (Wix Studio / Studio Two). Liaison d'un projet Astro à Wix, collections CMS, adaptateurs src/lib/wix, dashboard client, déploiement, passation. À charger dès P2 si un CMS ou un service métier est envisagé, puis en P6, P7, P9 en voie B ou C.
---

# Wix Headless et Wix Studio

## Règle d'or : la doc Wix fait foi
Les API Wix évoluent. Pour toute forme d'appel (champs, filtres, méthodes), consulte la documentation avant d'écrire du code : MCP Wix (outils de recherche de documentation Headless et SDK), ou les skills officiels Wix installés dans le projet. Ne code jamais un appel Wix de mémoire.

Installer les skills et le MCP officiels (une fois par poste) dans Claude Code :
```text
/plugin marketplace add wix/skills
/plugin install wix@wix
```
Ou, par projet : `npx skills add wix/skills`. Le skill officiel `wix-headless-kit` couvre la construction headless ; `wix-manage` les recettes d'administration (collections, contenus, formulaires).

## Quand choisir quoi (rappel P2)
- **Voie B** : le client édite des contenus (études de cas, articles, événements, offres d'emploi) ou il faut un service métier (formulaires gérés, réservations, membres, blog, boutique). Le frontend reste en Astro, Wix fournit back-office, services et hébergement.
- **Voie C** : le client veut modifier la mise en page lui-même, ou le délai impose une construction visuelle en quelques jours.
- Sinon voie A (Astro statique, Hostinger). Un site A peut passer en B plus tard : seuls les adaptateurs changent.

## Voie B — procédure

### P2 : modéliser
- Pour chaque contenu administrable : collection, champs (type, obligatoire), qui l'édite, fréquence. Le remplir dans docs/ARCHITECTURE.md.
- Noms de collections en PascalCase anglais (`CaseStudies`), champs en camelCase (`publishedAt`), un champ `slug` unique pour tout ce qui a une page.
- Vérifier le plan Wix nécessaire aux services retenus et le noter « à vérifier » avec la source.

### P6 : relier le projet
1. Prérequis : Node ≥ 24.22.1, compte Wix connecté, projet Astro 5 ou 7 (le starter est en Astro 7), pas de `wix.config.json` existant.
2. À la racine du projet : `npm create @wix/new@latest -- headless link`, nom de l'entreprise = nom du client. La commande provisionne une entreprise et un site Wix, configure Astro et installe les dépendances. **Une seule fois par projet.**
3. `npm run dev` : vérifier que le site tourne.
4. Créer les collections d'ARCHITECTURE.md (dashboard CMS, ou MCP Wix / recettes `wix-manage`), avec 2 ou 3 entrées d'exemple de CONTENT.md.
5. Vérifier la sortie du build après la liaison : l'intégration Wix peut changer le mode de rendu ; garder les pages de contenu prérendues quand c'est possible.

### P7 : adaptateurs
- Un fichier par collection dans `src/lib/wix/` (modèle : `src/lib/wix/cas.wix.ts.example`), qui exporte **les mêmes fonctions** que l'adaptateur de `src/lib/content/`. Les pages ne changent pas.
- Avec l'intégration Astro de Wix, l'authentification est automatique : on importe le module SDK et on appelle ses méthodes directement.
- Avant d'écrire le mapping, vérifier dans la doc SDK la forme exacte des items renvoyés par la requête, puis typer la sortie.
- Gérer : liste vide (message prévu dans CONTENT.md), erreur (page lisible, journalisation), champ facultatif manquant.
- Formulaires : Wix Forms ou un endpoint ; messages issus de la microcopy de CONTENT.md.

### P8 : recette spécifique
Dans le dashboard : créer, modifier, dépublier, supprimer une entrée → constater l'effet sur le site (délai éventuel de régénération à noter dans le guide client). Tester les permissions du rôle donné au client.

### P9 : passation
- Inviter le client comme collaborateur avec le rôle minimal utile ; garder le rôle propriétaire jusqu'au transfert prévu au contrat.
- docs/GUIDE-CLIENT.md : captures du dashboard, étapes numérotées pour chaque collection, ce qu'il ne faut pas toucher.
- Déploiement par la Wix CLI selon la documentation en vigueur ; rejouer `npm run qa` sur l'URL publique.

## Voie C — Wix Studio / Studio Two
- Construire à partir de docs/DESIGN.md (styles globaux d'abord) et docs/CONTENT.md, jamais l'inverse.
- Méthode retenue par Jean-hugues pour Studio Two : maquette Stitch → export du site Studio Two en code → reconstruction avec Claude Code → réimport. Vérifier le rendu après chaque réimport.
- Le responsive est le point faible des générations automatiques : contrôler chaque section à 3 breakpoints et lister les ajustements.
- La recette P8 s'applique sans changement (Lighthouse, axe via l'URL publique, liens, formulaires).
