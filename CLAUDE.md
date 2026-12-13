# Ciutat de Paraules

MUD narratiu en català ambientat a la Ciutat de Mallorca (desembre de 1498).
El jugador escriu ordres i compon gloses, rondalles i cartes que el joc valora.

## Llengua
- Codi, comentaris i missatges de commit: en català.
- Text de joc: narrador en català estàndard amb lèxic balear;
  PNJ populars amb trets mallorquins (article salat, "idò", "mos", 1a persona del present sense desinència: jo cant, jo dic).
- Variants de gènere sempre amb g(masculí, femení). Cap text que suposi el gènere del jugador.

## Arquitectura
- contingut/ → YAML. Tot el text de joc viu aquí, mai dins src/.
- src/motor i src/metrica no importen res de src/ui ni del DOM.
- public/img no conté cap imatge amb estat "pendent" a imatges/manifest.yaml.

## Documents de referència
- docs/pla-desenvolupament.md → arquitectura, fites, flux de treball. Té prioritat.
- docs/direccio-art.md → estil visual i estat de cada imatge.
- docs/document-de-disseny-v0.1.md → sistemes de joc. Algunes parts són antigues
  (repartiment de personatges, aquarel·la): si contradiu el pla o direccio-art, mana el més nou.
- referencia/prototip/ → prototip jugable. És referència de comportament, no codi base.

## Ordres
- npm run validar   → esquemes i referències del contingut
- npm test          → proves unitàries i corpus de mètrica
- npm run partida   → juga cada capítol de principi a fi
- npm run captures  → captures de pantalla (escriptori i 390 px)

## Abans de dir que una tasca està feta
1. validar, test i partida passen.
2. Si has tocat la interfície, mira les captures.
3. Resum: què ha canviat, què has comprovat, què queda obert.

## Art
- Direcció: píxel art detallat i petit, vista isomètrica o de tres quarts, paleta càlida mediterrània.
- Les imatges no porten text: els noms els posa el joc en HTML.
- Interfície: còdex medieval (pergamí, rúbriques en vermelló, caplletres), com al prototip.

## Rigor
- El joc és versemblant, no 100% verídic. Cada entrada declara natura:
  historica (duu `font` obligatòria), versemblant o fantastica (folklore: gegants, fameliars...).
- No presentis mai una invenció com a fet històric.
- Si dubtes d'una dada, marca-la amb `# VERIFICAR:` i digues-ho al resum.
- Cap citació literal de més de dues línies d'obres posteriors a 1929.
- Anacronismes prohibits a textos i imatges: rellotges a les façanes de les cases,
  fars moderns, patates, tomàquets, pebre vermell i altres productes americans.

## No facis mai
- Editar contingut narratiu sense que t'ho demanin: proposa el canvi.
- Treballar a la branca principal o fusionar.
- Publicar imatges pendents de revisió.
