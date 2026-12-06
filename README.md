# Site JHD Kreativ

Projet produit avec le système JHD Kreativ. Règles : CLAUDE.md. Avancement : `npm run gate -- status`.

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build statique dans dist/ |
| `npm run qa` | Build + tests Playwright et axe (375 / 768 / 1440) |
| `npm run gate -- status` | État des gates |
| `npm run gate -- next` | Prochaine phase |

Navigateur de test : `npx playwright install chromium` (ou `PW_CHROMIUM_PATH=/chemin/vers/chrome`).
