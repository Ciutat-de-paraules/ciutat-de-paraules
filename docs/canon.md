# Cànon del món — Ciutat de Paraules

Font única de veritat sobre el món del joc. Si el codi, el contingut o un altre document diuen una altra cosa, manen aquest document i `docs/decisions.md`. Generat el 14 de desembre de 2026 a partir del prototip de referència. S'actualitza cada vegada que s'afegeix o es canvia contingut.

## 1. Marc fix

| Element | Valor |
|---|---|
| Lloc | Ciutat de Mallorca (avui Palma), regne de Mallorca dins la Corona d'Aragó |
| Inici de la partida | dia XXI de desembre de MCCCCXCVIII (21-12-1498), hora Prima |
| Final del pròleg | matines de Nadal, nit del 24 al 25 de desembre, a La Seu (Cant de la Sibil·la) |
| Protagonista | infant d'11 anys, al·lot o al·lota, d'una família humil de la parròquia de Sant Miquel |
| Orígens possibles | paraires (llana), mariners, hortolans; Ca vostra és sempre a la parròquia de Sant Miquel |
| Calendari | la data no passa del dia XXIII fins que comença la nit de Nadal (q6); després, els mesos i l'any corren. El canvi d'any per Nadal (estil de la Nativitat) és per VERIFICAR (`contingut/comu/regles.yaml`) |
| Moneda | lliura = 20 sous = 240 diners. Al pròleg només es fan servir diners |
| Hores | canòniques: Matines 0 h, Laudes 3 h, Prima 6 h, Tèrcia 9 h, Sexta 12 h, Nona 15 h, Vespres 18 h, Completes 21 h |
| Portes de la muralla | tancades de Completes a Prima: de nit no es pot entrar ni sortir |
| Criteri de veracitat | versemblant, no 100% verídic (decisions D04 i D05) |

## 2. Llocs (sales)

Coordenades sobre `mapa-ciutat.jpg` (1344 × 756 px). Les sortides són les úniques connexions vàlides.

| id | Nom | Natura | Zona | Sortides | PNJ | Escena | Mapa |
|---|---|---|---|---|---|---|---|
| `ca_nostra` | Ca vostra | versemblant | ciutat | nord → `porta_pintada`, sud → `farga`, est → `taller` | mare | artesans | 760, 318 |
| `taller` | Taller d'en Tomeu | versemblant | ciutat | oest → `ca_nostra` | llorenc | artesans | 832, 322 |
| `farga` | Carrer de la Farga | versemblant | ciutat | nord → `ca_nostra`, sud → `mercat` | miquel | artesans | 730, 355 |
| `mercat` | Plaça del Mercat | versemblant | ciutat | nord → `farga`, sud → `seu`, oest → `barri` | francina, fornera | mercat | 805, 388 |
| `seu` | Davant La Seu | historica | ciutat | nord → `mercat`, oest → `almudaina`, est → `santa_clara`, dins → `seu_int` | — | seu | 975, 470 |
| `seu_int` | Dins La Seu | historica | ciutat | fora → `seu` | canonge | seu | 975, 470 |
| `santa_clara` | Convent de Santa Clara | historica | ciutat | oest → `seu` | caterina | v_santa_clara | 1165, 470 |
| `almudaina` | Portal de l'Almudaina | historica | ciutat | nord → `barri`, est → `seu` | guarda | almudaina | 770, 548 |
| `barri` | Barri Mercantil | versemblant | ciutat | est → `mercat`, oest → `llotja`, sud → `almudaina` | guillem | mercantil | 525, 445 |
| `llotja` | La Llotja | historica | ciutat | est → `barri`, sud → `port`, oest → `porta_sc` | sureda | llotja | 455, 500 |
| `port` | El Moll | versemblant | ciutat | nord → `llotja` | joana | v_port | 300, 595 |
| `porta_sc` | Porta de Santa Caterina | historica | porta | est → `llotja`, oest → `cami_bellver` | — | v_porta_sc | 300, 425 |
| `cami_bellver` | Camí de Bellver | versemblant | fora | est → `porta_sc`, amunt → `bellver` | — | v_cami_bellver | 235, 320 |
| `bellver` | Castell de Bellver | historica | fora | avall → `cami_bellver` | guaita | bellver | 160, 245 |
| `porta_pintada` | Porta Pintada | historica | porta | sud → `ca_nostra`, nord → `horts` | — | v_porta_pintada | 690, 268 |
| `horts` | Horts i possessions | versemblant | fora | sud → `porta_pintada`, nord → `cami_real` | margalida | v_horts | 430, 250 |
| `cami_real` | Camí de La Real | versemblant | fora | sud → `horts`, nord → `la_real` | — | v_cami_real | 715, 225 |
| `la_real` | Monestir de La Real | historica | fora | sud → `cami_real`, dins → `scriptori` | — | real | 770, 195 |
| `scriptori` | Scriptorium de La Real | versemblant | fora | fora → `la_real` | antoni | real | 770, 195 |

