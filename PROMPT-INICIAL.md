# Prompt inicial per a Claude Code

Copia el text que hi ha entre les dues línies i enganxa'l com a primer missatge a Claude Code, obert dins aquesta carpeta.

---

Començam el projecte «Ciutat de Paraules», un joc de text estil MUD en català ambientat a la Ciutat de Mallorca el desembre de 1498.

Abans de fer res, llegeix: CLAUDE.md, docs/pla-desenvolupament.md, docs/direccio-art.md, imatges/manifest.yaml i el prototip de referencia/prototip/ (game.js conté el motor i tot el contingut del pròleg; metrica.js, el comptatge de síl·labes i la rima; src.html, la interfície). Pots obrir referencia/prototip/index.html en un navegador per jugar-lo.

Objectiu d'aquesta sessió: les fites F0 i F1 del pla.

F0 · Fonaments
- Repositori git amb TypeScript + Vite, l'estructura de carpetes del pla i els scripts `validar`, `test`, `partida` i `captures` a package.json.
- Porta el motor del prototip a TypeScript, separat en src/motor, src/metrica, src/contingut i src/ui. El motor i la mètrica no poden dependre del DOM.
- Proves unitàries de l'analitzador d'ordres i de la mètrica. Per a la mètrica, crea proves/corpus-versos.yaml amb els versos del pròleg i el recompte esperat (els de Na Margalida han de donar 7 síl·labes).

F1 · Contingut en dades
- Treu tot el text del pròleg del codi i posa'l a contingut/capitol-0/ en YAML (sales, pnj, missions, vocabulari, talents, gèneres), amb el camp `natura` a cada entrada (historica, versemblant o fantastica).
- Validador amb esquemes i referències creuades.
- Partida automàtica que jugui el pròleg sencer de principi a fi.

Condicions:
- No canviïs cap text narratiu: porta'l tal com és. Si hi trobes errors, anota'ls en una llista per a mi.
- El joc s'ha de comportar com el prototip: mateixes ordres, mateixos resultats, mode assistit (enllaços i botons clicables), mapa amb noms i ordre «vés a <lloc>».
- La interfície pot ser provisional en aquesta fase, però ha de mantenir l'aspecte de còdex del prototip.
- Imatges: fes servir les de imatges/brut segons el manifest (versions WebP a public/img). Per als llocs sense escena, el prototip mostra retalls del mapa: fes el mateix.

Primer presenta'm un pla de treball per passos i espera que l'aprovi. Treballa en una branca nova. Quan acabis, verifica-ho amb validar, test, partida i captures, i dona'm un resum curt: què s'ha fet, què s'ha comprovat, què queda obert i quines dades has marcat amb VERIFICAR.

---
