# Proposta F3b · Talents: rangs IV–V, crònica, equilibri i arbre

> **Estat: APROVADA per l'autor (15-12-2026) i aplicada.** El document vigent és `docs/talents.md`; aquest
> es conserva com a registre de la proposta. Diferències respecte del que s'ha implementat:
> - Els encàrrecs de l'Escrivà de plaça són de N'Aina (`qe1`), En Miquel (`qe2`) i En Tomeu (`qe3`), no de la fornera:
>   així no hi ha dues cartes al mercat ni cal inventar-li parents. Vegeu `docs/canon.md` §4.
> - Respostes de l'autor a §7: rangs IV i V a nivell V i VII; crònica des de `can3`; missions opcionals sí;
>   la crònica la multiplica la Mirada; la partida automàtica del pròleg gasta els punts i hi ha un guió d'especialista.

Aquest document respon als quatre punts pendents de `docs/talents.md`: rangs IV i V (§1), crònica (§2),
equilibri de punts (§3) i arbre a la interfície (§4). Al final hi ha el que canviaria al motor (§5), el text
nou que caldria escriure (§6), les preguntes que només pot decidir l'autor (§7) i el pla d'implementació (§8).

---

## 0. Punt de partida (mesurat, no estimat)

Saber, nivell i punts de talent al llarg de la partida automàtica del pròleg (`proves/partides/capitol-0.yaml`,
camí mínim: totes les missions, 6 paraules del quadern, cap detall examinat).

| Moment | Saber | Nivell | Punts acumulats | Branques obertes |
|---|---|---|---|---|
| q1 feta | 55 | I | 0 | — |
| q2 feta (rondalla) | 195 | II | 1 | Prosa |
| q3 feta (glosa) | 330 | II | 1 | Prosa, Vers |
| qj feta | 440 | III | 2 | totes dues |
| qt feta | 485 | III | 2 | |
| q4 feta (còpia) | 625 | IV | 3 | |
| q5 feta (carta) → comença q6 | 798 | IV | 3 | |
| q6 feta (Sibil·la, fi del pròleg) | 948 | V | 4 | |

Un jugador que ho explora tot hi suma uns 180 de saber per detalls i uns 80 per paraules noves:
**~1.060 abans d'entrar a La Seu (nivell V) i ~1.210 en acabar** (encara nivell V; el VI és a 1.300).
Només arriba al nivell VI qui escriu obres lliures de més (cada obra aprovada dona fins a 10 de saber, o 15–20
amb `glo3`, `ron3` o `dev3`).

Conclusions que condicionen la proposta:
- Al pròleg es tenen **3 punts abans de la Sibil·la** (camí mínim) o **4** (exploració), i 4 en acabar.
- La branca de Prosa s'obre amb 195 de saber i la de Vers amb 330: el primer punt sempre va a Prosa o s'espera.
- `docs/fases.md` prohibeix produir contingut del Capítol I abans de la F4. Per això **tots els talents nous han de
  funcionar ja amb el contingut del pròleg** i no poden dependre de sales o missions del Capítol I.

---

## 1. Rangs IV i V

### Principis

1. **Nivells.** Es manté la sèrie actual (rang I → nivell II, II → III, III → IV) i s'hi afegeix:
   **rang IV → nivell V** i **rang V → nivell VII**. El salt del V al VII fa que el rang V sigui una fita del
   Capítol I, no del pròleg.
2. **El rang IV obre contingut** a tots sis camins (gènere nou o missió nova). El requisit de la tasca («almenys
   un per camí») es compleix amb el rang IV de cada camí.
3. **El rang V és un talent «de signatura»**, com proposava el document de disseny v0.1 §5: no suma un percentatge,
   sinó que canvia la manera de jugar d'aquell camí.
4. Cada rang continua requerint el rang anterior del mateix camí.

### Taula

