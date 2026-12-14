# Talents — especificació actual

Dues branques (Prosa i Vers), tres camins per branca, tres rangs per camí. Un punt de talent per nivell a partir del nivell II. La branca de Prosa s'obre en completar q2; la de Vers, en completar q3. Cada rang requereix el nivell indicat i el rang anterior del mateix camí.

| id | Branca | Camí | Rang | Nom | Nivell mínim | Requereix | Efecte |
|---|---|---|---|---|---|---|---|
| `ron1` | prosa | Rondaller | 1 | Això era i no era | 2 | — | +15% de qualitat a les rondalles. |
| `ron2` | prosa | Rondaller | 2 | Vetlada vora el foc | 3 | ron1 | +1 Memòria. |
| `ron3` | prosa | Rondaller | 3 | Veu del poble | 4 | ron2 | Les rondalles donen un 50% més de saber. |
| `lul1` | prosa | Doctrinal (lul·lià) | 1 | L'exemple | 2 | — | Desbloqueja el gènere «exemple»: narració breu amb moralitat, a la manera de Llull. |
| `lul2` | prosa | Doctrinal (lul·lià) | 2 | Art breu | 3 | lul1 | +1 Enginy. |
| `lul3` | prosa | Doctrinal (lul·lià) | 3 | Arbre de ciència | 4 | lul2 | +15% de qualitat a tota la prosa. |
| `can1` | prosa | Cancelleria | 1 | Lletra clara | 2 | — | +15% de qualitat a les cartes. |
| `can2` | prosa | Cancelleria | 2 | Dictat de cancelleria | 3 | can1 | +1 Cortesia. |
| `can3` | prosa | Cancelleria | 3 | Crònica | 4 | can2 | Desbloquejarà la crònica (capítol I). |
| `glo1` | vers | Glosador | 1 | Quarteta | 2 | — | La rima assonant compta com a plena a les gloses. |
| `glo2` | vers | Glosador | 2 | Resposta prompta | 3 | glo1 | +1 Oïda. |
| `glo3` | vers | Glosador | 3 | Glosador de possessió | 4 | glo2 | Les gloses donen un 50% més de saber. |
| `tro1` | vers | Trobador | 1 | Cobla | 2 | — | Desbloqueja la «cobla»: vuit versos de vuit síl·labes amb rimes encreuades. |
| `tro2` | vers | Trobador | 2 | Amor de lluny | 3 | tro1 | +1 Mirada. |
| `tro3` | vers | Trobador | 3 | Gai Saber | 4 | tro2 | +15% de qualitat a tot el vers. |
| `dev1` | vers | Devot | 1 | Goigs | 2 | — | Desbloqueja els «goigs»: quarteta devota. |
| `dev2` | vers | Devot | 2 | Veu de matines | 3 | dev1 | Escriure vers costa 1 d'Ànim menys. |
| `dev3` | vers | Devot | 3 | Cobles de Passió | 4 | dev2 | Els goigs donen el doble de saber. |

## Pendent (fase F3b)

- Rangs 4 i 5 de cada camí. Almenys un per camí ha de desbloquejar contingut (missió, diàleg o gènere), no només una bonificació.
- Gènere «crònica» (desbloquejat per `can3`): norma i criteris de valoració.
- Taula d'equilibri: punts disponibles per capítol; quins rangs són assolibles al pròleg.
- Presentació de l'arbre a la interfície de còdex, en mode assistit i en mode d'ordres.

Fins que no s'aprovi la proposta de la fase F3b, aquesta taula no es modifica.
