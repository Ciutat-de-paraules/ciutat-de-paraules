# Contingut del joc

Tot el text del joc viu aquí, en fitxers YAML. Per canviar un text, una dada històrica o una font,
editeu el YAML i executeu `npm run validar`: comprova la forma de cada fitxer i que totes les
referències existeixin (sales, personatges, objectes, paraules, missions, imatges).

```
comu/          compartit per tots els capítols
  textos.yaml      missatges del sistema (el motor els demana per clau)
  interficie.yaml  rètols de fora del foli (marge, mapa, camp d'ordres)
  ordres.yaml      vocabulari de les ordres del jugador
  regles.yaml      nivells, estadístiques, hores i campanes, nit, graus, llindars de la prosa
capitol-0/     el pròleg
  capitol.yaml     dades d'inici i textos d'obertura
  sales.yaml       llocs
  pnj.yaml         personatges
  missions.yaml    missions
  objectes.yaml    objectes
  vocabulari.yaml  paraules del quadern
  talents.yaml     talents
  branques.yaml    branques de talents (Vers / Prosa)
  generes.yaml     gèneres literaris i criteris de valoració
  origens.yaml     famílies d'origen del personatge
```

## Rigor: `natura` i `font`

Cada sala, personatge, missió i paraula, i cada tema de conversa que ho necessiti, declara `natura`:

| natura        | vol dir                                                   | `font`      |
|---------------|-----------------------------------------------------------|-------------|
| `historica`   | fet documentat                                            | obligatòria |
| `versemblant` | invenció creïble per a la Ciutat de 1498                  | opcional    |
| `fantastica`  | folklore: fameliars, gegants, dimonis…                    | opcional    |

Una invenció no es presenta mai com a fet històric. Els dubtes es marquen amb un comentari
`# VERIFICAR: …` just damunt la dada.

## Marques dins els textos

| marca                     | resultat                                                                 |
|---------------------------|--------------------------------------------------------------------------|
| `[[ordre]]`               | enllaç que executa l'ordre en clicar-lo                                  |
| `[[ordre\|etiqueta]]`     | enllaç amb un text diferent de l'ordre                                   |
| `{g:masculí\|femení}`     | variant segons el gènere del jugador (obligatori si el text en depèn)    |
| `{pnj:id}`                | nom del personatge, destacat                                             |
| `{paraula:id}`            | paraula del vocabulari, amb la definició en passar-hi per damunt         |
| `{objecte:id}`            | nom de l'objecte, destacat                                               |
| `{cap:C}`                 | caplletra                                                                |
| `{copia:q4}`              | el text a copiar de la missió indicada                                   |
| `{origen.obrador}`, `{origen.pare}`, `{origen.de}` | dades de la família d'origen (origens.yaml); `de` ja duu la preposició elidida («d'hortolans») |
| `{nom}`, `{data_curta}`…  | variables que posa el motor (el validador diu quines es permeten)        |
| `**negreta**`             | negreta                                                                  |
| `*cursiva*`               | cursiva                                                                  |
| `~tènue~`                 | text en color apagat                                                     |
| salt de línia             | salt de línia                                                            |

Un **text ric** pot ser un text o una llista de trossos. Els trossos poden ser text, `{ conte: … }`
(prosa en requadre) o `{ vers: … }` (versos, un per línia).

Compte amb el YAML: si un text conté `: ` o comença per `{`, `[`, `*` o `«`, poseu-lo entre cometes,
o feu servir un bloc `|-`.

## Camps que convé conèixer (F4.1)

