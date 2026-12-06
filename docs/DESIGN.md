# DESIGN — JHD Kreativ

> Phase P5 · Gate G5 · Source : DESIGN.md exporté de Stitch + maquettes validées (G4)
> Ce document est le contrat entre le design et le code : src/styles/tokens.css en est la traduction exacte.

## 1. Direction
- Nom de la direction :
- Intention (une phrase) :
- 3 adjectifs :

## 2. Couleurs
### Primitives
| Token | Valeur |
| --- | --- |
|  |  |

### Sémantiques
| Token | Rôle | Valeur (primitive) | Contraste sur --color-bg | Conforme AA |
| --- | --- | --- | --- | --- |
| --color-bg | Fond |  | — | — |
| --color-surface | Surface |  |  |  |
| --color-text | Texte courant |  |  |  |
| --color-text-muted | Texte atténué |  |  |  |
| --color-accent | Accent, liens, CTA |  |  |  |
| --color-on-accent | Texte sur accent |  |  |  |
| --color-border | Bordures |  | ≥ 3:1 si porteuse de sens |  |
| --color-success | Succès |  |  |  |
| --color-error | Erreur |  |  |  |

## 3. Typographie
| Rôle | Famille | Graisse | Hébergement |
| --- | --- | --- | --- |
| Titres |  |  | auto-hébergée, font-display: swap |
| Texte |  |  |  |

| Pas | Usage | Min (375 px) | Max (1440 px) | clamp() |
| --- | --- | --- | --- | --- |
| --step--1 | Petits textes |  |  |  |
| --step-0 | Texte courant |  |  |  |
| --step-1 | H3, chapô |  |  |  |
| --step-2 |  |  |  |  |
| --step-3 | H2 |  |  |  |
| --step-4 | H1 |  |  |  |

## 4. Espacements, grille, breakpoints
- Base : 8 px · échelle : 8, 16, 24, 32, 48, 64, 96
- Conteneur max :
- Breakpoints : 375 / 768 / 1024 / 1440
- Grille : 12 colonnes desktop, 4 mobile

## 5. Formes et mouvement
| Token | Valeur |
| --- | --- |
| --radius-sm |  |
| --radius-md |  |
| --radius-lg |  |
| --duration-fast |  |
| --duration-base |  |
| prefers-reduced-motion | animations coupées |

## 6. Composants
| Composant | Dossier | Variantes | États | Responsive | ARIA |
| --- | --- | --- | --- | --- | --- |
| Button | ui/ | primary, secondary | défaut, survol, focus, désactivé | pleine largeur < 375 ? | lien ou bouton selon l'action |

## 7. Correspondance zonings → composants
| Page | Section | Composant |
| --- | --- | --- |

## 8. Écarts maquette / règles
| Écart | Décision | Raison |
| --- | --- | --- |
