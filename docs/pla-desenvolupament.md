# Ciutat de Paraules — Pla de desenvolupament amb Claude Code

Dec 13, 2026 · @Scratx

## Decisions de partida

Claude Code construirà el joc com una aplicació web en TypeScript, amb el contingut en fitxers de dades i el motor de regles independent de la interfície. El format és un MUD de text amb mapa i escenes clicables, sense moviment lliure. El prototip «Ciutat de Paraules» és la referència de disseny, no el codi base.

- **Tecnologia:** TypeScript + Vite, sense motor de joc. El text es mostra en HTML real: millor tipografia, accessibilitat i rendiment en mòbil que un canvas.
- **Format:** ordres escrites + mapa il·lustrat clicable + una escena per lloc. Si més endavant es vol 2D caminable, el motor de regles es pot portar a Godot perquè no depèn de la interfície.
- **Contingut:** sales, personatges, missions, diàlegs i vocabulari en YAML. Tu escrius contingut; Claude Code el valida i el connecta.
- **Publicació:** web pròpia i itch.io, amb el mateix paquet estàtic. Sense servidor al principi.

**Criteri de veracitat: versemblança.** El joc no pretén ser 100% verídic. Els fets, llocs i institucions reals han de ser correctes; la resta ha de ser possible a la Mallorca de 1498. El folklore fantàstic (gegants, fameliars, mòpies i altres éssers de les rondalles) hi té lloc ple, perquè forma part de com la gent d'aquell temps entenia el món. Cada entrada de contingut declara la seva natura: històrica, versemblant o fantàstica.

| Qui | Responsabilitat | Lliura |
| --- | --- | --- |
| Tu | Direcció, història, textos, recerca, imatges amb Nano Banana | YAML de contingut, imatges en brut, decisions |
| Claude Code | Codi, proves, validació del contingut, conversió d'imatges, revisions automàtiques | Branques amb canvis, informes de prova, captures |
| Dos filòlegs | Rigor històric i correcció lingüística | Observacions sobre cada capítol abans de publicar-lo |

## Arquitectura i repositori

El joc té quatre capes: contingut, validador, motor de regles i interfície. Només l'última depèn del navegador.

```text
Contingut (YAML) → Validador (esquemes i referències) → Motor de regles (analitzador, estat, mètrica, desat) → Interfície web
Imatges en brut (Nano Banana) → Script d'imatges (WebP, mides, manifest) → Interfície web
```

Si el contingut no passa el validador, el joc no es construeix: una referència trencada (una sortida cap a una sala que no existeix, un PNJ sense retrat) s'atura abans d'arribar al jugador.

```text
ciutat-de-paraules/
├── CLAUDE.md                 instruccions permanents per a Claude Code
├── .claude/
│   ├── settings.json         hooks i permisos
│   ├── skills/               receptes: nova-sala, nova-missio, importa-imatges…
│   └── agents/               revisors: rigor històric, català, jugabilitat
├── contingut/
│   ├── capitol-0/            sales.yaml, pnj.yaml, missions.yaml, dialegs/
│   ├── vocabulari.yaml
│   ├── talents.yaml
│   └── generes.yaml
├── imatges/
│   ├── brut/                 sortida de Nano Banana (no es publica)
│   └── manifest.yaml         fitxer → ús, estat de revisió, notes
├── src/
│   ├── motor/                analitzador, estat, regles, temps, desat
│   ├── metrica/              síl·labes, rima, avaluació de prosa
│   ├── contingut/            càrrega i esquemes
│   └── ui/                   terminal, mapa, escenes, fitxa
├── scripts/                  validar, importar-imatges, partida-automatica
├── proves/                   unitàries i partides completes
└── public/img/               imatges optimitzades
```

## Format del contingut

Tot el que és història, llocs i personatges s'escriu en fitxers YAML que tu pots editar amb qualsevol editor de text. Claude Code no inventa contingut nou si no li ho demanes: el valida, el connecta i et diu què hi falta.

Una sala:

