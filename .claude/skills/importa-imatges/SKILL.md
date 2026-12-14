---
name: importa-imatges
description: Importa imatges noves de imatges/brut al joc. Fes-la servir quan l'usuari digui que ha afegit imatges.
---

1. Llista els fitxers de imatges/brut que no són a imatges/manifest.yaml.
2. Comprova el nom: `mapa-<nom>`, `escena-<lloc>` (pot ser descriptiu; el camp `us` diu quines sales l'usen), `retrat-<pnj>-<expressio>` o `objecte-<id>`. Si no encaixa, pregunta abans de renombrar. Després executa `npm run imatges`, que genera els WebP i els retalls del mapa.
3. Afegeix cada fitxer al manifest amb `estat: pendent`, l'ús previst i les dimensions.
4. Fes servir el revisor `rigor-historic` per revisar-les i escriu les observacions al camp `notes` del manifest.
5. Genera les versions per al joc a public/img (WebP; mides a docs/pla-desenvolupament.md, secció «Flux d'imatges»). No hi copiïs cap imatge amb `estat: pendent`; les `cal-regenerar` s'usen provisionalment.
6. Genera una fulla de contactes (una sola imatge amb miniatures i noms) a imatges/contactes.png perquè l'usuari les revisi juntes.
7. Resumeix què has importat, què està pendent d'aprovació i què recomanes regenerar.