Portes de muralla: `porta_pintada` (sortida nord) i `porta_sc` (sortida oest). `seu_int` i `scriptori` comparteixen punt de mapa amb la sala exterior.

## 3. Personatges

Tots els personatges són de ficció (natura: versemblant). Els noms i els oficis són fixos: no es canvien sense una decisió nova a `docs/decisions.md`.

| id | Nom | Lloc | Retrat | Descripció | Temes de conversa |
|---|---|---|---|---|---|
| `mare` | Sa mare | `ca_nostra` | `retrat-mare-neutre` | Ta mare: mans aspres, ulls vius i una cançó sempre a mitges. | — |
| `llorenc` | En Tomeu | `taller` | `retrat-tomeu-neutre` | Un fuster jove, amb gorra de llana i una post sempre davall el braç. Les rondalles les va aprendre del seu padrí, que era fuster de bigues. | fameliars, rondalles, bellver |
| `miquel` | En Miquel | `farga` | `retrat-miquel-neutre` | Aprenent de ferrer, un any més gran que tu. Té els cabells socarrats i el riure fàcil. | ferro, festa |
| `francina` | N'Aina | `mercat` | `retrat-aina-neutre` | La sastressa del mercat. Cus amb una agulla que sembla viva i ho sap tot de tothom. | paper, llana |
| `fornera` | La fornera | `mercat` | `retrat-fornera-neutre` | Una dona grossa i riallera amb farina fins als colzes. Ven coques a un diner. | — |
| `sureda` | En Bernat Sureda | `llotja` | `retrat-sureda-neutre` | Mercader de llana i paper, amb capell vermell i barba negra. Compta mentalment més aviat que tu respires. | llotja, comanda, nòlit |
| `joana` | Madò Joana | `port` | `retrat-joana-neutre` | Una vídua de mariner, petita i ferma. Sap cançons que ja ningú no canta. | sibil·la, pere, madò |
| `margalida` | Na Margalida | `horts` | `retrat-margalida-neutre` | Una pagesa jove, filla d'una possessió del pla. Glosa mentre cull cols i no perd mai una rima. | glosa, possessió, horabaixa |
| `antoni` | Fra Antoni | `scriptori` | `retrat-antoni-neutre` | Monjo copista de La Real. Té la paciència d'una pedra i la mirada d'un falcó. | llull, lletres, impremta |
| `caterina` | Sor Caterina | `santa_clara` | `retrat-caterina-neutre` | Monja clarissa, mestra de novícies. Parla a poc a poc, i quan corregeix una lletra no aixeca mai la veu. | clara, lletres, llull |
| `guillem` | En Guillem | `barri` | `retrat-guillem-neutre` | Aprenent del notari: sap de lletra i ho fa saber. Té els dits negres de tinta i un somriure de desafiament. | estudi, notari |
| `guarda` | El guarda | `almudaina` | `retrat-guarda-neutre` | Un soldat amb gorra de ferro i llança. | — |
| `guaita` | El guaita | `bellver` | `retrat-guaita-neutre` | Un soldat vell que vigila la mar des de la murada del castell. | vents |
| `canonge` | Un canonge | `seu_int` | `retrat-canonge-neutre` | Un canonge de La Seu, amb sobrepellís blanc i cara de cansament. | sibil·la |