```yaml
# contingut/capitol-0/sales.yaml
- id: santa_clara
  nom: Convent de Santa Clara
  zona: ciutat            # ciutat | porta | fora
  escena: claustre2       # imatge de public/img/escenes/
  mapa: [990, 650]        # posició al mapa de navegació
  pnj: [caterina]
  sortides: { o: seu }
  descripcio: >
    Un carrer estret de la parròquia de Santa Eulàlia duu al convent
    de les clarisses. Només es pot parlar amb les monges al locutori,
    a través d'una reixa de ferro.
  detalls:
    reixa: { text: "Una reixa de ferro amb punxes." }
    retaule: { text: "Un retaule gran de la Passió.", mirada: 6, saber: 15 }
  natura: historica      # historica | versemblant | fantastica
  font: "Fundació 1256 — vegeu fonts/santa-clara.md"
```

Un personatge, amb diàlegs condicionats per l'estat de les missions:

```yaml
# contingut/capitol-0/pnj.yaml
- id: caterina
  nom: Sor Caterina
  alies: [caterina, monja, sor]
  retrat: monja
  descripcio: Monja clarissa, mestra de novícies.
  dialeg:
    - si: { missio: q4, estat: 0 }
      diu: «Vols aprendre de lletra? Primer s'aprèn a mirar…»
      fa: [{ inicia: q4 }]
    - si: { missio: q4, estat: 1 }
      diu: «La cera no espera. Copia.»
    - altrament: [«Qui copia no corregeix l'autor.»]
  temes:
    clara: «Aquesta casa la fundaren clarisses…»
    llull: { diu: «Mestre Ramon Llull, ciutadà d'aquesta illa…», aprèn: llull }
```

Regles que el validador comprovarà sempre:

- Cada sortida porta a una sala existent i, si és possible, té tornada.
- Cada PNJ, retrat, escena, mot del vocabulari i missió citats existeixen.
- Cada missió es pot completar des de l'inici (ho comprova una partida automàtica).
- Cada fet real porta un camp `font`. Una entrada històrica sense font és un error; les versemblants i les fantàstiques no en necessiten.

## Com treballa Claude Code

Cada encàrrec segueix el mateix cicle, i el repositori conté tot el que Claude Code necessita saber per no repetir errors: les instruccions permanents, unes receptes per a les tasques freqüents i uns revisors independents.

**El cicle d'un encàrrec**

