---
name: tanca-tasca
description: Comprovacions obligatòries abans de dir que una tasca està acabada. Fes-la servir sempre al final de cada encàrrec.
---

1. Executa `npm run validar`, `npm test` i `npm run partida`. Si alguna falla, arregla-ho i torna a començar.
2. Si has tocat la interfície, executa `npm run captures` i mira les imatges (escriptori i 390 px, tema clar i fosc).
3. Si has tocat contingut, comprova que `docs/canon.md` reflecteix el canvi i que no hi ha cap entrada sense `natura`.
4. Revisa el diff sencer: res fora de l'abast demanat, cap text narratiu canviat sense permís, cap `console.log` oblidat.
5. Fes commit a la branca de treball amb un missatge en català.
6. Escriu el resum per a l'autor amb aquests apartats, curts:
   - Què s'ha fet.
   - Què s'ha comprovat (ordres executades i resultat).
   - Què queda obert o has vist i no has tocat.
   - Dades marcades VERIFICAR o PROPOSTA que l'autor ha de revisar.
