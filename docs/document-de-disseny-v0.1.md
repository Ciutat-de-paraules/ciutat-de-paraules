# Ciutat de Paraules — Document de disseny v0.1

Dec 9, 2026 · @Scratx

**Prototip jugable:** https://claude.ai/artifact/CECAEhXUmjyEhgRM6v9kqt

## 1. Resum

*Ciutat de Paraules* és un joc de rol narratiu de text, a la manera d'un MUD modern però per a un sol jugador, ambientat a la Ciutat de Mallorca de finals del segle XV (desembre de 1498 al pròleg). El jugador encarna un infant d'11 anys d'una família humil que descobreix la llengua, el folklore i la literatura de l'illa i, nivell rere nivell, aprèn a escriure: primer de boca (gloses i rondalles), després amb ploma (cartes, exemples, goigs) i, als capítols futurs, cròniques i obres pròpies.

Es controla amb ordres escrites en català. No hi ha modelatge 2D ni 3D: la imatge és il·lustració fixa (mapa, retrats i escenes) al costat del text.

**Frase de venda:** un MUD on escriure no és només la manera de jugar, sinó l'habilitat que es fa créixer.

## 2. Pilars de disseny

1. **De l'oral a l'escrit.** La progressió reprodueix el pas cultural real: escoltar → recordar → contar → copiar → escriure → compondre. Els gèneres orals no necessiten materials; els escrits requereixen saber de lletra, ploma, tinter i paper.
2. **El jugador escriu de veritat.** Les composicions no es trien d'un menú: el jugador escriu els versos i la prosa, i el joc els valora (mètrica, rima, estructura, vocabulari) amb un informe pedagògic.
3. **Rigor amb llibertat.** Fets, llocs i institucions verificables; personatges i trames de ficció. Tot el que és real s'ha de poder documentar (vegeu §11).
4. **Ciutat viva i lenta.** El temps passa per hores canòniques, les portes de la muralla tanquen a Completes, el mercat es buida de nit. La ciutat té un ritme, no és un decorat.
5. **Llengua com a botí.** El quadern de paraules (dialectalismes, termes d'oficis, folklore) és la col·lecció del joc i millora el que s'escriu.

## 3. Ambientació i context (1498)

Ciutat de Mallorca, regne de la Corona d'Aragó sota Ferran II. Elements de context que el joc fa servir i que estan documentats:

- **Estudi General Lul·lià:** privilegi atorgat per Ferran II a Còrdova el 30 d'agost de 1483. Al joc, «fa quinze anys».
- **Primera impremta de Mallorca:** Nicolau Calafat i Bartomeu Caldentey, a Miramar (Valldemossa), des de 1485; activitat efímera fins a 1489. Al joc, Fra Antoni en parla com d'una cosa passada.
- **Cant de la Sibil·la:** a les matines de Nadal; la primera notícia escrita a la catedral de Mallorca és de la Consueta de Tempore (1360–1363). L'infant cantor amb espasa és documentat a la tradició.
- **La Llotja:** obra de Guillem Sagrera, acabada a mitjan segle XV (al joc, «fa mig segle»).
- **Castell de Bellver:** bastit a principis del segle XIV per a Jaume II de Mallorca; planta circular i torre de l'homenatge separada.
- **La Seu:** en obres (la façana principal no s'acaba fins al segle XVII).
- **Monestir de La Real:** cistercenc, fundat per monjos de Poblet després de la Conquesta. La relació amb Llull hi apareix com a «es conta» (tradició, no fet).
- **Porta de Santa Margalida (Porta Pintada):** tradició de l'entrada de Jaume I el 1229.
- **Societat:** paraires i llana com a motor econòmic, mercaders i comandes, captius i esclaus al port (esmentats amb sobrietat), multilingüisme portuari.

**Registre lingüístic.** Narrador en català estàndard amb lèxic balear; personatges populars amb trets mallorquins (article salat, *idò*, *mos*, primera persona *jo dic/jo som*). Els textos històrics (Llull, Sibil·la) es citen breument i en grafia adaptada, sempre identificats.

## 4. Protagonista i progressió

**Creació:** nom, al·lot/al·lota (tots els textos tenen variants de gènere) i origen familiar:

| Origen | Bonificació | Notes |
| --- | --- | --- |
| Paraires (llana) | +2 Oïda, +1 Mirada | L'obrador de llana, el pare carda per a mercaders |
| Mariners del moll | +2 Cortesia, +1 Memòria | Pare pescador a Portopí |
| Hortolans del raval | +2 Mirada, +1 Memòria | Hort fora la Porta Pintada |

**Estadístiques** (base 4, màxim 10; +1 per nivell a repartir):

| Estadística | Què representa | Efecte al prototip |
| --- | --- | --- |
| Memòria | recordar rondalles, refranys i fórmules | multiplica la qualitat de les rondalles |
| Enginy | resoldre, argumentar | exemples lul·lians, pistes d'endevinalles |
| Oïda | ritme, rima, so | multiplica la qualitat del vers |
| Mirada | observar i descriure | revela detalls ocults; tolerància a la còpia |
| Cortesia | tracte amb estaments | cartes; guardes i mercaders et tracten millor (preu del paper) |

Multiplicador d'estadística: 0,8 + 0,04 × valor (4 → ×0,96; 10 → ×1,2).

**Recursos:** *Saber* (experiència), *Ànim* (10 + 2 per nivell; compondre costa 3, es recupera dormint o menjant), diners (lliures, sous i diners mallorquins; al pròleg només diners) i fulls de paper.

**Nivells i títols** (llindars 150 / 350 / 600 / 900 / 1300 / 1800 / 2400 / 3100 / 4000): Al·lot de carrer → Escoltador de rondalles → Aprenent de lletra → Copista → Escrivà → Lletrat → Trobador → Mestre de paraula → Mestre en Gai Saber → Veu de l'Illa. El pròleg complet porta a nivell 4–5.

## 5. Talents: Prosa i Vers

Dues branques que s'obren amb una missió cadascuna (Prosa: la rondalla del fuster; Vers: la glosadora). Tres camins per branca, tres rangs per camí (nivell 2, 3 i 4). Un punt per nivell.

| Branca | Camí | Tradició de referència | Rang 1 | Rang 2 | Rang 3 |
| --- | --- | --- | --- | --- | --- |
| Prosa | Rondaller | rondalla oral | +15% rondalles | +1 Memòria | +50% saber de rondalles |
| Prosa | Doctrinal (lul·lià) | Llull, l'exemple | desbloqueja *exemple* | +1 Enginy | +15% tota la prosa |
| Prosa | Cancelleria | prosa notarial i de cancelleria | +15% cartes | +1 Cortesia | desbloquejarà la *crònica* (Cap. I) |
| Vers | Glosador | glosa improvisada | assonant = consonant | +1 Oïda | +50% saber de gloses |
| Vers | Trobador | lírica cortesa | desbloqueja *cobla* | +1 Mirada | +15% tot el vers |
| Vers | Devot | goigs, Sibil·la | desbloqueja *goigs* | vers costa 1 Ànim menys | goigs ×2 saber |

Pendent de disseny: rangs 4–5 (talents «signatura» que canvien la manera de jugar, p. ex. *Desafiament de gloses* en temps real, o *Dictar* cartes per a PNJ com a feina remunerada).

## 6. Sistema d'escriptura

Ordre `escriu <gènere>` → mode composició → informe de valoració.

**Gèneres del prototip**

| Gènere | Tipus | Requisits | Validació |
| --- | --- | --- | --- |
| glosa | vers oral | — | 4 versos de 7 síl·labes; rima 2–4 |
| cobla | vers oral | talent Cobla | 8 versos de 8; rimes 1-3, 2-4, 5-7, 6-8 |
| goig | vers escrit | talent Goigs + ploma, tinter, paper | quarteta de 7 + matèria devota |
| rondalla | prosa oral | — | fórmula d'obertura i de tancament, motiu de meravella, lloc de l'illa, ≥60 paraules |
| carta | prosa escrita | saber de lletra + materials | salutació, cos ≥40 paraules, comiat, lloc i data |
| exemple | prosa escrita | talent L'exemple + materials | inici narratiu, moralitat, matèria doctrinal, ≥50 paraules |

**Mètrica (vers).** Comptatge català fins a l'última síl·laba tònica: separació de nuclis vocàlics amb diftongs decreixents (*ai, eu, iu…*), *qu/gu/gü*, dièresi i *i/u* consonàntiques entre vocals; accentuació per accent gràfic o per la regla de les terminacions (vocal, vocal+s, -en, -in → plana). Les sinalefes es tracten com a opcionals: el vers és vàlid si el nombre buscat cau dins el rang possible. Rima: consonant (des de la vocal tònica), assonant (només vocals) i penalització de la rima idèntica.

**Puntuació.** Vers: 45 × versos correctes + 45 × qualitat de rima + 10. Prosa: suma de criteris ponderats; si el text és massa curt, la resta queda reduïda al 60%. Després: + vocabulari del quadern (+5 per mot, màxim +15) × estadística × talents. Supera la prova amb 55/100. Graus: Esborrany, Fluix, Correcte, Bo, Excel·lent.

**Límits coneguts** (a millorar abans de producció): és una aproximació ortogràfica, no fonètica; no tracta hiats poètics (*dièresi* sense marca), ni la tonicitat dels clítics finals, ni sinèresis. La validació de prosa és per patrons i no entén el sentit. Proposta: mantenir-la com a «mestre exigent però just» i afegir revisió de PNJ amb textos de resposta, no un jutge infal·lible.

**Accessibilitat.** Considerar un mode «assistit» que ofereixi fragments per encaixar (per a jugadors que no volen escriure lliurement) sense eliminar el mode d'escriptura lliure.

## 7. Món del pròleg

**19 sales**, amb geografia coherent (la mar al sud): Ca vostra (parròquia de Sant Miquel), Taller del fuster, Carrer de la Farga, Plaça del Mercat, Davant La Seu, Dins La Seu, Portal de l'Almudaina, Barri Mercantil, La Llotja, El Moll, Porta de Santa Caterina, Camí de Bellver, Castell de Bellver, Porta Pintada, Horts i possessions, Camí de La Real, Monestir de La Real, Scriptorium, Convent de Santa Clara.

**Personatges amb retrat**

| PNJ | Retrat | Lloc | Funció |
| --- | --- | --- | --- |
| En Miquel, aprenent de ferrer | Miquel (Ferrer), full v2 | Farga | amic; missió secundària de glosa |
| N'Aina, sastressa | Aina (Sastressa), full v2 | Mercat | primera missió; xarxa d'informació |
| En Tomeu, fuster jove | Tomeu (Fuster), full v2 | Taller | rondaller (fameliars), après del seu padrí |
| Na Margalida, pagesa glosadora | Margalida (Pagesa), full v2 | Horts | mentora del vers |
| En Bernat Sureda, mercader | Bernat (Mercader), full v2 | Llotja | botiga de paper; lèxic mercantil |
| Sor Caterina, monja clarissa | Sor Caterina (Monja), full v2 | Convent de Santa Clara | mentora de la lletra; dicta Llull per la reixa del locutori |
| Madò Joana, vídua de mariner | Vídua, full v1 | Moll | missió de la carta; Sibil·la |
| En Guillem, aprenent de notari | Aprenent, full v1 | Barri Mercantil | rival; endevinalla; Estudi General |
| Fra Antoni, monjo cistercenc | Monjo, full v1 (cal refer l'hàbit) | La Real | saber lul·lià; envia el jugador a Santa Clara |

PNJ ambientals sense retrat: sa mare, la fornera, el guarda de l'Almudaina, el guaita de Bellver, un canonge.

**Missions del pròleg**

| Missió | Mecànica que ensenya |
| --- | --- |
| Un encàrrec de ca nostra | moviment, objectes, donar |
| La rondalla del fuster | escoltar i tornar a contar (prosa oral) |
| La glosadora dels horts | mètrica i rima (vers oral) |
| Lletres de Santa Clara | còpia exacta; obté ploma, tinter i paper |
| Carta per a la mar | prosa escrita amb convencions epistolars |
| La nit de la Sibil·la | cloenda narrativa a les matines de Nadal |
| Una glosa per a la farga (secundària) | vers amb tema imposat |
| L'endevinalla d'en Tomeu (secundària) | enginy |

## 8. Interfície i ordres

Pantalla: capçalera amb el mapa il·lustrat; a l'esquerra, el text de la partida i la línia d'ordres; a la dreta, retrat o escena, fitxa i sortides. Totes les paraules subratllades es poden clicar (útil en mòbil). Historial amb fletxes.

Ordres: `mira`, `n/s/e/o/amunt/avall/dins/fora`, `examina`, `parla`, `pregunta <pnj> sobre <tema>`, `dona <obj> a <pnj>`, `inventari`, `fitxa`, `talents`, `aprèn`, `millora`, `paraules`, `escriu <gènere>`, `copia`, `obres`, `llegeix <n>`, `respon`, `compra`, `menja`, `dorm`, `espera`, `missions`, `mapa`, `hora`, `desa/carrega/reinicia`.

## 9. Direcció artística

Es manté la proposta: il·lustració digital d'aparença pintada a mà (aquarel·la, tremp, llibre il·lustrat), pinzellada visible, personatges estilitzats no fotorealistes; paleta de pedra calcària, ocres, terracota, marrons, verd oliva, blau mediterrani i pergamí. La interfície del prototip ja aplica aquesta paleta (tema clar de pergamí i tema fosc de «nit de copista»).

**Valoració de les imatges de referència**

- **Mapa amb retrats:** molt bona base d'estil i de to; els 8 retrats ja s'usen com a retrats de PNJ. Problemes de rigor geogràfic si es vol fer servir com a mapa del joc: la brúixola marca el nord amunt però la mar queda a l'est; a la realitat la badia és al sud. La Seu i l'Almudaina haurien de ser damunt la murada de la mar, l'una al costat de l'altra; la Llotja, a ponent de La Seu, vora el port; Bellver, a ponent / sud-oest. Hi falta La Real (al nord) i «Sínia de la Mar» és un topònim inventat. Recomanació: refer el mapa amb el nord amunt, la mar al sud i la planta emmurallada real (plànol d'Antoni Garau, 1644, com a referència visual, amb les correccions necessàries per al 1498).
- **Ferrer (aquarel·la):** la més ajustada a la direcció. Funciona com a «vinyeta d'escena» per sala; s'usa a la Farga.
- **Fuster (pintura digital):** no encaixa: acabat massa dens i fotogràfic, paleta grisa, arquitectura d'Europa central (maó, entramat de fusta, cúpula bulbosa) i rellotges de façana. Recomanació: descartar-la i refer-la amb l'estil del ferrer.

**Encàrrecs d'art proposats per al Capítol I:** 1 mapa corregit; 1 vinyeta per sala (18, mateix enquadrament 4:3); retrats de 3/4 dels PNJ amb 2–3 expressions; iconografia d'objectes (ploma, tinter, paper, fardell…); ornaments de pergamí per a la UI.

### Fulls d'estil v2 (9 de desembre): anàlisi i mapa triat

El mapa triat és el del **full de joc** (A): murada contínua damunt la mar, moll i port al sud, i La Real fora murs, entre horts. L'altre mapa (B) té millor llegenda, però hi enganxa La Real a la murada de llevant i obre una dàrsena dins la ciutat que no existia.

| Element | Full A | Full B | Realitat c. 1498 |
| --- | --- | --- | --- |
| Badia i port | al sud, moll llarg | al sud, dàrsena interior | al sud; moll de Ciutat, Portopí al SO |
| La Seu i l'Almudaina | al centre de la ciutat | al centre | damunt la murada de la mar, l'una al costat de l'altra |
| La Llotja | interior | interior | vora el moll, a ponent de l'Almudaina |
| Bellver | turó al NO, castell quadrat | turó al NO, castell quadrat | a ponent, prop de la mar; planta circular |
| La Real | a ponent, fora murs | arrapada a la murada de llevant | al nord, a unes 2–3 km, entre horts |
| Molins | un molí de vent | un molí de vent | plausibles: els fariners es documenten des del segle XIV |

Correccions comunes a tots dos fulls, per a la propera generació:

- **La Seu** no té agulles ni dues torres de façana a la francesa: el perfil és horitzontal, de contraforts i pinacles, amb un campanar quadrat al costat nord.
- **Bellver** és rodó: pati circular, torres rodones i la torre de l'homenatge separada per un pont.
- **La Llotja** és un bloc rectangular amb torretes octogonals als angles i merlets, no un palau amb porxos.
- **El far modern** al cap del moll s'ha de substituir per la torre de senyals de Portopí.
- **Edats:** tot el repartiment és jove i molt idealitzat (excepte en Bernat). La direcció artística demana diversitat d'edats i complexions.
- **Rètol:** al full B, Aina hi surt com a «Sastre»; ha de ser «Sastressa».
- **Monja a La Real:** La Real era un monestir masculí cistercenc. Sor Caterina passa al convent de clarisses de Santa Clara, fundat el 1256, a la parròquia de Santa Eulàlia. Al joc, ensenya de lletra per la reixa del locutori.
- **Fra Antoni:** el retrat v1 du hàbit fosc; un cistercenc vesteix hàbit blanc amb escapulari negre.

Recursos ja retallats i integrats al prototip: 6 retrats (full A), 10 vinyetes d'escena (carrer, obrador del ferrer, claustre de La Real, camp i molí, carrer amb La Seu, mercat, claustre per a Santa Clara, torre de senyals, molí, escriptori). S'hi afegeix un **mapa de navegació** dibuixat en vectorial amb aiguades, amb la geografia corregida i el torrent de sa Riera pel seu curs medieval. Al joc marca on és el jugador.

### Encàrrecs d'imatge pendents

**Prompt base** (enganxar abans de cada encàrrec):

> Il·lustració pintada a mà, aquarel·la i tremp sobre paper de pergamí, pinzellada visible, línia fina de tinta marró, llum càlida mediterrània, paleta de pedra calcària, ocre, terracota, marró, verd oliva i blau mediterrani, estètica de llibre il·lustrat, Mallorca a finals del segle XV (1498), sense text ni rètols, sense estètica 3D, sense fotorealisme, sense pixel art.

**Evitar:** text dins la imatge, rellotges de façana, maó vist i entramat de fusta, cúpules bulboses, fars moderns, vestits del segle XVII.

**Formats:** retrats de bust en 3/4, 4:5, fons de pergamí llis; vinyetes 16:9; objectes aïllats damunt pergamí.

| Prioritat | Encàrrec | Indicacions específiques |
| --- | --- | --- |
| 1 | Mapa panoràmic corregit | Vista cavallera des de la badia mirant al nord: La Seu i l'Almudaina damunt la murada de la mar; la Llotja a ponent vora el moll; sa Riera desembocant entre la Llotja i l'Almudaina; Bellver rodó a ponent; Portopí al SO; La Real al nord entre horts; la serra de Tramuntana al fons |
| 1 | Vinyeta: Matines de Nadal a La Seu | infant vestit de sibil·la a la trona amb una espasa nua a les mans; nau fosca, ciris, gent dempeus |
| 1 | Vinyeta: locutori de Santa Clara | reixa de ferro amb punxes, torn de fusta, una monja a l'altra banda a la penombra |
| 2 | Vinyetes de ciutat | taller del fuster jove; Davant La Seu (Portal del Mirador, bastides, mar); interior de La Seu; portal de l'Almudaina; barri mercantil amb notaria; interior de la Llotja (columnes helicoidals); el moll amb galeres i llaüts |
| 2 | Vinyetes de fora murs | Porta Pintada; camí de Bellver entre pins; pati circular de Bellver; scriptorium de La Real |
| 2 | Retrats | sa mare; Madò Joana (vídua gran); Fra Antoni (hàbit cistercenc blanc i negre); En Guillem (dits tacats de tinta) |
| 3 | Retrats secundaris | fornera; guarda de l'Almudaina; guaita de Bellver; canonge amb sobrepellís |
| 3 | Protagonistes | al·lot i al·lota d'11 anys × 3 orígens (paraires, mariners, hortolans) |
| 3 | Objectes | ploma d'oca, tinter de banya, full de paper, fardell de llana, coca, tauleta de cera, carta segellada |

## 10. Arquitectura per a Godot

El prototip web és un motor *data-driven* que es pot portar directament:

- **Dades** (JSON o Resources): sales, PNJ, temes de conversa, missions, talents, vocabulari, gèneres. Cap text dins el codi de lògica.
- **Autoloads:** `GameState` (estat i desat), `Parser` (normalització sense accents, àlies, verbs), `Metrica` (comptatge de síl·labes i rima, port directe de l'algorisme JS), `Content`.
- **UI:** `RichTextLabel` amb BBCode per a la sortida; `[url]` + senyal `meta_clicked` per a paraules clicables; `LineEdit` amb historial; panell lateral amb `TextureRect` per a retrat/escena.
- **Desat:** JSON a `user://`.
- **Localització:** català com a llengua única; variants de gènere resoltes amb funció `g(masculí, femení)`.

## 11. Rigor: verificacions pendents

- Citació de Llull: «En tristícia e en llanguiment estava un home en estranya terra» (pròleg del *Llibre de meravelles*), en grafia adaptada: s'ha de confrontar amb l'edició crítica (NEORL / ORL).
- Autoria de Sagrera de les figures de Sant Pere i Sant Pau del Portal del Mirador: verificar.
- Àngel de la torre de l'Almudaina i àngel custodi de la Llotja: verificar cronologia.
- Tradició de Llull a La Real: presentada com a llegenda; confirmar fonts.
- Tractament de captius, esclaus i conversos (la qüestió xueta): cal decidir el to i la profunditat abans del Capítol I.
- La rondalla dels fameliars és una reescriptura pròpia d'un motiu tradicional mallorquí (recollit per Antoni M. Alcover a l'*Aplec de rondaies mallorquines*); l'endevinalla i les gloses del joc són originals.

## 12. Full de ruta

1. **Ara:** validar el pròleg (to, dificultat de la mètrica, ritme de progressió).
2. **Capítol I — L'Estudi General:** Festa de l'Estendard (31 de desembre), entrada a l'Estudi General, camí lul·lià, primera crònica, desafiament de gloses.
3. **Capítol II (proposta):** fora de Ciutat — viles, possessions, Lluc, Randa; rondalles de la part forana.
4. **Producció Godot:** port del motor, sistema de diàleg amb arbres, art definitiu.

**Decisions que necessito de tu:** quin material aportaràs per al Capítol I; si vols mantenir l'escriptura lliure com a nucli o oferir també un mode assistit; quin grau de dialectalisme als diàlegs; i com tractar els temes socials delicats.

## Fonts consultades

- Gran Enciclopèdia Catalana, «Estudi General Lul·lià»: https://www.enciclopedia.cat/EC-GEC-0025421
- *Scripta*, «De l'Estudi General a la Universitat de les Illes Balears»: https://ojs.uv.es/index.php/scripta/article/view/17568
- ISTC, Gerson, *De regulis mandatorum*, Mallorca, N. Calafat, 20 juny 1485: https://data.cerl.org/istc/ig00209000
- *Recerques* 85 (2024), sobre la primera impremta de Mallorca (1485–1489): https://raco.cat/index.php/Recerques/article/download/433698/527900/638928
- Gran Enciclopèdia Catalana, «Cant de la Sibil·la»: https://www.enciclopedia.cat/gran-enciclopedia-de-la-musica/cant-de-la-sibilla
- Fundació Mallorca Turisme, Consueta de Tempore (1360–1363): https://fundaciomallorcaturisme.net/en/what-to-do/art-and-culture/the-song-of-the-sibyl/
- J. Baucells, sobre l'infant cantor amb espasa: https://raco.cat/index.php/RevistaTeologia/article/download/66193/99596