| on | camp | què fa |
|---|---|---|
| `sales.yaml` | `interior: true` | lloc sota sostre: de nit no hi surt la frase dels carrers foscos |
| `sales.yaml` | `detalls.<clau>.llegit` | el text del detall quan el personatge ja sap de lletra: rètols i inscripcions que abans no podia llegir |
| `generes.yaml` | `formes: { un, el, del }` | el nom amb article («uns estramps», «l'exemple», «del goig»). Els textos del sistema el demanen amb `{un_genere}`, `{el_genere}` i `{del_genere}`; no hi poseu mai un article fix |
| `generes.yaml` | `alies` | altres noms que accepta l'ordre «escriu» (plurals) |
| `missions.yaml` | `escriptura.si_no_te: objecte` | amb l'objecte a les mans, la missió no vol una altra obra |
| `missions.yaml` | `copia.repeticio` | acabada la missió, es pot copiar un cop al dia amb aquests efectes |
| `capitol.yaml` | `limit_dia: { dia, fins_missio }` | la data no passa d'aquest dia fins que comença la missió |
| `regles.yaml` | `calendari` | mesos, anys i dia en què comença l'any |
| `regles.yaml` | `vers` | llindars contra els versos fets només per comptar síl·labes |
| `missions.yaml` | `escriptura.copiada` | què diu el personatge, en lloc de `fracas`, si l'obra és una còpia (F4.2) |
| `regles.yaml` | `originalitat` | quantes paraules seguides fan una còpia, marge per gènere i fórmules de tothom (F4.2) |
| `regles.yaml` | `ofici` | punts dels recursos i expressions amb «com» que no comparen (F4.2) |

Una missió ja acabada no es torna a completar, i els efectes que segueixen el `completa` tampoc no es repeteixen.
El validador avisa si una paraula del vocabulari no es pot aprendre enlloc.

## Condicions (`si`)

Una condició és un objecte o una llista d'objectes (s'han de complir tots).

| clau                                 | es compleix si…                                            |
|--------------------------------------|------------------------------------------------------------|
| `missio` + `estat`                   | la missió és exactament en aquest estat (0 no començada, 1 en curs, 2 acabada) |
| `missio` + `estat_menor`             | l'estat és menor                                           |
| `missio` + `estat_minim`             | l'estat és igual o més gran                                |
| `te: objecte`                        | el jugador du l'objecte                                    |
| `estadistica` + `minim`              | l'estadística arriba al mínim                              |
| `nit: true` / `nit: false`           | és de nit / de dia (vegeu regles.yaml)                     |
| `sala: id`                           | el jugador és a la sala                                    |
| `missions_completes: [ids]`          | totes aquestes missions estan acabades                     |
| `qualitat_minima`                    | (en valorar una obra) la qualitat hi arriba                |
| `fidelitat_minima`                   | (en una còpia) la fidelitat hi arriba                      |
| `text_conte: [mots]`                 | (en valorar una obra) el text conté algun d'aquests mots   |

## Efectes (`fa`)

Una llista d'efectes. Cada efecte fa una sola cosa.

| efecte                       | fa                                                                    |
|------------------------------|-----------------------------------------------------------------------|
| `dona: objecte`              | dona l'objecte al jugador                                             |
| `treu: objecte`              | li pren l'objecte                                                     |
| `inicia: missio`             | comença la missió                                                     |
| `completa: missio`           | l'acaba                                                               |
| `apren: paraula`             | afegeix la paraula al quadern                                         |
| `saber: n`                   | dona saber; també `{ base, qualitat, talents, fidelitat: { sobre, factor } }` |
| `diners: n`, `paper: n`      | suma (o resta, si és negatiu)                                         |
| `diu: text`                  | el personatge parla                                                   |
| `narra: text`                | el narrador hi afegeix un text                                        |
| `pista: text`                | consell al jugador (☞)                                                |
| `guany: text`                | línia de guany (en petit)                                             |
| `dia_minim: n`, `minut: n`   | avança el calendari i l'hora                                          |
| `situa: sala`                | porta el jugador a la sala sense camí                                 |
| `bloc_sala: { nom, descripcio }` | mostra un lloc com si s'hi entràs                                 |
| `neteja_imatges: true`       | treu l'escena i el retrat del marge                                   |
| `cara: { pnj, expressio }`   | mostra el retrat amb la cara `content` o `contrariat`                 |
| `fi_capitol: text`           | tanca el capítol amb aquest text                                      |
| `si: condició` + `fa` (+ `altrament`) | efectes condicionals                                         |

## Diàlegs

El `dialeg` d'un personatge és una llista de regles. En parlar-hi, s'aplica la primera regla que
compleix la condició `si`: executa `fa` i diu `diu`. L'última regla pot ser `altrament`: una llista
de rèpliques que es diuen a l'atzar.

## Imatges