Atenció: alguns `id` interns no coincideixen amb el nom actual perquè els personatges es van rebatejar (`llorenc` = En Tomeu, `francina` = N'Aina, `sureda` = En Bernat Sureda, `guillem` = l'aprenent del notari). Si es renomenen els `id`, s'ha de fer a tot arreu alhora i amb una decisió registrada.

Relacions fixes:
- En Tomeu és fuster jove; les rondalles les va aprendre del seu padrí.
- En Miquel és aprenent a la farga de mestre Jordi, que no apareix en escena.
- En Guillem és aprenent del notari i fa de rival del protagonista.
- Madò Joana és vídua de mariner; el seu fill Pere, de 20 anys, és remer d'una galera que va a Nàpols.
- Sor Caterina és clarissa, mestra de novícies; només parla a través de la reixa del locutori.
- Fra Antoni és monjo cistercenc de La Real; no ensenya de lletra, sinó que envia el jugador a Santa Clara.

Personatges històrics que només s'esmenten i mai no apareixen en escena: Ramon Llull, Jaume I, Jaume II de Mallorca, Ferran II, mestre Guillem Sagrera.

## 4. Missions del pròleg

| id | Nom | Objectiu |
|---|---|---|
| `q1` | Un encàrrec de ca nostra | Du el fardell de llana a N'Aina, al mercat (dona fardell a aina). |
| `q2` | La rondalla del fuster | Torna a contar a en Tomeu la rondalla dels fameliars, al seu taller (escriu rondalla). |
| `q3` | La glosadora dels horts | Respon el desafiament de Na Margalida amb una glosa, als horts (escriu glosa). |
| `q4` | Lletres de Santa Clara | Copia el fragment que et dicta Sor Caterina, al locutori de Santa Clara (copia). |
| `q5` | Carta per a la mar | Escriu una carta de Madò Joana per al seu fill Pere (escriu carta) i dona-li-la, al moll. |
| `q6` | La nit de la Sibil·la | Ves a La Seu i entra-hi: és la nit de Nadal. |
| `qj` | Una glosa per a la farga | Fes una glosa per a en Miquel que parli del ferro o del foc, a la farga (escriu glosa). |
| `qt` | L'endevinalla d'en Guillem | Respon l'endevinalla d'en Guillem al Barri Mercantil (respon <paraula>). |
| `qe1` | Una carta per a la llana | Escriu la carta de N'Aina per demanar llana a un paraire de la part forana, al mercat (escriu carta). |
| `qe2` | Una carta per al carboner | Escriu la carta de mestre Jordi per al carboner de la serra, a la farga (escriu carta). |
| `qe3` | Una carta per les posts | Escriu la carta d'en Tomeu per a un mestre d'aixa del Moll que li deu unes posts, al taller (escriu carta). |
| `qd1` | El desafiament de Na Margalida | Respon la glosa de Na Margalida, als horts: el 2n i el 4t vers han de rimar amb el seu darrer vers, i cap vers no pot quedar coix (escriu glosa). |

Ordre: q1 primer; q2, q3, q4 i q5 en qualsevol ordre (q5 requereix q4); quan q2–q5 són fetes, s'activa q6. qj (requereix q3) i qt són secundàries. qe1–qe3 i qd1 són opcionals (`opcional: true`: no compten per acabar el capítol) i les obren talents (F3b): els encàrrecs d'escrivà, `can4`, en parlar amb N'Aina, En Miquel o En Tomeu; el desafiament, `glo4`, en parlar amb Na Margalida després de q3. Als encàrrecs, el client hi posa el paper (`paper_del_client`). Al desafiament, el 2n i el 4t vers han de rimar amb el darrer vers de la glosa de Na Margalida (`rima_obligada`) i no se'n pot deixar cap de coix (`sense_deixar`).

Mestres de l'escriptura assistida (F3): mentre es compon la glosa de q3, Na Margalida explica els versos que no compten bé; a la de qj, ho fa en Miquel. Sense missió, ho explica el narrador.

