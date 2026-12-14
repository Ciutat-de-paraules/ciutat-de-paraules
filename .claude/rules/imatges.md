---
paths:
  - "imatges/**"
  - "public/img/**"
---

# Regles per a les imatges

- Noms: `mapa-<nom>`, `escena-<lloc>`, `retrat-<pnj>-<expressio>`, `objecte-<id>`. Si un fitxer no encaixa, pregunta abans de renombrar.
- `<lloc>` pot ser un nom descriptiu (`escena-castell-bellver`): una escena pot servir diverses sales, i el camp `us` del manifest diu quines. No es renomenen els fitxers existents.
- `public/img/retall-<sala>.webp` són retalls de `mapa-ciutat` per a les sales sense escena. Els genera `npm run imatges`, n'hereten l'estat i no tenen entrada pròpia al manifest.
- Tota imatge té entrada a `imatges/manifest.yaml` amb `estat` i `us`.
- A `public/img` hi van totes menys les `pendent`. Les `cal-regenerar` s'usen provisionalment.
- No retoquis ni regeneris imatges: només les converteixes, les redimensiones i les registres.
