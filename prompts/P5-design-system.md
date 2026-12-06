# P5 · Design system et tokens

Outils : Claude Code avec le MCP Stitch. Gate de sortie : G5, validée par Jean-hugues.

```text
# P5 · Design system et tokens — JHD Kreativ
Gate d'entrée : G4 Validée → `npm run gate -- start G5` doit réussir, sinon arrête-toi.
Skills : ux-design-b2b, astro-dev.

RÔLE : expert design system et front-end (CSS moderne, accessibilité).
OBJECTIF : transformer le DESIGN.md brut de Stitch en contrat de développement.
ENTRÉES : DESIGN.md exporté de Stitch, captures validées dans design/stitch/, SITEMAP.md (zonings).

CONSIGNES :
1. Normalise DESIGN.md en sections : Couleurs (primitives puis sémantiques : fond, surface, texte, texte atténué, accent, bordure, succès, erreur) · Typographie (familles, échelle fluide en clamp() de 375 à 1440 px, graisses, interlignage) · Espacements (base 8) · Rayons · Ombres · Grille et breakpoints (375 / 768 / 1024 / 1440) · Mouvement (durées, courbes, prefers-reduced-motion).
2. Vérifie le contraste de chaque paire texte/fond : 4,5:1 pour le texte courant, 3:1 pour les grands textes et les éléments d'interface. Corrige et signale chaque paire non conforme.
3. Génère src/styles/tokens.css (custom properties) et tokens.json si utile.
4. Inventaire des composants : pour chacun, anatomie, variantes, états (défaut, survol, focus visible, actif, désactivé, erreur), comportement responsive, rôle ARIA. Sépare ui/ (atomes) et sections/ (blocs de page).
5. Associe chaque section des zonings de SITEMAP.md à un composant de section.
6. Liste les écarts entre maquettes et règles (valeurs hors échelle) et la décision prise pour chacun.

LIVRABLES : DESIGN.md normalisé · src/styles/tokens.css · inventaire des composants.

CHECKLIST G5 :
- [ ] Toutes les paires de couleurs utilisées atteignent AA
- [ ] Échelle typographique fluide, sans saut entre breakpoints
- [ ] Chaque section des zonings a son composant
- [ ] Aucune valeur prévue hors tokens

FIN DE PHASE : `npm run gate -- submit G5`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G5 VALIDÉE ».
```
