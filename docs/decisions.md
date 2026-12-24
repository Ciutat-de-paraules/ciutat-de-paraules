# Registre de decisions

Cada decisió té un número fix. Si una decisió nova en substitueix una d'anterior, la vella es marca «substituïda per Dxx» i no s'esborra. Claude Code no pot afegir ni canviar decisions: només les proposa, i l'autor les aprova.

## Ordre de prioritat dels documents
Quan dos documents es contradiuen, mana el primer d'aquesta llista:
1. `docs/decisions.md` (aquest)
2. `docs/canon.md` i `docs/talents.md`
3. `docs/estil-llengua.md`
4. `docs/fases.md` i `docs/pla-desenvolupament.md`
5. `docs/direccio-art.md`
6. `docs/document-de-disseny-v0.1.md` (antic: noms de personatges, aquarel·la i ubicació de l'ensenyament de lletra estan superats)
7. `referencia/prototip/` (referència de comportament, no de codi)

Si trobes una contradicció, no la resolguis pel teu compte: atura't, digues-la i proposa quina decisió s'hauria d'aplicar.

## Decisions vigents

| Núm. | Data | Decisió |
|---|---|---|
| D01 | 09-12-2026 | Aplicació web en TypeScript + Vite. Sense motor de joc (no Godot) mentre el format sigui de text. |
| D02 | 09-12-2026 | Format: MUD de text amb mapa i escenes clicables. Sense moviment lliure en 2D. |
| D03 | 09-12-2026 | Tot el text de joc viu en fitxers YAML dins `contingut/`, mai dins el codi. |
| D04 | 13-12-2026 | Criteri de veracitat: versemblant, no 100% verídic. Cada entrada de contingut declara `natura: historica | versemblant | fantastica`. Les històriques porten `font` obligatòria. |
| D05 | 13-12-2026 | El folklore fantàstic (fameliars, gegants, mòpies, encantades...) hi té lloc ple, sempre marcat com a `fantastica` i mai presentat com a fet històric. |
| D06 | 13-12-2026 | Publicació: web pròpia i itch.io, amb el mateix paquet estàtic. Sense servidor. |
| D07 | 13-12-2026 | Revisió humana final: dos filòlegs. Claude Code prepara llistes de dubtes per a ells; no pren decisions lingüístiques definitives. |
| D08 | 13-12-2026 | Mode assistit obligatori: tot el que es pot fer amb ordres s'ha de poder fer amb clics. En clicar, l'ordre equivalent apareix escrita al foli. |
| D09 | 13-12-2026 | Escriure (versos i prosa) ho fa sempre el jugador, també en mode assistit. El mode assistit guia, però no escriu per ell. |
| D10 | 13-12-2026 | *Substituïda per D21.* Direcció d'art: píxel art detallat i petit, vista de tres quarts, paleta càlida mediterrània. Substitueix l'aquarel·la. Els retrats d'aquarel·la són provisionals. |
| D11 | 13-12-2026 | Les imatges no porten text. Els noms dels llocs i dels personatges els posa el joc en HTML. |
| D12 | 13-12-2026 | *Substituïda per D22.* Mapa base: `mapa-ciutat.jpg` (1344 × 756), amb noms i punts clicables posats pel joc i ordre «vés a <lloc>». |
| D13 | 13-12-2026 | Interfície: còdex medieval (pergamí pautat, rúbriques en vermelló, caplletres, Texturina + Cardo, segell de cera), tema clar i tema fosc. |
| D14 | 09-12-2026 | Repartiment de personatges segons `docs/canon.md`: En Miquel (ferrer), N'Aina (sastressa), En Tomeu (fuster jove), Na Margalida (pagesa), En Bernat Sureda (mercader), Sor Caterina (monja), Madò Joana (vídua), En Guillem (aprenent de notari), Fra Antoni (monjo). Substitueix els noms del document de disseny v0.1. |
| D15 | 09-12-2026 | La Real és un monestir masculí cistercenc. L'ensenyament de lletra (missió q4) passa al convent de clarisses de Santa Clara, amb Sor Caterina a la reixa del locutori. |
| D16 | 13-12-2026 | Dates en fórmula de document medieval i nivells i estadístiques en xifres romanes a la interfície. |
| D17 | 09-12-2026 | Llengua: narrador en català estàndard amb lèxic balear; personatges populars amb trets mallorquins. Detall a `docs/estil-llengua.md`. |
| D18 | 09-12-2026 | Talents: dues branques (Prosa, Vers) × tres camins × tres rangs, segons `docs/talents.md`. Rangs 4–5 i crònica es dissenyen a la fase F3b. |
| D19 | 14-12-2026 | Ordre de fases: F0, F1, F2, F3, F3b (talents), F4, F5, F6. Detall a `docs/fases.md`. |
| D20 | 14-12-2026 | Els `id` interns dels personatges rebatejats (`llorenc`, `francina`, `sureda`) es mantenen fins que una decisió diga el contrari. |
| D21 | 24-12-2026 | Direcció d'art en tres registres: taula gòtica (la ciutat i la gent), carta portolana (mapa i viatges) i gravat de fusta (folklore, rondalles i somnis). Substitueix D10. |
| D22 | 24-12-2026 | Mapa base dibuixat en SVG a la manera de les cartes portolanes, amb noms i punts clicables posats pel joc i ordre «vés a <lloc>». Substitueix D12. |
| D23 | 24-12-2026 | L'escriptura es fa en un escriptori amb editor de diverses línies, i es valora en quatre eixos visibles: mesura, rima o forma, originalitat i ofici. En mode d'ordres es conserva l'escriptura línia a línia. Amplia D08 i D09. |
| D24 | 24-12-2026 | Les obres copiades dels personatges o repetides no donen saber ni completen missions. |
| D25 | 24-12-2026 | El joc té calendari real. L'any canvia el 25 de desembre (estil de la Nativitat). Precisa D16. |
| D26 | 24-12-2026 | El prototip deixa de ser la referència de comportament del motor. Ho són les proves i les instantànies dels guions. `referencia/prototip/` es conserva com a document. Precisa el punt 7 de l'ordre de prioritat. |
| D27 | 24-12-2026 | La fase F4 es divideix en F4.1–F4.5, segons `docs/propostes/f4-full-de-ruta.md` §3. Precisa D19. |

## Decisions pendents
- Descripció i font folklòrica de les mòpies abans d'usar-les.
- Si es renomenen els `id` interns dels personatges (vegeu D20).
- Proposta de talents de la fase F3b.
