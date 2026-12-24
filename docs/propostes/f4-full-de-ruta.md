# Proposta F4 · Full de ruta i decisions D21–D27

> **Estat: en curs.** La fase F4.1 (correccions) és feta a la branca `f4.1-correccions`, i les fonts, a `f4.1b-fonts` (§5); l'autor les va donar per bones el 24 de desembre. La F4.2 (escriptori) és feta a la branca
> `f4.2-escriptori` i l'autor la va donar per bona el 24 de desembre (§6). La F4.3 és en curs a la branca `f4.3-art`:
> hi ha el pilot i les primeres imatges noves ja són al joc (`f4.3-pilot-art.md`). De la resta no s'ha començat res. L'autor va registrar D21–D27 a `docs/decisions.md` el 24 de desembre: les de §2 ja són vigents.

## 1. Què es proposa, en curt

1. **F4 es fa en cinc passes**, i cada una s'atura per a la teva aprovació.
2. **La primera que recoman és l'escriptori (F4.2):** escriure és el centre del joc i ara es fa en un camp d'una
   sola línia, sense poder tornar enrere.
3. **L'art canvia de direcció**, però només després d'un pilot petit que has d'aprovar.
4. **El Capítol I espera** els resultats de la prova amb jugadors (F4.5), com ja diu `docs/fases.md`.

## 2. Decisions proposades

Redactades per copiar-les tal qual a `docs/decisions.md`, si les aproves. «Quan cal» diu quina fase s'atura sense la decisió.

| Núm. | Decisió proposada | Relació amb les vigents | Quan cal |
|---|---|---|---|
| D21 | Direcció d'art en tres registres: taula gòtica (la ciutat i la gent), carta portolana (mapa i viatges) i gravat de fusta (folklore, rondalles i somnis). | substitueix D10 | F4.3 |
| D22 | Mapa base dibuixat en SVG a la manera de les cartes portolanes, amb noms i punts clicables posats pel joc i ordre «vés a <lloc>». | substitueix D12 | F4.3 |
| D23 | L'escriptura es fa en un escriptori amb editor de diverses línies, i es valora en quatre eixos visibles: mesura, rima o forma, originalitat i ofici. En mode d'ordres es conserva l'escriptura línia a línia. | amplia D08 i D09 | F4.2 |
| D24 | Les obres copiades dels personatges o repetides no donen saber ni completen missions. | nova | F4.2 |
| D25 | El joc té calendari real. L'any canvia el 25 de desembre (estil de la Nativitat). | precisa D16 | ja aplicada, amb la teva resposta |
| D26 | El prototip deixa de ser la referència de comportament del motor. Ho són les proves i les instantànies dels guions. `referencia/prototip/` es conserva com a document. | precisa el punt 7 de l'ordre de prioritat | ja aplicada |
| D27 | La fase F4 es divideix en F4.1–F4.5, segons §3. | precisa D19 | F4.2 |

**D26 ja s'aplica**, perquè aprovar el pla de F4.1 l'autoritzava: la prova que comparava el joc amb el prototip n'exigia
també els errors. Ja consta al registre.

**D23, D24 i D27 ja s'apliquen:** l'autor va demanar la F4.2 sencera el 24 de desembre. Ja consten al registre.

## 3. Full de ruta

| Fase | Contingut | Es dona per bona quan… |
|---|---|---|
| **F4.1 · Correccions** | Quinze errors del motor i de la interfície, incoherències del text, accessibilitat, tipografies al paquet | cada error té una prova que abans fallava; el pròleg es juga amb ordres i amb clics |
| **F4.2 · Escriptori** | Dividir `motor.ts` sense canviar-ne el comportament; editor; quatre eixos; originalitat; quadern de rimes amb paraules que el jugador ja ha escrit o après | copiar en Tomeu o escriure «la la la» no aprova; cap text bo dels corpus no baixa de grau |
| **F4.3 · Art** | Pilot, aprovació i producció; pantalla amb l'escena al centre i cada acció en un sol lloc | has aprovat el pilot; cada sala té una imatge pròpia adequada; es llegeix a 360 px |
| **F4.4 · Ciutat viva** | Horaris, estima dels personatges, conseqüències del que escrius, final participatiu, una missió a La Real, una a Bellver i una a l'Almudaina | cap personatge parla de fets passats com si fossin futurs |
| **F4.5 · Prova** | `/revisa-capitol`, exportar i importar partida, web i itch.io, full de dubtes per als filòlegs | l'han jugat entre 10 i 20 persones i hi ha un informe |

### 3.1 Pilot d'art (primer pas de F4.3)

El mercat de dia i de nit, N'Aina i Na Margalida de cos sencer, el mapa portolà i un gravat dels fameliars.
Tot és dibuixat en SVG, també el fons i les figures; els prompts per generar-los amb una altra eina són a `f4.3-pilot-art.md` §4.
Si l'estil no et convenç, s'ajusta abans de produir la resta.

