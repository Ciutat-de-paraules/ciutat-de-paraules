# Ciutat de Paraules

Joc de text estil MUD en català, ambientat a la Ciutat de Mallorca el desembre de 1498.
El jugador escriu ordres (o clica, en mode assistit) i compon gloses, rondalles i cartes que el joc valora.

## Decisions vigents
@docs/decisions.md

## Documents que has de llegir segons la tasca
- Qualsevol canvi de contingut (sales, personatges, missions, diàlegs, vocabulari): `docs/canon.md` i `docs/estil-llengua.md`.
- Talents o progressió: `docs/talents.md`.
- Començar o tancar una fase: `docs/fases.md`.
- Imatges: `docs/direccio-art.md` i `imatges/manifest.yaml`.
- Dubtes de comportament: `referencia/prototip/` (es pot obrir `index.html` per jugar-lo).
- Format del YAML, marques de text, condicions i efectes: `contingut/LLEGEIX-ME.md`.
Si dos documents es contradiuen, aplica l'ordre de prioritat de `docs/decisions.md`. Si la contradicció és entre decisions, atura't i pregunta.

## Arquitectura
- `contingut/` → YAML. Tot el text de joc viu aquí, mai dins `src/`.
- `src/motor` i `src/metrica` no importen res de `src/ui` ni del DOM.
- `public/img` no conté cap imatge amb `estat: pendent` a `imatges/manifest.yaml`.

## Ordres
- `npm run validar`  → esquemes i referències del contingut
- `npm test`         → proves unitàries i corpus de mètrica
- `npm run partida`  → juga cada capítol de principi a fi
- `npm run captures` → captures de pantalla (escriptori i 390 px, tema clar i fosc)
- `npm run imatges`  → publica a `public/img` les imatges del manifest i els retalls del mapa
- `npm run pilot`    → dibuixa el pilot d'art (F4.3) a `imatges/pilot`, sense tocar el joc
- `npm run dev`      → joc al navegador (http://localhost:5173)
- `npm run build`    → valida i construeix el paquet estàtic a `dist/`

## Com treballes
1. Abans d'editar, presenta un pla per passos i espera aprovació, llevat que la tasca sigui d'una sola línia.
2. Treballa en una branca nova. Mai a la branca principal; mai fusionis.
3. Fes només el que s'ha demanat. Si veus una altra cosa per arreglar, anota-la al resum.
4. Una tasca no està feta fins que has executat `/tanca-tasca` i tot passa.

## Contingut
- No canviïs text narratiu sense que t'ho demanin: proposa el canvi.
- El text nou que proposis, marca'l `# PROPOSTA` al YAML fins que l'autor l'aprovi.
- Cada entrada nova declara `natura`. Si és `historica`, porta `font`; si no en tens, marca-la `# VERIFICAR:`.
- Mai presentis una invenció o un ésser del folklore com a fet històric.
- Noms, oficis i relacions de personatges: exactament com a `docs/canon.md`.
- Variants de gènere sempre amb `g(masculí, femení)`.

## Interfície
- Paritat obligatòria: tot el que es pot fer amb ordres s'ha de poder fer amb clics.
- Les imatges no porten text; els noms els posa l'HTML.
- Escriure ho fa sempre el jugador; el mode assistit guia però no escriu.

## Llengua del projecte
Codi, comentaris, missatges de commit i resums: en català.

## No facis mai
- Inventar fets, dates, fonts o formes dialectals.
- Esborrar o reescriure decisions de `docs/decisions.md` (només en pots proposar).
- Publicar imatges pendents de revisió.
- Donar una tasca per acabada amb proves fallant.
