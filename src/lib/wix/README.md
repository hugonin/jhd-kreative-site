# src/lib/wix — accès aux services Wix (voie B)

- Un fichier par collection ou service : `cas.wix.ts`, `formulaires.wix.ts`…
- Chaque fichier exporte les mêmes fonctions que l'adaptateur de `src/lib/content/` : les pages ne changent pas.
- États à gérer partout : liste vide, erreur réseau (message utile + page qui reste lisible).
- Voir le skill `wix-headless` pour la procédure complète.