## 5. Gèneres d'escriptura

| id | Tipus | Oral | Requereix | Estadística | Norma |
|---|---|---|---|---|---|
| `glosa` | vers | sí | — | oid | Quarteta: 4 versos de 7 síl·labes (fins a l'última tònica). Rimen el 2n i el 4t. |
| `cobla` | vers | sí | tro1 | oid | 8 versos de 8 síl·labes amb rimes encreuades (1-3, 2-4, 5-7, 6-8). |
| `goig` | vers | no | dev1 | oid | Quarteta devota de 7 síl·labes que rima el 2n i el 4t, i que esmenta la Mare de Déu, un sant o el Senyor. |
| `rondalla` | prosa | sí | — | mem | Obre amb una fórmula («Això era i no era», «Una vegada», «Diuen que»), conta amb un motiu de meravella, situa-la a l'illa i tanca-la («I conte contat, ja és acabat»). Mínim 60 paraules. |
| `carta` | prosa | no | — | cor | Salutació («Molt amat fill»), cos de més de 40 paraules, comiat («Vostra mare», «Déu vos guard») i datació («Escrita a Ciutat de Mallorca, a ... de desembre»). |
| `exemple` | prosa | no | lul1 | eng | Narració breu («Un home...»), amb una moralitat explícita («E per açò...», «Així...») sobre la veritat, la virtut o Déu. Mínim 50 paraules. |
| `cronica` | prosa | no | can3 | mir | Conta fets que has vist, en ordre. Comença amb la data («En l'any de la Nativitat de Nostre Senyor...», «A XXIV de desembre...»), digues on va passar, qui hi era i què va passar després, i dona'n testimoni («jo ho vaig veure», «jo hi era»). Mínim 80 paraules. |
| `llegenda` | prosa | sí | ron4 | mem | Conta un fet meravellós o sant que diuen que va passar en un lloc de l'illa, fa molt de temps («Diuen que...», «Es conta que...»). Mínim 60 paraules. |
| `verset` | prosa | no | lul4 | eng | Prosa breu a la manera del Llibre d'Amic e Amat de Ramon Llull. Hi surten l'amic i l'amat, hi ha una pregunta i una resposta («Demanaren a l'amic... Respòs...»), i parla de l'amor o de Déu. Entre 15 i 80 paraules. |
| `estramps` | vers | sí | tro4 | oid | 6 versos de 10 síl·labes (fins a l'última tònica) que no rimen entre ells. |
| `plany` | vers | no | dev4 | oid | Vers de dol devot (la Passió, la Mare de Déu als peus de la creu, un mort). 8 versos de 8 síl·labes que rimen de dos en dos (1-2, 3-4, 5-6, 7-8). |

Els gèneres escrits (no orals) requereixen haver completat q4, ploma, tinter i un full de paper. Amb el talent `dev5`, el goig i el plany es canten i passen a ser orals; als encàrrecs d'escrivà el paper el posa el client.

Valoració (F3b): el verset és l'únic gènere amb un màxim de paraules (80); a la crònica hi han de ser almenys dos connectors de temps diferents; els estramps es valoren perquè cap parella de versos seguits rimi. `lul3` i `tro3` multipliquen tota la prosa i tot el vers, també els gèneres nous.

Valoració (F3): la fórmula de tancament de la rondalla, el lloc i la data de la carta i la moralitat de l'exemple han de ser al final del text (darreres 25 paraules). Un text que és una llista de paraules, repeteix sempre el mateix o conté algaravia rep un factor de coherència (regles.yaml, `prosa`), i aleshores les paraules del quadern no sumen; un text sense pauses rep una penalització petita, però les paraules del quadern hi sumen. Un vers deixat amb una síl·laba de més o de menys compta la meitat.

## 6. Orígens i estadístiques

Estadístiques: `mem` (Memòria), `eng` (Enginy), `oid` (Oïda), `mir` (Mirada), `cor` (Cortesia). Base 4, màxim 10.

| id | Origen | Bonificació |
|---|---|---|
| `paraires` | Fill/a de paraires | +2 oid, +1 mir |
| `mariners` | Fill/a de mariners | +2 cor, +1 mem |
| `hortolans` | Fill/a d'hortolans | +2 mir, +1 mem |

Llindars de nivell (saber acumulat): 0, 150, 350, 600, 900, 1300, 1800, 2400, 3100, 4000.

## 7. Talents

Vegeu `docs/talents.md`. Rangs I–V per camí (rang IV a nivell V, rang V a nivell VII). Personatges que escolten les obres que el jugador torna a contar amb l'ordre `conta` (talent `ron5`, camp `escolta`): sa mare, En Tomeu, En Miquel, N'Aina, la fornera, Madò Joana i Na Margalida.

## 8. Objectes

| id | Nom |
|---|---|
| `fardell` | fardell de llana |
| `ploma` | ploma d'oca |
| `tinter` | tinter de banya |
| `carta` | carta per a en Pere |
| `coca` | coca |
| `tauleta` | tauleta de cera |

## 9. Vocabulari del quadern

| id | Mot | Definició |
|---|---|---|
| `allot` | al·lot / al·lota | Noi, noia; també fill o filla. Mot general a Mallorca. |
| `mado` | madò | Tractament de respecte per a una dona casada o gran de condició popular (de «madona»). |
| `dema` | dematí | Les primeres hores del dia, el matí. |
| `horabaixa` | horabaixa | La tarda, sobretot quan el sol ja baixa. |
| `moix` | moix | Gat. |
| `paraire` | paraire | Artesà que prepara i adoba la llana abans i després de teixir-la. Ofici clau de la Ciutat medieval. |
| `possessio` | possessió | Finca rural gran, amb cases, terres i missatges. |
| `missatge` | missatge | A Mallorca, treballador assalariat d'una possessió (no «missatge» com a recado). |
| `enclusa` | enclusa | Bloc de ferro on el ferrer bat el metall calent. |
| `fornal` | fornal | Fogar de la farga, on s'escalfa el ferro. |
| `rondalla` | rondalla | Narració popular de transmissió oral, de meravelles, de por o d'enginy. |
| `fameliar` | fameliar | Dimoniet servidor del folklore mallorquí: fa qualsevol feina, però no s'atura mai de demanar-ne més. |
| `glosa` | glosa | Composició popular improvisada; a Mallorca, sovint una quarteta de set síl·labes que rima el 2n i el 4t vers. |
| `sinia` | sínia | Roda per treure aigua d'un pou, moguda per un animal. |
| `comanda` | comanda | Contracte mercantil: un inversor confia mercaderia o diners a un mercader que viatja, i es parteixen el guany. |
| `nolit` | nòlit | Preu del transport de mercaderies per mar. |
| `llaut` | llaüt | Embarcació petita de pesca o de cabotatge, de vela llatina. |
| `llebeig` | llebeig | Vent del sud-oest. La rosa dels vents: tramuntana, gregal, llevant, xaloc, migjorn, llebeig, ponent, mestral. |
| `sibilla` | Sibil·la | Cant de les matines de Nadal sobre els senyals del Judici, posat en boca de la sibil·la Eritrea. |
| `endevinalla` | endevinalla | Joc de paraules en què s'ha d'endevinar una cosa a partir d'una descripció enganyosa. |
| `creu` | creu de terme | Creu de pedra que marca l'entrada d'una ciutat o vila, o un encreuament de camins. |
| `escriva` | escrivà | Qui té per ofici escriure documents, actes o cartes per encàrrec. |

## 10. Folklore fantàstic

Natura: fantastica. Pot aparèixer en rondalles, en creences dels personatges i, quan es decideixi, en escenes. Mai es presenta com a fet històric.

| Ésser | Ús actual | Notes |
|---|---|---|
| Fameliars | rondalla d'en Tomeu (q2) | dimonions servidors: fan qualsevol feina però en demanen sempre més; es vencen amb un cabell arrissat |
| Gegants | esmentats per en Tomeu | per desenvolupar |
| Mòpies | proposats per l'autor | per definir: cal fixar-ne la descripció i la font folklòrica abans d'usar-los |
| Encantades, dimonis | esmentats en temes | per desenvolupar |

## 11. Fets històrics del joc

Els que tenen font s'han comprovat. Els marcats VERIFICAR s'han de confirmar abans de publicar.

| Fet | On surt | Font o estat |
|---|---|---|
| Estudi General de Ciutat: privilegi de Ferran II, Còrdova, 30-08-1483 | Guillem, introducció | [Scripta (UV)](https://ojs.uv.es/index.php/scripta/article/download/17568/15538) |
| Primera impremta de Mallorca (Miramar, Valldemossa), 1485–1489 | Fra Antoni | [ISTC](https://data.cerl.org/istc/ig00209000), [Recerques 85](https://raco.cat/index.php/Recerques/article/download/433698/527900/638928) |
| Cant de la Sibil·la a matines de Nadal; primera notícia a la Consueta de Tempore (1360–1363); infant amb espasa | Joana, canonge, final | [Fundació Mallorca Turisme](https://fundaciomallorcaturisme.net/en/what-to-do/art-and-culture/the-song-of-the-sibyl/), [Baucells](https://raco.cat/index.php/RevistaTeologia/article/download/66193/99596) |
| Convent de Santa Clara: pedra fundacional 1256, parròquia de Santa Eulàlia | Santa Clara | [Palma Virtual](https://palmavirtual.palma.es/-/santa-clara/de/), [Illes Balears](https://illesbalears.travel/en/mallorca/convent-or-monastery-santa-clara) |
| Molins fariners de vent des del segle XIV; un del Jonquet existia el 1406 | Horts | [Última Hora](https://www.ultimahora.es/noticias/local/2020/08/23/1191063/molinos-viento-mallorca-patrimonio-protegido.html), [Rabassa](https://patrimoniocultural.carm.es/documents/1806272/1815086/bernardorabassaoliver.pdf/9f10fc04-ae95-4c41-bd80-7ffe3e56e085) |
| La Llotja, obra de Guillem Sagrera, acabada a mitjan segle XV | Llotja | VERIFICAR (font pendent) |
| Bellver, bastit per a Jaume II a principis del segle XIV, planta circular | Bellver | VERIFICAR (font pendent) |
| La Real, monestir cistercenc fundat per monjos de Poblet | La Real | VERIFICAR (font pendent) |
| Entrada de Jaume I per la Porta de Santa Margalida (Porta Pintada), 1229 | Porta Pintada, introducció («diuen que») | tradició; VERIFICAR |
| Torrent de sa Riera travessant la ciutat (desviat al segle XVII) | mapa | VERIFICAR |
| Figures de Sant Pere i Sant Pau del Portal del Mirador, de Sagrera | detall de La Seu | VERIFICAR |
| Àngel penell de la torre de l'Almudaina | detall de l'Almudaina | VERIFICAR |
| Tradició de Llull a La Real | detall de La Real | presentat com a «es conta»; VERIFICAR |
| Les primeres clarisses de Santa Clara vingueren de Tarragona | tema «clara» de Sor Caterina | sense font al prototip; VERIFICAR o treure |
| Paper de Xàtiva com el més preuat | En Bernat, N'Aina | VERIFICAR (font pendent) |
| Festa de l'Estendard el darrer dia de l'any, en record de l'entrada de Jaume I | tema «festa» d'en Miquel; final del pròleg (capítol I) | VERIFICAR (font pendent) |
| El lloctinent general resideix a l'Almudaina (1498) | Almudaina, el guarda | VERIFICAR (font pendent) |
| Torre de senyals de Portopí, que avisa amb foc o fum | detall «torre» del Moll; Porta de Santa Caterina | VERIFICAR (font pendent) |
| Ramon Llull escriví en llatí, en àrab i en català | temes «llull» de Fra Antoni i de Sor Caterina | VERIFICAR (font pendent) |

Text de còpia de q4 (grafia adaptada; VERIFICAR contra l'edició crítica del *Llibre de meravelles*): «En tristícia e en llanguiment estava un home en estranya terra.»