1. Tu escrius l'encàrrec en una frase i, si cal, adjuntes el YAML o les imatges.
2. Claude Code proposa un pla abans de tocar res ([planificar abans d'editar](https://code.claude.com/docs/en/common-workflows.md)). Tu l'aproves o el corregeixes.
3. Treballa en una branca nova, mai directament a la principal.
4. Passa el validador i les proves. Si alguna cosa falla, ho arregla abans de dir que ha acabat.
5. Fa una captura de la pantalla afectada i una partida automàtica del capítol.
6. Un revisor independent repassa el canvi (vegeu la taula).
7. Et lliura un resum curt: què ha canviat, què ha comprovat, què queda obert. Tu fas la fusió.

**Instruccions permanents (CLAUDE.md).** Un fitxer a l'arrel que Claude Code llegeix a cada sessió ([documentació](https://code.claude.com/docs/en/memory.md)): llengua, registre, normes de rigor, ordres de prova i coses que no ha de fer mai. El text inicial és a la secció «CLAUDE.md inicial».

**Receptes (skills).** Cada recepta és una carpeta `.claude/skills/<nom>/SKILL.md` que es pot cridar amb `/nom` o que Claude Code carrega quan la tasca hi encaixa ([documentació](https://code.claude.com/docs/en/skills.md)).

| Recepta | Quan s'usa | Què fa |
| --- | --- | --- |
| `/nova-sala` | afegir un lloc | crea l'entrada YAML, la connecta al mapa i comprova sortides i escena |
| `/nova-missio` | afegir una missió | escriu els estats, els diàlegs que hi participen i una prova de partida |
| `/importa-imatges` | arriben imatges de Nano Banana | les renombra, en fa WebP, les registra al manifest i genera una fulla de contactes |
| `/revisa-capitol` | abans de tancar un capítol | executa validador, proves, partida completa i els tres revisors |
| `/glosa-prova` | ajustar la mètrica | passa el corpus de versos de prova i informa dels encerts |

**Revisors (subagents).** Cada revisor és un fitxer a `.claude/agents/` amb un context propi: no veu la conversa ni la feina feta, i per això revisa amb ulls nets ([documentació](https://code.claude.com/docs/en/sub-agents.md)). Només llegeixen; no editen.

| Revisor | Comprova |
| --- | --- |
| `rigor-historic` | fets, dates, llocs i institucions contra el camp `font`; anacronismes en text i imatges |
| `corrector-catala` | ortografia, registre, coherència dialectal (narrador estàndard, PNJ amb trets mallorquins) |
| `provador-joc` | que cada missió es pugui acabar, que no hi hagi carrerons sense sortida ni recompenses duplicades |

El revisor de rigor no substitueix la revisió humana: assenyala dubtes perquè un expert els resolgui.

**Accions automàtiques (hooks).** Ordres que s'executen sempre, sense dependre del criteri del model ([documentació](https://code.claude.com/docs/en/hooks-guide.md)). Al fitxer `.claude/settings.json`, després de cada edició de fitxer es passa el validador:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npm run validar --silent" }]
      }
    ]
  }
}
```

**Proves.** Tres nivells: unitàries (analitzador, mètrica, regles), de contingut (validador) i partides automàtiques que juguen cada capítol de principi a fi amb una llista d'ordres. La mètrica té un corpus propi de versos amb el recompte correcte, que s'amplia cada cop que es troba un error.

## Fites

Set fites, cadascuna amb un criteri d'acceptació que es pot comprovar. No es passa a la següent fins que l'anterior el compleix. No hi pos dates: dependran de les hores que hi dediquis i del ritme de les imatges.

| Fita | Lliurament | Es dóna per bona quan… |
| --- | --- | --- |
| F0 · Fonaments | Repositori, CLAUDE.md, receptes, revisors, hooks; motor del prototip portat a TypeScript | les proves passen i el pròleg actual es juga igual que al prototip |
| F1 · Contingut en dades | Pròleg passat a YAML; validador amb esquemes | cap text del pròleg queda dins el codi; el validador detecta una sortida trencada feta a posta |
| F2 · Interfície medieval | Aparença de manuscrit, mapa clicable, escenes i retrats definitius | es pot jugar el pròleg sencer en mode assistit (només clics) i en mode d'ordres; es llegeix bé a 360 px d'amplada |
| F3 · Escriptura v2 | Mètrica revisada amb corpus de prova; avaluació de prosa més difícil d'enganyar | el corpus de gloses dona el recompte esperat en el 95% dels versos o més |
| F4 · Pròleg tancat | Pròleg revisat (rigor i català), desat i càrrega robustos, versió publicada | 10 a 20 persones l'han jugat i hi ha un informe de què funciona i què no |
| F5 · Capítol I | L'Estudi General i la Festa de l'Estendard | mateixos criteris que F4 |
| F6 · Decisió sobre el format | Proposta raonada: seguir en web, o provar una ubicació caminable en Godot | decisió presa amb les dades de les proves amb jugadors |

La F4 és la més important: diu si a la gent li agrada escriure dins el joc. Si no, convindrà replantejar el disseny abans de produir més contingut.

## Flux d'imatges

Les imatges es generen sense cap text. Els noms dels llocs i dels personatges els posa el joc: així són correctes, en català, es poden clicar i es poden corregir sense tornar a generar la imatge.

1. Tu generes amb Nano Banana i deixes el fitxer a `imatges/brut/` amb el nom normalitzat.
2. `/importa-imatges` el redimensiona, el converteix a WebP, el registra al manifest i genera una fulla de contactes per revisar-les juntes.
3. El revisor de rigor repassa la imatge amb la llista de control de sota.
4. Tu l'aproves al manifest (`estat: aprovada`). Només les aprovades es publiquen.

| Tipus | Nom del fitxer | Original | Al joc |
| --- | --- | --- | --- |
| Mapa | `mapa-ciutat.png` | 16:9, el màxim que doni l'eina | WebP, 1600 px d'amplada |
| Escena | `escena-<sala>.png` | 16:9 | WebP, 1200 × 675 |
| Retrat | `retrat-<pnj>-<expressio>.png` | 4:5, bust en 3/4, fons pergamí llis | WebP, 640 × 800 |
| Objecte | `objecte-<id>.png` | 1:1, fons pergamí llis | WebP, 256 × 256 |

**Llista de control de cada imatge:** cap text ni rètol; cap element posterior a 1500 (fars, rellotges, ulleres modernes, vestits del segle XVII); arquitectura mediterrània (pedra de marès, teula, sense maó vist ni entramat de fusta); edats i complexions variades; mateixa llum i paleta que la resta.

### Valoració del mapa nou (13 de desembre)

L'estil és més nítid i més de joc, i funciona com a pantalla de mapa. Abans de donar-lo per bo hi ha quatre problemes:

- **Text dins la imatge:** etiquetes en lletra de pal sec moderna i la brúixola amb «W» en lloc d'«O». Com que els noms els posarà el joc, convindria regenerar-lo sense text.
- **Marc:** el marc de fusta i pedra amb reblons és de joc modern i s'acosta al pixel art que la direcció artística vol evitar. El marc el pot dibuixar la interfície.
- **Geografia:** repeteix els errors anteriors. La Seu i l'Almudaina queden a l'interior i haurien de ser damunt la murada de la mar; la Llotja hauria de ser a ponent, vora el moll; La Real queda al nord-est damunt la costa i hauria de ser al nord, terra endins; Bellver hi surt quadrat.
- **Fars:** el port en té dos de moderns. Al segle XV hi havia la torre de senyals de Portopí.

Un mapa amb errors de geografia pot servir com a il·lustració d'ambient a la pantalla d'inici. Per al mapa de navegació, el que el jugador fa servir per moure's, cal la geografia correcta. Prompt suggerit, a més del prompt base d'estil:

> Vista cavallera de la Ciutat de Mallorca el 1498, des de la badia mirant cap al nord, sense cap text ni rètol ni marc. En primer terme, damunt la murada de la mar, la catedral gòtica (perfil horitzontal de contraforts i pinacles, sense agulles a la façana, un campanar quadrat al costat nord) i, a la seva esquerra, el palau de l'Almudaina. Més a l'esquerra, vora el moll, la Llotja: bloc rectangular amb torretes octogonals als angles i merlets. Un torrent travessa la ciutat de nord a sud i desemboca entre la Llotja i l'Almudaina. A l'oest, damunt un turó de pins prop de la mar, un castell de planta circular amb torres rodones i una torre separada. Al sud-oest, un port petit amb una torre de senyals. Al nord, entre horts i oliveres, un monestir. Al fons, la serra de Tramuntana.

### Mapa del 13 de desembre, segona versió: adoptat com a base

Aquesta versió és la millor fins ara com a referència per al jugador. No té text ni marc, i la geografia s'acosta molt més a la de 1498.

| Element | Valoració |
| --- | --- |
| Text i marc | Cap. El joc hi pot posar els noms i les zones clicables |
| La Seu | Damunt la murada de la mar, amb contraforts, pinacles i rosassa. La façana té massa agulles, però és acceptable |
| Palau al costat de La Seu | Es pot llegir com l'Almudaina: vora la mar, a ponent de La Seu |
| Bellver | Correcte: planta circular, torres rodones i torre de l'homenatge separada, damunt un turó de pins a ponent |
| Torrent de sa Riera | Present, travessant la ciutat fins a la mar amb ponts. Massa ample i amb aigua, però versemblant |
| Edifici amb torretes a ponent de la desembocadura | Es pot llegir com la Llotja, vora el port |
| La Real | Fora murs, al nord, entre conreus |
| Fars | El de l'esquerra pot passar per la torre de Portopí. El de la dreta, amb la llanterna vermella, és modern i s'hauria de treure |
| Estil | Més net i gràfic que els retrats: s'acosta al píxel art. És el punt més feble per a la coherència visual |

Com s'usarà: imatge base de la pantalla de mapa, amb els noms i les zones clicables posats pel joc a sobre. L'esquema vectorial de navegació queda com a mapa petit al marge. Quan es regeneri, cal demanar: treure el far de la dreta, aprimar sa Riera i un acabat d'aquarel·la amb pinzellada visible.

## Interfície medieval

La interfície es comporta com un còdex obert damunt la taula d'un copista: la partida és el foli on s'escriu, i la fitxa del personatge són les notes al marge. El prototip ja aplica aquests criteris.

| Element | Criteri |
| --- | --- |
| Superfície | Pergamí amb pautat lleu i un requadre de justificació en tinta vermella, com els folis reglats |
| Tipografia | Texturina (inspirada en la lletra gòtica textual) per a títols i rúbriques; Cardo, pensada per a textos antics, per al cos. Cos de 17 px com a mínim |
| Colors | Tinta ferrogàl·lica (marró negrós), vermelló per a rúbriques, blau d'atzur per a inicials i enllaços, or només a les caplletres |
| Noms de lloc | Rúbrica en vermelló amb caplletra decorada en blau i vermell |
| Signes | Calderó ¶ per a missions, manícula ☞ per a pistes, creu ✠ per a les campanes. Cap emoji |
| Dates i hores | Fórmula de datació dels documents: «Dia XXI de desembre de l'any de la Nativitat de Nostre Senyor MCCCCXCVIII», amb l'hora canònica |
| Nivells | Xifres romanes |
| Botons | Etiquetes de pergamí amb vora de tinta; l'acció principal, com un segell de cera vermella |
| Tema fosc | «Nit de vetla»: el mateix foli il·luminat per una espelma |

La decoració no pot costar llegibilitat: contrast suficient en els dos temes, cap text important en lletra gòtica (només títols curts) i la mateixa disposició en mòbil, amb el marge a sota del foli.

### Mode assistit

El joc té dos modes, i el jugador els pot canviar en qualsevol moment. Tots dos condueixen al mateix lloc: el mode assistit ensenya les ordres a mesura que es fan servir.

|  | Mode assistit | Mode d'ordres |
| --- | --- | --- |
| Moure's | Botons de sortida («al sud, Plaça del Mercat») i zones del mapa | `s`, `vés al sud` |
| Observar i parlar | Cada descripció acaba amb les accions possibles: observa, parla amb, pregunta sobre | `examina reixa`, `parla caterina` |
| Objectes i missions | Accions contextuals: «dona el fardell a N'Aina» | `dona fardell a aina` |
| Escriure | Guia per passos: tria el gènere, escriu vers a vers amb el recompte de síl·labes en directe | `escriu glosa` |
| Aprenentatge | En clicar una acció, l'ordre equivalent apareix escrita al foli | — |

L'escriptura sempre la fa el jugador, fins i tot en mode assistit: el mode ajuda a navegar i a compondre, però no escriu per ell.

## CLAUDE.md inicial

Aquest text va a l'arrel del repositori. Ha de ser curt: s'hi afegeix una línia cada vegada que Claude Code comet un error que no s'ha de repetir.

```markdown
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
- public/img només conté imatges amb estat "aprovada" a imatges/manifest.yaml.

## Ordres
- npm run validar   → esquemes i referències del contingut
- npm test          → proves unitàries i corpus de mètrica
- npm run partida   → juga cada capítol de principi a fi
- npm run captures  → captures de pantalla (escriptori i 390 px)

## Abans de dir que una tasca està feta
1. validar, test i partida passen.
2. Si has tocat la interfície, mira les captures.
3. Resum: què ha canviat, què has comprovat, què queda obert.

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
- Publicar imatges no aprovades.
```

## Riscos i decisions pendents

| Risc | Efecte | Mesura |
| --- | --- | --- |
| La mètrica falla amb versos correctes | el jugador se sent injustament penalitzat | corpus de prova, tolerància d'una síl·laba i el PNJ explica l'error en lloc de castigar-lo |
| La valoració de prosa es pot enganyar amb paraules clau | l'escriptura perd sentit com a mecànica | més criteris d'estructura i, per a les missions clau, una lectura del PNJ que reaccioni al contingut |
| Imatges incoherents entre si | el món no sembla un sol univers | prompt base fix, fulla de contactes abans d'aprovar i una imatge de referència per personatge |
| Errors històrics | pèrdua de credibilitat, sobretot en l'àmbit educatiu | camp `font`, revisor de rigor i revisió humana per capítol |
| Creixement de l'abast | el joc no s'acaba mai | cap capítol nou fins que l'anterior passa F4 |
| Partides perdudes | el desat local del navegador es pot esborrar | exportar i importar la partida a un fitxer a la F4 |

Decisions preses el 13 de desembre:

| Qüestió | Decisió |
| --- | --- |
| Publicació | Web pròpia i itch.io |
| Veracitat | Versemblant, no 100% verídic; folklore fantàstic inclòs |
| Revisió humana | Dos filòlegs |
| Mapes | Referència per al jugador: el joc hi posa els noms i les zones clicables |
| Mode assistit | Sí: ordres clicables a cada pantalla, com al prototip |