Imatges actuals que convé no reutilitzar: la de Bellver (badia edificada moderna, sense murada ni Seu), la dels
artesans (cases d'entramat de fusta) i la de La Llotja (hi ha un mercat de peix a dins).

### 3.2 Després del pròleg

| Capítol | Eix | Gèneres i mecànica nova |
|---|---|---|
| I · Estudi General i Festa de l'Estendard | ofici de lletra i rivalitat amb en Guillem | lletres de batalla per torns, crònica, sermó |
| II · El certamen | un jurat amb gustos diferents | cobla, tençó, estramps amb cesura |
| III · El moll i la mar | parles i notícies de fora | relació de viatge, carta comercial |

## 4. Text nou de F4.1 per aprovar

Tot és marcat `# PROPOSTA (F4.1)` al YAML. Els textos que substituïen una frase ja eren al pla aprovat; aquests són **nous**
i no els has vist:

| On | Text |
|---|---|
| `textos.yaml` · «parla» amb més d'una persona | Amb qui? N'Aina, La fornera. *(els noms es poden clicar)* |
| `textos.yaml` · «parla» sense ningú | Aquí no hi ha ningú amb qui parlar. |
| `textos.yaml` · obra repetida | Aquesta obra ja la tenies escrita. Escriure-la dues vegades no t'ensenya res de nou. |
| `textos.yaml` · «reinicia» | Vols començar una partida nova? Es perdrà la que tens desada. Si n'estàs segur/segura, escriu «reinicia sí». |
| `textos.yaml` · final del capítol | Al llibre del capítol hi queda una glosa de la teva mà: *(abans duia el gènere sense concordança)* |
| `missions.yaml` · segona còpia a Santa Clara | Sor Caterina: «Una altra pàgina ben copiada. Té un full, que te l'has guanyat.» |
| `missions.yaml` · còpia ja feta avui | Sor Caterina: «Per avui ja n'hi ha prou. Torna un altre dia, que la mà també ha de reposar.» |

## 5. Les teves respostes (24 de desembre) i què se n'ha fet

| Pregunta | Resposta | Aplicat a la branca `f4.1b-fonts` |
|---|---|---|
| Any de la Nativitat | coherent amb l'època | L'any canvia el 25 de desembre. Un pergamí de Ciutat del 18 d'abril de 1498 ja es data «a. a nat. Dni. MCCCCXCVIII». El pròleg acaba el dia de Nadal, ja dins MCCCCXCIX. |
| Rima abab | encadenada | Canviat a la norma de la cobla i al talent. L'Enciclopèdia en diu igual; de la cobla abab cdcd, *cadenoencadenada*. |
| Fonts | Viquipèdia, Enciclopèdia Catalana i documents en línia | Totes les fonts «proposades i no consultades» s'han substituït per fonts obertes i llegides, amb l'adreça. La llista és a `docs/canon.md` §11. |
| Sibil·la | cercar-la en línia | El final del pròleg en canta dues cobles més, de la versió mallorquina més antiga amb música (segle XV). |

### 5.1 Errors històrics que han sortit en comprovar les fonts

| El joc deia | Les fonts diuen | Ara |
|---|---|---|
| La rosassa de La Seu és «un ull de vidre de colors» | bastida el 1370, no tingué vidres fins al 1599 | «una flor de pedra» |
| Les lletres de l'àngel de La Llotja són llatines | hi diu, en català, «Defenedor de la mercaderia» | el jugador les pot llegir quan ja sap de lletra |
| La Festa de l'Estendard és «es darrer dia de l'any» | és el 31 de desembre, però l'any canviava per Nadal | «es dia de Sant Silvestre» |
| A la Porta Pintada hi ha «escuts i figures» | creus vermelles, en record de la Conquesta | creus vermelles |
| Santa Clara és entre l'Almudaina i la Calatrava | és a llevant de La Seu | «entre La Seu i el barri de Calatrava» |
| La torre de Portopí avisa amb «foc o fum» | no s'ha trobat documentat; la cadena del port i el far, sí | cadena i far |
| Els fameliars són «folklore mallorquí» | són sobretot d'Eivissa i Formentera; a Mallorca hi ha els dimonis boiets | corregit al quadern i a la conversa d'en Tomeu |
| Fa 269 anys de la Conquesta | s'hi compleixen el 31 de desembre, deu dies després de l'inici | «D'aquí a deu dies farà…» |

### 5.2 Text nou de F4.1b per aprovar

Tot és marcat `# PROPOSTA (F4.1b)` al YAML. A més de les correccions de §5.1:

| On | Text |
|---|---|
| Mercat · detall «crida» | Un vell encara parla de la crida del setembre: cinc trompetes, i un home que llegia la pau entre els nostres reis i el rei de França. «I la llegí en castellà! Aquí, això no s'havia sentit mai.» |
| Mercat · «parades» | Un espicier rifa torrons entre els qui passen. |
| La Seu · «bastides» | Des del juliol caven els fonaments d'un portal nou, a la banda de tramuntana. El mestre també es diu Sagrera, com el que va fer La Llotja. |
| Dins La Seu | Cap a ponent encara no és acabada, i de vegades hi sents els picapedrers. |
| Dins La Seu · detall «orgue» | L'orgue és nou. Els mestres l'acabaren per Reis de l'any passat, i encara hi ha gent que ve només per sentir-lo. |
| Taller · «caixa», sense saber de lletra | Tu tampoc no les saps llegir, però les has vistes moltes vegades a l'església. |
| La Llotja · «angel», quan saps de lletra | Ara en pots llegir les lletres: «Defenedor de la mercaderia». No és llatí: és la teva llengua, escrita a la pedra. |
| Barri Mercantil · «magatzem», quan saps de lletra | En una etiqueta hi llegeixes un nom: «Alexandria». El món és més a prop, quan es pot llegir. |
| Scriptorium · «faristol», quan saps de lletra | Hi llegeixes un nom, a poc a poc: «Ramon». |
| Santa Clara · Sor Caterina | Qui demanà la llicència al papa fou una abadessa que nomia Caterina, com jo. |
| Dins La Seu · final del pròleg | Quan l'ofici s'acaba, ja és el dia de Nadal, i amb el Nadal comença l'any. A partir d'avui, els notaris de Ciutat escriuran MCCCCXCIX. |

### 5.3 Fets documentats de 1498–1499 per a la «ciutat viva» (F4.4) i el Capítol I

Surten del Cronicó de Mallorca ([1498](https://cronicodemallorca.cat/h1498/), [1499](https://cronicodemallorca.cat/h1499/)),
que reprodueix Campaner, Rosselló Vaquer i altres. Encara no són al joc.

- **Febrer de 1498:** dol reial. Es prohibeix ballar, tirar aigua o taronges i disfressar-se per Carnestoltes.
- **Juliol de 1498:** un «sonador d'arpa», mestre Antoni Ramis, fa prendre un home.
- **Gener de 1499:** a La Seu preparen els motlles del portal nou. La traça és d'un prevere, Francesc Sagrera.
- **Captius:** contractes de venda i un cas de fuita. Si el joc en parla, que no sigui com a decorat.

### 5.4 Què queda per als filòlegs i els folkloristes

1. Sibil·la: «que mai no fo» (al manuscrit, «quant may non fo») i «tremirà» (la transcripció consultada diu «terminarà»).
   No he pogut veure cap edició crítica.
2. L'infant que canta: un afegit de 1463–1468 ja l'admet; el DCVB situa el cant per infants al 1575.
3. El cabell arrissat que venç els fameliars: no l'he trobat en cap versió recollida a les illes.
4. Preus de la coca i del full de paper el 1498.
5. Residència del lloctinent general a l'Almudaina abans del 1520.
6. Les quartetes de Na Margalida i la forma «Respòs».

## 6. F4.2 · Escriptori: què hi ha per aprovar

Tot el text nou és marcat `# PROPOSTA (F4.2)` a `textos.yaml`, `interficie.yaml`, `ordres.yaml`, `regles.yaml` i `missions.yaml`.

### 6.1 Frases de personatges, quan els copien

| Qui | Text |
|---|---|
| En Tomeu (q2) | «Això és el que t'he contat jo, paraula per paraula. Una rondalla no se copia: se torna a contar. Fes-la amb ses teves.» |
| Na Margalida (q3) | «Aquesta glosa ja la sabia! Jo te n'he feta una perquè me'n tornis una altra, no perquè me la tornis a dir.» |
| Na Margalida (qd1) | «En un desafiament no val glosar amb versos d'un altre. Torna-hi amb es teus.» |
| En Miquel (qj) | «Aquesta ja l'he sentida, i no era teva. En vull una de nova, feta aquí, devora es foc.» |

### 6.2 Valors que convé que miris com a professor

| Què | Valor | Per què |
|---|---|---|
| Còpia | 70% de paraules preses (rondalla i llegenda, 80%) | la rondalla dels fameliars dels guions, que és una bona recontada, repeteix en un 60% la d'en Tomeu |
| Recursos | +4 punts cada un, màxim +8 | un text sense cap recurs també pot ser bo: per això l'eix d'ofici pot ser 0 i la nota, 100 |
| Rúbrica de l'ordre «exporta» | sentit, adequació, llengua i veu, d'1 a 4 | és el que el joc no pot valorar |

### 6.3 Límits coneguts

- Qui canvia una paraula de cada quatre s'escapa del control de còpia; de cada cinc, no.
- Els recursos es troben amb regles: alguna comparació o al·literació serà casual, i d'altres de bones no es veuran.
- El quadern de rimes fa servir la rima del joc, que no distingeix les vocals obertes de les tancades: hi posa junts «cançó» i un mot amb o oberta.
