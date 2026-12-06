# P4 · Direction artistique (Claude → Stitch)

Outils : Claude Code pour préparer, Google Stitch pour générer. Gates de sortie : G4a (choix de direction) et G4 (maquettes), validées par le client.

## 4.1 Prompt Claude : préparer les directions

```text
# P4 · Direction artistique — JHD Kreativ
Gate d'entrée : G3 Validée → `npm run gate -- start G4a` doit réussir, sinon arrête-toi.
Skills : ux-design-b2b.

RÔLE : directeur artistique digital, spécialiste des sites B2B premium.
OBJECTIF : préparer les prompts Stitch qui produiront 3 directions visuelles, puis les maquettes desktop et mobile de la direction retenue.
ENTRÉES : BRIEF.md (cibles, positionnement), SITEMAP.md (zonings), CONTENT.md (textes réels), charte existante : {{CHARTE}}.

CONSIGNES :
1. Propose 3 directions contrastées, toutes crédibles pour le secteur cabinets de conseil B2B et consultants indépendants : nom, intention en une phrase, palette (5 couleurs hex avec leur rôle), paire typographique (Google Fonts ou fournie), style d'image, densité, 3 sites de référence.
2. Pour chaque direction, rédige le prompt Stitch de la page d'accueil avec le gabarit 4.2, en anglais, avec les vrais textes de CONTENT.md.
3. Après G4a (direction choisie), rédige les prompts des écrans restants : une page par gabarit, desktop puis mobile, et un écran d'états (survol, focus, erreur de formulaire).
4. Termine par le prompt qui demande à Stitch de générer le DESIGN.md du projet (gabarit 4.3).

LIVRABLES : design/stitch/directions.md (modèle en place : 3 directions + prompts) · captures des écrans générés dans design/stitch/ (au moins accueil desktop et mobile) · DESIGN.md brut exporté de Stitch, collé dans docs/DESIGN.md pour P5.

CHECKLIST G4 :
- [ ] Direction choisie par le client (G4a), retours consignés
- [ ] Accueil + une page par gabarit, en desktop et en mobile
- [ ] Textes réels utilisés partout
- [ ] Maquettes validées par le client (G4)

FIN DE PHASE : après le choix du client, `npm run gate -- submit G4a` ; après les maquettes, `npm run gate -- start G4` puis `npm run gate -- submit G4`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G4a VALIDÉE » puis « GATE G4 VALIDÉE ».
```

## 4.2 Gabarit de prompt Stitch (un écran)

```text
ROLE: You are a senior web designer specialised in premium B2B websites for cabinets de conseil B2B et consultants indépendants.
OBJECTIVE: Design the {{PAGE}} page for JHD Kreativ, desktop 1440 px. Page goal: {{OBJECTIF_PAGE}}. Primary call to action: "{{CTA}}".
CONTENT (sections in this order, exact copy):
1. Hero — H1: "…" · subtitle: "…" · primary CTA: "…" · secondary link: "…"
2. Proof — "…"
3. …
STYLE: Direction "{{DIRECTION}}". Palette: {{PALETTE}}. Headings: {{POLICE_TITRES}}. Body: {{POLICE_TEXTE}}. Imagery: {{STYLE_IMAGES}}. Mood: {{3_ADJECTIFS}}.
CONSTRAINTS: 12-column grid (4 columns on mobile), 8 px spacing scale, WCAG AA contrast, one primary CTA per viewport, reusable components (buttons, cards, section headers), no stock-photo clichés, no invented logos, names or figures.
```

Variante mobile : remplacer « desktop 1440 px » par « mobile 375 px, same content and hierarchy, navigation in a menu button ».

## 4.3 Prompt Stitch : générer le DESIGN.md

```text
Generate the DESIGN.md for this project from the approved screens: color tokens (primitive and semantic roles), typography scale with sizes, weights and line heights, spacing scale, radii, shadows, grid and breakpoints, and the list of components with their variants and states. Use the exact values from the screens.
```
