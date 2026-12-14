---
paths:
  - "src/motor/**"
  - "src/metrica/**"
  - "src/contingut/**"
---

# Regles per al motor i la mètrica

- Cap import de `src/ui`, del DOM ni de `window`. El motor ha de funcionar a Node per a les proves.
- Res d'aleatori sense llavor: les partides automàtiques han de ser reproduïbles.
- Cap text de joc dins el codi: tot surt de `contingut/`.
- Cada canvi de comportament porta una prova. Cada error de mètrica trobat s'afegeix a `proves/corpus-versos.yaml` amb el recompte correcte.
- Mantén compatibles les partides desades: si canvies el format de l'estat, escriu una migració i una prova.