`escena` (sales) i `retrat` (personatges) són noms de imatges/manifest.yaml, sense extensió.
Una imatge en estat `pendent` no es pot fer servir. Després de canviar el manifest o les imatges,
`npm run imatges` regenera public/img.
El validador comprova la coherència en tots dos sentits: la sala que fa servir una escena és al camp
`us` d'aquella imatge al manifest, i cada sala que el manifest posa a `us` fa servir aquella escena.
`escena_nit` és la mateixa escena quan és de nit. `figures` posa personatges dins l'escena, si hi són:
`francina: { x: 44, y: 84, alt: 30 }` vol dir centre, peus i alçada, en tant per cent de la imatge.
Un personatge amb `cos_sencer: true` té per retrat una figura sencera (`retrat-<nom>-cos`) sobre un fons
verd o blau llis, que `npm run imatges` retalla; `expressions` en diu les altres cares.
Un personatge sense `retrat` es mostra amb una miniatura (caplletra i nom en HTML).

## Mode assistit

En mode assistit, el foli acaba sempre amb les accions possibles com a botons (`accions()` del motor).
Els rètols surten de `comu/textos.yaml` (claus `accio_*` i `ordre_cancel`, `ordre_allot`, `ordre_allota`)
i les rúbriques dels grups, de `comu/interficie.yaml` (claus `grup_*`). Els noms de personatges,
detalls, sales i gèneres dels botons són els mateixos del contingut. La barra ràpida és `quick`
a `comu/ordres.yaml`.

Cada capítol té dues partides automàtiques, que `npm run partida` juga de principi a fi:
- `proves/partides/<capítol>.yaml`: només ordres (`ordres:`).
- `proves/partides-clics/<capítol>.yaml`: només clics (`passos:`). Cada pas és `clic: <ordre>`, que la
  interfície ha d'oferir en aquell moment, `taula: [línies]`, el que s'escriu a l'escriptori, o `text: <línia>`, que només s'accepta quan el jugador ha
  d'escriure (el nom, els versos o la prosa, la còpia, o per completar un botó com «respon»).

## Escriptura assistida i valoració (F3)

- Mentre el jugador escriu un vers, la interfície en mostra el recompte i l'escansió en directe
  (rètols `comptador*` de `comu/interficie.yaml`). La mètrica és a `src/metrica/metrica.ts`.
- Si un vers no compta bé, el motor no el desa: l'explica (textos `coix_*`, `consell_*`, `sobra_*`, `falta_*`)
  i el jugador el torna a escriure o el deixa amb l'ordre `ordre_deixa` («deixa'l»), que també és un botó.
  Qui l'explica és el `mestre` de la missió d'escriptura en curs (`missions.yaml`, `escriptura.mestre`);
  sense mestre, el narrador.
- Un vers deixat amb una síl·laba de més o de menys compta la meitat a la valoració.
- Prosa: el criteri `acaba` (generes.yaml) busca la fórmula a les darreres paraules del text. La secció
  `prosa` de `comu/regles.yaml` fixa els mots funcionals i els llindars del factor de coherència
  (llista de paraules, repetició, algaravia, text sense pauses). Les proves són a `proves/corpus-prosa.yaml`.

## Escriptori, eixos i originalitat (F4.2)

- En mode assistit, compondre obre l'**escriptori** (`src/ui/escriptori.ts`): tots els versos a la vista, amb les síl·labes,
  l'escansió i la lletra de la rima al marge. En mode d'ordres se segueix escrivint línia a línia, amb les ordres
  equivalents: `relleg`, `corregeix <núm>`, `rimes [paraula]`, `lliura` i `esborra`. Han de ser la línia sencera.
- La valoració té quatre **eixos** de 0 a 100: *mesura* (síl·labes; en prosa, llargària), *rima* (en prosa, *forma*),
  *originalitat* i *ofici*. La nota no n'és la mitjana: la mesura i la rima (o la forma) en fan la base, l'ofici i les paraules
  del quadern hi sumen, i l'originalitat la multiplica quan l'obra passa del marge.
- L'originalitat compara seqüències de paraules amb **tot** el text de `pnj.yaml`, `sales.yaml`, `missions.yaml`,
  `vocabulari.yaml` i `capitol.yaml`. No cal apuntar enlloc els textos nous: si hi afegiu una rondalla, copiar-la tampoc no valdrà.
  Si una fórmula de tothom hi compta com a còpia, afegiu-la a `originalitat.formules`.
- Els recursos que es reconeixen són a `src/metrica/recursos.ts` i els seus noms, a `textos.yaml` (`recurs_*`).
- Les proves són a `proves/originalitat.test.ts` i `proves/escriptori.test.ts`.
