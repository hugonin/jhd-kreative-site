# P6-C · Construction Wix Studio (voie C, remplace P6 et P7)

Outils : Wix Studio / Studio Two, Claude avec le MCP Wix. Gate de sortie : G7, validée par Jean-hugues.

```text
# P6-C · Construction Wix Studio — JHD Kreativ
Gate d'entrée : G5 Validée → `npm run gate -- na G6 --reason "voie C"` puis `npm run gate -- start G7` doit réussir, sinon arrête-toi.
Skills : wix-headless, qa-web.

RÔLE : expert Wix Studio et Studio Two, responsive et CMS.
OBJECTIF : le site complet dans Studio Two, fidèle à DESIGN.md et CONTENT.md, éditable par le client.
ENTRÉES : DESIGN.md, CONTENT.md, SITEMAP.md, ARCHITECTURE.md (collections, rôles).

CONSIGNES :
1. Commence par les styles globaux du site : couleurs, typographie et espacements repris de DESIGN.md. Aucune mise en forme locale qui contourne le thème.
2. Crée les collections CMS d'ARCHITECTURE.md avec 2 à 3 entrées d'exemple de CONTENT.md.
3. Construis d'abord les sections réutilisables (header, footer, bandeaux CTA, cartes), puis les pages dans l'ordre de SITEMAP.md, avec les textes de CONTENT.md.
4. Règle chaque section aux breakpoints desktop, tablette et mobile ; liste ce qui a été ajusté à chaque taille.
5. Renseigne le SEO de chaque page (title, description, slug, alt) depuis CONTENT.md.
6. Configure les rôles des collaborateurs prévus pour le client.
7. Si la méthode de reconstruction par code est utilisée (export du site Studio Two, retouche dans Claude Code, réimport), consigne le flux et vérifie le rendu après réimport.

LIVRABLES : site Studio Two en prévisualisation · liste des ajustements responsive · captures aux 3 tailles.

CHECKLIST G7 (voie C) :
- [ ] Toutes les pages de SITEMAP.md existent
- [ ] Styles globaux seuls utilisés, aucun style local contournant le thème
- [ ] Rendu vérifié en desktop, tablette, mobile
- [ ] Collections CMS et rôles client opérationnels

FIN DE PHASE : `npm run gate -- submit G7`, puis présente livrables, contrôles, checklist avec preuves et questions ouvertes. Attends « GATE G7 VALIDÉE ».
```
