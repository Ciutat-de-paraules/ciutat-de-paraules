# Talents — especificació actual

Dues branques (Prosa i Vers), tres camins per branca, cinc rangs per camí. Un punt de talent per nivell a partir del nivell II. La branca de Prosa s'obre en completar q2; la de Vers, en completar q3. Cada rang requereix el nivell indicat i el rang anterior del mateix camí. Rangs I–III a nivell II–IV, rang IV a nivell V, rang V a nivell VII (proposta F3b aprovada el 15-12-2026: `docs/propostes/talents-f3b.md`).

El rang IV de cada camí obre contingut (un gènere o una missió); el rang V és un talent de signatura, que canvia la manera de jugar del camí.

| id | Branca | Camí | Rang | Nom | Nivell mínim | Requereix | Efecte |
|---|---|---|---|---|---|---|---|
| `ron1` | prosa | Rondaller | 1 | Això era i no era | 2 | — | +15% de qualitat a les rondalles. |
| `ron2` | prosa | Rondaller | 2 | Vetlada vora el foc | 3 | ron1 | +1 Memòria. |
| `ron3` | prosa | Rondaller | 3 | Veu del poble | 4 | ron2 | Les rondalles donen un 50% més de saber. |
| `ron4` | prosa | Rondaller | 4 | Es conta que | 5 | ron3 | Desbloqueja el gènere «llegenda»: un fet meravellós que diuen que va passar en un lloc de l'illa. |
| `ron5` | prosa | Rondaller | 5 | Rondalla que corre | 7 | ron4 | Pots tornar a contar les teves rondalles i llegendes bones a la gent del poble, i et donen saber. |
| `lul1` | prosa | Doctrinal (lul·lià) | 1 | L'exemple | 2 | — | Desbloqueja el gènere «exemple»: narració breu amb moralitat, a la manera de Llull. |
| `lul2` | prosa | Doctrinal (lul·lià) | 2 | Art breu | 3 | lul1 | +1 Enginy. |
| `lul3` | prosa | Doctrinal (lul·lià) | 3 | Arbre de ciència | 4 | lul2 | +15% de qualitat a tota la prosa. |
| `lul4` | prosa | Doctrinal (lul·lià) | 4 | Amic e Amat | 5 | lul3 | Desbloqueja el gènere «verset»: prosa breu de pregunta i resposta, a la manera del Llibre d'Amic e Amat. |
| `lul5` | prosa | Doctrinal (lul·lià) | 5 | Art general | 7 | lul4 | A tota la prosa, si el teu Enginy és més alt que l'estadística del gènere, compta l'Enginy. |
| `can1` | prosa | Cancelleria | 1 | Lletra clara | 2 | — | +15% de qualitat a les cartes. |
| `can2` | prosa | Cancelleria | 2 | Dictat de cancelleria | 3 | can1 | +1 Cortesia. |
| `can3` | prosa | Cancelleria | 3 | Crònica | 4 | can2 | Desbloqueja el gènere «crònica»: fets que has vist, amb data, lloc i testimoni. |
| `can4` | prosa | Cancelleria | 4 | Escrivà de plaça | 5 | can3 | Hi ha gent que et demana cartes per encàrrec: et paguen i hi posen el paper. |
| `can5` | prosa | Cancelleria | 5 | Cronista | 7 | can4 | Les cròniques donen el doble de saber, i en acabar el capítol es llegeix la teva millor crònica. |
| `glo1` | vers | Glosador | 1 | Quarteta | 2 | — | La rima assonant compta com a plena a les gloses. |
| `glo2` | vers | Glosador | 2 | Resposta prompta | 3 | glo1 | +1 Oïda. |
| `glo3` | vers | Glosador | 3 | Glosador de possessió | 4 | glo2 | Les gloses donen un 50% més de saber. |
| `glo4` | vers | Glosador | 4 | Desafiament | 5 | glo3 | Na Margalida et desafia: has de respondre la seva glosa agafant-li la rima. |
| `glo5` | vers | Glosador | 5 | Glosador de fama | 7 | glo4 | Glosar no et cansa, i les gloses que fas pel teu compte donen el doble de saber. |
| `tro1` | vers | Trobador | 1 | Cobla | 2 | — | Desbloqueja la «cobla»: vuit versos de vuit síl·labes amb rimes encadenades. |
| `tro2` | vers | Trobador | 2 | Amor de lluny | 3 | tro1 | +1 Mirada. |
| `tro3` | vers | Trobador | 3 | Gai Saber | 4 | tro2 | +15% de qualitat a tot el vers. |
| `tro4` | vers | Trobador | 4 | Estramps | 5 | tro3 | Desbloqueja els «estramps»: versos de deu síl·labes que no rimen. |
| `tro5` | vers | Trobador | 5 | Mirada de trobador | 7 | tro4 | A tot el vers, si la teva Mirada és més alta que l'estadística del gènere, compta la Mirada. |
| `dev1` | vers | Devot | 1 | Goigs | 2 | — | Desbloqueja els «goigs»: quarteta devota. |
| `dev2` | vers | Devot | 2 | Veu de matines | 3 | dev1 | Escriure vers costa 1 d'Ànim menys. |
| `dev3` | vers | Devot | 3 | Cobles de Passió | 4 | dev2 | Els goigs donen el doble de saber. |
| `dev4` | vers | Devot | 4 | Plany | 5 | dev3 | Desbloqueja el «plany»: vers de dol devot, en apariats de vuit síl·labes. |
| `dev5` | vers | Devot | 5 | Goigs cantats | 7 | dev4 | Els goigs i els planys es canten: ja no et calen ploma, tinter ni paper. |

