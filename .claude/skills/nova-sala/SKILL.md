---
name: nova-sala
description: Afegeix un lloc nou al joc (sala) a partir d'una descripció de l'usuari.
---

1. Pregunta (si no ho ha dit) el capítol, el nom, la natura (historica, versemblant o fantastica) i amb quines sales connecta.
2. Afegeix l'entrada a contingut/<capitol>/sales.yaml seguint el format de docs/pla-desenvolupament.md («Format del contingut»). El text descriptiu el proposes tu però marca'l `# PROPOSTA` perquè l'usuari el revisi.
3. Afegeix les sortides de tornada a les sales connectades.
4. Posa la posició al mapa (camp `mapa`) en coordenades de imatges/brut/mapa-ciutat.jpg (1344 × 756). Si no la saps, deixa-la buida i digues-ho.
5. Executa `npm run validar` i `npm run partida`.
6. Resumeix el canvi i el text proposat.
