# Proposta F4 · Full de ruta i decisions D21–D27

> **Estat: PENDENT de l'autor.** La fase F4.1 (correccions) és feta a la branca `f4.1-correccions`.
> De la resta no s'ha començat res. Les decisions de §2 són propostes: `docs/decisions.md` no s'ha tocat.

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
| D25 | El joc té calendari real. L'any canvia el 25 de desembre (estil de la Nativitat) si els filòlegs ho confirmen; si no, l'1 de gener. | precisa D16 | F4.5 |
| D26 | El prototip deixa de ser la referència de comportament del motor. Ho són les proves i les instantànies dels guions. `referencia/prototip/` es conserva com a document. | precisa el punt 7 de l'ordre de prioritat | ja aplicada |
| D27 | La fase F4 es divideix en F4.1–F4.5, segons §3. | precisa D19 | F4.2 |

**D26 ja s'aplica**, perquè aprovar el pla de F4.1 l'autoritzava: la prova que comparava el joc amb el prototip n'exigia
també els errors. Falta que consti al registre.

**D24 és aplicada a mitges:** repetir una obra pròpia ja no dona saber. Copiar la rondalla d'en Tomeu encara aprova:
detectar-ho demana el control d'originalitat de F4.2.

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
Mapa i gravat, els dibuix en SVG. El fons i les figures els generes tu amb les indicacions que t'escriuré, i jo els munt per capes.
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

## 5. Preguntes per a tu i per als filòlegs

1. **Any de la Nativitat.** El 25 de desembre, la data del joc hauria de passar de MCCCCXCVIII a MCCCCXCIX? Ara canvia
   l'1 de gener. Si és que sí, només s'ha de posar `any_comenca: { mes: 12, dia: 25 }` a `contingut/comu/regles.yaml`.
   `# VERIFICAR`
2. **Rima abab.** El joc en diu «rimes encreuades (1-3, 2-4)». Dels temes que m'has passat, el 33 en diu *encadenada* i el 43, *creuada*.
   Quin terme preferiu?
3. **Els temes adjunts** m'han servit com a mapa de gèneres i recursos, no com a `font`: són apunts sense citació precisa i amb
   alguna data equivocada (el 04 situa l'arribada islàmica al segle XVIII; el 36, la caiguda de Constantinoble el 1456).
4. **Documents d'altres èpoques que m'anirien bé**, per ordre: edició crítica de la Sibil·la mallorquina; gloses i rondalles amb
   procedència; documents datats de Ciutat entre 1480 i 1520; Germanies (1521–1523).