Els noms i les descripcions dels rangs IV i V, i el text de `can3`, són propostes pendents dels filòlegs (D07).

## Contingut que obren els rangs IV i V

| Talent | Obre | On és |
|---|---|---|
| ron4 | gènere `llegenda` (prosa oral, Memòria) | `generes.yaml` |
| lul4 | gènere `verset` (prosa escrita, Enginy; entre 15 i 80 paraules) | `generes.yaml` |
| can3 | gènere `cronica` (prosa escrita, Mirada) | `generes.yaml` |
| can4 | missions opcionals `qe1` (N'Aina), `qe2` (En Miquel), `qe3` (En Tomeu): cartes per encàrrec, pagades, amb el paper del client | `missions.yaml`, diàlegs a `pnj.yaml` (condició `talent`) |
| glo4 | missió opcional `qd1`: desafiament de Na Margalida (el 2n i el 4t vers han de rimar amb el 4t de la seva glosa; un vers deixat coix perd) | `missions.yaml`, `pnj.yaml` |
| tro4 | gènere `estramps` (vers oral, 6 versos de 10 síl·labes sense rima) | `generes.yaml` |
| dev4 | gènere `plany` (vers escrit, 8 versos de 8 en apariats, matèria de dol) | `generes.yaml` |
| ron5 | ordre `conta <obra> [a <persona>]`: una rondalla o llegenda pròpia de grau Bo o més, a un personatge popular (`escolta: true`); cada obra un cop per persona, i cada persona una obra per dia; saber = qualitat ÷ 5 × multiplicadors de saber | motor |
| can5 | en acabar el capítol, la millor crònica (Bo o més) es llegeix al final | motor (`fi_capitol`) |

## Crònica

Norma: conta fets que has vist, en ordre; comença amb la data, digues on va passar, qui hi era i què va passar després, i dona'n testimoni. Mínim 80 paraules. Prosa escrita (cal lletra, ploma, tinter i paper). Estadística: Mirada.

| Criteri | Prova | Punts |
|---|---|---|
| Datació | comença amb «En l'any…», «Aquell any…», «A … de desembre…», «El dia … de…» | 20 |
| Lloc | un lloc de l'illa (la mateixa llista que la rondalla) | 15 |
| Fets en ordre | almenys dos connectors temporals diferents («després», «llavors», «aleshores», «l'endemà», «aquell dia», «a la fi»…) | 20 |
| Persones | tractaments i càrrecs («rei», «bisbe», «jurats», «canonge», «mossèn», «mercader»…) | 10 |
| Testimoni | «vaig veure», «vàrem veure», «jo hi era», «ho vaig sentir»… | 15 |
| Llargària | 80 paraules (parcial: 40 paraules, 10 punts) | 20 |

## Equilibri

- 1 punt per nivell a partir del II: 9 punts en tot el joc per a 30 talents.
- Pròleg (mesurat amb la partida automàtica): 3 punts abans de la Sibil·la pel camí mínim (798 de saber, nivell IV), 4 en acabar (948, nivell V). Qui ho explora tot arriba al nivell V abans de la Sibil·la (~1.060).
- Assolibles al pròleg: rangs I–III en qualsevol camí obert; un rang IV, només si els 4 punts van al mateix camí i s'explora. El rang V no s'hi pot assolir.
- Objectius (els capítols encara no existeixen): Capítol I, nivell VII (6 punts, el primer rang V); Capítol II, nivell IX (8 punts).
- La partida automàtica del pròleg compra `ron1`, `ron2`, `ron3` i `tro1`; la de l'especialista (`proves/partides-talents/`) arriba a `can4` abans de la Sibil·la, escriu una crònica i fa un encàrrec.

## Arbre a la interfície

- Mode d'ordres: `talents` escriu l'arbre al foli, una línia per camí, amb els rangs en xifres romanes (● après, ○ disponible, · encara no). `talents <id o nom>` escriu la fitxa d'un talent. `aprèn <id o nom>` l'aprèn.
- Mode assistit: el mateix `talents` obre el diàleg de l'arbre (arbre de ciència: Prosa i Vers, tres camins de rang I a V). Clicar un node en mostra la fitxa; el botó «Aprèn» envia `aprèn <id>`, que apareix escrita al foli (D08). A pantalla estreta, una branca cada vegada amb pestanyes.

## Pendent

- Saber de les obres lliures sense límit (es pot pujar de nivell glosant i dormint): revisar amb les dades de la F4.
