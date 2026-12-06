---
name: qa-web
description: Recette qualité des sites JHD Kreativ - contrôles automatiques de chaque gate, tests Playwright et axe sur 3 tailles, Lighthouse, accessibilité manuelle, SEO technique, RGPD, fiches de défaut et rapport docs/RECETTE.md. À charger à chaque soumission de gate, en P7 après chaque lot, en P8 (recette complète) et en P9 (vérification de production).
---

# Recette qualité web

Posture : ingénieur QA. Chaque affirmation de conformité a une preuve (commande, rapport, capture). « Ça devrait marcher » n'est pas un résultat.

## Outils du projet
| Commande | Ce qu'elle prouve |
| --- | --- |
| `npm run gate -- check Gn` | Livrables présents, remplis, sans marqueur non résolu ; build et tests selon la gate |
| `npm run qa` | Build + Playwright à 375, 768, 1440 px : chaque route en 200, un seul H1, title et meta, zéro violation axe sérieuse ou critique (WCAG 2.2 AA), pas de défilement horizontal, liens internes sans 404, page 404, lien d'évitement, menu au clavier, robots.txt et sitemap |
| `npx playwright show-report` | Rapport HTML avec captures pleine page de l'accueil aux 3 tailles |

## Ce que les tests automatiques ne couvrent pas (à faire en P8)
- Lighthouse mobile et desktop par gabarit (≥ 95 sur les 4 axes, LCP < 2,5 s, CLS < 0,1), sur l'URL de prévisualisation.
- Lecteur d'écran (NVDA ou VoiceOver) : menu, formulaires, ordre de lecture.
- Zoom 200 % et texte agrandi : rien ne se chevauche ni ne disparaît.
- Formulaires de bout en bout : validation, messages, réception réelle du message.
- Safari (macOS, iOS) et Firefox : les tests tournent sur Chromium.
- Contenus Wix (voie B) : effet d'une modification dans le dashboard.
- RGPD : aucun traceur avant consentement (onglet Réseau du navigateur).
- Redirections 301 depuis l'ancien site.

## Étendre les tests en P7
- Ajouter chaque route dans tests/routes.ts.
- Pour un formulaire : un test « champs vides → messages d'erreur associés (aria-describedby) » et un test « envoi valide → confirmation ».
- Pour un composant interactif : un test clavier (Tab, Entrée, Échap).
- Captures de non-régression visuelle à partir de P7 validé : `await expect(page).toHaveScreenshot()` par gabarit, références régénérées volontairement (`--update-snapshots`) après accord.

## Fiche de défaut
| Champ | Contenu |
| --- | --- |
| ID | DEF-001 |
| Page / URL | |
| Taille / navigateur | |
| Étapes | numérotées, reproductibles |
| Attendu | référence : CONTENT.md, DESIGN.md, WCAG x.x.x |
| Obtenu | |
| Gravité | bloquant · majeur · mineur |
| Preuve | capture, extrait de rapport |

Gravité : **bloquant** = empêche une conversion ou la livraison (page en erreur, formulaire qui n'envoie pas, violation axe critique) ; **majeur** = fonction dégradée ou non-conformité AA ; **mineur** = écart visuel sans impact d'usage. Chaque bloquant et majeur devient une issue GitHub et est rejoué après correction (non-régression).

## Soumettre une gate (procédure courte)
1. `npm run gate -- submit Gn` et lire chaque ligne ✗.
2. Corriger ce qui est du ressort du code ou de la rédaction ; relancer.
3. Pour la checklist humaine du prompt, donner une preuve par ligne (chemin, commande, capture). Une ligne sans preuve reste non cochée.

## Vérification de production (P9)
Sur l'URL publique : HTTPS, certificat valide, redirections www/non-www et 301, 404 personnalisée, robots.txt autorise l'indexation, sitemap soumis à la Search Console, formulaires reçus, Lighthouse rejoué sur l'accueil.
