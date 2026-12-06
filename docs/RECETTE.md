# RECETTE — JHD Kreativ

> Phase P8 · Gate G8 · Environnement : URL de prévisualisation · Version / commit :

## 1. Plan de recette
| Élément | Valeur |
| --- | --- |
| Périmètre | Toutes les pages de SITEMAP.md |
| Navigateurs | Chrome, Firefox, Safari (dernières versions) ; iOS Safari ; Android Chrome |
| Tailles | 375 / 768 / 1440 |
| Outils | Playwright + axe (npm run qa), Lighthouse, lecteur d'écran (NVDA ou VoiceOver) |
| Critères de sortie | Lighthouse ≥ 95 sur 4 axes par gabarit · 0 violation axe sérieuse ou critique · 0 défaut bloquant ou majeur ouvert |

## 2. Résultats automatisés
| Contrôle | Résultat | Preuve |
| --- | --- | --- |
| npm run qa (Playwright + axe, 3 tailles) |  | playwright-report/ |

## 3. Performance (Lighthouse)
| Gabarit | Mobile Perf | A11y | Bonnes pratiques | SEO | Desktop Perf | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Accueil |  |  |  |  |  |  |  |

## 4. Accessibilité manuelle
| Contrôle | Résultat | Remarque |
| --- | --- | --- |
| Navigation clavier complète |  |  |
| Focus visible partout |  |  |
| Lecteur d'écran : menu |  |  |
| Lecteur d'écran : formulaires |  |  |
| Zoom 200 % sans perte |  |  |

## 5. Fonctionnel
| Cas de test | Étapes | Attendu | Obtenu | Statut |
| --- | --- | --- | --- | --- |
| Formulaire de contact — envoi valide |  |  |  |  |
| Formulaire — champs obligatoires vides |  |  |  |  |

## 6. SEO technique et RGPD
| Contrôle | Résultat |
| --- | --- |
| Title et meta uniques |  |
| sitemap.xml et robots.txt |  |
| Canonical et Open Graph |  |
| Données structurées Organization |  |
| Redirections 301 |  |
| Aucun traceur avant consentement |  |
| Mentions légales et confidentialité |  |

## 7. Défauts
Gravité : **bloquant** (empêche la livraison ou une conversion) · **majeur** (fonction dégradée, non-conformité AA) · **mineur** (cosmétique).

| ID | Page | Taille / navigateur | Étapes | Attendu | Obtenu | Gravité | Statut | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## 8. Conclusion
- Défauts ouverts : bloquants 0 · majeurs 0 · mineurs …
- Décision : livrable / non livrable
