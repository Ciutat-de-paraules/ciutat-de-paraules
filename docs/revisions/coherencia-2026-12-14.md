# Revisió de coherència · 14-12-2026

Branca `f1-coherencia-canon`, després d'integrar el paquet de reforç. Recepta `/revisa-coherencia`; no s'ha corregit res.
En aquesta sessió el revisor `guardia-coherencia` encara no estava carregat: la revisió l'ha feta un agent general amb les mateixes instruccions i només lectura. Algunes troballes les he comprovat a mà (N2, N8, N9, N11 i N7).
`npm run validar`: contingut vàlid, 0 avisos.

## Què coincideix
- Sales: noms, sortides, coordenades, zones i natura coincideixen amb el cànon §2, llevat de D2.
- Personatges: noms, oficis, relacions, temes i ubicacions coincideixen amb el §3, llevat dels `id` de D1.
- Missions (§4), gèneres (§5), orígens i llindars (§6), objectes (§8) i les 22 paraules (§9).
- Els 18 talents coincideixen amb `docs/talents.md`.
- No hi ha cap entrada sense `natura` ni cap `historica` sense `font`.
- No hi ha text de joc dins `src/` (D03). El motor no fa servir el DOM. Hi ha tema clar i fosc (D13).

## Diferències conegudes (pla aprovat, parts C1–C5)
| # | On | Diu | Hauria de dir | Mana |
|---|---|---|---|---|
| D1 | `pnj.yaml:59`, `:148`; `pnj:` de `taller` i `mercat` a `sales.yaml`; `{pnj:tomeu}` a `missions.yaml`; `RENOM` a `proves/suport/compara.ts:22` | ids `tomeu`, `aina` | `llorenc`, `francina` | D20 i cànon §3 |
| D2 | `sales.yaml:443`, `manifest.yaml:10`, `direccio-art.md:20` | `cami_bellver` amb l'escena de Bellver | retall del mapa | cànon §2 |
| D3 | `pnj.yaml` | cap `retrat` | és el que s'espera: els retrats en píxel art arribaran més endavant | autor |
| D4 | fonts del YAML | «Enciclopèdia Catalana…», «no consultada» | les fonts del cànon §11 per als fets ja comprovats | cànon §11 |
| D5 | `sales.yaml:296` (àngel penell), `pnj.yaml:406` (clarisses de Tarragona) | sense VERIFICAR específic | `# VERIFICAR` | cànon §11 |

## Diferències noves