| id | Camí | Rang | Nivell | Nom (PROPOSTA) | Efecte | Tipus |
|---|---|---|---|---|---|---|
| `ron4` | Rondaller | IV | V | Es conta que | Desbloqueja el gènere **llegenda**. | gènere |
| `ron5` | Rondaller | V | VII | Rondalla que corre | Ordre nova `conta <obra>`: tornes a contar una rondalla o llegenda teva a un personatge popular i et dona saber. | signatura |
| `lul4` | Doctrinal | IV | V | Amic e Amat | Desbloqueja el gènere **verset** (a la manera del *Llibre d'Amic e Amat*). | gènere |
| `lul5` | Doctrinal | V | VII | Art general | A tota la prosa, la valoració fa servir l'Enginy si és més alt que l'estadística del gènere. | signatura |
| `can4` | Cancelleria | IV | V | Escrivà de plaça | Obre els **encàrrecs d'escrivà**: missions noves en què un personatge que no sap de lletra et paga per escriure-li una carta. | missió |
| `can5` | Cancelleria | V | VII | Cronista | Les cròniques donen el doble de saber i, en acabar el capítol, el final cita la teva millor crònica. | signatura |
| `glo4` | Glosador | IV | V | Desafiament | Obre el **desafiament de Na Margalida**: missió en què has de respondre la seva glosa agafant-li la rima. | missió |
| `glo5` | Glosador | V | VII | Glosador de fama | Glosar no costa Ànim, i les gloses lliures (fora de missió) donen el doble de saber. | signatura |
| `tro4` | Trobador | IV | V | Estramps | Desbloqueja el gènere **estramps**: versos de deu síl·labes sense rima. | gènere |
| `tro5` | Trobador | V | VII | Mirada de trobador | A tot el vers, la valoració fa servir la Mirada si és més alta que l'estadística del gènere. | signatura |
| `dev4` | Devot | IV | V | Plany | Desbloqueja el gènere **plany**: vers devot de dol, en apariats de vuit síl·labes. | gènere |
| `dev5` | Devot | V | VII | Goigs cantats | Els goigs i els planys es canten: ja no calen ploma, tinter ni paper. | signatura |

Els noms dels talents són propostes i passen pels filòlegs (D07). Tots els talents nous serien `natura: versemblant`
(són mecànica de joc); els gèneres nous declaren la seva natura més avall.

### Per què aquests

- **Rondaller.** La rondalla és fora del temps («Això era i no era»); la **llegenda** és el pas següent: lligada a un
  lloc real de l'illa i contada com a cosa que «diuen». El rang V torna la rondalla al que és, una cosa que
  passa de boca en boca.
- **Doctrinal.** Després de l'exemple (narració llarga amb moralitat), el **verset** és l'extrem oposat: prosa
  breu, en forma de pregunta i resposta, l'únic gènere que valora la brevetat. L'*Art* de Llull és un mètode
  general per a totes les ciències; per això el rang V fa que l'Enginy valgui per a tota la prosa.
- **Cancelleria.** El document de disseny proposava «dictar cartes per a PNJ com a feina remunerada». Els encàrrecs
  donen diners, i els diners són els que compren paper a En Bernat Sureda (2 diners el full): el camí de la
  lletra passa a tenir economia pròpia. El rang V corona la crònica (rang III).
- **Glosador.** El document de disseny proposava un «desafiament de gloses». Es fa sense rellotge (en temps real
  seria inaccessible a 360 px i en mode assistit), però amb una restricció real: la rima te la dona la rival.
- **Trobador.** Després de la cobla rimada, els **estramps** obliguen a comptar bé sense l'ajuda de la rima. `tro2`
  dona Mirada; `tro5` li dona ús a tot el vers, simètric a `lul5`.
- **Devot.** El **plany** completa el repertori devot (goig de lloança, plany de dol). Els goigs es cantaven a
  l'església; `dev5` en treu el cost de paper, que és el que limita el camí devot.

### Gèneres nous

Mateix format que `contingut/capitol-0/generes.yaml`. Els punts sumen 100 a cada gènere de prosa.

**Llegenda** (`llegenda`) · prosa · oral · Memòria · requereix `ron4`
- *Norma:* Conta un fet meravellós o sant que «diuen» que va passar en un lloc de l'illa, fa molt de temps. Mínim 60 paraules.
- Criteris: *Testimoni de la tradició* — conté «diuen que», «es conta», «conten que», «segons diuen» (20) ·
  *Lloc de l'illa* — mateixa llista de mots que la rondalla (25) · *Temps passat* — «fa molts d'anys»,
  «antigament», «en temps del rei», «temps enrere» (15) · *Meravella o miracle* — llista de la rondalla més
  «miracle», «aparició», «imatge» (20) · *Llargària* 60 paraules, parcial 30 (20).
- `natura: historica` (el gènere existeix), `font` per confirmar → `# VERIFICAR:`. Una llegenda concreta que
  escrigui el jugador és cosa seva; el joc no en presenta cap com a fet.

**Verset** (`verset`) · prosa · escrit · Enginy · requereix `lul4`
- *Norma:* Prosa breu a la manera del *Llibre d'Amic e Amat* de Ramon Llull: hi surten l'amic i l'amat, hi ha una
  pregunta i una resposta, i parla de l'amor o de Déu. Entre 15 i 80 paraules.
- Criteris: *L'amic i l'amat* — el text conté tots dos mots (30) · *Pregunta i resposta* — «demanaren»,
  «demanà», «respòs», «respongué», «digues» (25) · *Matèria* — «amor», «Déu», «cor», «plors», «veritat» (20) ·
  *Brevetat* — entre 15 i 80 paraules (25; criteri nou `paraules_maximes`).
- `natura: historica`. `# VERIFICAR:` que el *Llibre d'Amic e Amat* forma part del *Blanquerna* i la data
  aproximada (c. 1283), amb una font abans de citar-ho enlloc.

**Estramps** (`estramps`) · vers · oral · Oïda · requereix `tro4`
- *Norma:* 6 versos de 10 síl·labes (fins a l'última tònica) que **no** rimen entre ells.
- Valoració: 45 × versos correctes + 45 × proporció de parelles de versos consecutius que no rimen + 10
  (regla nova `sense_rima`, la mateixa fórmula de vers amb el terme de rima invertit).
- `natura: historica`. `# VERIFICAR:` l'ús d'estramps (decasíl·labs sense rima) per Jordi de Sant Jordi al segle XV.
- No es proposa valorar la cesura (4a síl·laba): la mètrica ho permetria amb l'escansió, però és més dur del
  que un infant de 1498 —o un jugador— pot assumir sense mestre. Es pot afegir més endavant.

**Plany** (`plany`) · vers · escrit · Oïda · requereix `dev4`
- *Norma:* 8 versos de 8 síl·labes en apariats (rimen 1-2, 3-4, 5-6, 7-8), de dol devot: la Passió, la Mare de Déu
  als peus de la creu, un mort.
- Valoració de vers normal + `materia` com el goig («creu», «dolor», «plor», «llàgrimes», «mort», «Mare de Déu»;
  penalització 0,6 si no n'hi ha).
- `natura: historica` per al gènere; la forma concreta (apariats de vuit) és una simplificació del joc i ho diu la
  norma. `# VERIFICAR:` font per als planys de la Mare de Déu en català medieval.

### Mecàniques noves (rangs IV i V)

**Encàrrecs d'escrivà (`can4`).** Són missions normals de `missions.yaml` amb `opcional: true` (no compten per
acabar el capítol). Comencen en parlar amb el personatge si el jugador té `can4` (condició nova `talent`).
Proposta per al pròleg, tres encàrrecs, tots `natura: versemblant`:

| Missió | Qui ho demana | Carta per a… | Ha de contenir | Paga |
|---|---|---|---|---|
| `qe1` | N'Aina | un paraire de fora de Ciutat, per demanar llana | «llana» | 2 diners |
| `qe2` | La fornera | la seva germana, casada en una vila | «germana» | 1 diner i una coca |
| `qe3` | En Miquel | el seu pare, per dir-li que ja bat a l'enclusa | «enclusa» o «farga» | 1 diner |

El client posa el paper (regla nova de missió `paper_del_client: true`: la carta no gasta full). Saber:
`{ base: 40, qualitat: 0.4, talents: true }`. Èxit amb qualitat 55 com totes les missions.

**Desafiament de Na Margalida (`glo4`).** Missió `qd1`, `opcional: true`, comença en parlar amb Na Margalida si el
jugador té `glo4` i ha fet q3. Ella canta una quarteta; el jugador respon amb una glosa (mestra: Na Margalida)
amb una condició nova: **el 2n i el 4t vers han de rimar amb el 4t de la seva glosa** (regla nova
`rima_obligada`, que fa servir `rimen()` de la mètrica; amb `glo1`, l'assonant també val). Si el jugador
deixa un vers coix (`deixa'l`), perd el desafiament. Saber: `{ base: 80, qualitat: 0.5, talents: true }`.
`natura: versemblant` (el glosat de desafiament és tradició oral; no es presenta com a fet documentat del 1498).

**Rondalla que corre (`ron5`).** Ordre nova `conta <n>` (n = número de l'obra a `obres`), botó «Conta: …» en mode
assistit. Només rondalles i llegendes teves de grau Bo o més (75), davant un personatge popular (llista nova
`escolta: true` a `pnj.yaml`: sa mare, En Tomeu, En Miquel, N'Aina, la fornera, Madò Joana, Na Margalida).
Cada obra es pot contar una vegada a cada personatge, i cada personatge n'escolta una per dia.
Saber: qualitat ÷ 5 × multiplicadors de saber (`ron3`). Text de reacció: un de genèric (§6).

**Cronista (`can5`).** Multiplicador de saber ×2 a la crònica i, a l'efecte `fi_capitol`, una cita de la millor
crònica del jugador (grau Bo o més) escrita durant el capítol, en requadre de prosa. El text és del jugador:
no és text narratiu nou.

**Art general (`lul5`) i Mirada de trobador (`tro5`).** Efecte nou `estadistica_alternativa: { tipus: prosa, estadistica: eng }`
(o `vers` / `mir`): a la valoració, el multiplicador d'estadística és el més alt dels dos. L'informe de valoració ja
diu quina estadística s'ha fet servir.

**Glosador de fama (`glo5`).** Generalitza `cost_vers` a `cost: { glosa: 0 }` i afegeix `saber_lliure: { glosa: 2 }`.

**Goigs cantats (`dev5`).** Efecte nou `oral: [goig, plany]`: aquests gèneres deixen de demanar lletra, ploma,
tinter i paper.

---

## 2. Crònica

### Norma (text de `generes.yaml`, PROPOSTA)

> Conta fets que has vist, en ordre: comença amb la data («En l'any de la Nativitat de Nostre Senyor…», «A XXIV de
> desembre…»), digues on va passar, qui hi era i què va passar després; i dona'n testimoni («jo ho vaig veure»,
> «jo hi era»). Mínim 80 paraules.

### Criteris (100 punts)

| Criteri | Prova | Punts |
|---|---|---|
| Datació | comença amb «en l'any», «l'any», «a … de desembre», «aquell any» (`patrons` sobre l'inici) | 20 |
| Lloc | mots de lloc de la rondalla (Ciutat, La Seu, la Llotja, el Moll…) | 15 |
| Fets en ordre | **almenys dos** connectors temporals diferents: «després», «llavors», «aleshores», «l'endemà», «aquell dia», «a la fi» (criteri nou `minim: 2`) | 20 |
| Persones | tractaments i càrrecs: «rei», «bisbe», «jurats», «lloctinent», «canonge», «mossèn», «mercader», «mestre» | 10 |
| Testimoni | «vaig veure», «vam veure», «jo hi era», «ho vaig sentir» | 15 |
| Llargària | 80 paraules; parcial 40 (10) | 20 |

- **Estadística: Mirada** («observar detalls i descriure»). Avui la Mirada no multiplica cap gènere de prosa; la
  crònica li dona ús, i `can2` (+1 Cortesia) i `tro2` (+1 Mirada) no es trepitgen.
- **Oral: no** (cal lletra, ploma, tinter i paper), com la carta.
- `natura: historica`, `font` per confirmar → `# VERIFICAR:` (les quatre grans cròniques catalanes: Jaume I,
  Desclot, Muntaner, Pere el Cerimoniós). Si es volen fórmules de cronista antic, les proposaran els
  filòlegs: aquí no se n'inventa cap.
- El factor de coherència de la prosa (`regles.yaml`, `prosa`) s'hi aplica igual que a la resta.

### Quan es pot escriure

Proposo **treure `bloquejat`** i que la crònica es pugui escriure des de `can3`, ja al pròleg (escriptura lliure,
sense missió). La «primera crònica» del Capítol I (document de disseny §12) serà una missió amb aquest gènere.
El text de `can3` passaria de «Desbloquejarà la crònica (capítol I)» a «Desbloqueja el gènere crònica». És una
decisió de l'autor (§7, pregunta 2).

---

## 3. Equilibri

### Regla

- 1 punt de talent per nivell a partir del II (sense canvis). Màxim de la taula de nivells: X → **9 punts** en tot
  el joc, per a **30 talents**. Ningú no ho pot tenir tot: amb 9 punts es completa un camí (5) i se'n duu un
  altre fins al IV, o tres camins fins al III.
- Rang I–III a nivell II–IV; **IV a nivell V; V a nivell VII**.

### Punts i rangs per capítol

Els capítols I i II no existeixen: les xifres són **objectius** de disseny, no mesures. El Capítol I hauria de
donar entre 900 i 1.100 de saber (com el pròleg), i el II, una mica més.

| Final de… | Saber acumulat | Nivell | Punts | Rang més alt assolible |
|---|---|---|---|---|
| Pròleg, abans de la Sibil·la (camí mínim) | 798 | IV | 3 | III (en un sol camí) |
| Pròleg, abans de la Sibil·la (exploració) | ~1.060 | V | 4 | **IV** (només si els 4 punts van al mateix camí) |
| Pròleg, acabat | 948–1.210 | V | 4 | IV (en un sol camí) |
| Capítol I (objectiu) | ~1.900–2.300 | VII | 6 | **V** (en un camí: 5 punts + 1) |
| Capítol II (objectiu) | ~3.100–3.500 | IX | 8 | V en un camí i IV en un altre |

### Assolibles al pròleg

- **Rangs I a III**, en qualsevol camí de les branques obertes. Exemple de camí mínim: `ron1` (nivell II, després
  de q2), `glo1` (nivell III), `ron2` (nivell IV), `ron3` o `glo2` en acabar.
- **Rang IV**, només per a qui explora i ho posa tot en un camí; per tant, com a molt **un** rang IV al pròleg.
  És una recompensa per explorar, no una cosa necessària: cap missió obligatòria en depèn.
- **Rang V: mai al pròleg** (nivell VII = 1.800 de saber; el pròleg en dona com a molt ~1.210 més les obres lliures).

### Riscos

- **Obres lliures sense límit.** Avui una glosa lliure aprovada dona fins a 10 de saber (15 amb `glo3`) i, amb
  `dev2`, només costa 2 d'Ànim; es pot pujar de nivell glosant i dormint. No ho proposo canviar en aquesta fase
  (no s'ha demanat), però `glo5` ho agreujaria: per això el seu doble de saber és **només per a gloses lliures**
  i el nivell VII el deixa fora del pròleg. Ho anoto com a punt per revisar amb les dades de la F4.
- **Ordre de les branques.** La Prosa s'obre abans (195 de saber) que el Vers (330): el primer punt sol anar a
  Prosa. Es manté, perquè és el que fa el prototip.

---

## 4. L'arbre a la interfície de còdex

### Idea

L'arbre de talents es dibuixa com un **arbre de ciència** lul·lià (la imatge de l'*Arbre de ciència* de Llull,
que ja dona nom a `lul3`): dues pàgines del còdex, **PROSA** i **VERS**, cadascuna amb tres branques (els camins)
que creixen de baix (rang I) a dalt (rang V). Tot en HTML i CSS: línies de tinta, nodes com a botons, rúbriques en
vermelló; cap imatge amb text (D11), cap emoji. Els rangs, en xifres romanes (D16).

### Estats d'un talent

| Estat | Com es veu | Signe al foli |
|---|---|---|
| Après | node ple, tinta negra, vora vermella | ● |
| Disponible (hi ha punt, nivell i requisit) | vora i nom en vermelló | ○ (enllaç) |
| Per nivell o requisit | apagat, amb «niv. V» o «cal Cobla» | · |
| Branca tancada | pàgina apagada amb la condició («completa *La rondalla del fuster*») | — |

### Mode assistit (escriptori)

El botó «Talents» del marge (ja existeix quan hi ha punts; passaria a ser-hi sempre a la barra ràpida) escriu
`talents` al foli i obre el diàleg de l'arbre, amb el mateix comportament que el mapa gran (focus atrapat,
Escapada per tancar, retorn del focus).

```
┌──────────────────────── Arbre de talents ───────────────── ✕ ┐
│  Punts per gastar: II                                         │
│                                                               │
│        PROSA                          VERS                    │
│  Rondaller Doctrinal Cancell.   Glosador Trobador  Devot      │
│   · V       · V      · V         · V      · V      · V        │
│   · IV      · IV     · IV        · IV     · IV     · IV       │
│   ○ III     · III    · III       · III    · III    · III      │
│   ● II      · II     · II        ○ II     · II     · II       │
│   ● I       ○ I      ○ I         ● I      ○ I      ○ I        │
│    ╲│╱       ╲│╱      ╲│╱         ╲│╱      ╲│╱      ╲│╱       │
│     └────────┴────────┘           └────────┴────────┘         │
│                                                               │
│ ─ Veu del poble · Rondaller, rang III ─────────────────────── │
│   Les rondalles donen un 50% més de saber.                    │
│   Cal: nivell IV · Vetlada vora el foc            [ Aprèn ]   │
└───────────────────────────────────────────────────────────────┘
```

- Clicar un node mostra la **glossa** de sota: nom, camí, rang, requisits, efecte i, si obre un gènere, la seva
  norma. Mirar no escriu res al foli (com passar el dit pel mapa).
- El botó **Aprèn** envia `aprèn <id>`: l'ordre apareix escrita al foli i el motor respon com ara (D08).
- Cada node és un botó de 44 px d'alt com a mínim, amb `aria-label` complet («Rondaller, rang III, Veu del poble,
  disponible») i focus visible; l'arbre és una llista per camí perquè els lectors de pantalla el llegeixin en ordre.
- Temes clar i fosc amb les variables de color actuals (`--verm`, tinta, pergamí).

### Mode assistit (360 px)

Una sola pàgina cada vegada, amb dues pestanyes **PROSA | VERS** a dalt; tres columnes de nodes (≈100 px cada una)
i la glossa a sota, sense desplaçament horitzontal. El nom del talent surt a la glossa, no dins el node (al node,
només el rang i una inicial o el signe).

### Mode d'ordres

- `talents` continua escrivint la fitxa al foli, reordenada per camí i rang, una línia per camí:
  ```
  Talents — punts per gastar: II
  PROSA
    Rondaller: ● I Això era i no era · ● II Vetlada vora el foc · ○ III Veu del poble · IV · V
    Doctrinal (lul·lià): ○ I L'exemple · II · III · IV · V
  VERS (tancada: completa «La glosadora dels horts»)
  ```
  Els talents que encara no es poden aprendre mostren només el rang, perquè la llista no ompli el foli.
- **Nou:** `talents <id o nom>` (per exemple `talents llegenda`, `talents ron4`) escriu la fitxa d'un talent: la
  mateixa glossa del mode assistit, amb `[[aprèn ron4]]` si es pot aprendre.
- `aprèn <id o nom>` no canvia.
- En mode d'ordres, el botó i el diàleg de l'arbre no s'obren sols: només si el jugador els clica.

### Paritat (D08)

| Acció | Ordre | Clic |
|---|---|---|
| Veure l'arbre | `talents` | botó «Talents» (barra ràpida i marge) |
| Veure un talent | `talents <id>` | clic al node |
| Aprendre | `aprèn <id>` | botó «Aprèn» de la glossa, o el botó «Aprèn: …» de les accions del foli (ja existeix) |
| Contar una obra (`ron5`) | `conta <n>` | botó «Conta: …» a les accions, si hi ha qui escolti |

---

## 5. Canvis al motor i al contingut (resum tècnic)

| Peça | Canvi |
|---|---|
| `src/contingut/esquemes.ts` | Efectes nous de talent: `estadistica_alternativa`, `cost` (substitueix `cost_vers`, que es manté com a àlies), `saber_lliure`, `oral`, `qualitat_tipus`. Gènere: `sense_rima`, criteri `paraules_maximes`, criteri amb `minim`. Missió: `opcional`, `paper_del_client`, `escriptura.rima_obligada`. PNJ: `escolta`. Condició `talent`. |
| `src/metrica/valoracio.ts` | Criteris `paraules_maximes` i `minim: n`. |
| `src/motor/motor.ts` | Condició `talent`; costos per gènere; estadística alternativa; gèneres orals per talent; `rima_obligada`; `paper_del_client`; ordre `conta`; `talents <id>`; cita de la crònica a `fi_capitol`; `accions()` amb «Conta: …». |
| `src/ui/main.ts`, `estil.css`, `index.html` | Diàleg de l'arbre (escriptori i 360 px, clar i fosc). |
| `contingut/capitol-0/talents.yaml` | 12 talents nous; `lul3` i `tro3` passen a `qualitat_tipus` («tota la prosa», «tot el vers»), perquè també valguin per als gèneres nous; `can3` sense «(capítol I)». |
| `contingut/capitol-0/generes.yaml` | `llegenda`, `verset`, `estramps`, `plany`; `cronica` completa i sense `bloquejat`. |
| `contingut/capitol-0/missions.yaml`, `pnj.yaml` | `qe1`–`qe3`, `qd1` i les regles de diàleg que les comencen; `escolta: true`. |
| `contingut/comu/*.yaml` | Textos i rètols nous (§6). |
| `scripts/partida.ts` | El bloc `final` dels guions pot exigir `talents: [...]`; les missions `opcional` no compten com a «sense acabar». |
| `docs/talents.md`, `docs/canon.md` §5 i §7 | Taula completa i gèneres nous. |

---

## 6. Text nou que caldrà escriure

Tot anirà marcat `# PROPOSTA` al YAML fins que l'autor ho aprovi, i passarà pel corrector de català i per la llista de
dubtes dels filòlegs (D07). En registre, els personatges populars en mallorquí (D17).

- Noms i descripcions dels 12 talents (taula del §1).
- Normes dels 5 gèneres (§1 i §2).
- Encàrrecs `qe1`–`qe3`: nom, objectiu, petició del personatge, rèplica d'èxit i de fracàs (unes 4 línies cadascun).
- Desafiament `qd1`: **una quarteta original de Na Margalida** (7 síl·labes, rima 2-4, comprovada amb la mètrica
  del joc), rèplica d'èxit (una altra quarteta) i de fracàs.
- Rètols: «Conta: …», «Aprèn», pestanyes PROSA / VERS, estats de l'arbre, missatges d'error de `conta` i
  `talents <id>`, reacció genèrica quan algú escolta una rondalla teva.

No es toca cap text narratiu existent.

---

## 7. Preguntes per a l'autor

1. **Nivells dels rangs nous.** Proposo IV → nivell V i V → nivell VII (un rang IV possible al pròleg, per a qui
   explora). Alternativa: IV → VI i V → VIII (cap rang IV al pròleg; tot el nou queda per al Capítol I).
2. **Crònica al pròleg.** Treure `bloquejat` i deixar-la escriure des de `can3` (proposta), o mantenir-la tancada
   fins al Capítol I?
3. **Missions noves al pròleg.** Els encàrrecs (`qe1`–`qe3`) i el desafiament (`qd1`) afegeixen contingut opcional al
   pròleg. D'acord, o preferiu que el rang IV de Cancelleria i de Glosador obri gèneres en lloc de missions?
4. **Estadística de la crònica:** Mirada (proposta) o Cortesia (com la carta)?
5. **Partida automàtica.** Proposo: (a) els dos guions del pròleg (ordres i clics) gasten els 4 punts i el `final`
   comprova `ron1`, `ron2`, `ron3`, `glo1`; (b) un guió nou, `proves/partides/capitol-0-especialista.yaml`, que
   explora, arriba al rang IV d'un camí abans de la Sibil·la, escriu una llegenda i fa un encàrrec; `npm run
   partida` també el jugaria. D'acord?

---

## 8. Pla d'implementació (quan s'aprovi)

Branca: `f3b-talents` (creada des de `f3-escriptura`).

1. Actualitzar `docs/talents.md` amb la taula aprovada (rangs I–V, crònica, equilibri) i `docs/canon.md` §5 i §7.
2. Esquemes i validador: efectes, criteris, regles de missió i condició nous; proves del validador.
3. Valoració: `paraules_maximes`, `minim`, `sense_rima`; proves amb textos del corpus (`proves/corpus-prosa.yaml`
   i una ampliació per a la crònica, el verset i la llegenda).
4. Motor: condició `talent`, costos i oralitat per talent, estadística alternativa, `rima_obligada`,
   `paper_del_client`, `conta`, `talents <id>`, cita de la crònica.
5. Contingut: talents, gèneres, missions i diàlegs nous, tot `# PROPOSTA`; `npm run validar`.
6. **Una prova per talent** (`proves/talents.test.ts`): cada talent té efecte i no en té sense aprendre'l;
   requisits de nivell i de rang anterior.
7. Interfície: diàleg de l'arbre i ordre `talents <id>`; prova de paritat a `proves/accions.test.ts`;
   `npm run captures` (escriptori i 390 px, clar i fosc) i revisió de les captures.
8. Partida automàtica ampliada segons la resposta a la pregunta 5.
9. Revisions: agent `corrector-catala` per al text nou, `rigor-historic` per als gèneres i `guardia-coherencia`
   per a documents i contingut.
10. `/tanca-tasca`.