### Gravetat alta
| # | Tipus | On | Problema | Mana |
|---|---|---|---|---|
| N1 | Decisió | `public/img/escena-mercat.webp` (tomàquets), `escena-barri-artesans.webp` i `escena-barri-mercantil.webp` (entramat de fusta, balcó de ferro) | Estan publicades provisionalment perquè són `cal-regenerar`, però `estil-llengua` prohibeix anacronismes també a les imatges, i `pla-desenvolupament` diu «només aprovades». | `estil-llengua` (3) passa per davant del pla (4). Cal una decisió explícita. |
| N2 | F1 · text | `pnj.yaml:57` «més prim que un fil»; `capitol.yaml:29` «Benvingut/da» | Suposen el gènere del jugador, o fan servir la barra. | `estil-llengua` §Gènere |
| N3 | F1 · text | `capitol.yaml:25` (introducció) | «el rei en Jaume entrà per la Porta Pintada» presentat com a fet. | cànon §11: tradició, VERIFICAR |
| N4 | F2 | `textos.yaml:66`, `:72`, `ordres.yaml:69` i altres | Paritat entre clic i ordre: «millora» sempre gasta el punt en Oïda; `inventari`, `hora`, `espera`, `menja`, `desa`, `carrega`, `reinicia`, `examina <pnj/objecte>` i `escriu` sense gènere (l'únic camí per a cobla, goig i exemple) no tenen clic; `compra paper` depèn d'una rèplica a l'atzar. | D08 |

### Gravetat mitjana
| # | Tipus | On | Problema | Mana |
|---|---|---|---|---|
| N5 | F1 · marca | `sales.yaml:222`, `pnj.yaml:260`, `:265` | La citació del Cant de la Sibil·la no té VERIFICAR. | `estil-llengua` §Citacions |
| N6 | F1 · font | rondalla (`pnj.yaml:77`), gloses (`pnj.yaml:305`, `missions.yaml:48`), endevinalla (`pnj.yaml:439`) | Cap `font` diu «reescriptura del motiu tradicional…» o «original». | `estil-llengua` §Citacions |
| N7 | F1 · marca | `pnj.yaml:163`, `:205` | «Paper de Xàtiva, el millor» sense VERIFICAR; només el preu ho està. | cànon §11 |
| N8 | F2 | `motor.ts:610`, `:644`, `:658`, `:708`; `textos.yaml:21`, `:22`, `:61`, `:95` | Estadístiques i nivells en xifres aràbigues a la fitxa i als avisos; obres datades «21 de desembre»; «Són les 07:00». | D16 i `estil-llengua` (hores) |
| N9 | F1 · text | `capitol.yaml:27` | «fill de {origen}» dona «fill de hortolans», sense elisió. | ortografia |
| N10 | F1 · filòlegs | canonge (`pnj.yaml:526`), Fra Antoni (`:354`), Sureda i Guillem (n'abusen), narrador «sa mare» (`sales.yaml:33`, `missions.yaml:105`) | Article salat en personatges cultes i al narrador. | `estil-llengua` §Registre |
| N11 | F1 · dubte | `sales.yaml:64` (taller) i detall `faristol` de l'scriptori | El protagonista «llegeix» abans d'aprendre de lletra; «el mestre» al taller d'en Tomeu, que és fuster jove. | coherència narrativa (autor) |

### Gravetat baixa
| # | Tipus | On | Problema | Mana |
|---|---|---|---|---|
| N12 | Docs | cànon §11 | Fets que el YAML afirma i el §11 no llista: Festa de l'Estendard (31-12), el lloctinent a l'Almudaina, la torre de senyals de Portopí, Llull en llatí, àrab i català. | regla `contingut.md` |
| N13 | F1 | detalls `seu.portal`, `almudaina.torre`, `la_real.claustre`, `llotja.angel`, `port.torre` | Afirmacions històriques que fan servir la `natura` de la sala, sense natura pròpia. | D04 |
| N14 | F1 · marca | `interficie.yaml:5` (`hero_alt`) | Esmenta el torrent de sa Riera sense VERIFICAR. | cànon §11 |
| N15 | Docs | `pla-desenvolupament.md:204`, `:226`, `:228`, `:169`, `:192`, `:41`, `:66`, `:136`; document v0.1 `:134`; `CLAUDE.md` («isomètrica») | Diu que s'eviti el píxel art i que l'acabat sigui d'aquarel·la; no té F3b; mides d'imatge antigues; estructura i exemple desfasats; recepta `/glosa-prova` que no existeix; «endevinalla d'en Tomeu». | D10, D12, D19, cànon §4 |
| N16 | F2 | `src/ui/estil.css`, `capitol.yaml:5` | Text de 14 a 16,5 px; botons de 36 a 42 px; sense selector de tema; el subtítol diu «· prototip». | regla `interficie.md` |
| N17 | F1 · filòlegs | `pnj.yaml:188` i cànon §3 | «rialler» en lloc de «riallera». | ortografia |
| N18 | Proves | `proves/arquitectura.test.ts:28` | La prova de D03 només mira `motor.ts`, no `src/ui/`. | D03 |
| N19 | Docs · dubte | `sales.yaml` (`horts`: 430, 250) | És molt a ponent de la Porta Pintada i del camí de La Real. Ve del prototip. | cànon §2 (cal confirmar-ho) |

## Proposta de repartiment
- **F1, ara (dades i marques, sense canviar text):** D1, D2, D4, D5, N5, N6 (`font`), N7, N13 i N14, i la prova N18.
- **F1, cal permís per canviar text:** N2, N3, N9, N17; N10 i N11 per als filòlegs o per a l'autor.
- **Decisió de l'autor:** N1.
- **Documents (l'autor o amb permís):** N12, N15, N19.
- **F2:** N4, N8, N16.
