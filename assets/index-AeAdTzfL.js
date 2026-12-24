(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`# Branques de talents. Cada una s'obre en completar una missió (s_obre_amb) i ho anuncia amb «avis».

- id: prosa
  titol: PROSA
  avis: "❧ S'obre la branca de talents de la **Prosa**."
  s_obre_amb: q2
  tancada: completa «La rondalla del fuster»

- id: vers
  titol: VERS
  avis: "❧ S'obre la branca de talents del **Vers**."
  s_obre_amb: q3
  tancada: completa «La glosadora dels horts»
`,t=`# Capítol 0 · Pròleg. Dades d'inici de partida i textos d'obertura.
# Marques del text: vegeu contingut/LLEGEIX-ME.md
id: capitol_0
titol: Ciutat de Paraules
subtitol: Pròleg · Ciutat de Mallorca, desembre de MCCCCXCVIII

sala_inicial: ca_nostra
# On es pot dormir per recuperar l'Ànim.
sala_descans: ca_nostra

# Dia de desembre i hora (minuts des de mitjanit: 420 = les 7 del matí).
dia: 21
minut: 420
# La data no passa del 23 fins que comença la nit de Nadal (q6).
limit_dia: { dia: 23, fins_missio: q6 }
diners: 1
anim: 10
estadistiques: { mem: 4, eng: 4, oid: 4, mir: 4, cor: 4 }

# Quan el personatge «sap de lletra» (pot escriure gèneres no orals).
lletra: { missio: q4, estat_minim: 2 }
eines_escriptura: [ploma, tinter]

# El 21 de desembre de 1498 i els aniversaris es calculen des de 1229 (Conquesta) i 1483 (privilegi de l'Estudi General).
# Estudi General: privilegi de Ferran II, Còrdova, 30-08-1483; font a docs/canon.md §11 (Scripta, UV).
# PROPOSTA (revisió de coherència N3): «entrà a Ciutat, diuen que per la Porta Pintada» en lloc de «entrà per la Porta Pintada».
# PROPOSTA (F4.1b): «D'aquí a deu dies farà…». L'entrada fou el 31-12-1229: el 21-12-1498 encara no feia els 269 anys.
intro: |-
  {cap:C}iutat de Mallorca, {data_curta} de l'any de la Nativitat de Nostre Senyor MCCCCXCVIII. D'aquí a deu dies farà dos-cents seixanta-nou anys que el rei en Jaume entrà a Ciutat, diuen que per la Porta Pintada; fa quinze que el rei Ferran donà privilegi a l'Estudi General. Les campanes de La Seu marquen les hores i la vida.

  Tens onze anys. Et dius **{nom}** i ets {g:fill|filla} {origen.de}. No saps de lletra, però tens orelles per a totes les veus de Ciutat. Aquest hivern començarà la teva història.

benvinguda: "{g:Benvingut|Benvinguda} de nou, {nom}."

pista_inicial: Escriu [[ajuda]] per veure els comandaments. Comença parlant amb [[parla mare|sa mare]]. Pots clicar les paraules subratllades.
`,n=`# Gèneres d'escriptura i com es valoren.
# natura: classificació PROPOSTA per Claude, pendent de revisió.
#
# «formes»: el nom amb article, per als textos del joc. «alies»: altres maneres d'anomenar-lo en una ordre.
# Vers: «versos» i «sillabes» (fins a l'última tònica); «rimes» són parelles de versos (1 = primer vers).
#   «sense_rima»: els versos no han de rimar (estramps); es valora que cap parella de versos seguits rimi.
# Prosa: cada criteri té punts i una sola prova sobre el text plegat (minúscules, sense accents ni puntuació):
#   comenca: el text comença amb alguna d'aquestes fórmules
#   conte:   el text conté alguna d'aquestes seqüències
#   acaba:   com «conte», però a les darreres paraules (regles.yaml, prosa.tancament_paraules)
#   mots:    el text conté algun d'aquests mots sencers
#   minim:   amb «conte» o «mots», quants elements diferents de la llista hi han de ser (per defecte 1)
#   patrons: expressions regulars (per a casos complexos)
#   paraules_minimes (+ parcial): llargària. Si no s'arriba al mínim ni al parcial, tota la nota es multiplica per 0,6.
#   paraules_maximes: amb «paraules_minimes», el text no hi pot passar (brevetat del verset).
#   nomes_si: el criteri només compta quan es compleix la condició; si no, es dona per bo.
# A més, un factor de coherència (regles.yaml, «prosa») abaixa la nota dels textos que són llistes de paraules,
# repeticions o algaravia; i aleshores les paraules del quadern no sumen.
# «oral: false» vol dir que cal saber de lletra, ploma, tinter i un full de paper.

- id: glosa
  nom: glosa
  formes: { un: una glosa, el: la glosa, del: de la glosa }
  alies: [gloses]
  tipus: vers
  oral: true
  versos: 4
  sillabes: 7
  rimes: [[2, 4]]
  estadistica: oid
  norma: "Quarteta: 4 versos de 7 síl·labes (fins a l'última tònica). Rimen el 2n i el 4t."
  natura: historica
  font:
    - "DCVB, s.v. «glosa»: https://dcvb.iec.cat/results.asp?Word=glosa"
    - "Gran Enciclopèdia Catalana, «glosador»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/glosador"

- id: cobla
  nom: cobla
  formes: { un: una cobla, el: la cobla, del: de la cobla }
  alies: [cobles]
  tipus: vers
  oral: true
  versos: 8
  sillabes: 8
  rimes: [[1, 3], [2, 4], [5, 7], [6, 8]]
  estadistica: oid
  requereix_talent: tro1
  norma: 8 versos de 8 síl·labes amb rimes encadenades (1-3, 2-4, 5-7, 6-8).
  natura: historica
  # L'Enciclopèdia en diu «cobla cadenoencadenada»: abab cdcd.
  font: "Gran Enciclopèdia Catalana, «cobla (literatura)»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cobla-2"

- id: goig
  nom: goig
  formes: { un: un goig, el: el goig, del: del goig }
  alies: [goigs]
  tipus: vers
  oral: false
  versos: 4
  sillabes: 7
  rimes: [[2, 4]]
  estadistica: oid
  requereix_talent: dev1
  norma: Quarteta devota de 7 síl·labes que rima el 2n i el 4t, i que esmenta la Mare de Déu, un sant o el Senyor.
  materia:
    nom: Matèria devota
    conte: [mare de deu, verge, maria, sant, santa, senyor, jesus, deu]
    penalitzacio: 0.6
  natura: historica
  font: "Gran Enciclopèdia Catalana, «goigs»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/goigs"

- id: estramps
  nom: estramps
  formes: { un: uns estramps, el: els estramps, del: dels estramps }
  tipus: vers
  oral: true
  versos: 6
  sillabes: 10
  sense_rima: true
  estadistica: oid
  requereix_talent: tro4
  # PROPOSTA (F3b): norma. La cesura (4a síl·laba) no es valora.
  norma: 6 versos de 10 síl·labes (fins a l'última tònica) que no rimen entre ells.
  natura: historica
  # Jordi de Sant Jordi en compongué al segle XV («Jus lo front port vostra bella semblança»).
  font:
    - "Gran Enciclopèdia Catalana, «estramp»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/estramp"
    - "Gran Enciclopèdia Catalana, «cobla (literatura)»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cobla-2"

- id: plany
  nom: plany
  formes: { un: un plany, el: el plany, del: del plany }
  alies: [planys]
  tipus: vers
  oral: false
  versos: 8
  sillabes: 8
  rimes: [[1, 2], [3, 4], [5, 6], [7, 8]]
  estadistica: oid
  requereix_talent: dev4
  # PROPOSTA (F3b): norma. Els apariats de vuit síl·labes són una simplificació del joc.
  norma: Vers de dol devot (la Passió, la Mare de Déu als peus de la creu, un mort). 8 versos de 8 síl·labes que rimen de dos en dos (1-2, 3-4, 5-6, 7-8).
  materia:
    nom: Matèria de dol
    conte: [creu, dolor, plor, plora, plorava, llagrimes, mort, morir, dol, mare de deu, verge, passio]
    penalitzacio: 0.6
  natura: historica
  # El plany «Augats, seyós, qui credets Déu lo Payre», del segle XIII, és un dels poemes catalans més antics.
  font: "Wikipedia, «Augats, seyós qui credets Déu lo Payre»: https://en.wikipedia.org/wiki/Augats,_sey%C3%B3s_qui_credets_D%C3%A9u_lo_Payre"

- id: rondalla
  nom: rondalla
  formes: { un: una rondalla, el: la rondalla, del: de la rondalla }
  alies: [rondalles]
  tipus: prosa
  oral: true
  estadistica: mem
  norma: Obre amb una fórmula («Això era i no era», «Una vegada», «Diuen que»), conta amb un motiu de meravella, situa-la a l'illa i tanca-la («I conte contat, ja és acabat»). Mínim 60 paraules.
  criteris:
    - nom: Fórmula d'obertura
      comenca: [aixo era i no era, una vegada, hi havia una vegada, diuen que, temps era temps, era una vegada]
      punts: 20
    - nom: Fórmula de tancament
      acaba: [conte contat, ja es acabat, ja s'es acabat, si no es ver, i aqui s'acaba]
      punts: 20
    - nom: Motiu de meravella
      mots: [dimoni, dimonis, dimonions, fameliar, fameliars, boiet, boiets, follet, gegant, gegants, rei, reina, princesa, fada, fades, drac, bruixa, encantada, encantades, bubota, tresor, sant, mare de deu, botelleta, cabell]
      punts: 20
    - nom: Situada a l'illa
      mots: [ciutat, mallorca, bellver, seu, llotja, real, almudaina, soller, lluc, inca, manacor, pollenca, alcudia, valldemossa, randa, possessio, portopi, moll, mar]
      punts: 15
    - nom: Llargària ({paraules}/60 paraules)
      paraules_minimes: 60
      punts: 25
      parcial: { paraules: 30, punts: 12 }
  natura: historica
  font: "DCVB, s.v. «rondalla»: https://dcvb.iec.cat/results.asp?Word=rondalla"

- id: carta
  nom: carta
  formes: { un: una carta, el: la carta, del: de la carta }
  alies: [cartes]
  tipus: prosa
  oral: false
  estadistica: cor
  # PROPOSTA (F3, pendent de l'autor): afegir «i, al final, la datació», perquè la datació es valora a les darreres paraules.
  norma: Salutació («Molt amat fill»), cos de més de 40 paraules, comiat («Vostra mare», «Déu vos guard») i datació («Escrita a Ciutat de Mallorca, a ... de desembre»).
  criteris:
    - nom: Salutació
      patrons: ['^(molt |mon |mos |car |estimat|amat|honrat|benvolgut)', '^.{0,30}(amat|estimat|car) fill']
      punts: 20
    - nom: Destinatari (Pere)
      patrons: ['\\bpere\\b']
      punts: 10
      nomes_si: { missio: q5, estat: 1 }
    - nom: Cos ({paraules}/40 paraules)
      paraules_minimes: 40
      punts: 25
      parcial: { paraules: 20, punts: 12 }
    - nom: Comiat
      conte: [vostra mare, vostre, vostra, deu vos guard, deu vos tenga, que deu, a deu siau]
      punts: 20
    - nom: Lloc i data
      acaba: [ciutat de mallorca, de desembre, '1498', '1499', any de la nativitat, a mallorca]
      punts: 25
  natura: versemblant

- id: exemple
  nom: exemple
  formes: { un: un exemple, el: l'exemple, del: de l'exemple }
  alies: [exemples]
  tipus: prosa
  oral: false
  estadistica: eng
  requereix_talent: lul1
  # PROPOSTA (F3, pendent de l'autor): «una moralitat explícita al final», perquè es valora a les darreres paraules.
  norma: Narració breu («Un home...»), amb una moralitat explícita («E per açò...», «Així...») sobre la veritat, la virtut o Déu. Mínim 50 paraules.
  criteris:
    - nom: Inici narratiu
      comenca: [un home, una dona, un ermita, un rei, una vegada, un cavaller, un pages, un mercader]
      punts: 20
    - nom: Moralitat
      acaba: [e per aco, per aco, per co, aixi, significa]
      punts: 30
    - nom: Matèria doctrinal
      conte: [deu, veritat, virtut, caritat, saviesa, humilitat, ciencia]
      punts: 20
    - nom: Llargària ({paraules}/50 paraules)
      paraules_minimes: 50
      punts: 30
      parcial: { paraules: 25, punts: 15 }
  natura: historica
  font: "Gran Enciclopèdia Catalana, «exemple»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/exemple"

- id: cronica
  nom: crònica
  formes: { un: una crònica, el: la crònica, del: de la crònica }
  alies: [cròniques]
  tipus: prosa
  oral: false
  estadistica: mir
  requereix_talent: can3
  # PROPOSTA (F3b): norma i criteris (docs/propostes/talents-f3b.md §2).
  norma: Conta fets que has vist, en ordre. Comença amb la data («En l'any de la Nativitat de Nostre Senyor...», «A XXIV de desembre...»), digues on va passar, qui hi era i què va passar després, i dona'n testimoni («jo ho vaig veure», «jo hi era»). Mínim 80 paraules.
  criteris:
    - nom: Datació
      patrons:
        - "^(en )?(l'any|aquell any)"
        - "^(el )?dia .{1,30} de (gener|febrer|marc|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre)"
        - "^a .{1,30} de (gener|febrer|marc|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre)"
      punts: 20
    - nom: Lloc
      mots: [ciutat, mallorca, bellver, seu, llotja, real, almudaina, soller, lluc, inca, manacor, pollenca, alcudia, valldemossa, randa, possessio, portopi, moll, mar]
      punts: 15
    - nom: Fets en ordre (dos connectors de temps)
      conte: [despres, llavors, aleshores, l'endema, aquell dia, aquella nit, a la fi, tot seguit, mentrestant, primer]
      minim: 2
      punts: 20
    - nom: Persones
      mots: [rei, reina, bisbe, jurat, jurats, lloctinent, canonge, canonges, mossen, mercader, mercaders, mestre, frare, monja, prevere, batle, infant]
      punts: 10
    - nom: Testimoni
      conte: [vaig veure, vam veure, varem veure, jo hi era, hi vaig ser, ho vaig sentir, vaig sentir, ho vaig veure]
      punts: 15
    - nom: Llargària ({paraules}/80 paraules)
      paraules_minimes: 80
      punts: 20
      parcial: { paraules: 40, punts: 10 }
  natura: historica
  font: "Gran Enciclopèdia Catalana, «crònica»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cronica"

- id: llegenda
  nom: llegenda
  formes: { un: una llegenda, el: la llegenda, del: de la llegenda }
  alies: [llegendes]
  tipus: prosa
  oral: true
  estadistica: mem
  requereix_talent: ron4
  # PROPOSTA (F3b): norma i criteris.
  norma: Conta un fet meravellós o sant que diuen que va passar en un lloc de l'illa, fa molt de temps («Diuen que...», «Es conta que...»). Mínim 60 paraules.
  criteris:
    - nom: Testimoni de la tradició
      conte: [diuen que, es conta, conten que, segons diuen, es diu que, se diu que, contaven que]
      punts: 20
    - nom: Lloc de l'illa
      mots: [ciutat, mallorca, bellver, seu, llotja, real, almudaina, soller, lluc, inca, manacor, pollenca, alcudia, valldemossa, randa, possessio, portopi, moll, mar]
      punts: 25
    - nom: Temps passat
      conte: [fa molts d'anys, fa molts anys, fa molt de temps, antigament, en temps del rei, en temps dels moros, temps enrere, fa segles]
      punts: 15
    - nom: Meravella o miracle
      mots: [dimoni, dimonis, fameliar, fameliars, gegant, gegants, drac, bruixa, encantada, encantades, tresor, sant, santa, mare de deu, miracle, miracles, aparicio, imatge, verge, angel]
      punts: 20
    - nom: Llargària ({paraules}/60 paraules)
      paraules_minimes: 60
      punts: 20
      parcial: { paraules: 30, punts: 10 }
  natura: historica
  # Una llegenda que escriu el jugador no es presenta mai com a fet.
  font: "Gran Enciclopèdia Catalana, «llegenda»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/llegenda"

- id: verset
  nom: verset
  formes: { un: un verset, el: el verset, del: del verset }
  alies: [versets]
  tipus: prosa
  oral: false
  estadistica: eng
  requereix_talent: lul4
  # PROPOSTA (F3b): norma i criteris.
  # VERIFICAR (filòlegs): la forma «Respòs» de l'exemple de la norma, en grafia adaptada.
  norma: Prosa breu a la manera del Llibre d'Amic e Amat de Ramon Llull. Hi surten l'amic i l'amat, hi ha una pregunta i una resposta («Demanaren a l'amic... Respòs...»), i parla de l'amor o de Déu. Entre 15 i 80 paraules.
  criteris:
    - nom: L'amic i l'amat
      patrons: ['^(?=.*\\bamic\\b)(?=.*\\bamat\\b)']
      punts: 30
    - nom: Pregunta i resposta
      conte: [demanaren, demana, pregunta, respos, respongue, respon, digues]
      punts: 25
    - nom: Matèria
      mots: [amor, amar, deu, cor, plor, plors, llagrimes, veritat, virtut, enyorament, llanguiment]
      punts: 20
    - nom: Brevetat ({paraules} paraules; entre 15 i 80)
      paraules_minimes: 15
      paraules_maximes: 80
      punts: 25
  natura: historica
  # Forma part del llibre cinquè del Blanquerna.
  font: "Gran Enciclopèdia Catalana, «Llibre d'amic e amat»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/llibre-damic-e-amat"
`,r=`# Missions del pròleg. L'ordre és el del diari.
# Estats: 0 = no començada, 1 = en curs, 2 = feta.
# natura: classificació PROPOSTA per Claude, pendent de revisió.
#
# Regles de missió (opcionals):
#   escriptura: quan s'acaba una composició del gènere indicat (i a la sala, si n'hi ha) amb la missió en curs.
#               «mestre»: PNJ que explica el vers coix mentre es compon (escriptura assistida).
#               «exit» s'executa si la qualitat és 55 o més i el text conté algun mot de «requisit»; si no, «fracas».
#               «copiada»: en lloc de «fracas», si l'obra és una còpia d'un text del joc (regles.yaml, «originalitat»).
#               «si_no_te»: amb aquest objecte a les mans, la missió no vol una altra obra (la carta ja és feta).
#   copia:      exercici de còpia a una sala. «repeticio»: acabada la missió, se'n pot tornar a fer una al dia.
#   endevinalla: ordre «respon <paraula>» a una sala.
#   inici_automatic: s'executa quan es compleix la condició, un cop han acabat tots els efectes en curs.
# Efectes: vegeu contingut/LLEGEIX-ME.md

- id: q1
  nom: Un encàrrec de ca nostra
  objectiu: Du el fardell de llana a N'Aina, al mercat (dona fardell a aina).
  natura: versemblant

- id: q2
  nom: La rondalla del fuster
  objectiu: Torna a contar a en Tomeu la rondalla dels fameliars, al seu taller (escriu rondalla).
  natura: fantastica
  # Rondalla pròpia del joc. L'ésser i el crit «feina o menjar» són tradicionals d'Eivissa i Formentera; a Mallorca, la feina la
  # demanen els dimonis boiets. VERIFICAR (folkloristes): el motiu del cabell arrissat en una versió recollida a les illes.
  font:
    - "Viquipèdia, «Fameliar»: https://ca.wikipedia.org/wiki/Fameliar"
    - "Tradicionari, «Les llegendes en el folklore»: https://www.enciclopedia.cat/tradicionari/les-llegendes-en-el-folklore"
  escriptura:
    genere: rondalla
    sala: taller
    requisit: [fameliar]
    exit:
      - si: { qualitat_minima: 75 }
        fa: [diu: "{pnj:llorenc}: «Mira! Me l'has tornada més bona que no te l'he contada. Ara ja és teva també.»"]
        altrament: [diu: "{pnj:llorenc}: «Bé, bé. Coixeja un poc, però camina. Ara ja és teva també.»"]
      - completa: q2
      - saber: { base: 80, qualitat: 0.5, talents: true }
    fracas:
      - si: { text_conte: [fameliar] }
        fa: [diu: "{pnj:llorenc}: «Li falta qualque cosa. Mira què t'ha dit sa valoració i torna-hi.»"]
        altrament: [diu: "{pnj:llorenc}: «I es fameliars? Sense fameliars no és sa meva rondalla!»"]
      - saber: 10
    copiada:
      # PROPOSTA (F4.2)
      - diu: "{pnj:llorenc}: «Això és el que t'he contat jo, paraula per paraula. Una rondalla no se copia: se torna a contar. Fes-la amb ses teves.»"

- id: q3
  nom: La glosadora dels horts
  objectiu: Respon el desafiament de Na Margalida amb una glosa, als horts (escriu glosa).
  natura: versemblant
  font: Gloses originals del joc (document de disseny v0.1 §11).
  escriptura:
    genere: glosa
    sala: horts
    mestre: margalida
    exit:
      - cara: { pnj: margalida, expressio: content }
      - diu:
          - "{pnj:margalida} riu i respon:"
          - vers: |-
              Ja veig que tens bona oïda
              i lligues bé sa cançó;
              torna quan vulguis, infant,
              que glosarem tu i jo.
      - completa: q3
      - saber: { base: 80, qualitat: 0.5, talents: true }
    fracas:
      - cara: { pnj: margalida, expressio: contrariat }
      - diu: "{pnj:margalida}: «Hi ha versos que fan tentines. Compta-los amb es dits i torna-hi.»"
      - saber: 10
    copiada:
      # PROPOSTA (F4.2)
      - cara: { pnj: margalida, expressio: contrariat }
      - diu: "{pnj:margalida}: «Aquesta glosa ja la sabia! Jo te n'he feta una perquè me'n tornis una altra, no perquè me la tornis a dir.»"

- id: q4
  nom: Lletres de Santa Clara
  objectiu: Copia el fragment que et dicta Sor Caterina, al locutori de Santa Clara (copia).
  natura: versemblant
  copia:
    sala: santa_clara
    # Començament del Llibre de meravelles de Ramon Llull.
    # Edició de Galmés: «En tristícia e en languiment stava un home en stranya terra». Aquí, amb la grafia regularitzada.
    # Text regularitzat: https://magpoesia.mallorcaweb.com/llull/altresobres.html
    text: En tristícia e en llanguiment estava un home en estranya terra.
    # Fidelitat necessària: base − (Mirada − mirada_ref) × per_mirada, i mai menys de «minima».
    exigencia: { base: 0.92, per_mirada: 0.03, mirada_ref: 4, minima: 0.7 }
    exit:
      - si: { fidelitat_minima: 98 }
        fa: [diu: "{pnj:caterina} ho mira molt de prop a través de la reixa i assenteix. «Ni una lletra fora de lloc. Tens mans de copista. Té: una ploma, un tinter i dos fulls. A partir d'ara, ja saps de lletra. Fes-ne bon ús.»"]
        altrament: [diu: "{pnj:caterina} ho mira molt de prop a través de la reixa i assenteix. «Hi ha qualque errada, però l'ull ja hi és. Té: una ploma, un tinter i dos fulls. A partir d'ara, ja saps de lletra. Fes-ne bon ús.»"]
      - dona: ploma
      - dona: tinter
      - paper: 2
      - guany: Reps 2 fulls de paper.
      - completa: q4
      - saber: { base: 100, fidelitat: { sobre: 80, factor: 2 } }
    fracas:
      - diu: "{pnj:caterina}: «Massa errades. Mira-ho bé: cada lletra és un món.» ([[copia]] per tornar-hi)"
    # Acabada la missió, una còpia al dia a canvi d'un full: així ningú no queda sense paper.
    repeticio:
      exit:
        # PROPOSTA (F4.1)
        - diu: "{pnj:caterina}: «Una altra pàgina ben copiada. Té un full, que te l'has guanyat.»"
        - paper: 1
        - guany: Reps 1 full de paper.
      # PROPOSTA (F4.1)
      feta_avui: "{pnj:caterina}: «Per avui ja n'hi ha prou. Torna un altre dia, que la mà també ha de reposar.»"

- id: q5
  nom: Carta per a la mar
  objectiu: Escriu una carta de Madò Joana per al seu fill Pere (escriu carta) i dona-li-la, al moll.
  natura: versemblant
  escriptura:
    genere: carta
    si_no_te: carta
    exit:
      - dona: carta
      - narra: Plegues la carta i la segelles amb una gota de cera. Ara l'has de [[dona carta a joana|donar a Madò Joana]].
      - saber: { base: 0, qualitat: 0.5 }
    fracas:
      - narra: "Rellegeixes la carta i no t'agrada: no és prou digna per a un fill que és a la mar. Hauràs de tornar-hi (has gastat un full)."

- id: q6
  nom: La nit de la Sibil·la
  objectiu: "Ves a La Seu i entra-hi: és la nit de Nadal."
  natura: historica
  font:
    - "Fundació Mallorca Turisme, «The Song of the Sibyl»: https://fundaciomallorcaturisme.net/en/what-to-do/art-and-culture/the-song-of-the-sibyl/"
    - "Baucells, Revista Catalana de Teologia: https://raco.cat/index.php/RevistaTeologia/article/download/66193/99596"
  inici_automatic:
    si: [{ missions_completes: [q2, q3, q4, q5] }, { missio: q6, estat: 0 }]
    fa:
      - diu: "Han passat uns dies. Sa mare t'avisa: «Aquest vespre és sa nit de Nadal. Anirem a matines a La Seu; diuen que enguany canta la Sibil·la un infant de veu d'àngel.»"
      - dia_minim: 24
      - minut: 1290
      - situa: ca_nostra
      - pista: "(Ets a ca vostra. La Seu és al sud: farga, mercat i La Seu.)"
      - inicia: q6
  # El final del pròleg és a l'entrada de la sala «seu_int» (sales.yaml).

- id: qj
  nom: Una glosa per a la farga
  objectiu: Fes una glosa per a en Miquel que parli del ferro o del foc, a la farga (escriu glosa).
  natura: versemblant
  escriptura:
    genere: glosa
    sala: farga
    mestre: miquel
    requisit: [ferro, foc, enclusa, fornal, martell, farga]
    exit:
      - diu: "{pnj:miquel}: «Ha! Aquesta la cantaré a sa Festa! Té, un diner, que no tenc res més.»"
      - diners: 1
      - completa: qj
      - saber: { base: 60, qualitat: 0.5, talents: true }
    fracas:
      - diu: "{pnj:miquel}: «Ha de sonar bé, i que hi surti es ferro o es foc!»"
    copiada:
      # PROPOSTA (F4.2)
      - diu: "{pnj:miquel}: «Aquesta ja l'he sentida, i no era teva. En vull una de nova, feta aquí, devora es foc.»"

- id: qt
  nom: L'endevinalla d'en Guillem
  objectiu: Respon l'endevinalla d'en Guillem al Barri Mercantil (respon <paraula>).
  natura: versemblant
  font: Endevinalla original del joc (document de disseny v0.1 §11).
  endevinalla:
    sala: barri
    respostes: [carta, lletra, escriptura, escrit, paper, llibre, full]
    encert:
      - diu: "{pnj:guillem} arruga el nas. «Hm. Sí, sa lletra escrita. Qualcú t'ho ha dit.» Però et dona una tauleta de cera vella: «Per practicar. No la perdis.»"
      - dona: tauleta
      - completa: qt
      - saber: 40
    error:
      - diu: "{pnj:guillem} riu: «No! Pensa-hi més.»"

# --- Missions opcionals que obren els talents (F3b). No compten per acabar el capítol. ---
# Encàrrecs d'escrivà (talent can4): el client hi posa el paper i paga. Comencen al diàleg del personatge (pnj.yaml).

# PROPOSTA (F3b): nom, objectiu i rèpliques.
- id: qe1
  nom: Una carta per a la llana
  objectiu: Escriu la carta de N'Aina per demanar llana a un paraire de la part forana, al mercat (escriu carta).
  natura: versemblant
  opcional: true
  escriptura:
    genere: carta
    sala: mercat
    requisit: [llana]
    paper_del_client: true
    exit:
      - cara: { pnj: francina, expressio: content }
      - diu: "{pnj:francina} se fa llegir la carta dues vegades i assenteix. «Ben dita i ben escrita. Té, dos diners, com t'havia dit.»"
      - diners: 2
      - completa: qe1
      - saber: { base: 40, qualitat: 0.4, talents: true }
    fracas:
      - cara: { pnj: francina, expressio: contrariat }
      - diu: "{pnj:francina}: «Així no l'enviaré pas. Que hi surti sa llana, i que sigui una carta com toca: salutació, comiat i data.»"

# PROPOSTA (F3b): nom, objectiu i rèpliques.
- id: qe2
  nom: Una carta per al carboner
  objectiu: Escriu la carta de mestre Jordi per al carboner de la serra, a la farga (escriu carta).
  natura: versemblant
  opcional: true
  escriptura:
    genere: carta
    sala: farga
    requisit: [carbo]
    paper_del_client: true
    exit:
      - diu: "{pnj:miquel} l'agafa amb els dits negres de sutge. «Mestre Jordi dirà que l'he escrita jo! Té, un diner.»"
      - diners: 1
      - completa: qe2
      - saber: { base: 40, qualitat: 0.4, talents: true }
    fracas:
      - diu: "{pnj:miquel}: «Mestre Jordi no l'entendria. Que hi surti es carbó, i fes-la com una carta de veres.»"

# PROPOSTA (F3b): nom, objectiu i rèpliques.
- id: qe3
  nom: Una carta per les posts
  objectiu: Escriu la carta d'en Tomeu per a un mestre d'aixa del Moll que li deu unes posts, al taller (escriu carta).
  natura: versemblant
  opcional: true
  escriptura:
    genere: carta
    sala: taller
    requisit: [posts, post, fusta]
    paper_del_client: true
    exit:
      - diu: "{pnj:llorenc}: «Ara sí que me les durà! Té, un diner, i gràcies.»"
      - diners: 1
      - completa: qe3
      - saber: { base: 40, qualitat: 0.4, talents: true }
    fracas:
      - diu: "{pnj:llorenc}: «Me l'has llegida i no hi surten ses posts. Torna-hi.»"

# Desafiament de gloses (talent glo4). Comença al diàleg de Na Margalida (pnj.yaml).
# PROPOSTA (F3b): nom, objectiu, glosa de resposta i rèpliques. VERIFICAR (filòlegs): les dues quartetes de Na Margalida.
- id: qd1
  nom: El desafiament de Na Margalida
  objectiu: "Respon la glosa de Na Margalida, als horts: el 2n i el 4t vers han de rimar amb el seu darrer vers, i cap vers no pot quedar coix (escriu glosa)."
  natura: versemblant
  font: Gloses originals del joc.
  opcional: true
  escriptura:
    genere: glosa
    sala: horts
    mestre: margalida
    rima_obligada:
      versos: [2, 4]
      amb: ara respon-me sa resta.
    sense_deixar: true
    exit:
      - cara: { pnj: margalida, expressio: content }
      - diu:
          - "{pnj:margalida} pica de mans i et respon:"
          - vers: |-
              Bona glosa i ben tirada,
              sa rima l'has agafada;
              quan vinguin festes majors
              farem gloses de vetlada.
      - completa: qd1
      - saber: { base: 80, qualitat: 0.5, talents: true }
    fracas:
      - cara: { pnj: margalida, expressio: contrariat }
      - diu: "{pnj:margalida} fa que no amb el cap: «Sa rima te l'he donada i l'has deixada caure. Torna-hi quan vulguis.»"
      - saber: 10
    copiada:
      # PROPOSTA (F4.2)
      - cara: { pnj: margalida, expressio: contrariat }
      - diu: "{pnj:margalida}: «En un desafiament no val glosar amb versos d'un altre. Torna-hi amb es teus.»"
`,i=`# Objectes que pot dur el jugador. alies: mots que els identifiquen a les ordres.
# natura: classificació PROPOSTA per Claude, pendent de revisió.
# menjar: es pot menjar (ordre «menja») i recupera Ànim.

- id: fardell
  nom: fardell de llana
  alies:
    - fardell
    - llana
  descripcio: Llana rentada i pentinada, lligada amb un cordill. Fa olor d'ovella i de sabó.
  natura: versemblant

- id: ploma
  nom: ploma d'oca
  alies:
    - ploma
  descripcio: Una ploma tallada a punta, com les de les monges copistes.
  natura: versemblant

- id: tinter
  nom: tinter de banya
  alies:
    - tinter
    - tinta
  descripcio: Un tinter fet d'una banya, ple de tinta de gal·les.
  natura: versemblant

- id: carta
  nom: carta per a en Pere
  alies:
    - carta
  descripcio: La carta que has escrit per a Madò Joana. La tinta ja és seca.
  natura: versemblant

- id: coca
  nom: coca
  alies:
    - coca
  descripcio: Una coca de pa, encara tèbia.
  menjar:
    anim: 4
    missatge: Menges la coca. Ànim +4.
  natura: versemblant

- id: tauleta
  nom: tauleta de cera
  alies:
    - tauleta
    - cera
  descripcio: Dues tauletes de fusta amb cera, per fer lletres amb un estil i esborrar-les.
  natura: versemblant

`,a=`# Famílies d'origen del personatge. L'ordre és el de la tria (1, 2, 3).
# «obrador» i «pare» completen la descripció de Ca vostra ({origen.obrador}, {origen.pare}).
# «de» és el complement amb la preposició ja elidida, per a la introducció ({origen.de}).
# natura: classificació PROPOSTA per Claude, pendent de revisió.

- id: paraires
  nom: paraires
  de: "de paraires"
  etiqueta: "{g:Fill|Filla} de paraires"
  estadistiques: { oid: 2, mir: 1 }
  obrador: velló de llana esperant les pintes de cardar, i el teler vell de la padrina
  pare: Ton pare és a l'obrador del carrer, cardant llana per a un mercader.
  natura: versemblant

- id: mariners
  nom: mariners
  de: "de mariners"
  # PROPOSTA (F4.1): sense «del moll» (Ca vostra és a la parròquia de Sant Miquel).
  etiqueta: "{g:Fill|Filla} de mariners"
  estadistiques: { cor: 2, mem: 1 }
  obrador: xarxes per adobar, un rem esquerdat i una alfàbia de sal
  pare: Ton pare és a la mar, a un llaüt que pesca devers Portopí.
  natura: versemblant

- id: hortolans
  nom: hortolans
  de: "d'hortolans"
  # PROPOSTA (F4.1): sense «del raval».
  etiqueta: "{g:Fill|Filla} d'hortolans"
  estadistiques: { mir: 2, mem: 1 }
  obrador: paneres de cols i naps, i aixades recolzades a la paret
  pare: Ton pare és a l'hort, fora la Porta Pintada.
  natura: versemblant
`,o=`# Personatges del pròleg.
# natura: classificació PROPOSTA per Claude, pendent de revisió.
# retrat: nom de la imatge a imatges/manifest.yaml, sense extensió (el fitxer porta el nom visible, no l'id: D20).
#
# dialeg: regles en ordre; s'aplica la primera que es compleix. Cada regla pot tenir:
#   si:  condició (vegeu contingut/LLEGEIX-ME.md)
#   fa:  efectes que s'executen abans de dir la frase (els seus missatges surten després)
#   diu: la frase (sense diu, el personatge calla: «...»)
#   altrament: llista de frases; se'n tria una a l'atzar
# temes: «pregunta <pnj> sobre <tema>». La clau és el que escriu el jugador.
# rep: què passa quan li dones un objecte («dona <objecte> a <pnj>»).

- id: mare
  nom: Sa mare
  retrat: retrat-mare-neutre
  alies:
    - mare
    - mama
  descripcio: "Ta mare: mans aspres, ulls vius i una cançó sempre a mitges."
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - si:
        missio: q1
        estat: 0
      fa:
        - dona: fardell
        - inicia: q1
      diu: «{g:Fill meu|Filla meva}, vés a dur aquest fardell de llana a N'Aina, la sastressa del
        mercat. Ho tenia encomanat d'ahir. I no t'aturis a badar amb es mariners, eh?» El mercat
        és cap al sud, passada la farga.
    - si:
        missio: q1
        estat: 1
      diu: «Encara aquí? N'Aina t'espera, al mercat. Ves cap a [[s|sud]].»
    - si:
        missio: q2
        estat: 0
      diu: «En Tomeu, es fuster jove d'aquí devora, avui conta ses rondalles des seu padrí. Ves-hi,
        que d'escoltar també se n'aprèn.»
    - si:
        missio: q3
        estat: 0
      diu: «Diuen que als horts, fora sa Porta Pintada, hi ha una pagesa que glosa com un àngel. Tu
        que tens tanta llengua...»
    - si:
        missio: q4
        estat: 0
      diu: «Si vols aprendre de lletra de veres, ses monges de Santa Clara ensenyen infants per sa
        reixa des locutori. És devora La Seu, cap a llevant.»
    # PROPOSTA (F4.1): mentre q4 és en curs.
    - si:
        missio: q4
        estat: 1
      diu: «Sor Caterina t'espera a sa reixa. A poc a poc i bona lletra, que diuen.»
    - si:
        missio: q5
        estat_menor: 2
      diu: «Madò Joana, la del moll, no sap escriure i té es fill embarcat. Tu, que ara saps de
        lletra...»
    - altrament:
        - «Si estàs {g:cansat|cansada}, [[dorm]] una mica. Ses paraules no fugen.»
        - «Ton padrí deia que qui no sap contar no sap viure.»
        - «Menja qualque cosa, que estàs més {g:prim|prima} que un fil.»

- id: llorenc
  nom: En Tomeu
  retrat: retrat-tomeu-neutre
  alies:
    - tomeu
    - fuster
  descripcio: Un fuster jove, amb gorra de llana i una post sempre davall el braç. Les rondalles
    les va aprendre del seu padrí, que era fuster de bigues.
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - si:
        missio: q2
        estat: 0
      fa:
        - inicia: q2
        - apren: rondalla
        - apren: fameliar
      diu:
        - "«Seu, seu, que te'n contaré una.» Deixa la garlopa i comença:"
        - conte: "Això era i no era, bon viatge faci la cadernera... Hi havia un fuster de Ciutat que mai
            no tenia prou mans per a la feina. Una nit de Sant Joan, un vell li vengué una
            botelleta amb fameliars dedins. «Destapa-la i faran tota sa feina que vulguis», li
            digué. El fuster la destapà i en sortiren dotzenes de dimonions vermells cridant:
            «Feina o menjar! Feina o menjar!» En una hora li feren les portes, les caixes i les
            bigues de tot un any. Però no s'aturaven mai: «Feina o menjar!» El fuster,
            desesperat, ja no sabia què manar-los. Aleshores sa dona, que era més llesta que
            ell, s'arrabassà un cabell arrissat i els digué: «Posau-me aquest cabell ben dret.»
            Els fameliars s'hi posaren, l'estiraren, el banyaren, el planxaren... i encara hi
            són. I conte contat, ja és acabat."
        - «Ara tu. Torna-me-la a contar, amb ses teves paraules, i no te deixis es fameliars.
          Comença amb una fórmula d'obertura i acaba amb una de tancament.» ([[escriu
          rondalla]])
    - si:
        missio: q2
        estat: 1
      diu: «Va, conta-me-la. Que ses rondalles, si no les contes, se moren.» ([[escriu rondalla]])
    # PROPOSTA (F3b): encàrrec d'escrivà (talent can4).
    - si:
        - talent: can4
        - missio: qe3
          estat: 0
      fa:
        - inicia: qe3
      diu: «Ja saps de lletra, tu? Idò fes-me un favor. Un mestre d'aixa des Moll me deu unes posts de pi fa un
        mes. Escriu-li una carta, que jo hi pos es paper i te don un diner.» ([[escriu carta]])
    # PROPOSTA (F3b)
    - si:
        missio: qe3
        estat: 1
      diu: «I sa carta des mestre d'aixa? Que hi surtin ses posts!» ([[escriu carta]])
    - altrament:
        - "«Una rondalla és com una cadira: si li falta una cama, coixeja.»"
        - «Ets {g:un bon rondaller|una bona rondallera}. Ja te'n contaré més, que en sé de
          gegants i d'encantades.»
  temes:
    fameliars:
      # PROPOSTA (F4.1b): les dues darreres frases.
      text: "«Es fameliars se diu que es compren sa nit de Sant Joan. Són dimonions: et fan sa feina,
        però s'han de tenir sempre ocupats, o te fan mal. Es mariners diuen que a Eivissa n'hi ha
        pertot. Sa meva padrina, dels d'aquí, en deia dimonis boiets.»"
      paraula: fameliar
      natura: fantastica
    rondalles:
      text: "«Ses rondalles no són de ningú: passen de boca en boca. Qui les conta les fa seves una
        estona, i les torna.»"
    bellver:
      text: «Es castell de Bellver? Es meu padrí hi va dur bigues. Diu que és rodó perquè es vent no
        hi trobi cantonades.»

- id: miquel
  nom: En Miquel
  retrat: retrat-miquel-neutre
  alies:
    - miquel
    - aprenent de ferrer
    - ferrer
  descripcio: Aprenent de ferrer, un any més gran que tu. Té els cabells socarrats i el riure fàcil.
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - si:
        - missio: q3
          estat: 2
        - missio: qj
          estat: 0
      fa:
        - inicia: qj
      diu: «Ei! Me diuen que ara gloses. Me fas una glosa per sa farga? Que parli des ferro o des foc,
        i la cantaré a sa Festa de l'Estendard.» ([[escriu glosa]])
    - si:
        missio: qj
        estat: 1
      diu: «Encara no tens sa glosa? Que hi surti es ferro o es foc!»
    # PROPOSTA (F3b): encàrrec d'escrivà (talent can4).
    - si:
        - talent: can4
        - missio: qe2
          estat: 0
      fa:
        - inicia: qe2
      diu: «Tu que saps de lletra... Mestre Jordi vol una carta per al carboner de sa serra, que fa dies que no
        du carbó i sa fornal se mor. Jo hi pos es paper i te donaré un diner.» ([[escriu carta]])
    # PROPOSTA (F3b)
    - si:
        missio: qe2
        estat: 1
      diu: «I sa carta des carboner? Que hi surti es carbó!» ([[escriu carta]])
    - altrament:
        - «Sa fornal vol carbó i paciència. Com tu amb ses lletres, no?»
        - «Mestre Jordi diu que es ferro calent parla. Jo només el sent dir 'ai'.»
        - «Quan sigui mestre, faré es reixats de La Seu. Ja ho veuràs.»
  temes:
    ferro:
      text: «Es ferro s'ha de batre calent. Si s'enfreda, s'esquerda. Com ses paraules, diu mestre
        Jordi.»
    festa:
      # PROPOSTA (F4.1b): «es dia de Sant Silvestre» (31 de desembre): l'any ja canviava per Nadal.
      text: "«Sa Festa de l'Estendard, es dia de Sant Silvestre: es recorda s'entrada del rei en Jaume.
        Tota Ciutat surt al carrer!»"
      natura: historica
      font: "Viquipèdia, «Festa de l'Estendard»: https://ca.wikipedia.org/wiki/Festa_de_l%27Estendard"

- id: francina
  nom: N'Aina
  retrat: retrat-aina-cos
  cos_sencer: true
  expressions:
    content: retrat-aina-cos-content
    contrariat: retrat-aina-cos-contrariat
  alies:
    - aina
    - sastressa
  descripcio: La sastressa del mercat. Cus amb una agulla que sembla viva i ho sap tot de tothom.
  nomes_de_dia: true
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - si:
        missio: q1
        estat: 1
      fa:
        - apren: allot
      diu: «Ai, {g:al·lot|al·lota}, que me duus sa llana? Dona-me-la, dona.» ([[dona fardell a aina]])
    # PROPOSTA (F3b): encàrrec d'escrivà (talent can4).
    - si:
        - talent: can4
        - missio: qe1
          estat: 0
      fa:
        - inicia: qe1
      diu: «Tu ja saps de lletra, no? Idò fes-me una carta per a un paraire de sa part forana, que me'n dugui
        més llana prest. Jo hi pos es paper, i si m'agrada te'n pagaré dos diners.» ([[escriu carta]])
    # PROPOSTA (F3b)
    - si:
        missio: qe1
        estat: 1
      diu: «Sa carta des paraire, que no la veig! Que hi surti sa llana, eh?» ([[escriu carta]])
    - altrament:
        - «Sa roba diu qui ets abans que obris sa boca. Sa paraula, en canvi, diu qui vols ser.»
        # Ho diu en Sureda, que en ven: Xàtiva era famosa pel paper, però al segle XV el d'Itàlia ja li feia la competència (cànon §11).
        - «Si vols paper, en Sureda en ven a La Llotja. De Xàtiva, diu, que és es millor.»
        - «En Tomeu, es fuster, sap rondalles de fameliars que fan posar sa pell de gallina.»
  temes:
    paper:
      text: "«En Sureda, a La Llotja. Però no te deixis enganyar: dos diners es full, no tres.»"
      natura: versemblant
    llana:
      text: «Sense paraires no hi hauria draps, i sense draps no hi hauria Ciutat. Sa llana és s'or
        d'aquesta illa.»
      paraula: paraire
  rep:
    fardell:
      - treu: fardell
      - diu: "{pnj:francina}: «Llana bona, sí senyor. Té, dos diners per tu, i digues a ta mare que la
          setmana que ve n'hi vull més.» Et mira de cap a peus: «Tu que tens ulls tan
          curiosos... En Tomeu, es fuster, conta rondalles ses horabaixes.»"
      - diners: 2
      - apren: paraire
      - completa: q1
      - saber: 50

- id: fornera
  nom: La fornera
  retrat: retrat-fornera-neutre
  alies:
    - fornera
  descripcio: Una dona grossa i riallera amb farina fins als colzes. Ven coques a un diner.
  nomes_de_dia: true
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - diu: «Coca calenta, un diner! Que no t'agafi sa fam pel camí!» ([[compra coca]])

- id: sureda
  nom: En Bernat Sureda
  retrat: retrat-sureda-neutre
  alies:
    - sureda
    - mercader
    - bernat
  descripcio: Mercader de llana i paper, amb capell vermell i barba negra. Compta mentalment més
    aviat que tu respires.
  natura: versemblant
  dialeg:
    - altrament:
        # Paraula de mercader (cànon §11). VERIFICAR: el preu del full.
        - "«Paper de Xàtiva, el millor de la Corona: dos diners es full.» ([[compra paper]])"
        - «Una lletra mal escrita pot costar una nau. Recorda-ho.»
        - «Saps què és una comanda? Jo pos es diners, tu poses es viatge, i ens partim es guany.
          Així s'ha fet gran Ciutat.»
  temes:
    llotja:
      text: "«La va bastir mestre Guillem Sagrera. Va costar més del que deien, com totes ses obres.
        Però mira-la: pareix un bosc de pedra.»"
      natura: historica
      font: "Viquipèdia, «Llotja de Palma»: https://ca.wikipedia.org/wiki/Llotja_de_Palma"
    comanda:
      text: "«Comanda: un posa es capital, s'altre fa es viatge. Si sa nau arriba, tots rics. Si
        no...»"
      paraula: comanda
    nòlit:
      text: «Es nòlit és es preu de dur sa mercaderia per mar. Aquest any ha pujat, per culpa des
        corsaris.»
      paraula: nolit

- id: joana
  nom: Madò Joana
  retrat: retrat-joana-neutre
  alies:
    - joana
    - vidua
    - mado
  descripcio: Una vídua de mariner, petita i ferma. Sap cançons que ja ningú no canta.
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - si:
        - missio: q5
          estat: 0
        - missio: q4
          estat_menor: 2
      diu: «Mon fill Pere és a una galera que va a Nàpols i jo no sé de lletra... Tu tampoc,
        {g:al·lot|al·lota}? Diuen que ses monges de Santa Clara n'ensenyen, per sa reixa.»
    - si:
        missio: q5
        estat: 0
      fa:
        - inicia: q5
      diu: «Ai, que me diuen que ja saps escriure! Me faries una carta per mon fill Pere? Digues-li
        que sa mare està bé, que enyor, i que torni per Sant Joan. Comença com cal, 'Molt amat
        fill', i acaba amb es lloc i sa data, que així ho fan es notaris.» ([[escriu carta]] —
        necessites ploma, tinter i paper)
    - si:
        - missio: q5
          estat: 1
        - te: carta
      diu: «Ja la tens? Dona-me-la!» ([[dona carta a joana]])
    - si:
        missio: q5
        estat: 1
      diu: «Sa carta, {g:fill|filla}, sa carta...» ([[escriu carta]])
    - altrament:
        - "«Sa nit de Nadal, a La Seu, canta sa Sibil·la. Jo la sé de memòria: Al jorn del
          Judici, parrà qui haurà fet servici...»"
        - «Sa mar dona i sa mar pren. Per això li cantam.»
  temes:
    sibil·la:
      text: «Sa nit de Nadal, un infant vestit de sibil·la, amb una espasa a ses mans, canta es
        senyals del Judici. Al jorn del Judici, parrà qui haurà fet servici... Es sap des de
        temps de mon besavi i de molt abans.»
      paraula: sibilla
      natura: historica
      font:
        - "Gran Enciclopèdia Catalana, «Cant de la Sibil·la»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cant-de-la-sibilla"
        - "Fundació Mallorca Turisme, «The Song of the Sibyl»: https://fundaciomallorcaturisme.net/en/what-to-do/art-and-culture/the-song-of-the-sibyl/"
        - "Baucells, Revista Catalana de Teologia: https://raco.cat/index.php/RevistaTeologia/article/download/66193/99596"
    pere:
      text: «Mon Pere és remer a una galera. Té vint anys, i és es meu darrer fill. Son pare també era
        de sa mar.»
    madò:
      text: «Madò, me diuen, perquè som vella i som de poble. Ses senyores són 'sa senyora', jo som
        'madò'.»
      paraula: mado
  rep:
    carta:
      - treu: carta
      - diu: "{pnj:joana} agafa la carta amb les dues mans, com si fos pa beneit. No la sap llegir, però
          te la fa llegir dues vegades en veu alta, i plora una mica. «Déu t'ho pac. Ara te'n
          diré una que no se pot escriure: sa de sa Sibil·la. Sa nit de Nadal, ves a La Seu.»"
      - apren: sibilla
      - completa: q5
      - saber: 120

- id: margalida
  nom: Na Margalida
  retrat: retrat-margalida-cos
  cos_sencer: true
  expressions:
    content: retrat-margalida-cos-content
    contrariat: retrat-margalida-cos-contrariat
  alies:
    - margalida
    - pagesa
  descripcio: Una pagesa jove, filla d'una possessió del pla. Glosa mentre cull cols i no perd mai
    una rima.
  # PROPOSTA (F3b): escolta les obres que el jugador li torna a contar (ordre «conta»).
  escolta: true
  natura: versemblant
  dialeg:
    - si:
        missio: q3
        estat: 0
      fa:
        - inicia: q3
        - apren: glosa
      diu:
        - "Deixa la panera i et mira amb els ulls rient. Llavors gloseja:"
        - vers: >-
            Infant que véns de Ciutat

            i encara no saps glosar,

            escolta bé sa pagesa

            que t'ensenyarà a rimar.
        - «Ara tu. Quatre versos de set síl·labes, comptant fins a s'última síl·laba forta, i
          que rimin es segon i es quart. Tu respon-me i ja veurem.» ([[escriu glosa]])
    - si:
        missio: q3
        estat: 1
      diu: «Esper sa teva glosa! Set síl·labes, i rima es segon amb es quart.» ([[escriu glosa]])
    # PROPOSTA (F3b): desafiament de gloses (talent glo4). VERIFICAR (filòlegs): la quarteta.
    - si:
        - talent: glo4
        - missio: q3
          estat: 2
        - missio: qd1
          estat: 0
      fa:
        - inicia: qd1
      diu:
        - "Deixa la panera i et mira de reüll. «Me diuen que ara ets {g:glosador|glosadora} de fama. Idò vejam:»"
        - vers: |-
            Ara veurem, {g:glosador|glosadora},
            si tens sa llengua ben llesta:
            jo t'he cantat sa primera,
            ara respon-me sa resta.
        - "«Sa rima te la don jo: es segon i es quart han de rimar amb sa meva darrera. I no me deixis cap vers
          coix, que això no val!» ([[escriu glosa]])"
    # PROPOSTA (F3b)
    - si:
        missio: qd1
        estat: 1
      diu: «Encara esper sa resposta! Es segon i es quart, amb sa rima de “resta”.» ([[escriu glosa]])
    - altrament:
        - "«Sa glosa és com s'aigua de sa sínia: si l'aturas, s'estanca.»"
        - «Torna quan vulguis, que glosarem tu i jo.»
  temes:
    glosa:
      text: "«Sa glosa mallorquina té quatre versos de set. Compta fins a s'última síl·laba forta:
        'Ciu-tat' és aguda, 'pa-ge-sa' és plana, i de plana no compta s'última. Quan dues vocals
        se toquen entre paraules, se poden ajuntar: això és sa sinalefa.»"
    possessió:
      text: «Jo som de sa possessió de Son... bé, de per aquí. Mon pare hi és missatge major.»
      paraula: missatge
    horabaixa:
      text: "«Ses horabaixes d'hivern són curtes: sa llum se'n va abans que sa feina.»"
      paraula: horabaixa

- id: antoni
  nom: Fra Antoni
  retrat: retrat-antoni-neutre
  alies:
    - antoni
    - monjo
    - fra
  descripcio: Monjo copista de La Real. Té la paciència d'una pedra i la mirada d'un falcó.
  natura: versemblant
  dialeg:
    - si:
        missio: q4
        estat_menor: 2
      diu: "«Vols aprendre de lletra? Aquí només entren novicis. Ves a Santa Clara, a Ciutat: Sor
        Caterina ensenya infants per la reixa del locutori, i té més paciència que jo.»"
    - altrament:
        # PROPOSTA (F4.1): abans deia la mateixa frase que Sor Caterina.
        - "«Copiar no és repetir: cada lletra et demana que hi tornis a pensar.»"
        - «A Miramar, fa uns anys, hi van fer llibres amb lletres de plom. Llibres sense mans.
          No sé si me n'he d'alegrar.»
        # PROPOSTA (F4.1): «el pensament» (els clergues cultes no salen).
        - "«Ja saps de lletra? Doncs ara aprèn a callar quan escrius: el pensament necessita
          silenci.»"
  temes:
    llull:
      text: «Mestre Ramon Llull, ciutadà d'aquesta illa. Escriví en llatí, en àrab i en la nostra
        llengua, perquè volia convèncer tothom. Va fer novel·les, poesia, filosofia... i un Art
        per trobar la veritat.»
      natura: historica
      font: "Viquipèdia, «Ramon Llull»: https://ca.wikipedia.org/wiki/Ramon_Llull"
    lletres:
      text: «Vint-i-tantes lletres, i amb elles pots escriure tot el que existeix i tot el que no. És
        un miracle petit.»
    impremta:
      text: «A Miramar, devers Valldemossa, uns homes muntaren una premsa fa tretze anys i hi
        imprimiren llibres. Ara ja no hi és. Però vendran més premses, i el món canviarà.»
      natura: historica
      font:
        - "ISTC (impremta de Miramar, 1485-1489): https://data.cerl.org/istc/ig00209000"
        - "Recerques 85: https://raco.cat/index.php/Recerques/article/download/433698/527900/638928"

- id: caterina
  nom: Sor Caterina
  retrat: retrat-caterina-neutre
  alies:
    - caterina
    - monja
    - sor
  descripcio: Monja clarissa, mestra de novícies. Parla a poc a poc, i quan corregeix una lletra
    no aixeca mai la veu.
  natura: versemblant
  dialeg:
    - si:
        missio: q4
        estat: 0
      fa:
        - inicia: q4
      diu:
        - "«Vols aprendre de lletra? Bé. Primer s'aprèn a mirar, després a copiar, i a la fi a
          escriure.» Per la reixa, t'allarga una tauleta de cera i et dicta, a poc a poc, el
          començament d'un llibre de mestre Ramon Llull:"
        - conte: "{copia:q4}"
        - «Copia-ho tal com és, lletra per lletra. Qui copia no corregeix l'autor.» ([[copia]])
    - si:
        missio: q4
        estat: 1
      diu: «La cera no espera. Copia.» ([[copia]])
    - altrament:
        - «Mestre Ramon escrivia en la llengua del poble perquè tothom l'entengués. No ho
          oblidis.»
        - «Un llibre copiat és una vida salvada del foc.»
        - «Aquí dins també copiam llibres. Les mans de dona escriuen tan bé com les d'home,
          encara que ningú no ho digui.»
  temes:
    clara:
      # PROPOSTA (F4.1b): l'abadessa Caterina i la llicència del papa són documentades (1256).
      text: «Aquesta casa la fundaren clarisses vengudes de Tarragona, en temps del rei en Jaume. Qui
        demanà la llicència al papa fou una abadessa que nomia Caterina, com jo. De llavors ençà, la
        casa no ha parat de pregar ni de copiar.»
      natura: historica
      font: "Viquipèdia, «Convent de Santa Clara (Palma)»: https://ca.wikipedia.org/wiki/Convent_de_Santa_Clara_(Palma)"
    lletres:
      text: «Vint-i-tantes lletres, i amb elles pots escriure tot el que existeix i tot el que no. És
        un miracle petit.»
    llull:
      text: «Mestre Ramon Llull, ciutadà d'aquesta illa. Escriví en llatí, en àrab i en la nostra
        llengua, perquè volia convèncer tothom.»
      natura: historica
      font: "Viquipèdia, «Ramon Llull»: https://ca.wikipedia.org/wiki/Ramon_Llull"

- id: guillem
  nom: En Guillem
  retrat: retrat-guillem-neutre
  alies:
    - guillem
    - aprenent
  descripcio: "Aprenent del notari: sap de lletra i ho fa saber. Té els dits negres de tinta i un
    somriure de desafiament."
  natura: versemblant
  dialeg:
    # PROPOSTA (F4.1): primera frase, quan el jugador ja sap de lletra. La resta és com la de la regla següent.
    - si:
        - missio: qt
          estat: 0
        - missio: q4
          estat: 2
      fa:
        - inicia: qt
        - apren: endevinalla
      diu:
        - "«Diuen que ja copies lletres a Santa Clara. A veure si també saps pensar. Endevina això, llavors:"
        - vers: >-
            Som blanca i som negra,

            parl i no tenc boca;

            qui no me sap llegir

            de jo no en treu cosa.
        - Què som?» ([[respon ...|respon <paraula>]])
    - si:
        missio: qt
        estat: 0
      fa:
        - inicia: qt
        - apren: endevinalla
      diu:
        - "«Tu? Aprendre de lletra? A veure si endevines això, llavors:"
        - vers: >-
            Som blanca i som negra,

            parl i no tenc boca;

            qui no me sap llegir

            de jo no en treu cosa.
        - Què som?» ([[respon ...|respon <paraula>]])
    - si:
        - missio: qt
          estat: 1
        - estadistica: eng
          minim: 6
      diu: "«Què, ja ho tens? Som blanca i som negra...» (El teu Enginy et diu: pensa en el que fa un
        notari tot el dia.)"
    - si:
        missio: qt
        estat: 1
      diu: «Què, ja ho tens? Som blanca i som negra...»
    - altrament:
        - «Bé, bé. Potser no ets tan {g:beneit|beneita} com pareixies.»
        - «Es notari diu que a l'Estudi General de Ciutat s'hi ensenya lul·lisme. Jo hi aniré,
          un dia.»
  temes:
    estudi:
      text: "«L'Estudi General de Ciutat: el rei Ferran li va donar privilegi fa quinze anys. Hi
        ensenyen arts, teologia i sa doctrina de Llull.»"
      natura: historica
      # Privilegi de Ferran II, Còrdova, 30-08-1483 (docs/canon.md §11).
      font: "Scripta (UV): https://ojs.uv.es/index.php/scripta/article/download/17568/15538"
    notari:
      text: «Es notari escriu ses vendes, es testaments, es casaments... Sense notari, no hi ha res
        que sigui ver.»
      paraula: escriva

- id: guarda
  nom: El guarda
  retrat: retrat-guarda-neutre
  alies:
    - guarda
    - guardes
  descripcio: Un soldat amb gorra de ferro i llança.
  natura: versemblant
  dialeg:
    - si:
        estadistica: cor
        minim: 6
      diu: «Bon dia tengueu. Sí, aquí hi viu es lloctinent general. Avui ha rebut un correu del rei,
        diuen.»
    - fa:
        - apren: allot
      diu: «Fora d'aquí, {g:al·lot|al·lota}. Això és casa del rei.» (Potser amb més Cortesia et
        parlaria d'una altra manera.)

- id: guaita
  nom: El guaita
  retrat: retrat-guaita-neutre
  alies:
    - guaita
    - soldat
  descripcio: Un soldat vell que vigila la mar des de la murada del castell.
  natura: versemblant
  dialeg:
    - fa:
        - apren: llebeig
      diu: "«Des d'aquí veig venir es vaixells abans que ningú. I es vents: tramuntana del nord,
        gregal, llevant, xaloc, migjorn, llebeig, ponent i mestral. Qui sap es vents sap sa
        mar.»"
  temes:
    vents:
      text: «Tramuntana, gregal, llevant, xaloc, migjorn, llebeig, ponent, mestral. Aprèn-te-los, que
        són sa rosa des vents.»
      paraula: llebeig

- id: canonge
  nom: Un canonge
  retrat: retrat-canonge-neutre
  alies:
    - canonge
    - escola
    - capella
  descripcio: Un canonge de La Seu, amb sobrepellís blanc i cara de cansament.
  natura: versemblant
  dialeg:
    - si:
        missio: q6
        estat: 1
    - diu: «Silenci, infant, que és casa de Déu. Torna per matines de Nadal.»
  temes:
    sibil·la:
      # PROPOSTA (F4.1): article literari (els clergues cultes no salen).
      # PROPOSTA (F4.1b): a La Seu, la primera notícia és del 1360–1363: menys d'un segle i mig.
      text: «El Cant de la Sibil·la? Fa més de cent anys que el cantam, a matines de Nadal. Profetitza la fi
        del món i l'arribada del Senyor.»
      paraula: sibilla
      natura: historica
      font:
        - "Gran Enciclopèdia Catalana, «Cant de la Sibil·la»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cant-de-la-sibilla"
        - "Fundació Mallorca Turisme, «The Song of the Sibyl»: https://fundaciomallorcaturisme.net/en/what-to-do/art-and-culture/the-song-of-the-sibyl/"
        - "Baucells, Revista Catalana de Teologia: https://raco.cat/index.php/RevistaTeologia/article/download/66193/99596"

`,s=`# Llocs del pròleg (sales).
# natura: classificació PROPOSTA per Claude, pendent de revisió. Les entrades historica duen «font».
#
# sortides: n, s, e, o, amunt, avall, dins, fora → id de sala. L'ordre és el de la pantalla.
# porta_muralla: la sortida que es tanca de nit (de Completes a Prima).
# detalls: «examina <clau>». mirada = Mirada mínima per veure'l; paraula i saber es donen la primera vegada.
# descripcio_nit: substitueix la descripció de nit.
# ven: articles que es poden comprar aquí («compra <mot>»).
# entrada: efectes en entrar-hi si es compleix la condició (atura el camí).
# llegit: el mateix detall quan el personatge ja sap de lletra i en pot llegir les paraules.
# escena: imatge de imatges/manifest.yaml (sense extensió). Sense escena, el joc mostra un retall del mapa.
# mapa: posició al mapa de Ciutat (imatges/brut/mapa-ciutat.jpg, 1344 × 756).
# interior: lloc sota sostre (de nit no hi surt la frase dels carrers foscos).
# destacada: el nom sempre visible al mapa. interior_de: es marca al mapa com la sala indicada.

- id: ca_nostra
  nom: Ca vostra
  zona: ciutat
  interior: true
  natura: versemblant
  descripcio: "Una casa estreta d'un carreró de la parròquia de Sant Miquel. A la planta baixa hi
    ha l'obrador: {origen.obrador}. Amunt, la cambra on dormiu tots. Pel portal entren l'olor de
    fum i les veus del carrer. {origen.pare}"
  pnj:
    - mare
  sortides:
    n: porta_pintada
    s: farga
    e: taller
  detalls:
    foc:
      text: El foc crema baix. Damunt la cendra, una olla de llegums fa xup-xup. Un moix gris
        dormisqueja a la vora.
      paraula: moix
    obrador:
      text: Les eines de la família, gastades de tant d'ús. Totes tenen nom, i sa mare te'n sap dir la
        història de cadascuna.
    finestra:
      text: Per la finestra veus el campanar de Sant Miquel i, més enllà, una gavina que ve de la mar.
        Comences a pensar en paraules per dir el color del cel del dematí.
      mirada: 5
      paraula: dema
      saber: 10
  escena: escena-barri-artesans
  mapa:
    - 760
    - 318
  destacada: true

- id: taller
  nom: Taller d'en Tomeu
  zona: ciutat
  interior: true
  natura: versemblant
  descripcio: Un obrador fosc que fa olor de pi i d'ullastre. Encenalls pel terra, un banc de
    fuster ple de marques, una garlopa i serres penjades a la paret. Les horabaixes, els veïns
    s'hi aturen a escoltar en Tomeu, que conta les rondalles del seu padrí com ningú del barri.
  pnj:
    - llorenc
  sortides:
    o: ca_nostra
  detalls:
    banc:
      text: El banc té escrites amb ganivet les inicials de tres generacions de fusters.
    encenalls:
      text: Encenalls rinxolats com cabells. En Tomeu diu que són «es cabells de sa fusta».
    caixa:
      # PROPOSTA (F4.1b): abans de saber de lletra, el jugador ja hi llegia «AVE MARIA».
      text: "Una caixa de núvia mig acabada. A la tapa, en Tomeu hi ha tallat lletres que no sap
        llegir: les ha copiades d'un retaule. Tu tampoc no les saps llegir, però les has vistes moltes
        vegades a l'església."
      # PROPOSTA (F4.1): «en Tomeu» en lloc d'«el mestre».
      llegit: "Una caixa de núvia mig acabada. A la tapa, en Tomeu hi ha tallat lletres que no sap
        llegir: les ha copiades d'un retaule. Hi dius «AVE MARIA» en veu baixa, i en Tomeu et
        mira sorprès."
      mirada: 6
      saber: 15
  escena: escena-barri-artesans
  mapa:
    - 832
    - 322

- id: farga
  nom: Carrer de la Farga
  zona: ciutat
  natura: versemblant
  descripcio: El carrer ressona de cops de martell. A la farga de mestre Jordi, la fornal crema i
    la manxa bufa com un bou cansat. En Miquel, l'aprenent, bat una peça damunt l'enclusa, amb
    el davantal de cuiro cremat de guspires.
  pnj:
    - miquel
  sortides:
    n: ca_nostra
    s: mercat
  detalls:
    enclusa:
      text: Una enclusa de ferro negre, polida per anys de cops.
      paraula: enclusa
    fornal:
      text: El carbó roent de la fornal. Hi fa tanta calor que les galtes et cremen.
      paraula: fornal
    ferradures:
      text: "Penjades al portal hi ha ferradures de mides diferents. Una du una creu gravada: per a la
        mula d'un canonge, endevines."
      mirada: 5
      saber: 10
  escena: escena-barri-artesans
  mapa:
    - 730
    - 355

- id: mercat
  # VERIFICAR: preu de la coca (un diner) el 1498.
  nom: Plaça del Mercat
  zona: ciutat
  natura: versemblant
  descripcio: Parades de verdura, peix salat, figues seques, oli i roba. La cridòria és un mar de
    veus. N'Aina, la sastressa, té la taula davall una vela; la fornera ven coques calentes.
  descripcio_nit: La plaça és buida. Només queden les taules de les parades i qualque ca que
    remena les deixalles.
  pnj:
    - francina
    - fornera
  sortides:
    n: farga
    s: seu
    o: barri
  detalls:
    parades:
      # PROPOSTA (F4.1b): l'espicier. El 1498, els espiciers de l'illa pagaven llicència per rifar torrons (cànon §11).
      text: Cebes, cols, naps, taronges agres, gerres d'oli i, a una taula, teles de Flandes que ningú
        del barri no es pot permetre. Un espicier rifa torrons entre els qui passen.
    gent:
      text: Si pares l'orella, sents parlar genovès, castellà, àrab i el català de les viles de fora.
        Hi ha mercaders, menestrals, pagesos i també captius, que treballen per als seus amos.
        Ciutat és un port, i tots els ports són mescla.
      mirada: 6
      saber: 15
    # PROPOSTA (F4.1b): detall nou. La crida és documentada; el vell que la recorda és inventat.
    crida:
      text: "Un vell encara parla de la crida del setembre: cinc trompetes, i un home que llegia la pau
        entre els nostres reis i el rei de França. «I la llegí en castellà! Aquí, això no s'havia sentit
        mai.»"
      natura: historica
      font: "Campaner, Cronicon Mayoricense, p. 196 (14 de setembre de 1498), reproduït a: https://cronicodemallorca.cat/h1498/"
      saber: 10
  ven:
    - mots:
        - coca
      preu: 1
      nomes_de_dia: true
      fora_de_lloc: Aquí no ven ningú coques.
      sense_diners: No tens diners.
      fa:
        - dona: coca
  escena: escena-mercat-dia
  escena_nit: escena-mercat-nit
  figures:
    francina: { x: 44, y: 84, alt: 30 }
  mapa:
    - 805
    - 388
  destacada: true

- id: seu
  nom: Davant La Seu
  zona: ciutat
  natura: historica
  font:
    - "Viquipèdia, «Catedral de Mallorca»: https://ca.wikipedia.org/wiki/Catedral_de_Mallorca"
    - "Gran Enciclopèdia Catalana, «Guillem Sagrera»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/guillem-sagrera"
  # PROPOSTA (F4.1b): «al voltant» en lloc d'«als peus de la façana» (el portal major es bastí a partir del 1592).
  descripcio: "La Seu s'aixeca damunt la murada de la mar, tan alta que sembla que estiri el cel.
    Al voltant encara hi treballen picapedrers: les obres fa més de dos-cents anys
    que duren. Al costat de la mar s'obre el Portal del Mirador, ple d'escultures. Pots entrar a
    dins."
  sortides:
    n: mercat
    o: almudaina
    e: santa_clara
    dins: seu_int
  detalls:
    portal:
      text: Al Portal del Mirador hi ha sants de pedra que semblen a punt de parlar. Un picapedrer et
        diu que les figures de Sant Pere i Sant Pau les va fer mestre Guillem Sagrera, el mateix
        que va bastir La Llotja.
      # PROPOSTA (natura).
      natura: historica
      font:
        - "Gran Enciclopèdia Catalana, «Guillem Sagrera»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/guillem-sagrera"
        - "Viquipèdia, «Guillem Sagrera»: https://ca.wikipedia.org/wiki/Guillem_Sagrera"
      mirada: 6
      saber: 15
    bastides:
      # PROPOSTA (F4.1b): el portal nou (avui, Portal de l'Almoina). La grua de roda és versemblant, no documentada en aquesta obra.
      text: Uns picapedrers pugen pedres amb una grua de fusta moguda per una roda. Des del juliol
        caven els fonaments d'un portal nou, a la banda de tramuntana. El mestre també es diu
        Sagrera, com el que va fer La Llotja. Les obres no s'acaben mai.
      natura: historica
      font: "Dameto, Mut i Alemany, Historia general del Reino de Mallorca, II, p. 937, reproduït a: https://cronicodemallorca.cat/h1498/"
    mar:
      text: Davall la murada, la badia brilla. Hi ha galeres ancorades i llaüts que tornen de pescar.
  escena: escena-la-seu
  mapa:
    - 975
    - 470
  destacada: true

- id: seu_int
  nom: Dins La Seu
  zona: ciutat
  interior: true
  natura: historica
  font:
    - "Viquipèdia, «Catedral de Mallorca»: https://ca.wikipedia.org/wiki/Catedral_de_Mallorca"
    - "Gran Enciclopèdia Catalana, «Cant de la Sibil·la»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cant-de-la-sibilla"
    - "Fundació Mallorca Turisme, «The Song of the Sibyl»: https://fundaciomallorcaturisme.net/en/what-to-do/art-and-culture/the-song-of-the-sibyl/"
    - "Baucells, Revista Catalana de Teologia: https://raco.cat/index.php/RevistaTeologia/article/download/66193/99596"
  # PROPOSTA (F4.1b): la nau encara no era acabada (la darrera volta es va tancar el 1587).
  descripcio: Una nau altíssima, amb columnes primes com palmeres de pedra. Cap a ponent encara no és
    acabada, i de vegades hi sents els picapedrers. Al cor, els canonges canten; al costat d'una
    trona, un escolà prepara ciris. Tot fa olor de cera i d'encens.
  pnj:
    - canonge
  sortides:
    fora: seu
  detalls:
    roseto:
      # PROPOSTA (F4.1b): la rosassa, bastida el 1370, no va tenir vidres fins al 1599.
      text: La gran rosassa de llevant és una flor de pedra. Encara no té vidres de colors, i el sol
        del dematí en dibuixa les fulles a terra.
      natura: historica
      font: "Viquipèdia, «Catedral de Mallorca»: https://ca.wikipedia.org/wiki/Catedral_de_Mallorca"
    # PROPOSTA (F4.1b): detall nou.
    orgue:
      text: L'orgue és nou. Els mestres l'acabaren per Reis de l'any passat, i encara hi ha gent que ve
        només per sentir-lo.
      natura: historica
      font: "Dameto, Mut i Alemany, Historia general del Reino de Mallorca, II, p. 937, reproduït a: https://cronicodemallorca.cat/h1498/"
    trona:
      text: La trona de fusta. Diuen que la nit de Nadal hi puja un infant a cantar la Sibil·la.
    columnes:
      text: "Comptes les columnes i et perds. Penses que una església és com un vers: pedres comptades
        perquè res no caigui."
      mirada: 5
      saber: 10
  entrada:
    si:
      missio: q6
      estat: 1
    fa:
      - neteja_imatges: true
      - bloc_sala:
          nom: Dins La Seu — Matines de Nadal
          descripcio: La nau és plena de gent i de fred. Hi ha la teva família, en Tomeu el fuster,
            N'Aina, en Miquel amb la cara neta per una vegada, Madò Joana amb un mocador nou.
            Fins i tot en Guillem, que fa veure que no et veu. Sor Caterina no hi és, perquè les
            clarisses viuen en clausura, però t'ha promès que resaria per tu. Els ciris fan
            tremolar les ombres a les columnes.
      - diu:
          - "Llavors, de la foscor, surt un infant vestit amb una túnica i amb una espasa nua a
            les mans. Puja a la trona. Silenci. I canta, amb una veu que sembla venir de molt
            lluny:"
          # PROPOSTA (F4.1b): les dues cobles. Versió mallorquina més antiga amb música (cantoral del convent de la
          # Concepció, s. XV), transcrita a https://es.wikipedia.org/wiki/Canto_de_la_Sibila. Grafia adaptada.
          # VERIFICAR (filòlegs): «que mai no fo» (ms. «quant may non fo») i «tremirà» (la transcripció diu «terminarà»).
          - vers: |-
              Al jorn del Judici
              parrà qui haurà fet servici.
          - vers: |-
              Un rei vendrà perpetual
              del cel, que mai no fo aital;
              en carn vendrà certanament
              per far del segle jutjament.
          - vers: |-
              Ans del Judici, tot anant,
              apparrà un senyal molt gran:
              la terra gitarà suor
              e tremirà de gran pavor.
      - narra: Escoltes cada síl·laba. Comptes, sense voler, els accents. Entens que aquelles paraules
          han passat de boca en boca durant segles, com les rondalles d'en Tomeu, com les gloses
          de Na Margalida. I que ara també passen per tu.
      # PROPOSTA (F4.1b): el canvi d'any per Nadal (estil de la Nativitat). El dia i l'hora avancen fins a passada mitjanit.
      - dia_minim: 25
      - minut: 60
      - narra: Quan l'ofici s'acaba, ja és el dia de Nadal, i amb el Nadal comença l'any. A partir d'avui, els
          notaris de Ciutat escriuran MCCCCXCIX.
      - situa: seu_int
      - completa: q6
      - apren: sibilla
      - saber: 150
      - fi_capitol: >-
          **FI DEL PRÒLEG**

          Has fet {obres} obres. Ets {titol}, nivell {nivell}.

          Capítol I (en disseny): *L'Estudi General* — la Festa de l'Estendard, el lul·lisme i
          la primera crònica.

          Pots continuar explorant Ciutat.
  escena: escena-la-seu
  mapa:
    - 975
    - 470
  interior_de: seu

- id: santa_clara
  nom: Convent de Santa Clara
  zona: ciutat
  interior: true
  natura: historica
  # Llicència papal 1256, clarisses instal·lades el 1260; parròquia de Santa Eulàlia (docs/canon.md §11).
  font:
    - "Viquipèdia, «Convent de Santa Clara (Palma)»: https://ca.wikipedia.org/wiki/Convent_de_Santa_Clara_(Palma)"
    - "Palma Virtual, «Santa Clara»: https://palmavirtual.palma.es/-/santa-clara/de/"
    - "Illes Balears: https://illesbalears.travel/en/mallorca/convent-or-monastery-santa-clara"
  # PROPOSTA (F4.1b): «entre La Seu» en lloc d'«entre l'Almudaina», que és a l'altra banda.
  descripcio: "Un carrer estret de la parròquia de Santa Eulàlia, entre La Seu i el barri de
    Calatrava, duu al convent de les clarisses, fundat en temps del rei en Jaume. Les monges
    viuen en clausura: només es pot parlar amb elles al locutori, a través d'una reixa de ferro.
    Pel torn surten dolços i, de vegades, lliçons."
  pnj:
    - caterina
  sortides:
    o: seu
  detalls:
    reixa:
      text: Una reixa de ferro amb punxes. A l'altra banda, la llum d'un ciri i el fregadís d'un
        hàbit.
    torn:
      text: "Un torn de fusta que gira: per aquí entren les almoines i surten els dolços de les
        monges, sense que ningú no es vegi la cara."
      mirada: 5
      saber: 10
    retaule:
      text: Per una porta entreoberta de l'església veus un retaule gran de la Passió, amb or i colors
        vius. No t'atreveixes a mirar-lo gaire estona.
      mirada: 6
      saber: 15
  mapa:
    - 1165
    - 470

- id: almudaina
  nom: Portal de l'Almudaina
  zona: ciutat
  natura: historica
  # VERIFICAR: hi ha notícia de l'apartament del lloctinent general a l'Almudaina des del 1520 (BSAL 73); del 1498 mateix, no
  # se n'ha trobat cap.
  font:
    - "Gran Enciclopèdia Catalana, «castell de l'Almudaina»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/castell-de-lalmudaina"
    - "Butlletí de la Societat Arqueològica Lul·liana 73 (la façana de l'Almoina): https://dialnet.unirioja.es/descarga/articulo/7057156.pdf"
  descripcio: El palau reial de l'Almudaina, antic alcàsser dels sarraïns, guarda la mar al costat
    de La Seu. Hi resideix el lloctinent del rei. Dos guardes vigilen el portal amb llances i
    cara de pocs amics.
  pnj:
    - guarda
  sortides:
    n: barri
    e: seu
  detalls:
    torre:
      text: Damunt una torre hi ha la figura d'un àngel que gira amb el vent. Els mariners el miren
        per saber d'on bufa.
      # PROPOSTA (natura). Àngel penell, obra d'Arnau de Campredon (1310); la torre es diu de l'Àngel des del segle XIV.
      natura: historica
      font:
        - "Gran Enciclopèdia Catalana, «castell de l'Almudaina»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/castell-de-lalmudaina"
        - "Illes Balears, «Palau Reial de l'Almudaina»: https://www.illesbalears.travel/recurs-turistic/ca/mallorca/edifici-singular-palau-reial-de-lalmudaina"
      mirada: 6
      saber: 10
    guardes:
      text: Porten els escuts del rei. Un d'ells té un rosari enrotllat al canell.
  escena: escena-almudaina
  mapa:
    - 770
    - 548
  destacada: true

- id: barri
  nom: Barri Mercantil
  zona: ciutat
  natura: versemblant
  descripcio: "Carrers de cases altes amb portals de pedra i escuts, magatzems i botigues de
    mercaders. A la porta d'una notaria, un al·lot de la teva edat amb els dits tacats de tinta
    fa veure que no et veu: és en Guillem, l'aprenent del notari."
  pnj:
    - guillem
  sortides:
    e: mercat
    o: llotja
    s: almudaina
  detalls:
    notaria:
      text: Dins la notaria, un home vell dicta i un altre escriu. La ploma grinyola damunt el paper.
      paraula: escriva
    magatzem:
      # PROPOSTA (F4.1): el protagonista encara no sap de lletra.
      text: "Sacs de blat de Sicília, bales de llana, gerres d'oli. Un bastaix llegeix una etiqueta en veu
        alta: «Alexandria»."
      # PROPOSTA (F4.1b)
      llegit: "Sacs de blat de Sicília, bales de llana, gerres d'oli. En una etiqueta hi llegeixes un nom:
        «Alexandria». El món és més a prop, quan es pot llegir."
  escena: escena-barri-mercantil
  mapa:
    - 525
    - 445

- id: llotja
  # VERIFICAR: preu del full de paper de Xàtiva (dos diners) el 1498.
  nom: La Llotja
  zona: ciutat
  interior: true
  natura: historica
  # Sagrera hi treballà del 1426 al 1447; l'acabà Guillem Vilasclar el 1452.
  font:
    - "Viquipèdia, «Llotja de Palma»: https://ca.wikipedia.org/wiki/Llotja_de_Palma"
    - "Gran Enciclopèdia Catalana, «Guillem Sagrera»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/guillem-sagrera"
  # PROPOSTA (F4.1b): «obra de», perquè no la va acabar Sagrera.
  descripcio: La llotja dels mercaders, obra de mestre Guillem Sagrera, acabada fa mig segle. Dins, les
    columnes es retorcen com troncs de palmera i obren voltes altíssimes. Mercaders i corredors
    hi tanquen tractes en veu baixa. En Bernat Sureda, mercader, té una taula prop d'un
    finestral.
  pnj:
    - sureda
  sortides:
    e: barri
    s: port
    o: porta_sc
  detalls:
    columnes:
      text: Columnes helicoidals, com cordes de pedra. Fa la impressió que l'edifici respira.
    angel:
      # PROPOSTA (F4.1b): la inscripció és en català, no en llatí.
      text: Sobre el portal, un àngel de pedra amb una filactèria guarda els mercaders. A la filactèria hi
        ha lletres, i tu encara no les saps llegir.
      # PROPOSTA (F4.1b)
      llegit: "Sobre el portal, un àngel de pedra amb una filactèria guarda els mercaders. Ara en pots
        llegir les lletres: «Defenedor de la mercaderia». No és llatí: és la teva llengua, escrita a
        la pedra."
      # PROPOSTA (natura).
      natura: historica
      font:
        - "Gran Enciclopèdia Catalana, «Guillem Sagrera»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/guillem-sagrera"
        - "Viquipèdia, «Llotja de Palma»: https://ca.wikipedia.org/wiki/Llotja_de_Palma"
      mirada: 6
      saber: 15
  ven:
    - mots:
        - paper
        - full
      preu: 2
      fora_de_lloc: El paper es ven a La Llotja.
      sense_diners: No tens prou diners ({preu}).
      fa:
        - paper: 1
        - guany: Compres un full de paper de Xàtiva per 2 diners.
      rebaixa:
        si:
          estadistica: cor
          minim: 6
        preu: 1
        fa:
          - paper: 1
          - guany: Compres un full de paper de Xàtiva per 1 diner. (En Sureda t'ha fet bon preu per la teva
              cortesia.)
  escena: escena-la-llotja
  mapa:
    - 455
    - 500
  destacada: true

- id: port
  nom: El Moll
  zona: ciutat
  natura: versemblant
  descripcio: "Fusta mullada, quitrà, peix i crits. Galeres i naus carreguen llana i oli; els
    llaüts dels pescadors s'amunteguen a la vora. Asseguda damunt un rotlle de cordes, una dona
    gran, vestida de negre, mira la mar: Madò Joana."
  pnj:
    - joana
  sortides:
    n: llotja
  detalls:
    llauts:
      text: Embarcacions de vela llatina, pintades de colors.
      paraula: llaut
    galera:
      # PROPOSTA (F4.1): darrera frase.
      text: Una galera amb rems llarguíssims. Diuen que demà surt cap a Nàpols, i que du cartes.
    torre:
      # PROPOSTA (F4.1b): el foc o el fum no eren documentats; la cadena i el far, sí.
      text: Lluny, a Portopí, hi ha la torre de senyals, i una cadena que tanca el port quan s'acosten
        corsaris. Devora, de nit, encenen el far amb llumets d'oli.
      # PROPOSTA (natura).
      natura: historica
      font:
        - "Gran Enciclopèdia Catalana, «Portopí»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/portopi"
        - "Viquipèdia, «Far de Portopí»: https://ca.wikipedia.org/wiki/Far_de_Portop%C3%AD"
      mirada: 6
      saber: 10
  mapa:
    - 300
    - 595
  destacada: true

- id: porta_sc
  nom: Porta de Santa Caterina
  zona: porta
  natura: historica
  font: "Viquipèdia, «Murades de Palma»: https://ca.wikipedia.org/wiki/Murades_de_Palma"
  descripcio: La porta de ponent de la muralla. Defora, el camí va cap a Portopí, on la torre de
    senyals vigila la mar, i cap al turó de Bellver, cobert de pins.
  sortides:
    e: llotja
    o: cami_bellver
  porta_muralla: o
  detalls:
    muralla:
      text: Pedra de marès menjada per la sal. Els guardes de la porta juguen als daus.
  mapa:
    - 300
    - 425

- id: cami_bellver
  nom: Camí de Bellver
  zona: fora
  natura: versemblant
  descripcio: Un camí de terra que puja entre pins i romaní. Cada revolt deixa veure més mar. Allà
    dalt, rodó com una corona, hi ha el castell.
  sortides:
    e: porta_sc
    amunt: bellver
  detalls:
    pins:
      text: Pins blancs torts pel vent. El terra fa olor de resina.
  mapa:
    - 235
    - 320

- id: bellver
  # Començat cap al 1300 i pràcticament acabat el 1314.
  nom: Castell de Bellver
  zona: fora
  natura: historica
  font: "Gran Enciclopèdia Catalana, «castell de Bellver»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/castell-de-bellver"
  descripcio: Un castell rodó, amb el pati circular i la torre de l'homenatge separada per un
    pont. El va fer bastir el rei Jaume II de Mallorca ara fa gairebé dos segles. Des d'aquí
    veus tota la badia, Ciutat emmurallada i les muntanyes.
  pnj:
    - guaita
  sortides:
    avall: cami_bellver
  detalls:
    torre:
      text: La torre de l'homenatge, unida al castell per un pont de pedra. Diuen que s'hi tanquen
        presos.
    badia:
      text: El vent et pega a la cara des del sud-oest. El guaita et diu que aquest és el llebeig.
      mirada: 5
      paraula: llebeig
      saber: 10
  escena: escena-castell-bellver
  mapa:
    - 160
    - 245
  destacada: true

- id: porta_pintada
  nom: Porta Pintada
  zona: porta
  natura: historica
  font:
    - "Viquipèdia, «Porta Pintada»: https://ca.wikipedia.org/wiki/Porta_Pintada"
    - "Viquipèdia, «Murades de Palma»: https://ca.wikipedia.org/wiki/Murades_de_Palma"
  descripcio: La porta de Santa Margalida, que tothom anomena Porta Pintada. Per aquí, diuen,
    entrà el rei en Jaume quan conquerí Ciutat. Defora hi ha horts i, més enllà, el camí de La
    Real.
  sortides:
    s: ca_nostra
    n: horts
  porta_muralla: n
  detalls:
    porta:
      # PROPOSTA (F4.1b): les fonts parlen de creus vermelles, no d'escuts ni de figures.
      text: A la porta hi ha pintades unes creus vermelles, en record de la Conquesta. D'aquí li ve el
        nom.
      natura: historica
      font: "Viquipèdia, «Porta Pintada»: https://ca.wikipedia.org/wiki/Porta_Pintada"
  mapa:
    - 690
    - 268

- id: horts
  nom: Horts i possessions
  zona: fora
  natura: versemblant
  # Molins fariners de vent a Mallorca des del segle XIV (docs/canon.md §11).
  font:
    - "Última Hora: https://www.ultimahora.es/noticias/local/2020/08/23/1191063/molinos-viento-mallorca-patrimonio-protegido.html"
  descripcio: Horts regats amb sínies, garrovers, oliveres i ametlers nus que floriran pel gener.
    Una mula fa voltes a una sínia amb els ulls tapats; més enllà, un molí de vent mol el blat.
    Una pagesa jove cull cols i canta.
  pnj:
    - margalida
  sortides:
    s: porta_pintada
    n: cami_real
  detalls:
    sinia:
      text: Els catúfols pugen plens d'aigua i la buiden a una pica. La mula no s'atura mai.
      paraula: sinia
    possessio:
      text: Més enllà, les cases d'una possessió amb torre de defensa. Hi veus missatges que tornen
        del camp.
      mirada: 5
      paraula: possessio
      saber: 10
  mapa:
    - 430
    - 250
  destacada: true

- id: cami_real
  nom: Camí de La Real
  zona: fora
  natura: versemblant
  descripcio: Un camí entre parets seques i garrovers. A un encreuament hi ha una creu de terme de
    pedra amb sants esculpits.
  sortides:
    s: horts
    n: la_real
  detalls:
    creu:
      text: La creu de terme, gastada pel vent. Hi ha una Mare de Déu a una cara i un Crist a l'altra.
      paraula: creu
  mapa:
    - 715
    - 225

- id: la_real
  nom: Monestir de La Real
  zona: fora
  natura: historica
  font: "Gran Enciclopèdia Catalana, «la Real»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/la-real"
  descripcio: El monestir cistercenc de Santa Maria de La Real, fundat pels monjos de Poblet poc
    després de la Conquesta. Murs nus, silenci i un claustre amb un pou. Una porta duu a
    l'scriptorium.
  sortides:
    s: cami_real
    dins: scriptori
  detalls:
    claustre:
      text: Un monjo jove escombra el claustre. Et diu, baixet, que segons es conta Ramon Llull hi va
        venir a estudiar després de convertir-se, fa més de dos-cents anys.
      # PROPOSTA (natura). Les estades de Llull al monestir són documentades; que hi vengués just després de convertir-se és tradició.
      natura: versemblant
      font: "Gran Enciclopèdia Catalana, «la Real»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/la-real"
      mirada: 6
      saber: 15
  escena: escena-la-real
  mapa:
    - 770
    - 195
  destacada: true

- id: scriptori
  nom: Scriptorium de La Real
  zona: fora
  interior: true
  natura: versemblant
  descripcio: Pupitres inclinats, pergamins, olor de cera i de tinta. La llum entra d'esbiaix per
    finestres estretes. Fra Antoni, amb la tonsura i les mans tacades, copia un llibre lletra a
    lletra.
  pnj:
    - antoni
  sortides:
    fora: la_real
  detalls:
    pergamins:
      text: Fulls de pergamí ratllats amb punta seca. Les majúscules són vermelles i blaves.
    faristol:
      # PROPOSTA (F4.1): darrera frase.
      text: "Al faristol hi ha un llibre obert en català, no en llatí. Fra Antoni t'hi assenyala un nom:
        «Ramon»."
      # PROPOSTA (F4.1b)
      llegit: "Al faristol hi ha un llibre obert en català, no en llatí. Hi llegeixes un nom, a poc a poc:
        «Ramon»."
      mirada: 5
      saber: 10
  escena: escena-la-real
  mapa:
    - 770
    - 195
  interior_de: la_real

`,c=`# Talents. Es compren amb punts de talent en pujar de nivell, dins una branca oberta (branques.yaml).
# natura: classificació PROPOSTA per Claude, pendent de revisió.
# Rangs I–V per camí (proposta F3b aprovada: docs/propostes/talents-f3b.md). El rang es dedueix de «requereix».
# efectes: qualitat (multiplicador per gènere), qualitat_tipus (per a tota la prosa o tot el vers),
#          saber (multiplicador del saber guanyat), saber_lliure (només obres fora de missió), estadistica (+n),
#          desbloqueja (gènere), rima_assonant_plena (gèneres), cost_vers (Ànim que costa escriure vers),
#          cost (Ànim per gènere), estadistica_alternativa, oral (gèneres que es canten), contar (ordre «conta»),
#          cita_final (obra que es llegeix en acabar el capítol).
# Els rangs IV i V i les missions que obren es descriuen a docs/talents.md.

- id: ron1
  branca: prosa
  cami: Rondaller
  nom: Això era i no era
  nivell: 2
  descripcio: +15% de qualitat a les rondalles.
  efectes:
    qualitat:
      rondalla: 1.15
  natura: versemblant

- id: ron2
  branca: prosa
  cami: Rondaller
  nom: Vetlada vora el foc
  nivell: 3
  requereix: ron1
  descripcio: +1 Memòria.
  efectes:
    estadistica:
      mem: 1
  natura: versemblant

- id: ron3
  branca: prosa
  cami: Rondaller
  nom: Veu del poble
  nivell: 4
  requereix: ron2
  descripcio: Les rondalles donen un 50% més de saber.
  efectes:
    saber:
      rondalla: 1.5
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: ron4
  branca: prosa
  cami: Rondaller
  nom: Es conta que
  nivell: 5
  requereix: ron3
  descripcio: "Desbloqueja el gènere «llegenda»: un fet meravellós que diuen que va passar en un lloc de l'illa."
  efectes:
    desbloqueja: llegenda
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: ron5
  branca: prosa
  cami: Rondaller
  nom: Rondalla que corre
  nivell: 7
  requereix: ron4
  descripcio: Pots tornar a contar les teves rondalles i llegendes bones a la gent del poble, i et donen saber.
  efectes:
    contar:
      generes: [rondalla, llegenda]
      qualitat_minima: 75
  natura: versemblant

- id: lul1
  branca: prosa
  cami: Doctrinal (lul·lià)
  nom: L'exemple
  nivell: 2
  descripcio: "Desbloqueja el gènere «exemple»: narració breu amb moralitat, a la manera de Llull."
  efectes:
    desbloqueja: exemple
  natura: versemblant

- id: lul2
  branca: prosa
  cami: Doctrinal (lul·lià)
  nom: Art breu
  nivell: 3
  requereix: lul1
  descripcio: +1 Enginy.
  efectes:
    estadistica:
      eng: 1
  natura: versemblant

- id: lul3
  branca: prosa
  cami: Doctrinal (lul·lià)
  nom: Arbre de ciència
  nivell: 4
  requereix: lul2
  descripcio: +15% de qualitat a tota la prosa.
  efectes:
    qualitat_tipus:
      prosa: 1.15
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: lul4
  branca: prosa
  cami: Doctrinal (lul·lià)
  nom: Amic e Amat
  nivell: 5
  requereix: lul3
  descripcio: "Desbloqueja el gènere «verset»: prosa breu de pregunta i resposta, a la manera del Llibre d'Amic e Amat."
  efectes:
    desbloqueja: verset
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: lul5
  branca: prosa
  cami: Doctrinal (lul·lià)
  nom: Art general
  nivell: 7
  requereix: lul4
  descripcio: A tota la prosa, si el teu Enginy és més alt que l'estadística del gènere, compta l'Enginy.
  efectes:
    estadistica_alternativa:
      tipus: prosa
      estadistica: eng
  natura: versemblant

- id: can1
  branca: prosa
  cami: Cancelleria
  nom: Lletra clara
  nivell: 2
  descripcio: +15% de qualitat a les cartes.
  efectes:
    qualitat:
      carta: 1.15
  natura: versemblant

- id: can2
  branca: prosa
  cami: Cancelleria
  nom: Dictat de cancelleria
  nivell: 3
  requereix: can1
  descripcio: +1 Cortesia.
  efectes:
    estadistica:
      cor: 1
  natura: versemblant

- id: can3
  branca: prosa
  cami: Cancelleria
  nom: Crònica
  nivell: 4
  requereix: can2
  # PROPOSTA (F3b)
  descripcio: "Desbloqueja el gènere «crònica»: fets que has vist, amb data, lloc i testimoni."
  efectes:
    desbloqueja: cronica
  natura: versemblant

# PROPOSTA (F3b): nom i descripció. Obre les missions qe1, qe2 i qe3 (pnj.yaml, condició «talent»).
- id: can4
  branca: prosa
  cami: Cancelleria
  nom: Escrivà de plaça
  nivell: 5
  requereix: can3
  descripcio: "Hi ha gent que et demana cartes per encàrrec: et paguen i hi posen el paper."
  efectes: {}
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: can5
  branca: prosa
  cami: Cancelleria
  nom: Cronista
  nivell: 7
  requereix: can4
  descripcio: Les cròniques donen el doble de saber, i en acabar el capítol es llegeix la teva millor crònica.
  efectes:
    saber:
      cronica: 2
    cita_final:
      genere: cronica
      qualitat_minima: 75
  natura: versemblant

- id: glo1
  branca: vers
  cami: Glosador
  nom: Quarteta
  nivell: 2
  descripcio: La rima assonant compta com a plena a les gloses.
  efectes:
    rima_assonant_plena:
      - glosa
  natura: versemblant

- id: glo2
  branca: vers
  cami: Glosador
  nom: Resposta prompta
  nivell: 3
  requereix: glo1
  descripcio: +1 Oïda.
  efectes:
    estadistica:
      oid: 1
  natura: versemblant

- id: glo3
  branca: vers
  cami: Glosador
  nom: Glosador de possessió
  nivell: 4
  requereix: glo2
  descripcio: Les gloses donen un 50% més de saber.
  efectes:
    saber:
      glosa: 1.5
  natura: versemblant

# PROPOSTA (F3b): nom i descripció. Obre la missió qd1 (pnj.yaml, condició «talent»).
- id: glo4
  branca: vers
  cami: Glosador
  nom: Desafiament
  nivell: 5
  requereix: glo3
  descripcio: "Na Margalida et desafia: has de respondre la seva glosa agafant-li la rima."
  efectes: {}
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: glo5
  branca: vers
  cami: Glosador
  nom: Glosador de fama
  nivell: 7
  requereix: glo4
  descripcio: Glosar no et cansa, i les gloses que fas pel teu compte donen el doble de saber.
  efectes:
    cost:
      glosa: 0
    saber_lliure:
      glosa: 2
  natura: versemblant

- id: tro1
  branca: vers
  cami: Trobador
  nom: Cobla
  nivell: 2
  descripcio: "Desbloqueja la «cobla»: vuit versos de vuit síl·labes amb rimes encadenades."
  efectes:
    desbloqueja: cobla
  natura: versemblant

- id: tro2
  branca: vers
  cami: Trobador
  nom: Amor de lluny
  nivell: 3
  requereix: tro1
  descripcio: +1 Mirada.
  efectes:
    estadistica:
      mir: 1
  natura: versemblant

- id: tro3
  branca: vers
  cami: Trobador
  nom: Gai Saber
  nivell: 4
  requereix: tro2
  descripcio: +15% de qualitat a tot el vers.
  efectes:
    qualitat_tipus:
      vers: 1.15
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: tro4
  branca: vers
  cami: Trobador
  nom: Estramps
  nivell: 5
  requereix: tro3
  descripcio: "Desbloqueja els «estramps»: versos de deu síl·labes que no rimen."
  efectes:
    desbloqueja: estramps
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: tro5
  branca: vers
  cami: Trobador
  nom: Mirada de trobador
  nivell: 7
  requereix: tro4
  descripcio: A tot el vers, si la teva Mirada és més alta que l'estadística del gènere, compta la Mirada.
  efectes:
    estadistica_alternativa:
      tipus: vers
      estadistica: mir
  natura: versemblant

- id: dev1
  branca: vers
  cami: Devot
  nom: Goigs
  nivell: 2
  descripcio: "Desbloqueja els «goigs»: quarteta devota."
  efectes:
    desbloqueja: goig
  natura: versemblant

- id: dev2
  branca: vers
  cami: Devot
  nom: Veu de matines
  nivell: 3
  requereix: dev1
  descripcio: Escriure vers costa 1 d'Ànim menys.
  efectes:
    cost_vers: 2
  natura: versemblant

- id: dev3
  branca: vers
  cami: Devot
  nom: Cobles de Passió
  nivell: 4
  requereix: dev2
  descripcio: Els goigs donen el doble de saber.
  efectes:
    saber:
      goig: 2
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: dev4
  branca: vers
  cami: Devot
  nom: Plany
  nivell: 5
  requereix: dev3
  descripcio: "Desbloqueja el «plany»: vers de dol devot, en apariats de vuit síl·labes."
  efectes:
    desbloqueja: plany
  natura: versemblant

# PROPOSTA (F3b): nom i descripció.
- id: dev5
  branca: vers
  cami: Devot
  nom: Goigs cantats
  nivell: 7
  requereix: dev4
  descripcio: "Els goigs i els planys es canten: ja no et calen ploma, tinter ni paper."
  efectes:
    oral: [goig, plany]
  natura: versemblant

`,l=`# Quadern de paraules. «text» és la forma que es mostra (i les formes separades per / compten com a usades en escriure).
# natura: classificació PROPOSTA per Claude, pendent de revisió.

- id: allot
  text: al·lot / al·lota
  definicio: Noi, noia; també fill o filla. Mot general a Mallorca.
  natura: historica
  font: "DCVB, s.v. «al·lot»: https://dcvb.iec.cat/results.asp?Word=al%B7lot"

- id: mado
  text: madò
  definicio: Tractament de respecte per a una dona casada o gran de condició popular (de «madona»).
  natura: historica
  font: "DCVB, s.v. «madò»: https://dcvb.iec.cat/results.asp?Word=mad%F2"

- id: dema
  text: dematí
  definicio: Les primeres hores del dia, el matí.
  natura: historica
  font: "DCVB, s.v. «dematí»: https://dcvb.iec.cat/results.asp?Word=demat%ED"

- id: horabaixa
  text: horabaixa
  definicio: La tarda, sobretot quan el sol ja baixa.
  natura: historica
  font: "DCVB, s.v. «horabaixa»: https://dcvb.iec.cat/results.asp?Word=horabaixa"

- id: moix
  text: moix
  definicio: Gat.
  natura: historica
  font: "DCVB, s.v. «moix»: https://dcvb.iec.cat/results.asp?Word=moix"

- id: paraire
  text: paraire
  definicio: Artesà que prepara i adoba la llana abans i després de teixir-la. Ofici clau de la
    Ciutat medieval.
  natura: historica
  font: "DCVB, s.v. «paraire»: https://dcvb.iec.cat/results.asp?Word=paraire"

- id: possessio
  text: possessió
  definicio: Finca rural gran, amb cases, terres i missatges.
  natura: historica
  font: "DCVB, s.v. «possessió»: https://dcvb.iec.cat/results.asp?Word=possessi%F3"

- id: missatge
  text: missatge
  definicio: A Mallorca, treballador assalariat d'una possessió (no «missatge» com a recado).
  natura: historica
  font: "DCVB, s.v. «missatge»: https://dcvb.iec.cat/results.asp?Word=missatge"

- id: enclusa
  text: enclusa
  definicio: Bloc de ferro on el ferrer bat el metall calent.
  natura: historica
  font: "DCVB, s.v. «enclusa»: https://dcvb.iec.cat/results.asp?Word=enclusa"

- id: fornal
  text: fornal
  definicio: Fogar de la farga, on s'escalfa el ferro.
  natura: historica
  font: "DCVB, s.v. «fornal»: https://dcvb.iec.cat/results.asp?Word=fornal"

- id: rondalla
  text: rondalla
  definicio: Narració popular de transmissió oral, de meravelles, de por o d'enginy.
  natura: historica
  font: "DCVB, s.v. «rondalla»: https://dcvb.iec.cat/results.asp?Word=rondalla"

- id: fameliar
  text: fameliar
  # PROPOSTA (F4.1b): abans, «folklore mallorquí». Els fameliars són sobretot d'Eivissa i Formentera; a Mallorca, l'ésser que
  # demana feina és el dimoni boiet. El mot «familiar» amb aquest sentit surt a Sóller el 1735 (DCVB).
  definicio: "Esperit servidor del folklore de les illes, sobretot d'Eivissa: fa qualsevol feina, però no
    s'atura mai de demanar-ne més. A Mallorca, els qui demanen feina són els dimonis boiets."
  natura: fantastica
  font:
    - "DCVB, s.v. «familiar»: https://dcvb.iec.cat/results.asp?Word=familiar"
    - "Viquipèdia, «Fameliar»: https://ca.wikipedia.org/wiki/Fameliar"
    - "Tradicionari, «Les llegendes en el folklore»: https://www.enciclopedia.cat/tradicionari/les-llegendes-en-el-folklore"

- id: glosa
  text: glosa
  definicio: Composició popular improvisada; a Mallorca, sovint una quarteta de set síl·labes que
    rima el 2n i el 4t vers.
  natura: historica
  font: "DCVB, s.v. «glosa»: https://dcvb.iec.cat/results.asp?Word=glosa"

- id: sinia
  text: sínia
  definicio: Roda per treure aigua d'un pou, moguda per un animal.
  natura: historica
  font: "DCVB, s.v. «sènia»: https://dcvb.iec.cat/results.asp?Word=s%E8nia"

- id: comanda
  text: comanda
  definicio: "Contracte mercantil: un inversor confia mercaderia o diners a un mercader que
    viatja, i es parteixen el guany."
  natura: historica
  # El DCVB no recull aquest sentit mercantil; l'Enciclopèdia, sí.
  font: "Gran Enciclopèdia Catalana, «comanda (dret mercantil)»: https://www.enciclopedia.cat/gran-enciclopedia-catalana/comanda-1"

- id: nolit
  text: nòlit
  definicio: Preu del transport de mercaderies per mar.
  natura: historica
  font: "DCVB, s.v. «noli»: https://dcvb.iec.cat/results.asp?Word=noli"

- id: llaut
  text: llaüt
  definicio: Embarcació petita de pesca o de cabotatge, de vela llatina.
  natura: historica
  font: "DCVB, s.v. «llaüt»: https://dcvb.iec.cat/results.asp?Word=lla%FCt"

- id: llebeig
  text: llebeig
  definicio: "Vent del sud-oest. La rosa dels vents: tramuntana, gregal, llevant, xaloc, migjorn,
    llebeig, ponent, mestral."
  natura: historica
  font: "DCVB, s.v. «llebeig»: https://dcvb.iec.cat/results.asp?Word=llebeig"

- id: sibilla
  text: Sibil·la
  definicio: Cant de les matines de Nadal sobre els senyals del Judici, posat en boca de la
    sibil·la Eritrea.
  natura: historica
  font: "DCVB, s.v. «sibil·la»: https://dcvb.iec.cat/results.asp?Word=sibil%B7la"

- id: endevinalla
  text: endevinalla
  definicio: Joc de paraules en què s'ha d'endevinar una cosa a partir d'una descripció enganyosa.
  natura: historica
  font: "DCVB, s.v. «endevinalla»: https://dcvb.iec.cat/results.asp?Word=endevinalla"

- id: creu
  text: creu de terme
  definicio: Creu de pedra que marca l'entrada d'una ciutat o vila, o un encreuament de camins.
  natura: historica
  font: "DCVB, s.v. «creu»: https://dcvb.iec.cat/results.asp?Word=creu"

- id: escriva
  text: escrivà
  definicio: Qui té per ofici escriure documents, actes o cartes per encàrrec.
  natura: historica
  font: "DCVB, s.v. «escrivà»: https://dcvb.iec.cat/results.asp?Word=escriv%E0"

`,u=`# Rètols de la interfície (fora del foli): marge, mapa, camp d'ordres.
# Les claus les fa servir src/ui (llista a src/ui/claus.ts); «npm run validar» comprova que hi siguin.
# {variable} es substitueix pel valor que posa la interfície.

# El torrent de sa Riera travessà la ciutat fins al 1613 (cànon §11).
hero_alt: Vista de la Ciutat de Mallorca emmurallada, amb el port, La Seu, l'Almudaina, la Llotja, el torrent de sa Riera, el Castell de Bellver i el monestir de La Real
partida: Partida
marge: Notes al marge
ordre: Ordre
envia: Envia
placeholder_ordre: Escriu una ordre… (ajuda)
placeholder_escriu: Escriu un vers o una línia… («fi» per acabar la prosa)
placeholder_copia: Copia el fragment exactament…

ciutat: Ciutat
compones: Compones…
retrat_de: Retrat de {nom}

mapa: Mapa de Ciutat
mapa_obre: Obre el mapa
mapa_dialeg: Mapa de Ciutat · MCCCCXCVIII
mapa_imatge: Mapa de la Ciutat de Mallorca
mapa_tanca: Tanca
mapa_llocs: Llocs
mapa_ajuda: Clica un lloc per anar-hi pel camí més curt. En cursiva, els llocs que encara no has visitat.
ordre_anar: vés a {lloc}

personatge: Personatge
crea_personatge: Crea el teu personatge al foli.
lloc: Lloc
nivell: nivell {nivell}
saber: Saber
anim: Ànim
diners_paper: Diners {diners} · Paper {paper}
paraules: "{n} paraules"
punts: "Punts per gastar: {talent} de talent · {estadistica} d'estadística"

contingut_erroni: "El contingut del joc té errors (npm run validar):"

# Barra del foli: mode de joc, tema i partida.
# PROPOSTA
barra: Opcions del foli
# PROPOSTA
mode_titol: Mode de joc
# PROPOSTA
mode_assistit: Assistit
# PROPOSTA
mode_ordres: Ordres
# PROPOSTA
tema_titol: Tema
# PROPOSTA
tema_clar: Clar
# PROPOSTA
tema_fosc: Fosc
# PROPOSTA
tema_auto: Automàtic
# PROPOSTA
partida_menu: Partida
# PROPOSTA
placeholder_nom: Escriu el teu nom…
# PROPOSTA
placeholder_resposta: Escriu la resposta i envia-la…

# Mode assistit: rúbriques dels grups d'accions al final del foli.
# PROPOSTA
accions: Què pots fer
# PROPOSTA
grup_crea: Tria
# PROPOSTA
grup_composicio: Composició
# PROPOSTA
grup_camins: Camins
# PROPOSTA
grup_parla: Parla amb
# PROPOSTA
grup_examina: Examina
# PROPOSTA
grup_coses: Fes
# PROPOSTA
grup_escriptura: Escriptura
# PROPOSTA
grup_tu: Tu
# PROPOSTA
escriu_tu: Això ho escrius tu, al camp de sota.

# Comptador de síl·labes en directe, sota el camp, mentre s'escriu un vers (F3).
# PROPOSTA
comptador_buit: "Vers {vers} de {de} · {objectiu} síl·labes"
# PROPOSTA
comptador: "Vers {vers} de {de} · {sillabes} de {objectiu} síl·labes"

# Fitxa al marge.
# PROPOSTA
duus: "Duus: {objectes}"
# PROPOSTA
duus_res: "Duus: res"

# Arbre de talents (F3b): diàleg del mode assistit.
# PROPOSTA
talents_dialeg: Arbre de talents
# PROPOSTA
talents_tanca: Tanca
# PROPOSTA
talents_punts: "Punts per gastar: {punts}"
# PROPOSTA
talents_ajuda: Clica un talent per veure què fa i què cal per aprendre'l.
# PROPOSTA
talents_branques: Branques
# PROPOSTA
talent_aria: "{cami}, rang {rang}, {nom}: {estat}"
# PROPOSTA
talent_estat_apres: après
# PROPOSTA
talent_estat_disponible: el pots aprendre
# PROPOSTA
talent_estat_bloquejat: encara no
# PROPOSTA
talents_aprendre: Aprèn-lo

# Escriptori (F4.2): editor de diverses línies del mode assistit.
# PROPOSTA (F4.2)
escriptori: Escriptori
# PROPOSTA (F4.2)
escriptori_vers: "Vers {n}"
# PROPOSTA (F4.2): al marge de cada vers
escriptori_sillabes: "{sillabes}/{objectiu}"
# PROPOSTA (F4.2)
escriptori_rima: rima
# PROPOSTA (F4.2)
escriptori_buit: "Hi van {objectiu} síl·labes, comptant fins a la darrera forta."
# PROPOSTA (F4.2)
escriptori_be: "{sillabes} síl·labes: ben comptat."
# PROPOSTA (F4.2)
escriptori_rima_falta: "Ha de rimar amb el vers {n}."
# PROPOSTA (F4.2)
escriptori_rima_consonant: "Rima amb el vers {n}: consonant."
# PROPOSTA (F4.2)
escriptori_rima_assonant: "Rima amb el vers {n}, però només les vocals (-{final}, -{altre}): assonant."
# PROPOSTA (F4.2)
escriptori_rima_repetida: "Acaba amb el mateix mot que el vers {n}: val menys que una rima."
# PROPOSTA (F4.2)
escriptori_rima_cap: "Encara no rima amb el vers {n}: un fa «-{final}» i l'altre «-{altre}»."
# PROPOSTA (F4.2)
escriptori_obligada: "Ha de rimar amb «-{rima}», la rima que t'han donada."
# PROPOSTA (F4.2)
escriptori_text: El teu text
# PROPOSTA (F4.2)
escriptori_criteris: Què demana
# PROPOSTA (F4.2)
escriptori_hi_es: "(hi és)"
# PROPOSTA (F4.2)
escriptori_no_hi_es: "(encara no hi és)"
# PROPOSTA (F4.2)
escriptori_lliura: Lliura l'obra
# PROPOSTA (F4.2)
escriptori_deixa: Deixa-ho per a més tard
# PROPOSTA (F4.2)
escriptori_esborra: Torna a començar
# PROPOSTA (F4.2)
escriptori_esborra_segur: "Segur? Es perdrà tot"
# PROPOSTA (F4.2)
escriptori_foli: Mira el foli
# PROPOSTA (F4.2)
escriptori_torna: Torna a l'escriptori
# PROPOSTA (F4.2)
rimes_titol: Quadern de rimes
# PROPOSTA (F4.2)
rimes_cerca: Rimes amb…
# PROPOSTA (F4.2)
rimes_de: "Rimes en «-{rima}»"
# PROPOSTA (F4.2)
rimes_consonants: "Consonants:"
# PROPOSTA (F4.2)
rimes_assonants: "Assonants:"
# PROPOSTA (F4.2)
rimes_cap: encara no en tens cap
# PROPOSTA (F4.2)
rimes_buit: S'omple amb les paraules que aprens i amb les que escrius.
`,d=`# Vocabulari de les ordres del jugador. Tot es compara plegat (minúscules, sense accents ni puntuació).

# Direccions: el nom que es mostra i les paraules que les indiquen.
direccions:
  n: { nom: nord, sinonims: [n, nord] }
  s: { nom: sud, sinonims: [s, sud] }
  e: { nom: est, sinonims: [e, est, llevant] }
  o: { nom: oest, sinonims: [o, oest, ponent] }
  amunt: { nom: amunt, sinonims: [amunt, puja] }
  avall: { nom: avall, sinonims: [avall, baixa] }
  dins: { nom: dins, sinonims: [dins, entra] }
  fora: { nom: fora, sinonims: [fora, surt] }

# Verbs: la primera paraula de l'ordre. Les claus les fa servir el motor.
verbs:
  anar: [ves, anar, camina, vas]
  mirar: [mira, m, l, mirar, look]
  examinar: [examina, x, ex, mira, examinar, observa, llegeix]
  parlar: [parla, parlar, saluda, xerra]
  preguntar: [pregunta, demana]
  donar: [dona, dona-li, dona li]
  inventari: [inventari, i, inv]
  fitxa: [fitxa, estat, stats, estadistiques, personatge]
  talents: [talents, talent]
  aprendre: [aprèn, aprendre]
  millorar: [millora]
  paraules: [paraules, vocabulari, quadern]
  escriure: [escriu, escriure, compon]
  # PROPOSTA (F4.2): mentre es compon. Han de ser la línia sencera («corregeix 2», «rimes cor»), perquè un vers no s'hi confongui.
  corregir: [corregeix, corregir]
  # PROPOSTA (F4.2)
  rellegir: [relleg, rellegeix, rellegir]
  # PROPOSTA (F4.2)
  esborrar: [esborra, esborrar]
  # PROPOSTA (F4.2)
  lliurar: [lliura, lliurar, entrega]
  # PROPOSTA (F4.2): quadern de rimes, amb les paraules que el jugador ja té.
  rimes: [rimes, rima, rimari]
  # PROPOSTA (F4.2): les obres en un fitxer de text, per comentar-les a classe.
  exportar: [exporta, exportar]
  copiar: [copia, copiar]
  obres: [obres, escrits]
  llegir: [llegeix]
  respondre: [respon, resposta]
  # PROPOSTA (F3b): tornar a contar una obra pròpia (talent «Rondalla que corre»).
  contar: [conta, contar]
  comprar: [compra]
  menjar: [menja]
  esperar: [espera, esperar]
  dormir: [dorm, dormir, descansa]
  missions: [missions, diari, quests, mision]
  mapa: [mapa]
  hora: [hora, temps]
  ajuda: [ajuda, '?', help]
  agafar: [agafa]
  desar: [desa]
  carregar: [carrega]
  reiniciar: [reinicia]

# «vés a la llotja»: després del verb d'anar, una d'aquestes paraules vol dir «anar fins a un lloc».
anar_preposicions: [a, al, als, cap, fins]
# Es treuen del principi del nom d'un lloc o d'una direcció (el motor prova primer les més llargues).
lloc_preposicions: [a, al, als, a la, a les, cap, cap a, cap al, cap als, cap a la, cap a les, fins a, fins al, fins als, fins a la, fins a les]
lloc_articles: [el, la, les, els, es, sa, "l'"]
# Es treuen del principi d'un detall o d'un personatge.
detall_articles: [el, la, les, els, es, sa, ses, "l'"]
pnj_articles: [amb, a, en, na, sa, el, la, es]
pnj_apostrof: "n'"
# «pregunta <persona> sobre <tema>»
pregunta_preposicions: [sobre, de, per]
# «dona <objecte> a <persona>»
dona_preposicio: a
# «llegeix 2» o «llegeix obra 2» llegeix una obra pròpia (expressió regular).
llegeix_obra: '^(obra )?\\d+$'
# Una línia que comença així cancel·la la composició o la còpia.
cancel_prefix: cancel
# Paraula que confirma una ordre que no es pot desfer («reinicia sí»).
confirma: sí
# Paraula que acaba un text en prosa.
fi_prosa: fi
# Respostes a «Ets al·lot o al·lota?» (expressions regulars sobre el text plegat).
genere_femeni: "lota|nina|noia|f$|^a$"
genere_masculi: "lot|nin|noi|m$|^o$"
# Botons d'accés ràpid sota el foli.
quick: [mira, mapa, fitxa, inventari, talents, paraules, rimes, missions, obres, hora, ajuda]
`,f=`# Regles generals: nivells, estadístiques, hores canòniques i graus de qualitat.

# Saber necessari per arribar a cada nivell (el primer és el nivell I) i el títol.
nivells:
  - { saber: 0, titol: "{g:Al·lot de carrer|Al·lota de carrer}" }
  - { saber: 150, titol: "{g:Escoltador de rondalles|Escoltadora de rondalles}" }
  - { saber: 350, titol: "{g:Aprenent de lletra|Aprenenta de lletra}" }
  - { saber: 600, titol: Copista }
  - { saber: 900, titol: "{g:Escrivà|Escrivana}" }
  - { saber: 1300, titol: "{g:Lletrat|Lletrada}" }
  - { saber: 1800, titol: "{g:Trobador|Trobadora}" }
  - { saber: 2400, titol: "{g:Mestre de paraula|Mestra de paraula}" }
  - { saber: 3100, titol: "{g:Mestre en Gai Saber|Mestra en Gai Saber}" }
  - { saber: 4000, titol: Veu de l'Illa }

estadistiques:
  mem: { nom: Memòria, descripcio: "recordar rondalles, refranys i fórmules" }
  eng: { nom: Enginy, descripcio: "resoldre, argumentar, endevinar" }
  oid: { nom: Oïda, descripcio: "ritme, rima i so de la llengua" }
  mir: { nom: Mirada, descripcio: "observar detalls i descriure" }
  cor: { nom: Cortesia, descripcio: "tracte amb estaments i oficis" }

# Calendari. El dia 1 de la partida és el primer dia del mes inicial del primer any.
calendari:
  mes_inicial: 12
  mesos:
    - { de: de gener, dies: 31 }
    - { de: de febrer, dies: 28 }
    - { de: de març, dies: 31 }
    - { de: d'abril, dies: 30 }
    - { de: de maig, dies: 31 }
    - { de: de juny, dies: 30 }
    - { de: de juliol, dies: 31 }
    - { de: d'agost, dies: 31 }
    - { de: de setembre, dies: 30 }
    - { de: d'octubre, dies: 31 }
    - { de: de novembre, dies: 30 }
    - { de: de desembre, dies: 31 }
  # Estil de la Nativitat: l'any comença el 25 de desembre. A Ciutat, un pergamí del 18 d'abril de 1498 es data «a. a nat.
  # Dni. MCCCCXCVIII» (https://cronicodemallorca.cat/04885-18-04-1498/). Més fonts a docs/canon.md §11.
  any_comenca: { mes: 12, dia: 25 }
  anys: [MCCCCXCVIII, MCCCCXCIX]

# Hores canòniques (minut des de mitjanit en què comencen) i el toc de campanes.
hores:
  - { minut: 0, nom: Matines, campana: "Mitjanit. Només se sent la mar." }
  - { minut: 180, nom: Laudes, campana: "Toquen a Laudes. Encara és fosc." }
  - { minut: 360, nom: Prima, campana: "Les campanes de La Seu toquen a Prima. Ciutat es desperta." }
  - { minut: 540, nom: Tèrcia, campana: "Les campanes toquen a Tèrcia." }
  - { minut: 720, nom: Sexta, campana: "Toquen a Sexta: és migdia." }
  - { minut: 900, nom: Nona, campana: "Toquen a Nona; l'horabaixa comença." }
  - { minut: 1080, nom: Vespres, campana: "Toquen a Vespres. El cel es tenyeix de color de codony." }
  - { minut: 1260, nom: Completes, campana: "Toquen a Completes. Les portes de la muralla es tanquen fins a l'alba." }

# De nit (de Completes a Prima) les portes de la muralla són tancades i el mercat és buit.
nit: { des_de: 1260, fins_a: 360 }

# Graus de qualitat d'una obra (fins_a és exclusiu).
graus:
  - { fins_a: 40, nom: Esborrany }
  - { fins_a: 60, nom: Fluix }
  - { fins_a: 75, nom: Correcte }
  - { fins_a: 90, nom: Bo }
  - { fins_a: 101, nom: Excel·lent }

# Valoració de vers: llindars contra els versos fets només per comptar síl·labes («la la la la la la la»).
# PROPOSTA (F4.1): valors calibrats amb proves/corpus-versos.yaml. No mesuren el sentit, i no ho han de fer creure.
vers:
  diversitat_minima: 0.4        # mots diferents / mots de tota l'obra
  algaravia_maxima: 0.15        # proporció de «mots» sense vocal, amb tres lletres iguals o massa llargs
  lletres_per_mot: 2.5          # per sota d'aquesta mitjana, són síl·labes soltes («la le li lo lu»). Mínim del corpus: 2,8
  factor_minim: 0.25
  penalitzacions: { repeticio: 0.4, algaravia: 0.4, sillabes: 0.4 }

# Originalitat: quina part de l'obra són paraules seguides que ja diu un personatge, un altre text del joc
# o una obra pròpia que ja ha donat saber. Compara paraules, no idees.
# PROPOSTA (F4.2): valors calibrats amb proves/corpus-prosa.yaml, proves/corpus-versos.yaml i la rondalla d'en Tomeu.
originalitat:
  seguides: 4                   # quantes paraules seguides han de coincidir perquè comptin
  lliure: 0.35                  # fins aquí, cap penalització
  copia: 0.7                    # a partir d'aquí, és una còpia: no dona saber ni completa cap missió
  factor_copia: 0.3             # la nota d'una còpia (100 → 30)
  # Rondalles i llegendes es tornen a contar: s'assemblen per força a la que s'ha sentit.
  marge_generes:
    rondalla: { lliure: 0.65, copia: 0.8 }
    llegenda: { lliure: 0.65, copia: 0.8 }
  # Fórmules de tothom: no compten com a preses.
  formules: [això era i no era, hi havia una vegada, una vegada, diuen que, i conte contat, ja és acabat, molt amat fill,
    molt amat fill pere, molt honrat senyor, mon car amic, déu vos guard, que déu vos guard, vostra mare,
    escrita a ciutat de mallorca, a ciutat de mallorca, de desembre, "en l'any de la nativitat de nostre senyor", jo ho vaig veure]

# Ofici: recursos que el joc sap trobar (anàfora, al·literació, paral·lelisme, comparació, leixa-pren).
# PROPOSTA (F4.2): sumen poc, perquè un text sense recursos també pot ser bo.
ofici:
  punts: 4                      # per cada recurs diferent
  maxim: 8
  eix: { recurs: 35, paraula: 15 }   # quant omplen l'eix (sobre 100) un recurs i una paraula del quadern
  # «com» que no compara.
  no_comparacio: [com es diu, com es deia, com es diuen, com es fa, com es feia, com la que, com el que, com si no]

# Valoració de prosa: llindars contra els textos fets per enganyar amb paraules clau (src/metrica/valoracio.ts).
# PROPOSTA (F3): valors calibrats amb proves/corpus-prosa.yaml.
prosa:
  # Mots que lliguen les frases (plegats: sense accents). Un text de debò en té molts; una llista de claus, gairebé cap.
  mots_funcionals: [de, del, dels, la, les, el, els, lo, los, es, sa, ses, so, sos, l, s, d, n, m, t,
    un, una, uns, unes, i, o, ni, que, qui, a, al, als, en, amb, per, pel, pels, no, li, hi, ho,
    se, me, te, ens, vos, us, com, quan, si, mes, pero, tot, tota, tots, totes, ja, era, eren, va, varen,
    ha, han, havia, son, mon, ma, seu, seva, sense, fins, molt, molta, on, perque, ido, tan, tant, cada,
    aquell, aquella, aquest, aquesta, aixo, alla, aqui, mai, sempre, encara, tambe, nomes, sobre, dins, devers]
  proporcio_funcionals: 0.2     # per sota d'aquesta proporció, el text sembla una llista de paraules
  diversitat_minima: 0.4        # mots de contingut diferents / mots de contingut
  repeticions_maximes: 4        # a partir d'aquí, un mateix mot de contingut no compta per a la llargària
  algaravia_maxima: 0.15        # proporció de «mots» sense vocal, amb tres lletres iguals o massa llargs
  paraules_per_frase: 25        # si no hi ha ni una pausa (punt, punt i coma...) cada 50 paraules, costa de llegir
  tancament_paraules: 25        # «acaba»: la fórmula ha de ser dins les darreres 25 paraules (una moralitat pot ser llarga)
  factor_minim: 0.25
  penalitzacions: { llista: 0.4, repeticio: 0.4, algaravia: 0.4, sense_frases: 0.85 }
`,p=`# Missatges del joc que no són d'un capítol concret: respostes a ordres, errors, fitxes i valoracions.
# Les claus les fa servir el motor (src/motor/motor.ts); el text es pot canviar lliurement.
# {variable} = valor que posa el motor. Marques: vegeu contingut/LLEGEIX-ME.md

# --- Ordres que el motor construeix per als enllaços clicables ---
ordre_parla: parla {pnj}
ordre_examina: examina {cosa}
ordre_pregunta: pregunta {pnj} sobre {tema}
ordre_escriu: escriu {genere}

# --- Eco i errors generals ---
eco: › {ordre}
no_entenc: No t'entenc. Escriu [[ajuda]] per veure els comandaments.
agafa: Aquí no hi ha res que puguis agafar. (Les coses importants te les donaran.)
ningu_aixi: No hi ha ningú així aquí.

# --- Data i temps ---
# {de_mes} ja duu la preposició elidida; mesos i anys són a regles.yaml («calendari»).
data: dia {dia} {de_mes} de {any}
data_curta: dia {dia} {de_mes}
campana: ✠ {text}
espera: Esperes una hora. Són les {rellotge} ({hora}).
hora: Són les {rellotge} ({hora}), {data}.

# --- Sales i moviment ---
# PROPOSTA (F4.1): només a l'aire lliure (les sales amb «interior: true» no el mostren).
nit_carrers: És de nit. Els carrers són foscos, i qui hi passa du el seu llum.
sala_pnj: "Hi ha: {llista}."
sala_detalls: "Pots examinar: {llista}."
sala_sortides: "Sortides: {llista}"
sortida_item: "[[{dir}|{nom_dir}]] ~({sala})~"
no_pots_anar: No pots anar cap a {direccio} des d'aquí.
porta_tancada: "La porta de la muralla és tancada fins a Prima. Un guarda et diu: «A jeure, {g:al·lot|al·lota}!»"
porta_tancada_fora: Arribes a la porta, però és tancada. Hauràs d'esperar l'alba.
lloc_desconegut: No sé on és això. Prova amb el nom d'un lloc del [[mapa]].
ja_hi_ets: Ja hi ets.
sense_cami: No hi trobes camí.
cami_tallat: "Has d'aturar-te: les portes de la muralla són tancades fins a Prima."
camines: "Camines: {cami}."
mapa_obert: Desplegues el mapa de Ciutat. Ets a **{sala}** ({vistes}/{total} llocs visitats). Clica un lloc del mapa o escriu [[vés a la llotja|vés a <lloc>]].
res_especial: No hi veus res d'especial.
manca_mirada: "Ho mires, però no hi veus res que et cridi l'atenció. ~(Amb més Mirada potser hi descobriries qualque cosa: necessites {mirada}.)~"

# --- Personatges ---
pnj_silenci: «...»
# PROPOSTA (F4.1)
parla_amb_qui: "Amb qui? {llista}."
# PROPOSTA (F4.1)
parla_ningu: Aquí no hi ha ningú amb qui parlar.
temes_pista: "Pots preguntar-li sobre: {temes}."
pregunta_a_qui: A qui? «pregunta <persona> sobre <tema>».
no_en_se_res: "{pnj}: «D'això no en sé res.»"
dona_us: «dona <objecte> a <persona>»
no_dus: No dus això.
no_ho_vol: "{nom} no ho vol."
ningu_demana: Ningú no t'ha demanat res.

# --- Objectes, compres i descans ---
reps: "Reps: {objecte}."
inventari: "Dus: {objectes}. Diners: {diners}. Fulls de paper: {paper}."
inventari_res: res
compra_que: Què vols comprar? (coca al mercat, paper a La Llotja)
no_menjar: No tens res per menjar.
dormir_lloc: Només pots dormir a ca vostra.
becada: Fas una becada a la cambra.
dorms: Dorms fins a l'alba.
anim_recuperat: Ànim recuperat ({anim}). Són les {rellotge}, {data}.

# --- Progrés ---
paraula_nova: "❧ Paraula nova al teu quadern: {paraula} — {definicio}"
saber_guany: +{n} de saber.
nivell_nou: "❦ Has pujat a nivell {nivell}: **{titol}**. Tens 1 punt de talent ([[talents]]) i 1 punt d'estadística ([[millora oïda|millora <estadística>]])."
missio_nova: "¶ Missió nova: **{nom}**. {objectiu}"
missio_completada: "¶ Missió completada: **{nom}**."

# --- Fitxa, talents, quadern, diari, obres ---
fitxa_cap: "**{nom}** — {titol} (nivell {nivell})\\n{origen}\\nSaber: {saber} / {seguent} · Ànim: {anim}/{max_anim} · Diners: {diners} · Paper: {paper}\\n\\n"
fitxa_punts: "\\nTens {punts} punt(s) per [[millora oïda|millorar]] una estadística (millora memòria | enginy | oïda | mirada | cortesia)."
talents_cap: "**Talents** — punts disponibles: {punts}\\n"
branca_tancada: "(tancada: {condicio})"
# PROPOSTA (F3b): l'arbre al foli, una línia per camí (● après, ○ disponible, · encara no).
talent_apres: "● {rang} [[talents {id}|{nom}]]"
# PROPOSTA (F3b)
talent_disponible: "○ {rang} [[talents {id}|**{nom}**]]"
# PROPOSTA (F3b)
talent_tancat: "~· {rang}~"
# PROPOSTA (F3b)
talents_peu: "\\n~Clica un talent, o escriu «talents <nom>», per veure què fa i què cal per aprendre'l.~"
# PROPOSTA (F3b): fitxa d'un talent («talents <nom>» o clic a l'arbre).
talent_fitxa: "**{nom}** · {cami}, rang {rang} ({branca})\\n{descripcio}\\n~Cal: nivell {nivell}{requisit}.~"
# PROPOSTA (F3b)
talent_requisit: " i «{talent}»"
# PROPOSTA (F3b)
talent_fitxa_genere: "~Norma ({genere}): {norma}~"
# PROPOSTA (F3b)
talent_estat_apres: ● Ja el tens.
# PROPOSTA (F3b)
talent_estat_disponible: "○ [[aprèn {id}|Aprèn-lo]] · et queden {punts} punts de talent."
# PROPOSTA (F3b)
talent_estat_pots: "○ El pots aprendre: et queden {punts} punts de talent."
# PROPOSTA (F3b)
talent_estat_bloquejat: "· Encara no: {motiu}."
# PROPOSTA (F3b)
talent_motiu_branca: la branca és tancada ({condicio})
# PROPOSTA (F3b)
talent_motiu_requereix: cal «{talent}»
# PROPOSTA (F3b)
talent_motiu_nivell: cal nivell {nivell}
# PROPOSTA (F3b)
talent_motiu_punts: no tens punts de talent
talent_desconegut: No conec aquest talent. Mira [[talents]].
talent_ja: Ja el tens.
talent_branca_tancada: La branca de {branca} encara és tancada.
sense_punts_talent: No tens punts de talent.
talent_nivell: Necessites nivell {nivell}.
talent_requereix: Primer necessites «{talent}».
talent_apres_avis: "❧ Aprens **{nom}** ({cami}): {descripcio}"
estadistica_quina: Quina? memòria, enginy, oïda, mirada o cortesia.
sense_punts_estadistica: No tens punts d'estadística.
estadistica_maxim: Ja és al màxim.
estadistica_puja: "{estadistica} puja a {valor}."
quadern: "**Quadern de paraules** ({n}/{total})\\n{llista}\\n~Si fas servir aquestes paraules quan escrius, la qualitat puja.~"
quadern_item: "{paraula} — ~{definicio}~"
quadern_buit: Encara és buit. Escolta, examina i pregunta.
diari: "**Diari**\\n{llista}"
diari_activa: "• **{nom}**: {objectiu}"
diari_feta: "✓ **{nom}**"
diari_buit: Res encara. Parla amb [[parla mare|sa mare]].
obra_item: "[[llegeix {n}|{n}. {genere}]] — {qualitat}/100 ({grau}), {xifra} {de_mes}"
obres_cap: Encara no has escrit res.
obra_inexistent: No existeix aquesta obra.

# --- Escriptura ---
genere_quin: "Quin gènere? Ara pots escriure: {generes}."
# {un_genere}, {el_genere} i {del_genere}: camp «formes» de generes.yaml.
genere_sense_talent: Encara no domines {el_genere}. Necessites el talent «{talent}».
sense_lletra: Encara no saps de lletra. Abans has d'aprendre a escriure (potser al convent de Santa Clara).
sense_eines: Necessites ploma i tinter.
sense_paper: No tens paper. En Sureda en ven a La Llotja.
massa_cansat: Estàs massa {g:cansat|cansada} per compondre (Ànim {anim}/{max}). Menja o dorm.
compons: "**Compons {un_genere}.** {norma}"
vers_instruccions: Escriu un vers per línia. {n} versos. ([[cancel·la]] per deixar-ho)
# PROPOSTA (F4.2)
prosa_instruccions: Escriu el text (pots fer-ho en una o diverses línies). Escriu «lliura» (o «fi») quan acabis, o [[cancel·la]].
composicio_cancel: Deixes la composició per a un altre moment.
no_has_escrit: No has escrit res.
# PROPOSTA (F4.1)
obra_repetida: Aquesta obra ja la tenies escrita. Escriure-la dues vegades no t'ensenya res de nou.
escriptura_insuficient: Encara no és prou bona per donar-te saber, però escriure sempre ensenya.
vers_ok: "✓ v.{n}: {sillabes} síl·labes · final «-{rima}»"
vers_ko: "✗ v.{n}: {sillabes} síl·labes (en volies {objectiu}) · final «-{rima}»"
rima_consonant: "✓ rima v.{a}–v.{b}: consonant"
rima_assonant: "≈ rima v.{a}–v.{b}: assonant"
rima_repetida: "≈ rima v.{a}–v.{b}: paraula repetida"
rima_cap: "✗ rima v.{a}–v.{b}: no rimen"
criteri_ok: ✓ {nom}
criteri_parcial: ≈ {nom}
criteri_ko: ✗ {nom}
# PROPOSTA (F3b): encàrrecs d'escrivà (talent «Escrivà de plaça»).
paper_del_client: "(El paper el posa qui t'ho encarrega: no en gastes cap.)"
# PROPOSTA (F3b): desafiament de gloses (talent «Desafiament»).
rima_obligada_ok: "✓ v.{versos}: rimen amb «-{rima}», la rima que t'han donada"
# PROPOSTA (F3b)
rima_obligada_ko: "✗ v.{versos}: havien de rimar amb «-{rima}», la rima que t'han donada"
# PROPOSTA (F3b)
vers_deixat_missio: "✗ Has deixat un vers coix: en un desafiament, no val."
# PROPOSTA (F3b): estramps (versos sense rima).
rima_sobra: "✗ v.{a}–v.{b}: rimen, i aquí no han de rimar"
# PROPOSTA (F3b)
sense_rima_ok: ✓ Cap vers no rima amb el següent
# PROPOSTA (F3b; F4.1 en treu la concordança fixa): talent «Cronista».
cita_final: "Al llibre del capítol hi queda {un_genere} de la teva mà:"
# PROPOSTA (F3b): ordre «conta» (talent «Rondalla que corre»).
conta_sense_talent: Encara no tens cap talent per tornar a contar les teves obres.
# PROPOSTA (F3b)
conta_quina: "Quina obra vols contar? {obres}."
# PROPOSTA (F3b)
conta_cap_obra: No tens cap obra prou bona per contar-la (una rondalla o una llegenda de grau Bo o més).
# PROPOSTA (F3b)
conta_no_val: "Aquesta obra no es pot contar: ha de ser una rondalla o una llegenda de grau Bo o més."
# PROPOSTA (F3b)
conta_no_escolta: "{pnj} ara no està per rondalles."
# PROPOSTA (F3b)
conta_avui: "{pnj} ja te n'ha escoltada una avui. Torna-hi un altre dia."
# PROPOSTA (F3b)
conta_ja: "{pnj} ja la coneix: ja l'hi havies contada."
# PROPOSTA (F3b)
conta_ningu: Aquí no hi ha ningú que l'escolti, o ja tothom l'ha sentida.
# PROPOSTA (F3b)
conta_escolta: "{pnj} deixa la feina i t'escolta fins al final. Quan acabes, somriu: «Aquesta la contaré jo també.»"
massa_curta: "✗ Massa curta: la resta de la valoració queda reduïda"

# --- Escriptura assistida (F3): el vers coix s'explica en lloc de castigar-lo ---
# PROPOSTA
vers_quasi: "≈ v.{n}: {sillabes} síl·labes (en volies {objectiu}) · final «-{rima}» · val la meitat"
# PROPOSTA (veu del narrador, quan no hi ha cap mestre a prop)
coix_narrador: "Comptes les síl·labes amb els dits: *{escansio}*. Te'n surten {sillabes}, i n'han de ser {objectiu}. {consell}"
# PROPOSTA (veu del personatge de la missió, amb article salat com a missions.yaml, q3)
coix_mestre: "{pnj}: «Compta ses síl·labes amb es dits: *{escansio}*. Te'n surten {sillabes}, i n'han de ser {objectiu}. {consell}»"
# PROPOSTA
consell_sobra: "Hi {quantes}: lleva-hi una paraula, o canvia'n una de llarga per una de curta."
# PROPOSTA
consell_falta: "Hi {quantes}: afegeix-hi una paraula curta."
# PROPOSTA (veu del narrador)
consell_final: "Recorda que només es compta fins a la darrera síl·laba forta: el que ve després («{sobren}») ja no compta."
# PROPOSTA (veu del mestre: «se compta» i «s'última», com Na Margalida a pnj.yaml)
consell_final_mestre: "Recorda que només se compta fins a s'última síl·laba forta: el que ve després («{sobren}») ja no compta."
# PROPOSTA
coix_tria: "~Torna a escriure el vers {n}, o [[deixa'l]] tal com és.~"
# PROPOSTA (variants de nombre per als consells)
sobra_u: sobra una síl·laba
# PROPOSTA
sobra_n: "sobren {n} síl·labes"
# PROPOSTA
falta_u: falta una síl·laba
# PROPOSTA
falta_n: "falten {n} síl·labes"
# PROPOSTA (prosa: per què baixa la nota d'un text que no lliga)
coherencia_llista: "✗ Sembla una llista de paraules: hi falten les paraules que les lliguen (de, que, i, la…)"
# PROPOSTA
coherencia_repeticio: "✗ Hi ha massa paraules repetides"
# PROPOSTA
coherencia_algaravia: "✗ Hi ha paraules que no existeixen"
# PROPOSTA
coherencia_sense_frases: "≈ Costa de llegir: hi falten punts o comes que separin les frases"
# PROPOSTA
valoracio_coherencia: "Coherència ×{factor}"
valoracio_titol: "**Valoració {del_genere}**"
valoracio_paraules: "❧ Paraules del quadern: {paraules} (+{punts})"
valoracio_estadistica: "{estadistica} ×{factor}"
valoracio_talents: " · talents ×{factor}"
valoracio_qualitat: "**Qualitat: {qualitat}/100 — {grau}**"

# --- Valoració en quatre eixos (F4.2) ---
# PROPOSTA (F4.2)
eix_mesura: Mesura
# PROPOSTA (F4.2)
eix_rima: Rima
# PROPOSTA (F4.2): en prosa, en lloc de la rima
eix_forma: Forma
# PROPOSTA (F4.2)
eix_originalitat: Originalitat
# PROPOSTA (F4.2)
eix_ofici: Ofici
# PROPOSTA (F4.2)
originalitat_ok: ✓ Paraules teves
# PROPOSTA (F4.2)
originalitat_poc: "✓ Dins el marge: un {percent}% ja s'havia dit"
# PROPOSTA (F4.2)
originalitat_pnj: "✗ Un {percent}% són paraules seguides que ja ha dit {pnj}"
# PROPOSTA (F4.2)
originalitat_text: "✗ Un {percent}% són paraules seguides que ja surten a un altre text"
# PROPOSTA (F4.2)
originalitat_propia: "✗ Un {percent}% són paraules seguides d'una altra obra teva"
# PROPOSTA (F4.2)
valoracio_originalitat: "Originalitat ×{factor}"
# PROPOSTA (F4.2)
coherencia_sillabes: "✗ Hi ha síl·labes soltes que no fan paraules"
# PROPOSTA (F4.2): recursos d'ofici
recurs: "✓ {nom}: «{mostra}»"
# PROPOSTA (F4.2)
recurs_anafora: Anàfora
# PROPOSTA (F4.2)
recurs_alliteracio: Al·literació
# PROPOSTA (F4.2)
recurs_parallelisme: Paral·lelisme
# PROPOSTA (F4.2)
recurs_comparacio: Comparació
# PROPOSTA (F4.2): repetir al començament d'un vers el darrer mot de l'anterior
recurs_leixa_pren: Leixa-pren
# PROPOSTA (F4.2)
recursos_punts: "Recursos: +{punts}"
# PROPOSTA (F4.2)
ofici_cap: "Cap recurs que el joc sàpiga trobar, ni cap paraula del quadern"
# PROPOSTA (F4.2)
valoracio_que_mira: "~El joc compta síl·labes, rimes, fórmules, repeticions i recursos. No entén què hi dius: això t'ho ha de dir qui et llegeixi.~"
# PROPOSTA (F4.2)
obra_copiada: Aquestes paraules ja eren d'un altre. Escriu-la amb les teves i tornarà a comptar.
# PROPOSTA (F4.2)
obra_eixos: "Mesura {mesura} · {nom_forma} {forma} · Originalitat {originalitat} · Ofici {ofici}"

# --- Escriptori i esborranys (F4.2) ---
# PROPOSTA (F4.2)
escriptori_titol: Compons {un_genere}
# PROPOSTA (F4.2)
composicio_desada: Deixes l'esborrany damunt la taula. Quan hi tornis, el trobaràs com l'has deixat.
# PROPOSTA (F4.2)
esborrany_represa: "Hi tens un esborrany començat. El pots continuar, o escriure [[esborra]] per tornar a començar."
# PROPOSTA (F4.2)
esborrany_net: El foli torna a ser en blanc.
# PROPOSTA (F4.2)
esborrany_buit: Encara no hi has escrit res.
# PROPOSTA (F4.2)
relleg_vers: "{n} {text} ~({sillabes}/{objectiu} {senyal} · rima {rima})~"
# PROPOSTA (F4.2)
relleg_linia: "{n} {text}"
# PROPOSTA (F4.2)
corregeix: "Torna a escriure la línia {n}. Ara hi diu: «{text}»"
# PROPOSTA (F4.2)
corregeix_quina: "Quina línia? «corregeix 2» et deixa tornar a escriure la segona, si ja la tens."
# PROPOSTA (F4.2)
versos_complets: "Ja tens els {n} versos. [[relleg|Rellegeix-los]], corregeix-ne algun («corregeix 2») o [[lliura|lliura l'obra]]."
# PROPOSTA (F4.2)
lliura_falten: "Encara no la pots lliurar: hi falten versos ({n})."
# PROPOSTA (F4.2)
no_compons: "Ara no compons res. Per començar: «escriu glosa»."

# --- Quadern de rimes (F4.2) ---
# PROPOSTA (F4.2)
rimes: "**Quadern de rimes**\\n{llista}\\n~Només hi ha paraules que ja has après o que has escrit. «rimes <paraula>» et diu quines hi rimen.~"
# PROPOSTA (F4.2)
rimes_item: "{rima}: {mots}"
# PROPOSTA (F4.2)
rimes_amb: "**Rimes amb «{mot}»** (-{rima})\\nConsonants: {consonants}\\nAssonants: {assonants}"
# PROPOSTA (F4.2)
rimes_cap: encara no en tens cap
# PROPOSTA (F4.2)
rimes_buit: El quadern de rimes encara és en blanc. S'omple amb les paraules que aprens i amb les que escrius.

# --- Exportar les obres per comentar-les a classe (F4.2) ---
# PROPOSTA (F4.2)
exporta_fet: "Has tret les teves obres a un fitxer ({n}), amb la valoració i una rúbrica per comentar-les."
# PROPOSTA (F4.2)
exporta_no: Aquí no es poden treure a un fitxer.
# PROPOSTA (F4.2)
exporta_fitxer: "obres-{nom}.txt"
# PROPOSTA (F4.2)
exporta_cap: "{titol}\\nObres. Autoria: {nom} · {nivell}\\n\\nEl joc valora la mesura, la rima o la forma, l'originalitat i l'ofici amb regles automàtiques. No entén el sentit del text: la rúbrica de cada obra és per a qui la llegeixi."
# PROPOSTA (F4.2)
exporta_obra: "=== {n}. {genere} · {data} ==="
# PROPOSTA (F4.2)
exporta_nota: "Nota del joc: {qualitat}/100 ({grau})"
# PROPOSTA (F4.2): criteris que el joc no pot valorar
exporta_rubrica: "Per comentar-la (d'1 a 4):\\n[ ] Sentit: s'entén què vol dir, i no hi ha res de farciment.\\n[ ] Adequació: s'ajusta al gènere i a qui s'adreça.\\n[ ] Llengua: ortografia, gramàtica i lèxic.\\n[ ] Veu: hi ha una mirada o una imatge pròpia.\\nComentari:"

# --- Còpia ---
copia_inici:
  - "Copia exactament (accents inclosos):"
  - conte: "{text}"
copia_res: Aquí no tens res a copiar.
copia_deixes: Deixes la còpia.
copia_informe: "**Còpia**\\nOriginal: {original}\\nLa teva: {teva}\\nFidelitat: **{fidelitat}%** (necessària: {necessaria}%, segons la teva Mirada)"

# --- Creació del personatge ---
com_et_dius: Com et dius?
ets_allot: Ets [[al·lot]] o [[al·lota]]?
escriu_allot: Escriu «al·lot» o «al·lota».
origen_pregunta: "D'on ve la teva família?\\n{llista}"
origen_item: "[[{n}|{n}. {etiqueta}]] ~({estadistiques})~"
origen_estadistica: +{n} {estadistica}
tria_origen: Tria 1, 2 o 3.

# --- Partida ---
desat: Partida desada en aquest navegador.
carregada: Partida carregada.
sense_desat: No hi ha cap partida desada.
# PROPOSTA (F4.1)
reinicia_avis: "Vols començar una partida nova? Es perdrà la que tens desada. Si n'estàs {g:segur|segura}, escriu {ordre}."

# --- Ajuda ---
# PROPOSTA (F4.2): les línies de «corregeix», «rimes» i «exporta».
ajuda: "**Comandaments**\\n\\
  **mira (m)** ~descriu on ets~\\n\\
  **n / s / e / o / amunt / avall / dins / fora** ~moure's (també «vés nord»)~\\n\\
  **vés a <lloc>** ~camina fins a un lloc pel camí més curt~\\n\\
  **examina <cosa> (x)** ~mirar un detall; la Mirada en revela més~\\n\\
  **parla <persona>** ~conversar~\\n\\
  **pregunta <persona> sobre <tema>** ~aprofundir~\\n\\
  **dona <objecte> a <persona>** ~~\\n\\
  **inventari (i)** ~~\\n\\
  **fitxa** ~estadístiques~\\n\\
  **talents · aprèn <talent>** ~branques de Prosa i Vers~\\n\\
  **millora <estadística>** ~en pujar de nivell~\\n\\
  **paraules** ~el teu quadern de vocabulari~\\n\\
  **escriu <gènere>** ~glosa, rondalla, carta… ~\\n\\
  **corregeix <núm> · relleg · lliura · esborra** ~mentre compons: refer una línia, repassar l'esborrany, acabar o tornar a començar~\\n\\
  **rimes · rimes <paraula>** ~quadern de rimes, amb les paraules que ja tens~\\n\\
  **copia** ~exercici de copista~\\n\\
  **obres · llegeix <núm>** ~el que has escrit~\\n\\
  **respon <paraula>** ~endevinalles~\\n\\
  **talents <nom>** ~què fa un talent i què cal per aprendre'l~\\n\\
  **conta <núm>** ~torna a contar una obra teva (amb el talent que ho permet)~\\n\\
  **compra <cosa> · menja coca** ~~\\n\\
  **dorm · espera** ~a ca vostra recuperes l'Ànim; esperar passa una hora~\\n\\
  **missions (diari)** ~~\\n\\
  **mapa** ~esquema de Ciutat~\\n\\
  **hora** ~~\\n\\
  **desa · carrega · reinicia** ~~\\n\\
  **exporta** ~treu les teves obres a un fitxer, amb una rúbrica per comentar-les~"

# --- Mode assistit: ordres i rètols dels botons d'acció (src/motor/motor.ts, accions()) ---
# PROPOSTA
ordre_cancel: cancel·la
# PROPOSTA
ordre_allot: al·lot
# PROPOSTA
ordre_allota: al·lota
# PROPOSTA
accio_allot: Al·lot
# PROPOSTA
accio_allota: Al·lota
# PROPOSTA
accio_sortida: "{direccio} · {sala}"
# PROPOSTA
accio_compra: Compra {cosa}
# PROPOSTA
accio_dona: Dona {objecte} a {pnj}
# PROPOSTA
accio_menja: Menja {objecte}
# PROPOSTA
accio_escriu: "Compon: {genere}"
# PROPOSTA
accio_copia: Copia el fragment
# PROPOSTA
accio_respon: Respon l'endevinalla…
# PROPOSTA (F4.2)
accio_lliura: Lliura l'obra
# PROPOSTA (F4.2)
accio_corregeix: "Refés la línia {n}"
# PROPOSTA (F4.2)
accio_relleg: Rellegeix l'esborrany
# PROPOSTA (F4.2)
accio_esborra: Torna a començar
# PROPOSTA (F4.2)
accio_rimes: Quadern de rimes
# PROPOSTA
accio_cancel: Deixa-ho per a més tard
# PROPOSTA
ordre_deixa: deixa'l
# PROPOSTA
accio_deixa: Deixa el vers així
# PROPOSTA
accio_dorm: Dorm
# PROPOSTA
accio_espera: Espera una hora
# PROPOSTA
accio_apren: "Aprèn: {talent}"
# PROPOSTA
accio_millora: Millora {estadistica}
# PROPOSTA (F3b)
accio_conta: Conta {obra} a {pnj}
`,m=Symbol.for(`yaml.alias`),h=Symbol.for(`yaml.document`),g=Symbol.for(`yaml.map`),_=Symbol.for(`yaml.pair`),v=Symbol.for(`yaml.scalar`),y=Symbol.for(`yaml.seq`),b=Symbol.for(`yaml.node.type`),x=e=>!!e&&typeof e==`object`&&e[b]===m,S=e=>!!e&&typeof e==`object`&&e[b]===h,C=e=>!!e&&typeof e==`object`&&e[b]===g,w=e=>!!e&&typeof e==`object`&&e[b]===_,T=e=>!!e&&typeof e==`object`&&e[b]===v,ee=e=>!!e&&typeof e==`object`&&e[b]===y;function E(e){if(e&&typeof e==`object`)switch(e[b]){case g:case y:return!0}return!1}function D(e){if(e&&typeof e==`object`)switch(e[b]){case m:case g:case v:case y:return!0}return!1}var te=e=>(T(e)||E(e))&&!!e.anchor,ne=Symbol(`break visit`),re=Symbol(`skip children`),ie=Symbol(`remove node`);function ae(e,t){let n=se(t);S(e)?oe(null,e.contents,n,Object.freeze([e]))===ie&&(e.contents=null):oe(null,e,n,Object.freeze([]))}ae.BREAK=ne,ae.SKIP=re,ae.REMOVE=ie;function oe(e,t,n,r){let i=ce(e,t,n,r);if(D(i)||w(i))return le(e,r,i),oe(e,i,n,r);if(typeof i!=`symbol`){if(E(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=oe(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===ne)return ne;else i===ie&&(t.items.splice(e,1),--e)}}else if(w(t)){r=Object.freeze(r.concat(t));let e=oe(`key`,t.key,n,r);if(e===ne)return ne;e===ie&&(t.key=null);let i=oe(`value`,t.value,n,r);if(i===ne)return ne;i===ie&&(t.value=null)}}return i}function se(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function ce(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(C(t))return n.Map?.(e,t,r);if(ee(t))return n.Seq?.(e,t,r);if(w(t))return n.Pair?.(e,t,r);if(T(t))return n.Scalar?.(e,t,r);if(x(t))return n.Alias?.(e,t,r)}function le(e,t,n){let r=t[t.length-1];if(E(r))r.items[e]=n;else if(w(r))e===`key`?r.key=n:r.value=n;else if(S(r))r.contents=n;else{let e=x(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var ue={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},de=e=>e.replace(/[!,[\]{}]/g,e=>ue[e]),fe=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+de(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&D(e.contents)){let t={};ae(e.contents,(e,n)=>{D(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};fe.defaultYaml={explicit:!1,version:`1.2`},fe.defaultTags={"!!":`tag:yaml.org,2002:`};function pe(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function me(e){let t=new Set;return ae(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function he(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function ge(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=me(e);let a=he(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(T(t.node)||E(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}function _e(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=_e(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=_e(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=_e(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=_e(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function ve(e,t,n){if(Array.isArray(e))return e.map((e,t)=>ve(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!te(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var ye=class{constructor(e){Object.defineProperty(this,b,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!S(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=ve(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?_e(i,{"":o},``,o):o}},be=class extends ye{constructor(e){super(m),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],ae(e,{Node:(e,t)=>{(x(t)||te(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));let r;for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if(a||=(ve(r,null,t),e.get(r)),a?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=xe(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(pe(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function xe(e,t,n){if(x(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(E(t)){let r=0;for(let i of t.items){let t=xe(e,i,n);t>r&&(r=t)}return r}if(w(t)){let r=xe(e,t.key,n),i=xe(e,t.value,n);return Math.max(r,i)}return 1}var Se=e=>!e||typeof e!=`function`&&typeof e!=`object`,O=class extends ye{constructor(e){super(v),this.value=e}toJSON(e,t){return t?.keep?this.value:ve(this.value,e,t)}toString(){return String(this.value)}};O.BLOCK_FOLDED=`BLOCK_FOLDED`,O.BLOCK_LITERAL=`BLOCK_LITERAL`,O.PLAIN=`PLAIN`,O.QUOTE_DOUBLE=`QUOTE_DOUBLE`,O.QUOTE_SINGLE=`QUOTE_SINGLE`;var Ce=`tag:yaml.org,2002:`;function we(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}function Te(e,t,n){if(S(e)&&(e=e.contents),D(e))return e;if(w(e)){let t=n.schema[g].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:s}=n,c;if(r&&e&&typeof e==`object`){if(c=s.get(e))return c.anchor??(c.anchor=i(e)),new be(c.anchor);c={anchor:null,node:null},s.set(e,c)}t?.startsWith(`!!`)&&(t=Ce+t.slice(2));let l=we(e,t,o.tags);if(!l){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new O(e);return c&&(c.node=t),t}l=e instanceof Map?o[g]:Symbol.iterator in Object(e)?o[y]:o[g]}a&&(a(l),delete n.onTagObj);let u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from==`function`?l.nodeClass.from(n.schema,e,n):new O(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function Ee(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return Te(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var De=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,Oe=class extends ye{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>D(t)||w(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(De(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(E(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,Ee(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(E(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&T(i)?i.value:i:E(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!w(t))return!1;let n=t.value;return n==null||e&&T(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return E(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(E(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,Ee(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},ke=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function Ae(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var je=(e,t,n)=>e.endsWith(`
`)?Ae(n,t):n.includes(`
`)?`
`+Ae(n,t):(e.endsWith(` `)?``:` `)+n,Me=`flow`,Ne=`block`,Pe=`quoted`;function Fe(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=Ie(e,h,t.length),h!==-1&&(d=h+c));for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=Ie(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`\n${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`\n${t}${e.slice(i+1,a)}`)}return v}function Ie(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var Le=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Re=e=>/^(%|---|\.\.\.)/m.test(e);function ze(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}function Be(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(Re(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,e+=1,s=e,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:Fe(o,a,Pe,Le(t,!1))}function Ve(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Be(e,t);let n=t.indent||(Re(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&\n${n}`)+`'`;return t.implicitKey?r:Fe(r,n,Me,Le(t,!1))}function He(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=Be;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?Ve:i&&!t?Be:n?Ve:Be}return r(e,t)}var Ue;try{Ue=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{Ue=/\n+(?!\n|$)/g}function We({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return He(n,r);let l=r.indent||(r.forceBlockIndent||Re(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===O.BLOCK_FOLDED?!1:t===O.BLOCK_LITERAL||!ze(n,c,l.length);if(!n)return u?`|
`:`>
`;let d,f;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(Ue,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=Le(r,!0);o!==`folded`&&t!==O.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=Fe(`${v}${e}${p}`,l,Ne,a);if(!i)return`>${y}\n${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}\n${l}${v}${n}${p}`}function Ge(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return He(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?He(a,t):We(e,t,n,r);if(!s&&!u&&i!==O.PLAIN&&a.includes(`
`))return We(e,t,n,r);if(Re(a)){if(c===``)return t.forceBlockIndent=!0,We(e,t,n,r);if(s&&c===l)return He(a,t)}let d=a.replace(/\n+/g,`$&\n${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return He(a,t)}return s?d:Fe(d,c,Me,Le(t,!1))}function Ke(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==O.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=O.QUOTE_DOUBLE);let c=e=>{switch(e){case O.BLOCK_FOLDED:case O.BLOCK_LITERAL:return i||a?He(o.value,t):We(o,t,n,r);case O.QUOTE_DOUBLE:return Be(o.value,t);case O.QUOTE_SINGLE:return Ve(o.value,t);case O.PLAIN:return Ge(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if(l=c(r),l===null)throw Error(`Unsupported default string type ${r}`)}return l}function qe(e,t){let n=Object.assign({blockQuote:!0,commentString:ke,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function Je(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(T(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}function Ye(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(T(e)||E(e))&&e.anchor;a&&pe(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function Xe(e,t,n,r){if(w(e))return e.toString(t,n,r);if(x(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=D(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=Je(t.doc.schema.tags,a);let o=Ye(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):T(a)?Ke(a,t,n,r):a.toString(t,n,r);return o?T(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}\n${t.indent}${s}`:s}function Ze({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=D(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(E(e)||!D(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||E(e)||(T(e)?e.type===O.BLOCK_FOLDED||e.type===O.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,g=Xe(e,n,()=>m=!0,()=>h=!0);if(!p&&!n.inFlow&&g.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),g===``?`?`:p?`? ${g}`:g}else if(a&&!d||t==null&&p)return g=`? ${g}`,f&&!m?g+=je(g,n.indent,l(f)):h&&i&&i(),g;m&&(f=null),p?(f&&(g+=je(g,n.indent,l(f))),g=`? ${g}\n${s}:`):(g=`${g}:`,f&&(g+=je(g,n.indent,l(f))));let _,v,y;D(t)?(_=!!t.spaceBefore,v=t.commentBefore,y=t.comment):(_=!1,v=null,y=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&T(t)&&(n.indentAtStart=g.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&ee(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let b=!1,x=Xe(t,n,()=>b=!0,()=>h=!0),S=` `;if(f||_||v){if(S=_?`
`:``,v){let e=l(v);S+=`\n${Ae(e,n.indent)}`}x===``&&!n.inFlow?S===`
`&&y&&(S=`

`):S+=`\n${n.indent}`}else if(!p&&E(t)){let e=x[0],r=x.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=x.indexOf(` `);e===`&`&&n!==-1&&n<r&&x[n+1]===`!`&&(n=x.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(S=`\n${n.indent}`)}}else(x===``||x[0]===`
`)&&(S=``);return g+=S+x,n.inFlow?b&&r&&r():y&&!b?g+=je(g,n.indent,l(y)):h&&i&&i(),g}function Qe(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var $e=`<<`,et={identify:e=>e===$e||typeof e==`symbol`&&e.description===$e,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new O(Symbol($e)),{addToJSMap:nt}),stringify:()=>$e},tt=(e,t)=>(et.identify(t)||T(t)&&(!t.type||t.type===O.PLAIN)&&et.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===et.tag&&e.default);function nt(e,t,n){let r=it(e,n);if(ee(r))for(let n of r.items)rt(e,t,n);else if(Array.isArray(r))for(let n of r)rt(e,t,n);else rt(e,t,r)}function rt(e,t,n){let r=it(e,n);if(!C(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function it(e,t){return e&&x(t)?t.resolve(e.doc,e):t}function at(e,t,{key:n,value:r}){if(D(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(tt(e,n))nt(e,t,r);else{let i=ve(n,``,e);if(t instanceof Map)t.set(i,ve(r,i,e));else if(t instanceof Set)t.add(i);else{let a=ot(n,i,e),o=ve(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function ot(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(D(e)&&n?.doc){let t=qe(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),Qe(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function st(e,t,n){return new ct(Te(e,void 0,n),Te(t,void 0,n))}var ct=class e{constructor(e,t=null){Object.defineProperty(this,b,{value:_}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return D(n)&&(n=n.clone(t)),D(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return at(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?Ze(this,e,t,n):JSON.stringify(this)}};function lt(e,t,n){return(t.inFlow??e.flow?dt:ut)(e,t,n)}function ut({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[];for(let e=0;e<t.length;++e){let i=t[e],o=null;if(D(i))!d&&i.spaceBefore&&f.push(``),ft(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(w(i)){let e=D(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),ft(n,f,e.commentBefore,d))}d=!1;let s=Xe(i,u,()=>o=null,()=>d=!0);o&&(s+=je(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}let p;if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`\n${c}${t}`:`
`}}return e?(p+=`
`+Ae(l(e),c),s&&s()):d&&o&&o(),p}function dt({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(D(i))i.spaceBefore&&d.push(``),ft(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(w(i)){let e=D(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),ft(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=D(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=Xe(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=je(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`\n${a}${i}${t}`:`
`;return`${e}\n${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function ft({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=Ae(t(r),e);n.push(i.trimStart())}}function pt(e,t){let n=T(t)?t.value:t;for(let r of e)if(w(r)&&(r.key===t||r.key===n||T(r.key)&&r.key.value===n))return r}var mt=class extends Oe{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(g,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(st(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=w(e)?e:!e||typeof e!=`object`||!(`key`in e)?new ct(e,e?.value):new ct(e.key,e.value);let r=pt(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);T(r.value)&&Se(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=pt(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=pt(this.items,e)?.value;return(!t&&T(n)?n.value:n)??void 0}has(e){return!!pt(this.items,e)}set(e,t){this.add(new ct(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)at(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!w(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),lt(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},ht={collection:`map`,default:!0,nodeClass:mt,tag:`tag:yaml.org,2002:map`,resolve(e,t){return C(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>mt.from(e,t,n)},gt=class extends Oe{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(y,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=_t(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=_t(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&T(r)?r.value:r}has(e){let t=_t(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=_t(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];T(r)&&Se(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(ve(e,String(r++),t));return n}toString(e,t,n){return e?lt(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(Te(a,void 0,n))}}return i}};function _t(e){let t=T(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var vt={collection:`seq`,default:!0,nodeClass:gt,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return ee(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>gt.from(e,t,n)},yt={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),Ke(e,t,n,r)}},bt={identify:e=>e==null,createNode:()=>new O(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new O(null),stringify:({source:e},t)=>typeof e==`string`&&bt.test.test(e)?e:t.options.nullStr},xt={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new O(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&xt.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function St({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var Ct={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:St},wt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():St(e)}},Tt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new O(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:St},Et=e=>typeof e==`bigint`||Number.isInteger(e),Dt=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function Ot(e,t,n){let{value:r}=e;return Et(r)&&r>=0?n+r.toString(t):St(e)}var kt={identify:e=>Et(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>Dt(e,2,8,n),stringify:e=>Ot(e,8,`0o`)},At={identify:Et,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Dt(e,0,10,n),stringify:St},jt={identify:e=>Et(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Dt(e,2,16,n),stringify:e=>Ot(e,16,`0x`)},Mt=[ht,vt,yt,bt,xt,kt,At,jt,Ct,wt,Tt];function Nt(e){return typeof e==`bigint`||Number.isInteger(e)}var Pt=({value:e})=>JSON.stringify(e),Ft=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:Pt},{identify:e=>e==null,createNode:()=>new O(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:Pt},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:Pt},{identify:Nt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Nt(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Pt}],It=[ht,vt].concat(Ft,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),Lt={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o=n,s;if(typeof btoa==`function`){let e=``;for(let t=0;t<o.length;++t)e+=String.fromCharCode(o[t]);s=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if(t??=O.BLOCK_LITERAL,t!==O.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(s.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=s.substr(r,e);s=i.join(t===O.BLOCK_LITERAL?`
`:` `)}return Ke({comment:e,type:t,value:s},r,i,a)}};function Rt(e,t){if(ee(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!w(r)){if(C(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new ct(new O(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}\n${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}\n${t.comment}`:r.comment}r=e}e.items[n]=w(r)?r:new ct(r)}}else t(`Expected a sequence for this tag`);return e}function zt(e,t,n){let{replacer:r}=n,i=new gt(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(st(o,s,n))}return i}var Bt={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:Rt,createNode:zt},Vt=class e extends gt{constructor(){super(),this.add=mt.prototype.add.bind(this),this.delete=mt.prototype.delete.bind(this),this.get=mt.prototype.get.bind(this),this.has=mt.prototype.has.bind(this),this.set=mt.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(w(e)?(r=ve(e.key,``,t),i=ve(e.value,r,t)):r=ve(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=zt(e,t,n),i=new this;return i.items=r.items,i}};Vt.tag=`tag:yaml.org,2002:omap`;var Ht={collection:`seq`,identify:e=>e instanceof Map,nodeClass:Vt,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=Rt(e,t),r=[];for(let{key:e}of n.items)T(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new Vt,n)},createNode:(e,t,n)=>Vt.from(e,t,n)};function Ut({value:e,source:t},n){return t&&(e?Wt:Gt).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Wt={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new O(!0),stringify:Ut},Gt={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new O(!1),stringify:Ut},Kt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:St},qt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():St(e)}},Jt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new O(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:St},Yt=e=>typeof e==`bigint`||Number.isInteger(e);function Xt(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function Zt(e,t,n){let{value:r}=e;if(Yt(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return St(e)}var Qt={identify:Yt,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Xt(e,2,2,n),stringify:e=>Zt(e,2,`0b`)},$t={identify:Yt,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Xt(e,1,8,n),stringify:e=>Zt(e,8,`0`)},en={identify:Yt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Xt(e,0,10,n),stringify:St},tn={identify:Yt,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Xt(e,2,16,n),stringify:e=>Zt(e,16,`0x`)},nn=class e extends mt{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=w(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new ct(e.key,null):new ct(e,null),pt(this.items,t.key)||this.items.push(t)}get(e,t){let n=pt(this.items,e);return!t&&w(n)?T(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=pt(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new ct(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(st(e,null,n));return i}};nn.tag=`tag:yaml.org,2002:set`;var rn={collection:`map`,identify:e=>e instanceof Set,nodeClass:nn,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>nn.from(e,t,n),resolve(e,t){if(C(e)){if(e.hasAllNullValues(!0))return Object.assign(new nn,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function an(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function on(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return St(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var sn={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>an(e,n),stringify:on},cn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>an(e,!1),stringify:on},ln={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(ln.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=an(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},un=[ht,vt,yt,bt,Wt,Gt,Qt,$t,en,tn,Kt,qt,Jt,Lt,et,Ht,Bt,rn,sn,cn,ln],dn=new Map([[`core`,Mt],[`failsafe`,[ht,vt,yt]],[`json`,It],[`yaml11`,un],[`yaml-1.1`,un]]),fn={binary:Lt,bool:xt,float:Tt,floatExp:wt,floatNaN:Ct,floatTime:cn,int:At,intHex:jt,intOct:kt,intTime:sn,map:ht,merge:et,null:bt,omap:Ht,pairs:Bt,seq:vt,set:rn,timestamp:ln},pn={"tag:yaml.org,2002:binary":Lt,"tag:yaml.org,2002:merge":et,"tag:yaml.org,2002:omap":Ht,"tag:yaml.org,2002:pairs":Bt,"tag:yaml.org,2002:set":rn,"tag:yaml.org,2002:timestamp":ln};function mn(e,t,n){let r=dn.get(t);if(r&&!e)return n&&!r.includes(et)?r.concat(et):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(dn.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(et)),i.reduce((e,t)=>{let n=typeof t==`string`?fn[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(fn).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var hn=(e,t)=>e.key<t.key?-1:+(e.key>t.key),gn=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?mn(e,`compat`):e?mn(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?pn:{},this.tags=mn(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,g,{value:ht}),Object.defineProperty(this,v,{value:yt}),Object.defineProperty(this,y,{value:vt}),this.sortMapEntries=typeof a==`function`?a:a===!0?hn:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function _n(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=qe(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(Ae(t,``))}let o=!1,s=null;if(e.contents){if(D(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(Ae(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=Xe(e.contents,i,()=>s=null,t);s&&(c+=je(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Xe(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(Ae(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(Ae(a(t),``)))}return n.join(`
`)+`
`}var vn=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,b,{value:h});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new fe({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[b]:{value:h}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=D(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){yn(this.contents)&&this.contents.add(e)}addIn(e,t){yn(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=me(this);e.anchor=!t||n.has(t)?he(t||`a`,n):t}return new be(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=ge(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=Te(e,l,p);return o&&E(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new ct(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return yn(this.contents)?this.contents.delete(e):!1}deleteIn(e){return De(e)?this.contents!=null&&(this.contents=null,!0):yn(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return E(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return De(e)?!t&&T(this.contents)?this.contents.value:this.contents:E(this.contents)?this.contents.getIn(e,t):void 0}has(e){return E(this.contents)?this.contents.has(e):!1}hasIn(e){return De(e)?this.contents!==void 0:E(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=Ee(this.schema,[e],t):yn(this.contents)&&this.contents.set(e,t)}setIn(e,t){De(e)?this.contents=t:this.contents==null?this.contents=Ee(this.schema,Array.from(e),t):yn(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new fe({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new fe({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new gn(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=ve(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?_e(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return _n(this,e)}};function yn(e){if(E(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var bn=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},xn=class extends bn{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},Sn=class extends bn{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},Cn=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:\n\n${o}\n${s}\n`}};function wn(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,l=!0,p=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,l=!1,u=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,l=!1,u=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,l=!1,u=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),l=!1,u=!1}let S=e[e.length-1],C=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:C,start:x??C}}function Tn(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(Tn(t.key)||Tn(t.value))return!0}return!1;default:return!0}}function En(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&Tn(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function Dn(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||T(e)&&T(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var On=`All mapping items must start at the same column`;function kn({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??mt)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=wn(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,On)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||Tn(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,On);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&En(r.indent,u,i),n.atKey=!1,Dn(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=wn(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&En(r.indent,f,i),s=c.range[2];let l=new ct(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new ct(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function An({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??gt)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=wn(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&En(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function jn(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var Mn=`Block collections are not allowed within flow collections`,Nn=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function Pn({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?mt:gt))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:p,value:m}=l,h=wn(d,{flow:s,indicator:`explicit-key-ind`,next:f??p?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!h.found){if(!h.anchor&&!h.tag&&!p&&!m){a===0&&h.comma?i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(h.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),h.comment&&(c.comment?c.comment+=`
`+h.comment:c.comment=h.comment),u=h.end;continue}!o&&n.options.strict&&Tn(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)h.comma&&i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(h.comma||i(h.start,`MISSING_CHAR`,`Missing , between ${s} items`),h.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];w(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,h.comment=h.comment.substring(e.length+1)}}if(!o&&!p&&!h.found){let r=m?e(n,m,h,i):t(n,h.end,p,null,h,i);c.items.push(r),u=r.range[2],Nn(m)&&i(r.range,`BLOCK_IN_FLOW`,Mn)}else{n.atKey=!0;let a=h.end,g=f?e(n,f,h,i):t(n,a,d,null,h,i);Nn(f)&&i(g.range,`BLOCK_IN_FLOW`,Mn),n.atKey=!1;let _=wn(p??[],{flow:s,indicator:`map-value-ind`,next:m,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!h.found&&n.options.strict){if(p)for(let e of p){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}h.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else m&&(`source`in m&&m.source?.[0]===`:`?i(m,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=m?e(n,m,_,i):_.found?t(n,_.end,p,null,_,i):null;v?Nn(m)&&i(v.range,`BLOCK_IN_FLOW`,Mn):_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let y=new ct(g,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o){let e=c;Dn(n,e.items,g)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),e.items.push(y)}else{let e=new mt(n.schema);e.flow=!0,e.items.push(y);let t=(v??g).range;e.range=[g.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...p]=r.end,m=u;if(f?.source===d)m=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&p.unshift(f)}if(p.length>0){let e=jn(p,m,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,m,e.offset]}else c.range=[r.offset,m,m];return c}function Fn(e,t,n,r,i,a){let o=n.type===`block-map`?kn(e,t,n,r,a):n.type===`block-seq`?An(e,t,n,r,a):Pn(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?(o.tag=s.tagName,o):(i&&(o.tag=i),o)}function In(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===mt.tagName&&s===`map`||o===gt.tagName&&s===`seq`)return Fn(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),Fn(e,t,n,i,o)}let l=Fn(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=D(u)?u:new O(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function Ln(e,t,n){let r=t.offset,i=Rn(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?O.BLOCK_FOLDED:O.BLOCK_LITERAL,o=t.source?zn(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===O.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
`):t.length>c||r[0]===`	`?(f===` `?f=`
`:!p&&f===`
`&&(f=`

`),d+=f+t.slice(c)+r,f=`
`,p=!0):r===``?f===`
`?d+=`
`:f=`
`:(d+=f+r,f=` `,p=!1)}switch(i.chomp){case`-`:break;case`+`:for(let e=s;e<o.length;++e)d+=`
`+o[e][0].slice(c);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function Rn({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function zn(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}function Bn(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=O.PLAIN,c=Vn(a,l);break;case`single-quoted-scalar`:s=O.QUOTE_SINGLE,c=Hn(a,l);break;case`double-quoted-scalar`:s=O.QUOTE_DOUBLE,c=Wn(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=jn(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function Vn(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),Un(e)}function Hn(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),Un(e.slice(1,-1)).replace(/''/g,`'`)}function Un(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let r,i;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function Wn(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=Gn(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=Kn[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=qn(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function Gn(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var Kn={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function qn(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function Jn(e,t,n,r){let{value:i,type:a,comment:o,range:s}=t.type===`block-scalar`?Ln(e,t,r):Bn(t,e.options.strict,r),c=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,l;l=e.options.stringKeys&&e.atKey?e.schema[v]:c?Yn(e.schema,i,c,n,r):t.type===`scalar`?Xn(e,i,t,r):e.schema[v];let u;try{let a=l.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);u=T(a)?a:new O(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),u=new O(i)}return u.range=s,u.source=i,a&&(u.type=a),c&&(u.tag=c),l.format&&(u.format=l.format),o&&(u.comment=o),u}function Yn(e,t,n,r,i){if(n===`!`)return e[v];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[v])}function Xn({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[v];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[v];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}function Zn(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}var Qn={composeNode:$n,composeEmptyNode:er};function $n(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=tr(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=Jn(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=In(Qn,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=er(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!T(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function er(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=Jn(e,{type:`scalar`,offset:Zn(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function tr({options:e},{offset:t,source:n,end:r},i){let a=new be(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=jn(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function nr(e,t,{offset:n,start:r,value:i,end:a},o){let s=new vn(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=wn(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?$n(c,i,l,o):er(c,l.end,r,null,l,o);let u=s.contents.range[2],d=jn(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function rr(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function ir(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var ar=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=rr(e);r?this.warnings.push(new Sn(i,t,n)):this.errors.push(new xn(i,t,n))},this.directives=new fe({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=ir(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}\n${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(E(i)&&!i.flow&&i.items.length>0){let e=i.items[0];w(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}\n${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}\n${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:ir(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=rr(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=nr(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new xn(rr(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new xn(rr(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=jn(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}\n${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new xn(rr(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new vn(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}},or=Symbol(`break visit`),sr=Symbol(`skip children`),cr=Symbol(`remove item`);function lr(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),ur(Object.freeze([]),e,t)}lr.BREAK=or,lr.SKIP=sr,lr.REMOVE=cr,lr.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},lr.parentCollection=(e,t)=>{let n=lr.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function ur(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=ur(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===or)return or;else r===cr&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}function dr(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function fr(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var pr=new Set(`0123456789ABCDEFabcdef`),mr=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),hr=new Set(`,[]{}`),gr=new Set(` ,[]{}
\r	`),_r=e=>!e||gr.has(e),vr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&fr(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&fr(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!fr(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&fr(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(_r),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&fr(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(_r),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||fr(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>fr(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(fr(r)||e&&hr.has(r))break;t=n}else if(fr(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&hr.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&hr.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(_r),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(fr(n)||t&&hr.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!fr(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(mr.has(t))t=this.buffer[++e];else if(t===`%`&&pr.has(this.buffer[e+1])&&pr.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},yr=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function br(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function xr(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function Sr(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function Cr(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function wr(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function Tr(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Er(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!br(t.start,`explicit-key-ind`)&&!br(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,Sr(t.value)?t.value.end?Tr(t.value.end,t.sep):t.value.end=t.sep:Tr(t.start,t.sep),delete t.sep)}var Dr=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new vr,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=dr(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&Er(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&xr(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:xr(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=wr(Cr(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Tr(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(br(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=wr(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(br(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Sr(t.key)&&!br(t.sep,`newline`)){let e=wr(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):br(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!br(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Tr(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||br(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=wr(Cr(t));Er(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=wr(Cr(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=wr(Cr(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function Or(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new yr||null,prettyErrors:t}}function kr(e,t={}){let{lineCounter:n,prettyErrors:r}=Or(t),i=new Dr(n?.addNewLine),a=new ar(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new xn(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(Cn(e,n)),o.warnings.forEach(Cn(e,n))),o}function Ar(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=kr(e,n);if(!i)return null;if(i.warnings.forEach(e=>Qe(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}function jr(e){let t=Object.values(e).filter(e=>typeof e==`number`);return Object.entries(e).filter(([e,n])=>t.indexOf(+e)===-1).map(([e,t])=>t)}function Mr(e,t=`|`){return e.map(e=>ai(e)).join(t)}function Nr(e,t){return typeof t==`bigint`?t.toString():t}var Pr=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function Fr(e){return new Pr(e)}function Ir(e){return e==null}function Lr(e){let t=+!!e.startsWith(`^`),n=e.endsWith(`$`)?e.length-1:e.length;return e.slice(t,n)}function Rr(e,t){let n=e/t,r=Math.round(n),i=4*2**-52*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}var zr=Symbol(`evaluating`);function Br(e,t,n){let r;Object.defineProperty(e,t,{get(){if(r!==zr)return r===void 0&&(r=zr,r=n()),r},set(n){Object.defineProperty(e,t,{value:n})},configurable:!0})}function Vr(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function Hr(e){let t=Object.getOwnPropertyDescriptor(e,`shape`);return t?.get?t.get.raw:t?.value}function Ur(e){return Hr(e._zod.def)??e._zod.def.shape}function Wr(e,t,n){Object.defineProperty(e,t,{get(){let e=n();return Vr(this,t,e),e},enumerable:!0,configurable:!0})}function Gr(e,t,n){t in e?Vr(e,t,n):e[t]=n}function Kr(e,t,n,r){let i=Ur(t);for(let a of n){let n=Object.getOwnPropertyDescriptor(i,a);n.enumerable&&(n.get?Wr(e,a,()=>{let e=t._zod.def.shape[a];return r?r(e,a):e}):Gr(e,a,r?r(n.value,a):n.value))}}function qr(e,t){for(let n of Reflect.ownKeys(t)){let r=Object.getOwnPropertyDescriptor(t,n);r.enumerable&&(r.get?Wr(e,n,()=>t[n]):Gr(e,n,r.value))}}function Jr(...e){let t={};for(let n of e){let e=Object.getOwnPropertyDescriptors(n);Object.assign(t,e)}return Object.defineProperties({},t)}function Yr(e){return JSON.stringify(e)}function Xr(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,``).replace(/[\s_-]+/g,`-`).replace(/^-+|-+$/g,``)}var Zr=`captureStackTrace`in Error?Error.captureStackTrace:(...e)=>{};function Qr(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var $r=Fr(()=>{if(Ji.jitless||typeof navigator<`u`&&navigator?.userAgent?.includes(`Cloudflare`))return!1;try{return Function(``),!0}catch{return!1}});function ei(e){if(Qr(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!=`function`)return!0;let n=t.prototype;return Qr(n)!==!1&&Object.prototype.hasOwnProperty.call(n,`isPrototypeOf`)!==!1}function ti(e){return ei(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}var ni=new Set([`string`,`number`,`symbol`]);function ri(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function ii(e,t,n){let r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function k(e){let t=e;if(!t)return{};if(typeof t==`string`)return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error==`string`?{...t,error:()=>t.error}:t}function ai(e){return typeof e==`bigint`?e.toString()+`n`:typeof e==`string`?`"${e}"`:`${e}`}function oi(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout===`optional`)}var si={safeint:[-(2**53-1),2**53-1],int32:[-0x80000000,0x7fffffff],uint32:[0,0xffffffff],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},ci={int64:[BigInt(`-9223372036854775808`),BigInt(`9223372036854775807`)],uint64:[BigInt(0),BigInt(`18446744073709551615`)]};function li(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.pick() cannot be used on object schemas containing refinements`);let i={};return Kr(i,e,ui(e,t)),ii(e,Jr(n,{shape:i,checks:[]}))}function ui(e,t){let n=Ur(e),r=[];for(let e of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,e)?.enumerable)throw Error(`Unrecognized key: "${String(e)}"`);t[e]&&r.push(e)}return r}function di(e,t){let n=e._zod.def,r=n.checks;if(r&&r.length>0)throw Error(`.omit() cannot be used on object schemas containing refinements`);let i=new Set(ui(e,t)),a={};return Kr(a,e,Reflect.ownKeys(Ur(e)).filter(e=>!i.has(e))),ii(e,Jr(n,{shape:a,checks:[]}))}function fi(e,t){if(!ei(t))throw Error(`Invalid input to extend: expected a plain object`);let n=e._zod.def.checks;if(n&&n.length>0){let n=Ur(e);for(let e of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(n,e)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return ii(e,Jr(e._zod.def,{shape:pi(e,t)}))}function pi(e,t){let n={};return Kr(n,e,Reflect.ownKeys(Ur(e))),qr(n,t),n}function mi(e,t){if(!ei(t))throw Error(`Invalid input to safeExtend: expected a plain object`);return ii(e,Jr(e._zod.def,{shape:pi(e,t)}))}function hi(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);let n={};return Kr(n,e,Reflect.ownKeys(Ur(e))),Kr(n,t,Reflect.ownKeys(Ur(t))),ii(e,Jr(e._zod.def,{shape:n,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}function gi(e,t,n,r=`partial`){let i=t._zod.def.checks;if(i&&i.length>0)throw Error(`.${r}() cannot be used on object schemas containing refinements`);let a=n?new Set(ui(t,n)):void 0,o={};return Kr(o,t,Reflect.ownKeys(Ur(t)),e&&((t,n)=>a&&!a.has(n)?t:new e({type:`optional`,innerType:t}))),ii(t,Jr(t._zod.def,{shape:o,checks:[]}))}function _i(e,t,n){let r=n?new Set(ui(t,n)):void 0,i={};return Kr(i,t,Reflect.ownKeys(Ur(t)),(t,n)=>r&&!r.has(n)?t:new e({type:`nonoptional`,innerType:t})),ii(t,Jr(t._zod.def,{shape:i}))}function vi(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function yi(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function bi(e,t){return t.map(t=>{var n;return(n=t).path??(n.path=[]),t.path.unshift(e),t})}function xi(e){return typeof e==`string`?e:e?.message}function Si(e){let t=[];for(let n of e??[]){let e=n._zod.def;if(!/_(length|size)$|_equals$/.test(e.check))break;let r=e.maximum??e.length??e.size;r>=0&&t.push([r,n])}return t}function Ci(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function wi(e,t,n){var r;let i=e.inst?._zod?.traits;i?.has(`$ZodType`)&&(i.has(`$ZodCheck`)?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,o=e.message?e.message:xi(e.inst?._zod.def?.error?.(e))??xi(a?.(e))??xi(t?.error?.(e))??xi(n.customError?.(e))??xi(n.localeError?.(e))??`Invalid input`,s={};for(let t of Object.keys(e))t!==`inst`&&t!==`schema`&&t!==`continue`&&t!==`input`&&t!==`__proto__`&&(s[t]=e[t]);return s.path??=[],s.message=o,t?.reportInput&&(s.input=e.input),s}var Ti=/[\uD800-\uDBFF]/;function Ei(e){let t=e.length;if(!Ti.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)==55296&&(e.charCodeAt(r+1)&64512)==56320&&(n--,r++);return n}function Di(e){return Array.isArray(e)?`array`:typeof e==`string`?`string`:`unknown`}function Oi(e){let t=typeof e;switch(t){case`number`:return Number.isNaN(e)?`nan`:`number`;case`object`:{if(e===null)return`null`;if(Array.isArray(e))return`array`;let t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&`constructor`in t&&t.constructor)return t.constructor.name}}return t}function ki(...e){let[t,n,r]=e;return typeof t==`string`?{message:t,code:`custom`,input:n,inst:r}:{...t}}function Ai(e,t){for(let n in t){let r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):Pi(e,n,r.value)}}function ji(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function Mi(e,t,n){return ji(e,t,n,!1)}function Ni(e,t){for(let n in e){let r=e[n];Object.defineProperty(t,n,{configurable:!0,enumerable:!0,get(){return ji(this,n,r(this))},set(e){ji(this,n,e)}})}return t}function Pi(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:ji(this,t,n.bind(this))},set(e){ji(this,t,e)}})}function Fi(e,t){let n=Object.getPrototypeOf(e);return t in n?void 0:n}var Ii,Li=!1,Ri={configurable:!0,get(){Li=!0}};function A(e,t,n){let r=Object.getPrototypeOf(e._zod);t in r&&Ii!==e._zod?Ii=void 0:(Ii=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,Ri);let e=Li;Li=!1;try{let r=n(this);return Li?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r}),Li||=e,r}catch(n){throw delete this[t],Li||=e,n}},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}}))}function zi(e,t,n,r){let i=Fi(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){let e={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,e),e.value=n(this),Object.defineProperty(this,t,e),e.value},set(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:e})}})}var Bi=`~constantCatch`;function Vi(e){let t=()=>e;return t[Bi]=!0,t}var Hi,Ui={value:void 0,enumerable:!1},Wi=`captureStackTrace`in Error?Error:null;function Gi(e){let t=Wi;if(t){let n=t.stackTraceLimit;if(typeof n==`number`){try{t.stackTraceLimit=0}catch{return Wi=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}function j(e,t,n,r){let i={};function a(e){this.def=e,this.constr=d,this.traits=new Set}a.prototype=i;let o=n,s=o&&new WeakSet;function c(n,r){if(!n._zod){Ui.value=new a(r);try{Object.defineProperty(n,"_zod",Ui)}finally{Ui.value=void 0}}else if(n._zod.traits.has(e))return;if(n._zod.traits.add(e),t(n,r),s){let e=Object.getPrototypeOf(n),t=n._zod.constr.prototype,r=e;for(;r&&r!==t;)r=Object.getPrototypeOf(r);let i=r??e;s.has(i)||(s.add(i),Ai(i,o))}let i=d.prototype;for(let e in i)Object.prototype.hasOwnProperty.call(i,e)&&(e in n||(n[e]=i[e].bind(n)))}let l=r?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:e});function d(e){let t=r?.Parent?Gi(u):this;c(t,e);let n=t._zod.deferred;if(n){for(let e of n)e();t._zod.deferred=void 0}let i=globalThis.__zod_globalConfig?.postProcessor;return i&&i(t),t}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:t=>r?.Parent&&t instanceof r.Parent?!0:t?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}var Ki=class extends Error{constructor(){super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)}},qi=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name=`ZodEncodeError`}};(Hi=globalThis).__zod_globalConfig??(Hi.__zod_globalConfig={});var Ji=globalThis.__zod_globalConfig;function Yi(e){return e&&Object.assign(Ji,e),Ji}function Xi(){let e=this._zod;return e.message??=JSON.stringify(e.def,Nr,2),e.message}function Zi(e){this._zod.message=e}var Qi={get:Xi,set:Zi,enumerable:!0,configurable:!0},$i={value:void 0,enumerable:!1},ea=new WeakSet([Object.prototype,Error.prototype]),ta=j(`$ZodError`,(e,t)=>{e.name=`$ZodError`,$i.value=t,Object.defineProperty(e,"issues",$i),$i.value=void 0,Object.defineProperty(e,"message",Qi);let n=Object.getPrototypeOf(e);ea.has(n)||(ea.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){let e=()=>this.message;return Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,"toString",{value:e,configurable:!0,writable:!0})}}))});function na(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t===`__proto__`?Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function ra(e,t=e=>e.message){let n={},r=[];for(let i of e.issues)i.path.length>0?na(n,i.path[0],()=>[]).push(t(i)):r.push(t(i));return{formErrors:r,fieldErrors:n}}function ia(e,t=e=>e.message){let n={_errors:[]},r=(e,i=[])=>{for(let a of e.issues)if(a.code===`invalid_union`&&a.errors.length)a.errors.map(e=>r({issues:e},[...i,...a.path]));else if(a.code===`invalid_key`)r({issues:a.issues},[...i,...a.path]);else if(a.code===`invalid_element`)r({issues:a.issues},[...i,...a.path]);else{let e=[...i,...a.path];if(e.length===0)n._errors.push(t(a));else{let r=n,i=0;for(;i<e.length;){let n=e[i],o=i===e.length-1;if(n===`_errors`){o&&r._errors.push(t(a)),i++;continue}Object.prototype.hasOwnProperty.call(r,n)||Object.defineProperty(r,n,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let s=r[n];o&&s._errors.push(t(a)),r=s,i++}}}};return r(e),n}function aa(e,t){return{callee:t?.callee??e,Err:t?.Err}}var oa=e=>{let t=(n,r,i,a)=>{let o=i?{...i,async:!1}:{async:!1},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise)throw new Ki;if(s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>wi(e,o,Yi())));throw Zr(n,a?.callee??t),n}return s.value};return t},sa=e=>{let t=async(n,r,i,a)=>{let o=i?{...i,async:!0}:{async:!0},s=n._zod.run({value:r,issues:[]},o);if(s instanceof Promise&&(s=await s),s.issues.length){let n=new((a?.Err)??e)(s.issues.map(e=>wi(e,o,Yi())));throw Zr(n,a?.callee??t),n}return s.value};return t},ca=e=>(t,n,r)=>{let i=r?{...r,async:!1}:{async:!1},a=t._zod.run({value:n,issues:[]},i);if(a instanceof Promise)throw new Ki;return a.issues.length?la(e,a.issues,i):{success:!0,data:a.value}};function la(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(e=>wi(e,n,Yi()))),t=void 0,n=void 0),r},set error(e){r=e,t=void 0,n=void 0}}}var ua=e=>async(t,n,r)=>{let i=r?{...r,async:!0}:{async:!0},a=t._zod.run({value:n,issues:[]},i);return a instanceof Promise&&(a=await a),a.issues.length?la(e,a.issues,i):{success:!0,data:a.value}},da=Symbol.for(`zod.compile.invalid`),fa=Symbol.for(`zod.compile.fallback`),pa=((e,t,n)=>{let r=e._zod.bag.validator;if(r!==void 0){if(r(t)!==da)return!0;if(r.definite===!0&&n===void 0)return!1}return ma(e,t,n)});function ma(e,t,n){let r=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},i=e._zod.bag.fallbackRun,a;if(i?(r[fa]=!0,a=i({value:t,issues:[]},r)):a=e._zod.run({value:t,issues:[]},r),a instanceof Promise)throw new Ki;return a.issues.length===0}var ha=async(e,t,n)=>{let r=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},i=e._zod.run({value:t,issues:[]},r);return i instanceof Promise&&(i=await i),i.issues.length===0},ga=e=>{let t=oa(e),n=(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return t(e,r,o,aa(n,a))};return n},_a=e=>{let t=oa(e),n=(e,r,i,a)=>t(e,r,i,aa(n,a));return n},va=e=>{let t=sa(e),n=async(e,r,i,a)=>{let o=i?{...i,direction:`backward`}:{direction:`backward`};return await t(e,r,o,aa(n,a))};return n},ya=e=>{let t=sa(e),n=async(e,r,i,a)=>await t(e,r,i,aa(n,a));return n},ba=e=>(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return ca(e)(t,n,i)},xa=e=>(t,n,r)=>ca(e)(t,n,r),Sa=e=>async(t,n,r)=>{let i=r?{...r,direction:`backward`}:{direction:`backward`};return ua(e)(t,n,i)},Ca=e=>async(t,n,r)=>ua(e)(t,n,r),wa=/^[cC][0-9a-z]{6,}$/,Ta=/^[0-9a-z]+$/,Ea=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Da=/^[0-9a-vA-V]{20}$/,Oa=/^[A-Za-z0-9]{27}$/,ka=/^[a-zA-Z0-9_-]{21}$/;function Aa(e){return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}var ja=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,Ma=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Na=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Pa=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,Fa=`^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;function Ia(){return new RegExp(Fa,`u`)}var La=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Ra=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,za=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Ba=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Va=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Ha=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Ua=/^https?$/,Wa=/^\+[1-9]\d{6,14}$/,Ga=`(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;function Ka(e){return RegExp(`^${e}$`)}var qa=Ka(Ga);function Ja(e){let t=`(?:[01]\\d|2[0-3]):[0-5]\\d`;return typeof e.precision==`number`?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Ya(e){return RegExp(`^${Ja(e)}$`)}function Xa(e){let t=[`Z`];e.offset&&t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);let n=`${Ja({precision:e.precision,seconds:!0})}(?:${t.join(`|`)})`,r=e.local?`${n}|${Ja({precision:e.precision})}`:n;return RegExp(`^${Ga}T(?:${r})$`)}var Za=/^[\s\S]{0,}$/,Qa=/^-?\d+$/,$a=/^-?\d+(?:\.\d+)?$/,eo=/^(?:true|false)$/i,to=/^[^A-Z]*$/,no=/^[^a-z]*$/,M=j(`$ZodCheck`,(e,t)=>{var n;e._zod??={},e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),ro=e=>{let t=e.value;return!Ir(t)&&t.length!==void 0},io={number:`number`,bigint:`bigint`,object:`date`},ao=j(`$ZodCheckLessThan`,(e,t)=>{M.init(e,t);let n=io[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:io[typeof r.value]??n,code:`too_big`,maximum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),oo=j(`$ZodCheckGreaterThan`,(e,t)=>{M.init(e,t);let n=io[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:io[typeof r.value]??n,code:`too_small`,minimum:typeof t.value==`object`?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),so=j(`$ZodCheckMultipleOf`,(e,t)=>{M.init(e,t),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw Error(`Cannot mix number and bigint in multiple_of check.`);(typeof n.value==`bigint`?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):Rr(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:`not_multiple_of`,divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),co=j(`$ZodCheckNumberFormat`,(e,t)=>{M.init(e,t),t.format=t.format||`float64`;let n=t.format?.includes(`int`),r=n?`int`:`number`,[i,a]=si[t.format];e._zod.check=o=>{let s=o.value;if(n){if(!Number.isInteger(s)){o.issues.push({expected:r,format:t.format,code:`invalid_type`,continue:!1,input:s,inst:e});return}if(!Number.isSafeInteger(s)){s>0?o.issues.push({input:s,code:`too_big`,maximum:2**53-1,note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:s,code:`too_small`,minimum:-(2**53-1),note:`Integers must be within the safe integer range.`,inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}s<i&&o.issues.push({origin:`number`,input:s,code:`too_small`,minimum:i,inclusive:!0,inst:e,continue:!t.abort}),s>a&&o.issues.push({origin:`number`,input:s,code:`too_big`,maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),lo=j(`$ZodCheckMaxLength`,(e,t)=>{var n;M.init(e,t),(n=e._zod.def).when??(n.when=ro),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>t.maximum?Ei(r):i)<=t.maximum)return;let a=Di(r);n.issues.push({origin:a,code:`too_big`,maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),uo=j(`$ZodCheckMinLength`,(e,t)=>{var n;M.init(e,t),(n=e._zod.def).when??(n.when=ro),e._zod.check=n=>{let r=n.value,i=r.length;if((typeof r==`string`&&i>=t.minimum&&i<t.minimum*2?Ei(r):i)>=t.minimum)return;let a=Di(r);n.issues.push({origin:a,code:`too_small`,minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),fo=j(`$ZodCheckLengthEquals`,(e,t)=>{var n;M.init(e,t),(n=e._zod.def).when??(n.when=ro),e._zod.check=n=>{let r=n.value,i=r.length,a=typeof r==`string`&&i>=t.length&&i<=t.length*2?Ei(r):i;if(a===t.length)return;let o=Di(r),s=a>t.length;n.issues.push({origin:o,...s?{code:`too_big`,maximum:t.length}:{code:`too_small`,minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),po=j(`$ZodCheckStringFormat`,(e,t)=>{var n,r;M.init(e,t),t.pattern?(n=e._zod).check??(n.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:t.format,input:n.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),mo=j(`$ZodCheckRegex`,(e,t)=>{po.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,t.pattern.test(n.value)||n.issues.push({origin:`string`,code:`invalid_format`,format:`regex`,input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),ho=j(`$ZodCheckLowerCase`,(e,t)=>{t.pattern??=to,po.init(e,t)}),go=j(`$ZodCheckUpperCase`,(e,t)=>{t.pattern??=no,po.init(e,t)}),_o=j(`$ZodCheckIncludes`,(e,t)=>{M.init(e,t);let n=ri(t.includes);t.pattern=new RegExp(typeof t.position==`number`?`^.{${t.position},}${n}`:n),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:`string`,code:`invalid_format`,format:`includes`,includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),vo=j(`$ZodCheckStartsWith`,(e,t)=>{M.init(e,t);let n=RegExp(`^${ri(t.prefix)}.*`);t.pattern??=n,e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`starts_with`,prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),yo=j(`$ZodCheckEndsWith`,(e,t)=>{M.init(e,t);let n=RegExp(`.*${ri(t.suffix)}$`);t.pattern??=n,e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:`string`,code:`invalid_format`,format:`ends_with`,suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),bo=j(`$ZodCheckOverwrite`,(e,t)=>{M.init(e,t),e._zod.check=e=>{e.value=t.tx(e.value)}}),xo=class{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{--this.indent}}write(e){if(typeof e==`function`){e(this,{execution:`sync`}),e(this,{execution:`async`});return}let t=e.split(`
`).filter(e=>e),n=Math.min(...t.map(e=>e.length-e.trimStart().length)),r=t.map(e=>e.slice(n)).map(e=>` `.repeat(this.indent*2)+e);for(let e of r)this.content.push(e)}compile(){let e=Function,t=this?.content??[``];return new e(...Object.keys(this.closed),`return function (${this.args.join(`, `)}) {\n${t.join(`
`)}\n};`)(...Object.values(this.closed))}},So={major:4,minor:6,patch:7},N=j(`$ZodType`,(e,t)=>{var n;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=So;let r=e._zod.def.checks,i=e._zod.traits.has(`$ZodCheck`)?[e,...r??[]]:r?.length?[...r]:[];for(let t of i)for(let n of t._zod.onattach)n(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let t=(t,n,r)=>{if(t.memo)return t;let i=vi(t),a;for(let o of n){if(o._zod.def.when){if(yi(t)||!o._zod.def.when(t))continue}else if(i)continue;let n=t.issues.length,s=o._zod.check(t);if(s instanceof Promise&&r?.async===!1)throw new Ki;if(a||s instanceof Promise)a=(a??Promise.resolve()).then(async()=>{await s,t.issues.length!==n&&(Ci(t.issues,n,e),i||=vi(t,n))});else{if(t.issues.length===n)continue;Ci(t.issues,n,e),i||=vi(t,n)}}return a?a.then(()=>t):t},n=(n,r,a)=>{if(vi(n))return n.aborted=!0,n;let o=t(r,i,a);if(o instanceof Promise){if(a.async===!1)throw new Ki;return o.then(t=>e._zod.parse(t,a))}return e._zod.parse(o,a)};e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a);if(a.direction===`backward`){let t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0});return t instanceof Promise?t.then(e=>n(e,r,a)):n(t,r,a)}let o=e._zod.parse(r,a);if(o instanceof Promise){if(a.async===!1)throw new Ki;return o.then(e=>t(e,i,a))}return t(o,i,a)}}},{get"~standard"(){return Mi(this,`~standard`,To(this))},set"~standard"(e){ji(this,`~standard`,e)}}),Co=(e,t)=>e.issues.length?{issues:e.issues.map(e=>wi(e,t,Yi()))}:{value:e.value};async function wo(e,t){let n={async:!0};return Co(await e._zod.run({value:t,issues:[]},n),n)}function To(e){return{validate:t=>{let n={async:!1};try{let r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return Co(r,n)}catch{}return wo(e,t)},vendor:`zod`,version:1}}var Eo=j(`$ZodString`,(e,t)=>{N.init(e,t),e._zod.pattern=t.pattern??Za,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value==`string`||n.issues.push({expected:`string`,code:`invalid_type`,input:n.value,inst:e}),n}}),P=j(`$ZodStringFormat`,(e,t)=>{po.init(e,t),Eo.init(e,t)}),Do=j(`$ZodGUID`,(e,t)=>{t.pattern??=Ma,P.init(e,t)}),Oo=j(`$ZodUUID`,(e,t)=>{if(t.version){let e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(e===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=Na(e)}else t.pattern??=Na();P.init(e,t)}),ko=j(`$ZodEmail`,(e,t)=>{t.pattern??=Pa,P.init(e,t)});function Ao(e){try{return typeof URL<`u`&&typeof URL.canParse==`function`?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function jo(e,t){return!(`normalize`in t)&&!(`hostname`in t)&&!(`protocol`in t)?Ao(e)||2:Mo(e,t)}function Mo(e,t){if(!t.normalize&&t.protocol?.source===Ua.source&&!/^https?:\/\//i.test(e))return 1;try{if(typeof URL<`u`){let t=URL;if(typeof t.parse==`function`)return t.parse(e)??2}return new URL(e)}catch{return 2}}var No=/[\t\n\r]/g;function Po(e){return e.replace(No,``)}function Fo(e,t){return t.lastIndex=0,t.test(e.hostname)}function Io(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(`:`)?e.protocol.slice(0,-1):e.protocol)}var Lo=j(`$ZodURL`,(e,t)=>{P.init(e,t),e._zod.check=n=>{try{let r=n.value.trim(),i=jo(r,t);if(i===1){n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid URL format`,input:n.value,inst:e,continue:!t.abort});return}if(i===2){n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort});return}if(i===!0){n.value=Po(r);return}t.hostname&&!Fo(i,t.hostname)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid hostname`,pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort}),t.protocol&&!Io(i,t.protocol)&&n.issues.push({code:`invalid_format`,format:`url`,note:`Invalid protocol`,pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?i.href:Po(r);return}catch{n.issues.push({code:`invalid_format`,format:`url`,input:n.value,inst:e,continue:!t.abort})}}}),Ro=j(`$ZodEmoji`,(e,t)=>{t.pattern??=Ia(),P.init(e,t)}),zo=j(`$ZodNanoID`,(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??=t.length===void 0?ka:Aa(t.length),P.init(e,t)}),Bo=j(`$ZodCUID`,(e,t)=>{t.pattern??=wa,P.init(e,t)}),Vo=j(`$ZodCUID2`,(e,t)=>{t.pattern??=Ta,P.init(e,t)}),Ho=j(`$ZodULID`,(e,t)=>{t.pattern??=Ea,P.init(e,t)}),Uo=j(`$ZodXID`,(e,t)=>{t.pattern??=Da,P.init(e,t)}),Wo=j(`$ZodKSUID`,(e,t)=>{t.pattern??=Oa,P.init(e,t)}),Go=j(`$ZodISODateTime`,(e,t)=>{t.pattern??=Xa(t),P.init(e,t)}),Ko=j(`$ZodISODate`,(e,t)=>{t.pattern??=qa,P.init(e,t)}),qo=j(`$ZodISOTime`,(e,t)=>{t.pattern??=Ya(t),P.init(e,t)}),Jo=j(`$ZodISODuration`,(e,t)=>{t.pattern??=ja,P.init(e,t)}),Yo=j(`$ZodIPv4`,(e,t)=>{t.pattern??=La,P.init(e,t)}),Xo=/^[0-9a-fA-F:.]+$/;function Zo(e){return Xo.test(e)?Ao(`http://[${e}]`):!1}var Qo=j(`$ZodIPv6`,(e,t)=>{t.pattern??=Ra,P.init(e,t),e._zod.check=n=>{Zo(n.value)||n.issues.push({code:`invalid_format`,format:`ipv6`,input:n.value,inst:e,continue:!t.abort})}}),$o=j(`$ZodCIDRv4`,(e,t)=>{t.pattern??=za,P.init(e,t)});function es(e){let t=e.split(`/`);if(t.length!==2)return!1;let[n,r]=t;if(!r)return!1;let i=Number(r);return`${i}`!==r||i<0||i>128?!1:Zo(n)}var ts=j(`$ZodCIDRv6`,(e,t)=>{t.pattern??=Ba,P.init(e,t),e._zod.check=n=>{es(n.value)||n.issues.push({code:`invalid_format`,format:`cidrv6`,input:n.value,inst:e,continue:!t.abort})}});function ns(e){if(e===``)return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}var rs=/^[0-9a-zA-Z+/]*={0,2}$/,is=j(`$ZodBase64`,(e,t)=>{t.pattern??=rs,P.init(e,t),e._zod.check=n=>{ns(n.value)||n.issues.push({code:`invalid_format`,format:`base64`,input:n.value,inst:e,continue:!t.abort})}}),as=/^[A-Za-z0-9_-]*$/;function os(e){if(!as.test(e))return!1;let t=e.replace(/[-_]/g,e=>e===`-`?`+`:`/`);return ns(t.padEnd(Math.ceil(t.length/4)*4,`=`))}var ss=j(`$ZodBase64URL`,(e,t)=>{t.pattern??=as,P.init(e,t),e._zod.check=n=>{os(n.value)||n.issues.push({code:`invalid_format`,format:`base64url`,input:n.value,inst:e,continue:!t.abort})}}),cs=j(`$ZodE164`,(e,t)=>{t.pattern??=Wa,P.init(e,t)});function ls(e,t=null){try{let n=e.split(`.`);if(n.length!==3)return!1;let[r]=n;if(!r)return!1;let i=JSON.parse(atob(r));return!(`typ`in i&&i?.typ!==`JWT`||!i.alg||t&&(!(`alg`in i)||i.alg!==t))}catch{return!1}}var us=j(`$ZodJWT`,(e,t)=>{P.init(e,t),e._zod.check=n=>{ls(n.value,t.alg)||n.issues.push({code:`invalid_format`,format:`jwt`,input:n.value,inst:e,continue:!t.abort})}}),ds=j(`$ZodNumber`,(e,t)=>{N.init(e,t),e._zod.pattern=$a,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}let i=n.value;if(typeof i==`number`&&!Number.isNaN(i)&&Number.isFinite(i))return n;let a=typeof i==`number`?Number.isNaN(i)?`NaN`:Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:`number`,code:`invalid_type`,input:i,inst:e,...a?{received:a}:{}}),n}}),fs=j(`$ZodNumberFormat`,(e,t)=>{co.init(e,t),ds.init(e,t)}),ps=j(`$ZodBoolean`,(e,t)=>{N.init(e,t),e._zod.pattern=eo,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}let i=n.value;return typeof i==`boolean`||n.issues.push({expected:`boolean`,code:`invalid_type`,input:i,inst:e}),n}}),ms=j(`$ZodUnknown`,(e,t)=>{N.init(e,t),e._zod.parse=e=>e}),hs=j(`$ZodNever`,(e,t)=>{N.init(e,t),e._zod.parse=(t,n)=>(t.issues.push({expected:`never`,code:`invalid_type`,input:t.value,inst:e}),t)});function gs(e,t){let n=Si(e._zod.def.checks);if(!n.length)return;let r=Math.min(...n.map(e=>e[0])),i=e._zod.parse;e._zod.parse=(n,a)=>{let o=t(n.value);if(o>r&&!a?.skipChecks&&a?.direction!==`backward`){for(let[t,r]of Si(e._zod.def.checks))if(o>t&&r._zod.def.when(n)){let t=n.issues.length;return r._zod.check(n),n.issues[t].continue=!1,Ci(n.issues,t,e),n}}return i(n,a)}}var _s=e=>Array.isArray(e)?e.length:-1;function vs(e,t,n){e.issues.length&&t.issues.push(...bi(n,e.issues)),t.value[n]=e.value}var ys=j(`$ZodArray`,(e,t)=>{N.init(e,t);let n=Ji.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!Array.isArray(a))return r.issues.push({expected:`array`,code:`invalid_type`,input:a,inst:e}),r;r.value=n?n.alloc(e,r,Array(a.length),i):Array(a.length);let o=[],s=i?.abortEarly;for(let e=0;e<a.length;e++){let n=a[e],c=t.element._zod.run({value:n,issues:[]},i);if(c instanceof Promise)o.push(c.then(t=>vs(t,r,e)));else if(vs(c,r,e),s&&c.issues.length!==0&&vi(c))break}return o.length?Promise.all(o).then(()=>r):r},gs(e,_s)});function bs(e,t,n,r,i,a){let o=n in r,s=a===`optional`;if(o||!s||i!==`optional`){if(e.issues.length){if(i!==void 0&&s&&!o)return;t.issues.push(...bi(n,e.issues))}!o&&i===void 0?e.issues.length||t.issues.push({code:`invalid_type`,expected:`nonoptional`,input:void 0,path:[n]}):e.value===void 0?(o||i===`defaulted`&&!s)&&(t.value[n]=void 0):t.value[n]=e.value}}var xs=[];function Ss(e){let t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:xs,i=r.length?[...t,...r]:t;for(let t of i)if(!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);let a=oi(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function Cs(e,t,n,r,i,a,o){let s=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,d=l.optin,f=l.optout,p=0;for(let i in t){if(o&&n.issues.length!==p){if(vi(n,p))break;p=n.issues.length}if(c.has(i))continue;if(i===`__proto__`){u===`never`&&s.push(i);continue}if(u===`never`){s.push(i);continue}let a=l.run({value:t[i],issues:[]},r);a instanceof Promise?e.push(a.then(e=>bs(e,n,i,t,d,f))):bs(a,n,i,t,d,f)}return s.length&&n.issues.push({code:`unrecognized_keys`,keys:s,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>n):n}var ws=j(`$ZodObject`,(e,t)=>{N.init(e,t);let n=Object.getOwnPropertyDescriptor(t,`shape`),r=n?.get?n.get.raw:t.shape??{};if(r){let e=()=>{let n={...r};return Object.defineProperty(t,"shape",{value:n}),e.raw=n,n};e.raw=r,Object.defineProperty(t,"shape",{get:e})}let i=Fr(()=>Ss(t));A(e,`propValues`,e=>{let t=e.def.shape,n={};for(let e in t){let r=t[e]._zod;if(r.values){Object.prototype.hasOwnProperty.call(n,e)||Vr(n,e,new Set);for(let t of r.values)n[e].add(t);r.optin!==void 0&&n[e].add(void 0)}}return n});let a=Qr,o=t.catchall,s,c=Ji.memoizer;c?.attach(e),e._zod.parse=(t,n)=>{s??=i.value;let r=t.value;if(!a(r))return t.issues.push({expected:`object`,code:`invalid_type`,input:r,inst:e}),t;t.value=c?c.alloc(e,t,{},n):{};let l=[],u=s.shape,d=n?.abortEarly,f=t.issues.length;for(let e of s.allKeys){if(d&&t.issues.length!==f){if(vi(t,f))break;f=t.issues.length}if(e===`__proto__`)continue;let i=u[e],a=i._zod.optin,o=i._zod.optout,s=i._zod.run({value:r[e],issues:[]},n);s instanceof Promise?l.push(s.then(n=>bs(n,t,e,r,a,o))):bs(s,t,e,r,a,o)}return o?Cs(l,r,t,n,i.value,e,d===!0):l.length?Promise.all(l).then(()=>t):t}}),Ts=j(`$ZodObjectJIT`,(e,t)=>{ws.init(e,t);let n=e._zod.parse,r=Fr(()=>Ss(t)),i=Ji.memoizer,a=t=>{let n=r.value,a=n.symbolKeys,o=new xo([`payload`,`ctx`],{shape:t,inst:e,memo:i,syms:a}),s=e=>`shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,c=(e,t)=>`
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;o.write(`const input = payload.value;`);let l=Object.create(null),u=0;for(let e of n.allKeys)l[e]=`key_${u++}`;o.write(i?`const newResult = memo.alloc(inst, payload, {}, ctx);`:`const newResult = {};`);for(let e of n.allKeys){if(e===`__proto__`)continue;let n=l[e],r=typeof e==`symbol`?`syms[${a.indexOf(e)}]`:Yr(e),i=`${r} in input`,u=t[e],d=u?._zod?.optin,f=d!==void 0,p=u?._zod?.optout===`optional`;if(o.write(`const ${n} = ${s(r)};`),f&&p){let e=d===`optional`?`${n}_present`:`${n}.value !== undefined || ${n}_present`;o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n,r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `)}else f?(o.write(`
        if (${n}.issues.length) {${c(n,r)}
        }
      `),d===`defaulted`?o.write(`newResult[${r}] = ${n}.value;`):o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)):o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n,r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `)}return o.write(`payload.value = newResult;`),o.write(`return payload;`),o.compile()},o,s=Qr,c=!Ji.jitless,l=c&&$r.value,u=t.catchall,d;e._zod.parse=(i,f)=>{d??=r.value;let p=i.value;return s(p)?c&&l&&f?.async===!1&&f.jitless!==!0?(o||=a(t.shape),i=o(i,f),u?Cs([],p,i,f,d,e,f?.abortEarly===!0):i):n(i,f):(i.issues.push({expected:`object`,code:`invalid_type`,input:p,inst:e}),i)}});function Es(e,t,n,r){for(let n of e)if(n.issues.length===0)return t.value=n.value,t;let i=e.filter(e=>!vi(e));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:`invalid_union`,input:t.value,inst:n,errors:e.map(e=>e.issues.map(e=>wi(e,r,Yi())))}),t)}var Ds=j(`$ZodUnion`,(e,t)=>{N.init(e,t),A(e,`optin`,e=>e.def.options.some(e=>e._zod.optin===`defaulted`)?`defaulted`:e.def.options.some(e=>e._zod.optin!==void 0)?`optional`:void 0),A(e,`optout`,e=>e.def.options.some(e=>e._zod.optout===`optional`)?`optional`:void 0),A(e,`values`,e=>{if(e.def.options.every(e=>e._zod.values))return new Set(e.def.options.flatMap(e=>Array.from(e._zod.values)))}),A(e,`pattern`,e=>{if(e.def.options.every(e=>e._zod.pattern)){let t=e.def.options.map(e=>e._zod.pattern);return RegExp(`^(${t.map(e=>Lr(e.source)).join(`|`)})$`)}});let n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let a=!1,o=[];for(let e of t.options){let t=e._zod.run({value:r.value,issues:[]},i);if(t instanceof Promise)o.push(t),a=!0;else{if(t.issues.length===0)return t;o.push(t)}}return a?Promise.all(o).then(t=>Es(t,r,e,i)):Es(o,r,e,i)}}),Os=j(`$ZodIntersection`,(e,t)=>{N.init(e,t),e._zod.parse=(e,n)=>{let r=e.value,i=t.left._zod.run({value:r,issues:[]},n),a=t.right._zod.run({value:r,issues:[]},n);return i instanceof Promise||a instanceof Promise?Promise.all([i,a]).then(([t,n])=>As(e,t,n)):As(e,i,a)}});function ks(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(ei(e)&&ei(t)){let n=Object.keys(t),r=Object.keys(e).filter(e=>n.indexOf(e)!==-1),i={...e,...t};Object.prototype.hasOwnProperty.call(i,`__proto__`)&&delete i.__proto__;for(let n of r){if(n===`__proto__`)continue;let r=ks(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i[n]=r.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let n=[];for(let r=0;r<e.length;r++){let i=ks(e[r],t[r]);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};n.push(i.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function As(e,t,n){let r=new Map,i,a=new Map,o=(e,t)=>{let n;if(e.code===`unrecognized_keys`&&!e.path?.length)i??=e,n=e.keys;else if(e.code===`invalid_key`&&e.origin===`record`&&e.path?.length===1){let t=String(e.path[0]);a.has(t)||a.set(t,e),n=[t]}else return!1;for(let e of n)r.has(e)||r.set(e,{}),r.get(e)[t]=!0;return!0};for(let n of t.issues)o(n,`l`)||e.issues.push(n);for(let t of n.issues)o(t,`r`)||e.issues.push(t);let s=[...r].filter(([,e])=>e.l&&e.r).map(([e])=>e);if(s.length){let t=i?s.filter(e=>i.keys.includes(e)):[];t.length&&e.issues.push({...i,keys:t});for(let n of s)!t.includes(n)&&a.has(n)&&e.issues.push(a.get(n))}let c=ks(t.value,n.value);if(!c.valid){if(vi(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}var js=j(`$ZodTuple`,(e,t)=>{N.init(e,t);let n=t.items,r=Ji.memoizer;r?.attach(e),e._zod.parse=(i,a)=>{let o=i.value;if(!Array.isArray(o))return i.issues.push({input:o,inst:e,expected:`tuple`,code:`invalid_type`}),i;i.value=r?r.alloc(e,i,[],a):[];let s=[],c=Ms(n,`optin`),l=Ms(n,`optout`);if(!t.rest){if(o.length<c)return i.issues.push({code:`too_small`,minimum:c,inclusive:!0,input:o,inst:e,origin:`array`}),i;o.length>n.length&&i.issues.push({code:`too_big`,maximum:n.length,inclusive:!0,input:o,inst:e,origin:`array`})}let u=Array(n.length),d=t.rest?a?.abortEarly:void 0,f=!1;for(let e=0;e<n.length;e++){let t=n[e]._zod.run({value:o[e],issues:[]},a);t instanceof Promise?s.push(t.then(t=>{u[e]=t})):(u[e]=t,d&&!f&&t.issues.length&&(f=vi(t)))}if(t.rest&&!f){let e=n.length-1,r=o.slice(n.length),c=i.issues.length;for(let n of r){if(d&&i.issues.length!==c){if(vi(i,c))break;c=i.issues.length}e++;let r=t.rest._zod.run({value:n,issues:[]},a);r instanceof Promise?s.push(r.then(t=>Ns(t,i,e))):Ns(r,i,e)}}return s.length?Promise.all(s).then(()=>Ps(u,i,n,o,l)):Ps(u,i,n,o,l)}});function Ms(e,t){for(let n=e.length-1;n>=0;n--)if(!(t===`optin`?e[n]._zod.optin!==void 0:e[n]._zod.optout===`optional`))return n+1;return 0}function Ns(e,t,n){e.issues.length&&t.issues.push(...bi(n,e.issues)),t.value[n]=e.value}function Ps(e,t,n,r,i){for(let a=0;a<n.length;a++){let o=e[a],s=a<r.length;if(!s&&a>=i&&n[a]._zod.optin===`optional`){t.value.length=a;break}if(o.issues.length){if(!s&&a>=i){t.value.length=a;break}t.issues.push(...bi(a,o.issues))}t.value[a]=o.value}for(let e=t.value.length-1;e>=r.length&&n[e]._zod.optout===`optional`&&t.value[e]===void 0;e--)t.value.length=e;return t}var Fs=j(`$ZodRecord`,(e,t)=>{N.init(e,t);let n=Ji.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{let a=r.value;if(!ei(a))return r.issues.push({expected:`record`,code:`invalid_type`,input:a,inst:e}),r;let o=[],s=t.keyType._zod.values;if(s&&!t.partial){r.value=n?n.alloc(e,r,{},i):{};let c=new Set;for(let n of s)if(typeof n==`string`||typeof n==`number`||typeof n==`symbol`){if(c.add(typeof n==`number`?n.toString():n),n===`__proto__`)continue;let s=t.keyType._zod.run({value:n,issues:[]},i);if(s instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);if(s.issues.length){r.issues.push({code:`invalid_key`,origin:`record`,issues:s.issues.map(e=>wi(e,i,Yi())),input:n,path:[n],inst:e});continue}let l=s.value;if(l===`__proto__`)continue;let u=t.valueType._zod.run({value:a[n],issues:[]},i);u instanceof Promise?o.push(u.then(e=>{e.issues.length&&r.issues.push(...bi(n,e.issues)),r.value[l]=e.value})):(u.issues.length&&r.issues.push(...bi(n,u.issues)),r.value[l]=u.value)}let l;for(let e in a)if(!c.has(e)){if(t.mode===`loose`){if(e===`__proto__`)continue;r.value[e]=a[e]}else l??=[],l.push(e)}l&&l.length>0&&r.issues.push({code:`unrecognized_keys`,input:a,inst:e,keys:l,continue:!0})}else{r.value=n?n.alloc(e,r,{},i):{};let c;for(let n of Reflect.ownKeys(a)){if(n===`__proto__`||!Object.prototype.propertyIsEnumerable.call(a,n))continue;let l=t.keyType._zod.run({value:n,issues:[]},i);if(l instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);if(typeof n==`string`&&$a.test(n)&&l.issues.length){let e=t.keyType._zod.run({value:Number(n),issues:[]},i);if(e instanceof Promise)throw Error(`Async schemas not supported in object keys currently`);e.issues.length===0&&(l=e)}if(l.issues.length){t.mode===`loose`?r.value[n]=a[n]:s?(c??=[],c.push(n)):r.issues.push({code:`invalid_key`,origin:`record`,issues:l.issues.map(e=>wi(e,i,Yi())),input:n,path:[n],inst:e});continue}let u=l.value;if(u===`__proto__`)continue;let d=t.valueType._zod.run({value:a[n],issues:[]},i);d instanceof Promise?o.push(d.then(e=>{e.issues.length&&r.issues.push(...bi(n,e.issues)),r.value[u]=e.value})):(d.issues.length&&r.issues.push(...bi(n,d.issues)),r.value[u]=d.value)}c&&c.length>0&&r.issues.push({code:`unrecognized_keys`,input:a,inst:e,keys:c,continue:!0})}return o.length?Promise.all(o).then(()=>r):r}}),Is=j(`$ZodEnum`,(e,t)=>{N.init(e,t);let n=jr(t.entries),r=new Set(n);e._zod.values=r,A(e,`pattern`,e=>{let t=jr(e.def.entries).filter(e=>ni.has(typeof e));return RegExp(t.length?`^(${t.map(e=>ri(e.toString())).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(t,i)=>{let a=t.value;return r.has(a)||t.issues.push({code:`invalid_value`,values:n,input:a,inst:e}),t}}),Ls=j(`$ZodLiteral`,(e,t)=>{N.init(e,t);let n=new Set(t.values);e._zod.values=n,A(e,`pattern`,e=>{let t=e.def.values;return RegExp(t.length?`^(${t.map(e=>typeof e==`string`?ri(e):e?ri(e.toString()):String(e)).join(`|`)})$`:`^[^\\s\\S]$`)}),e._zod.parse=(r,i)=>{let a=r.value;return n.has(a)||r.issues.push({code:`invalid_value`,values:t.values,input:a,inst:e}),r}}),Rs=j(`$ZodTransform`,(e,t)=>{N.init(e,t),e._zod.optin=`optional`,Ji.memoizer?.guard(e),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new qi(e.constructor.name);let i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(e=>(n.value=e,n));if(i instanceof Promise)throw new Ki;return n.value=i,n}});function zs(e,t){return e.value=t.issues.length?void 0:t.value,e}var Bs=j(`$ZodOptional`,(e,t)=>{N.init(e,t),A(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),e._zod.optout=`optional`,A(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t,void 0]):void 0}),A(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${Lr(t.source)})?$`):void 0}),e._zod.parse=(e,n)=>{if(e.value===void 0){if(t.innerType._zod.optin!==`defaulted`)return e;let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(t=>zs(e,t)):zs(e,r)}return t.innerType._zod.run(e,n)}}),Vs=j(`$ZodExactOptional`,(e,t)=>{Bs.init(e,t),A(e,`values`,e=>e.def.innerType._zod.values),A(e,`pattern`,e=>e.def.innerType._zod.pattern),e._zod.parse=(e,n)=>t.innerType._zod.run(e,n)}),Hs=j(`$ZodNullable`,(e,t)=>{N.init(e,t),A(e,`optin`,e=>e.def.innerType._zod.optin),A(e,`optout`,e=>e.def.innerType._zod.optout),A(e,`pattern`,e=>{let t=e.def.innerType._zod.pattern;return t?RegExp(`^(${Lr(t.source)}|null)$`):void 0}),A(e,`values`,e=>e.def.innerType._zod.values?new Set([...e.def.innerType._zod.values,null]):void 0),e._zod.parse=(e,n)=>e.value===null?e:t.innerType._zod.run(e,n)}),Us=j(`$ZodDefault`,(e,t)=>{N.init(e,t),e._zod.optin=`defaulted`,A(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);if(e.value===void 0)return e.value=t.defaultValue,e;let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then(e=>Ws(e,t)):Ws(r,t)}});function Ws(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var Gs=j(`$ZodPrefault`,(e,t)=>{N.init(e,t),e._zod.optin=`defaulted`,A(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>(n.direction===`backward`||e.value===void 0&&(e.value=t.defaultValue),t.innerType._zod.run(e,n))}),Ks=j(`$ZodNonOptional`,(e,t)=>{N.init(e,t),A(e,`values`,e=>{let t=e.def.innerType._zod.values;return t?new Set([...t].filter(e=>e!==void 0)):void 0}),e._zod.parse=(n,r)=>{let i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(t=>qs(t,e)):qs(i,e)}});function qs(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:`invalid_type`,expected:`nonoptional`,input:e.value,inst:t}),e}function Js(e,t,n,r){return t.issues.length?(e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(e=>wi(e,r,Yi()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}var Ys=j(`$ZodCatch`,(e,t)=>{N.init(e,t),A(e,`optin`,e=>e.def.innerType._zod.optin===`defaulted`?`defaulted`:`optional`),A(e,`optout`,e=>e.def.innerType._zod.optout),A(e,`values`,e=>e.def.innerType._zod.values),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run({value:e.value,issues:[]},n);return r instanceof Promise?r.then(r=>Js(e,r,t,n)):Js(e,r,t,n)}}),Xs=j(`$ZodPipe`,(e,t)=>{N.init(e,t),A(e,`values`,e=>e.def.in._zod.values),A(e,`optin`,e=>e.def.in._zod.optin),A(e,`optout`,e=>e.def.out._zod.optout),A(e,`propValues`,e=>e.def.in._zod.propValues),e._zod.parse=(e,n)=>{if(n.direction===`backward`){let r=t.out._zod.run(e,n);return r instanceof Promise?r.then(e=>Zs(e,t.in,n)):Zs(r,t.in,n)}let r=t.in._zod.run(e,n);return r instanceof Promise?r.then(e=>Zs(e,t.out,n)):Zs(r,t.out,n)}});function Zs(e,t,n){return e.issues.some(e=>e.code!==`unrecognized_keys`)?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}var Qs=j(`$ZodReadonly`,(e,t)=>{N.init(e,t),A(e,`propValues`,e=>e.def.innerType._zod.propValues),A(e,`values`,e=>e.def.innerType._zod.values),A(e,`optin`,e=>e.def.innerType?._zod?.optin),A(e,`optout`,e=>e.def.innerType?._zod?.optout),e._zod.parse=(e,n)=>{if(n.direction===`backward`)return t.innerType._zod.run(e,n);let r=t.innerType._zod.run(e,n);return r instanceof Promise?r.then($s):$s(r)}});function $s(e){return e.memo||(e.value=Object.freeze(e.value)),e}var ec=j(`$ZodLazy`,(e,t)=>{N.init(e,t),Br(e._zod,`innerType`,()=>{let e=t;return e._cachedInner||=t.getter(),e._cachedInner}),A(e,`pattern`,e=>e.innerType?._zod?.pattern),A(e,`propValues`,e=>e.innerType?._zod?.propValues),A(e,`optin`,e=>e.innerType?._zod?.optin??void 0),A(e,`optout`,e=>e.innerType?._zod?.optout??void 0),e._zod.parse=(t,n)=>e._zod.innerType._zod.run(t,n)}),tc=j(`$ZodCustom`,(e,t)=>{M.init(e,t),N.init(e,t),e._zod.parse=(e,t)=>e,e._zod.check=n=>{let r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(t=>nc(t,n,r,e));nc(i,n,r,e)}});function nc(e,t,n,r){if(!e){let e={code:`custom`,input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(ki(e))}}var rc=class extends Error{constructor(){super(`Cannot parse a reference cycle that closes through a transform`),this.name=`ZodCyclicError`}},ic=`~memo`,ac=[];function oc(e){return typeof e==`object`&&!!e}function sc(e){return e.map(e=>e.path?{...e,path:e.path.slice()}:{...e})}var cc=new WeakMap,lc=0,uc=1,dc=2;function fc(e,t,n){let r=cc.get(e);if(r!==void 0)return r?dc:lc;if(t.has(e))return dc;t.add(e);let i=lc,a=e=>{if(i!==dc&&e?._zod){let r=fc(e,t,n);r>i&&(i=r)}},o=(e,r)=>{let i=lc;for(let a of Reflect.ownKeys(e)){let o=Object.getOwnPropertyDescriptor(e,a);if(r&&!o.enumerable)continue;let s=o.get?uc:o.value?._zod?fc(o.value,t,n):lc;s>i&&(i=s)}return i},s=e=>{e>i&&(i=e)},c=e._zod.def;switch(c.type){case`object`:{let e=Hr(c);s(e?o(e,!0):uc),a(c.catchall);break}case`array`:a(c.element);break;case`tuple`:for(let e of c.items)a(e);a(c.rest);break;case`record`:case`map`:a(c.keyType),a(c.valueType);break;case`set`:a(c.valueType);break;case`union`:for(let e of c.options)a(e);break;case`intersection`:a(c.left),a(c.right);break;case`optional`:case`nullable`:case`default`:case`prefault`:case`catch`:case`readonly`:case`nonoptional`:case`promise`:case`success`:a(c.innerType);break;case`pipe`:a(c.in),a(c.out);break;case`function`:a(c.input),a(c.output);break;case`lazy`:{let r=c._cachedInner??(n?e._zod.innerType:void 0);s(r?fc(r,t,!1):uc);break}case`template_literal`:case`string`:case`number`:case`int`:case`boolean`:case`bigint`:case`symbol`:case`undefined`:case`null`:case`void`:case`never`:case`any`:case`unknown`:case`date`:case`nan`:case`enum`:case`literal`:case`file`:case`transform`:case`custom`:break;default:for(let e in c){let t=Object.getOwnPropertyDescriptor(c,e);if(!t||t.get)continue;let n=t.value;if(n&&typeof n==`object`){if(n._zod)a(n);else if(Array.isArray(n))for(let e of n)a(e)}}}return t.delete(e),pc(e,i)}function pc(e,t){return t!==uc&&cc.set(e,t===dc),t}function mc(e,t){let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}var hc,gc=[],_c={alloc(e,t,n){let r=hc;if(!r)return n;hc=void 0;let i={value:n,issues:null};return r.set(t.value,i),gc.push(i),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,n=(e,n)=>{if(n.direction!==`backward`&&yc(n,e.value))throw new rc;return t(e,n)};e._zod.parse=n,e._zod.run===t&&(e._zod.run=n)})},attach(e){var t;let n,r=!1,i,a;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let t=e._zod.parse,o=(s,c)=>{if(n===void 0){let i=fc(e,new Set,!1);if(i===lc)return e._zod.parse=t,e._zod.run===o&&(e._zod.run=t),t(s,c);i===dc||r?n=!0:r=!0}let l=s.value;if(!oc(l))return t(s,c);let u=c[ic];u||(u={buckets:new WeakMap,backEdges:void 0},c[ic]=u);let d;i===c?d=a:(d=mc(u,e),i=c,a=d);let f=d.get(l);if(f)return s.value=f.value,f.issues?f.issues.length&&s.issues.push(...sc(f.issues)):(s.memo=!0,u.backEdges??(u.backEdges=new WeakSet),u.backEdges.add(f.value)),s;hc=d;let p=gc.length,m=t(s,c);hc=void 0;let h=gc.length>p?gc.pop():void 0;return m instanceof Promise?m.then(e=>(h&&(h.issues=e.issues.length?sc(e.issues):ac),e)):(h&&(h.issues=m.issues.length?sc(m.issues):ac),m)};e._zod.parse=o,e._zod.run===t&&(e._zod.run=o)})}};function vc(){return _c}function yc(e,t){let n=e[ic]?.backEdges;return n!==void 0&&oc(t)&&n.has(t)}var bc=()=>{let e={string:{unit:`characters`,verb:`to have`},file:{unit:`bytes`,verb:`to have`},array:{unit:`items`,verb:`to have`},set:{unit:`items`,verb:`to have`},map:{unit:`entries`,verb:`to have`}};function t(t){return e[t]??null}let n={regex:`input`,email:`email address`,url:`URL`,emoji:`emoji`,uuid:`UUID`,uuidv4:`UUIDv4`,uuidv6:`UUIDv6`,nanoid:`nanoid`,guid:`GUID`,cuid:`cuid`,cuid2:`cuid2`,ulid:`ULID`,xid:`XID`,ksuid:`KSUID`,datetime:`ISO datetime`,date:`ISO date`,time:`ISO time`,duration:`ISO duration`,ipv4:`IPv4 address`,ipv6:`IPv6 address`,mac:`MAC address`,cidrv4:`IPv4 range`,cidrv6:`IPv6 range`,base64:`base64-encoded string`,base64url:`base64url-encoded string`,json_string:`JSON string`,e164:`E.164 number`,currency_code:`currency code`,credit_card:`credit card number`,iban:`IBAN`,jwt:`JWT`,template_literal:`input`},r={nan:`NaN`};function i(e,t){return e===`number`&&typeof t==`number`&&!Number.isFinite(t)?String(t):r[e]??e}return e=>{switch(e.code){case`invalid_type`:return`Invalid input: expected ${i(e.expected)}, received ${i(Oi(e.input),e.input)}`;case`invalid_value`:return e.values.length===1?`Invalid input: expected ${ai(e.values[0])}`:`Invalid option: expected one of ${Mr(e.values,`|`)}`;case`too_big`:{let n=e.exact?`exactly `:e.inclusive?`<=`:`<`,r=t(e.origin);return r?`Too big: expected ${e.origin??`value`} to have ${n}${e.maximum.toString()} ${r.unit??`elements`}`:`Too big: expected ${e.origin??`value`} to be ${n}${e.maximum.toString()}`}case`too_small`:{let n=e.exact?`exactly `:e.inclusive?`>=`:`>`,r=t(e.origin);return r?`Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`:`Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`}case`invalid_format`:{let t=e;return t.format===`starts_with`?`Invalid string: must start with "${t.prefix}"`:t.format===`ends_with`?`Invalid string: must end with "${t.suffix}"`:t.format===`includes`?`Invalid string: must include "${t.includes}"`:t.format===`regex`?`Invalid string: must match pattern ${t.pattern}`:`Invalid ${n[t.format]??e.format}`}case`not_multiple_of`:return`Invalid number: must be a multiple of ${e.divisor}`;case`unrecognized_keys`:return`Unrecognized key${e.keys.length>1?`s`:``}: ${Mr(e.keys,`, `)}`;case`invalid_key`:return`Invalid key in ${e.origin}`;case`invalid_union`:return e.options&&Array.isArray(e.options)&&e.options.length>0?`Invalid discriminator value. Expected ${e.options.map(e=>`'${e}'`).join(` | `)}`:e.inclusive===!1?`Invalid input: more than one option matched`:`Invalid input`;case`invalid_element`:return`Invalid value in ${e.origin}`;default:return`Invalid input`}}};function xc(){return{localeError:bc()}}var Sc,Cc=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let n=t[0];return this._map.set(e,n),n&&typeof n==`object`&&`id`in n&&this._idmap.set(n.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t==`object`&&`id`in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let n={...this.get(t)??{}};delete n.id;let r={...n,...this._map.get(e)};return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};function wc(){return new Cc}(Sc=globalThis).__zod_globalRegistry??(Sc.__zod_globalRegistry=wc());var Tc=globalThis.__zod_globalRegistry;function Ec(e){return e.checks&&=[...e.checks],e}function Dc(e,t){return new e(Ec({type:`string`,...k(t)}))}function Oc(e,t){return new e({type:`string`,format:`email`,check:`string_format`,abort:!1,...k(t)})}function kc(e,t){return new e({type:`string`,format:`guid`,check:`string_format`,abort:!1,...k(t)})}function Ac(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,...k(t)})}function jc(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v4`,...k(t)})}function Mc(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v6`,...k(t)})}function Nc(e,t){return new e({type:`string`,format:`uuid`,check:`string_format`,abort:!1,version:`v7`,...k(t)})}function Pc(e,t){return new e({type:`string`,format:`url`,check:`string_format`,abort:!1,...k(t)})}function Fc(e,t){return new e({type:`string`,format:`emoji`,check:`string_format`,abort:!1,...k(t)})}function Ic(e,t){return new e({type:`string`,format:`nanoid`,check:`string_format`,abort:!1,...k(t)})}function Lc(e,t){return new e({type:`string`,format:`cuid`,check:`string_format`,abort:!1,...k(t)})}function Rc(e,t){return new e({type:`string`,format:`cuid2`,check:`string_format`,abort:!1,...k(t)})}function zc(e,t){return new e({type:`string`,format:`ulid`,check:`string_format`,abort:!1,...k(t)})}function Bc(e,t){return new e({type:`string`,format:`xid`,check:`string_format`,abort:!1,...k(t)})}function Vc(e,t){return new e({type:`string`,format:`ksuid`,check:`string_format`,abort:!1,...k(t)})}function Hc(e,t){return new e({type:`string`,format:`ipv4`,check:`string_format`,abort:!1,...k(t)})}function Uc(e,t){return new e({type:`string`,format:`ipv6`,check:`string_format`,abort:!1,...k(t)})}function Wc(e,t){return new e({type:`string`,format:`cidrv4`,check:`string_format`,abort:!1,...k(t)})}function Gc(e,t){return new e({type:`string`,format:`cidrv6`,check:`string_format`,abort:!1,...k(t)})}function Kc(e,t){return new e({type:`string`,format:`base64`,check:`string_format`,abort:!1,...k(t)})}function qc(e,t){return new e({type:`string`,format:`base64url`,check:`string_format`,abort:!1,...k(t)})}function Jc(e,t){return new e({type:`string`,format:`e164`,check:`string_format`,abort:!1,...k(t)})}function Yc(e,t){return new e({type:`string`,format:`jwt`,check:`string_format`,abort:!1,...k(t)})}function Xc(e,t){return new e({type:`string`,format:`datetime`,check:`string_format`,offset:!1,local:!1,precision:null,...k(t)})}function Zc(e,t){return new e({type:`string`,format:`date`,check:`string_format`,...k(t)})}function Qc(e,t){return new e({type:`string`,format:`time`,check:`string_format`,precision:null,...k(t)})}function $c(e,t){return new e({type:`string`,format:`duration`,check:`string_format`,...k(t)})}function el(e,t){return new e(Ec({type:`number`,checks:[],...k(t)}))}function tl(e,t){return new e({type:`number`,check:`number_format`,abort:!1,format:`safeint`,...k(t)})}function nl(e,t){return new e({type:`boolean`,...k(t)})}function rl(e){return new e({type:`unknown`})}function il(e,t){return new e({type:`never`,...k(t)})}function al(e,t){return new ao({check:`less_than`,...k(t),value:e,inclusive:!1})}function ol(e,t){return new ao({check:`less_than`,...k(t),value:e,inclusive:!0})}function sl(e,t){return new oo({check:`greater_than`,...k(t),value:e,inclusive:!1})}function cl(e,t){return new oo({check:`greater_than`,...k(t),value:e,inclusive:!0})}function ll(e,t){return new so({check:`multiple_of`,...k(t),value:e})}function ul(e,t){return new lo({check:`max_length`,...k(t),maximum:e})}function dl(e,t){return new uo({check:`min_length`,...k(t),minimum:e})}function fl(e,t){return new fo({check:`length_equals`,...k(t),length:e})}function pl(e,t){return new mo({check:`string_format`,format:`regex`,...k(t),pattern:e})}function ml(e){return new ho({check:`string_format`,format:`lowercase`,...k(e)})}function hl(e){return new go({check:`string_format`,format:`uppercase`,...k(e)})}function gl(e,t){return new _o({check:`string_format`,format:`includes`,...k(t),includes:e})}function _l(e,t){return new vo({check:`string_format`,format:`starts_with`,...k(t),prefix:e})}function vl(e,t){return new yo({check:`string_format`,format:`ends_with`,...k(t),suffix:e})}function yl(e){return new bo({check:`overwrite`,tx:e})}function bl(e){return yl(t=>t.normalize(e))}function xl(){return yl(e=>e.trim())}function Sl(){return yl(e=>e.toLowerCase())}function Cl(){return yl(e=>e.toUpperCase())}function wl(){return yl(e=>Xr(e))}function Tl(e,t,n){return new e({type:`array`,element:t,...k(n)})}function El(e,t,n){return new e({type:`custom`,check:`custom`,fn:t,...k(n)})}function Dl(e,t){let n=Ol(t=>(t.addIssue=e=>{if(typeof e==`string`)t.issues.push(ki(e,t.value,n._zod.def));else{let r=e;r.fatal&&(r.continue=!1),r.code??=`custom`,`input`in r||(r.input=t.value),r.inst??=n,r.continue??=!n._zod.def.abort,t.issues.push(ki(r))}},e(t.value,t)),t);return n}function Ol(e,t){let n=new M({check:`custom`,...k(t)});return n._zod.check=e,n}function kl(e,...t){for(let n of t)for(let t of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,t)&&Vr(e,t,n[t]);return e}function Al(e){let t=e?.target??`draft-2020-12`;return t===`draft-4`&&(t=`draft-04`),t===`draft-7`&&(t=`draft-07`),{processors:e.processors??{},metadataRegistry:e?.metadata??Tc,target:t,unrepresentable:e?.unrepresentable??`throw`,override:e?.override??(()=>{}),io:e?.io??`output`,counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??`ref`,reused:e?.reused??`inline`,intersections:[],deferred:[],external:e?.external??void 0}}function jl(e,t,n,r,i){let a=typeof t.unrepresentable==`function`?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(a===`any`)return!1;if(a===void 0||a===`throw`)throw Error(i);return Object.assign(n,a),!0}function F(e,t,n={path:[],schemaPath:[]}){var r;let i=e._zod.def,a=t.seen.get(e);if(a)return a.count++,n.schemaPath.includes(e)&&(a.cycle=n.path),a.schema;let o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let s=e._zod.toJSONSchema?.();if(s)o.schema=s;else{let r={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,r);else{let n=o.schema,a=t.processors[i.type];if(!a)throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);a(e,t,n,r)}let a=e._zod.parent;a&&(o.ref||=a,F(a,t,r),t.seen.get(a).isParent=!0)}let c=t.metadataRegistry.get(e);return c&&kl(o.schema,c),t.io===`input`&&I(e)&&(delete o.schema.examples,delete o.schema.default),t.io===`input`&&`_prefault`in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function Ml(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function Nl(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);if(e.external&&e.sharedDefsExtractedFor===e.external)return;let r=new Map;for(let t of e.seen.entries()){let n=e.metadataRegistry.get(t[0])?.id;if(n){let e=r.get(n);if(e&&e!==t[0])throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(n,t[0])}}let i=t=>{let r=e.target===`draft-2020-12`?`$defs`:`definitions`;if(e.external){let n=e.external.registry.get(t[0])?.id,i=e.external.uri??(e=>e);if(n)return{ref:i(n)};let a=t[1].defId??t[1].schema.id??`schema${e.counter++}`;return t[1].defId=a,{defId:a,ref:`${i(`__shared`)}#/${r}/${Ml(a)}`}}let i=`#/${r}/`;if(t[1]===n&&!t[1].schema.id)return{ref:`#`};let a=t[1].schema.id??`__schema${e.counter++}`;return{defId:a,ref:i+Ml(a)}},a=e=>{if(e[1].schema.$ref)return;let t=e[1],{ref:n,defId:r}=i(e);t.def={...t.schema},r&&(t.defId=r);let a=t.schema;for(let e in a)delete a[e];a.$ref=n};if(e.cycles===`throw`)for(let t of e.seen.entries()){let e=t[1];if(e.cycle)throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let n of e.seen.entries()){let r=n[1];if(t===n[0])a(n);else{if(e.external){let r=e.external.registry.get(n[0])?.id;if(t!==n[0]&&r){a(n);continue}}(e.metadataRegistry.get(n[0])?.id||r.cycle||r.count>1&&e.reused===`ref`)&&a(n)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function Pl(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let n=[];for(let e of t){if(!e||typeof e!=`object`)return;Pl(e);let t=Object.keys(e);if(t.length!==1||t[0]!==`type`)return;let r=e.type;for(let e of Array.isArray(r)?r:[r]){if(typeof e!=`string`)return;n.includes(e)||n.push(e)}}delete e.anyOf,e.type=n.length===1?n[0]:n}var Fl=new Set([`type`,`properties`,`required`,`additionalProperties`]),Il=[`oneOf`,`anyOf`];function Ll(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!=`object`||!t?null:Object.keys(t).length?t:null}function Rl(e){let t=[];for(let n of e){if(typeof n!=`object`||n.type!==`object`)return null;for(let e in n)if(!Fl.has(e))return null;t.push(n)}let n={},r=new Set;for(let e of t){for(let r in e.properties){if(Object.prototype.hasOwnProperty.call(n,r))continue;let e=[];for(let n of t){let t=n.properties?.[r]??Ll(n);t!=null&&(e.some(e=>JSON.stringify(e)===JSON.stringify(t))||e.push(t))}Vr(n,r,e.length===1?e[0]:Rl(e)??{allOf:e})}for(let t of e.required??[])r.add(t)}let i={type:`object`,properties:n};if(r.size&&(i.required=[...r]),t.every(e=>e.additionalProperties===!1))i.additionalProperties=!1;else{let e=[];for(let n of t){let t=Ll(n);t&&!e.some(e=>JSON.stringify(e)===JSON.stringify(t))&&e.push(t)}e.length===1?i.additionalProperties=e[0]:e.length>1&&(i.additionalProperties={allOf:e})}return i}function zl(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let t of Fl)if(t in e)return;let n=t.filter(e=>Il.some(t=>Array.isArray(e[t]))),r=null;if(!n.length)r=Rl(t);else{let e=n[0],i=Il.find(t=>Array.isArray(e[t]));if(Object.keys(e).length!==1)return;let a=t.filter(t=>t!==e),o=e[i].map(e=>Rl([...a,e]));if(o.some(e=>!e))return;r={[i]:o}}r&&(delete e.allOf,kl(e,r))}function Bl(e,t){let n=e.seen.get(t);if(!n)throw Error(`Unprocessed schema. This is a bug in Zod.`);let r=t=>{let n=e.seen.get(t);if(n.ref===null)return;let i=n.def??n.schema,a={...i},o=n.ref;if(n.ref=null,o){r(o);let n=e.seen.get(o),s=n.schema;if(s.$ref&&(e.target===`draft-07`||e.target===`draft-04`||e.target===`openapi-3.0`)?(i.allOf=i.allOf??[],i.allOf.push(s)):kl(i,s),kl(i,a),t._zod.parent===o)for(let e in i)e!==`$ref`&&e!==`allOf`&&(e in a||delete i[e]);if(s.$ref&&n.def)for(let e in i)e!==`$ref`&&e!==`allOf`&&e in n.def&&JSON.stringify(i[e])===JSON.stringify(n.def[e])&&delete i[e]}let s=t._zod.parent;if(s&&s!==o){r(s);let t=e.seen.get(s);if(t?.schema.$ref&&(i.$ref=t.schema.$ref,t.def))for(let e in i)e!==`$ref`&&e!==`allOf`&&e in t.def&&JSON.stringify(i[e])===JSON.stringify(t.def[e])&&delete i[e]}e.override({zodSchema:t,jsonSchema:i,path:n.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let t of[...e.seen.entries()].reverse())r(t[0]);if(e.target!==`openapi-3.0`)for(let t of e.seen.entries())Pl(t[1].def??t[1].schema);for(let t of e.deferred)t();if(e.intersections.length){let t=new Map;for(let n of e.seen.values())for(let e of[n.schema,n.def]){let n=e?.allOf;if(!Array.isArray(n))continue;let r=t.get(n);r?r.push(e):t.set(n,[e])}for(let n of e.intersections)for(let e of t.get(n)??[])zl(e)}}let i={};if(e.target===`draft-2020-12`?i.$schema=`https://json-schema.org/draft/2020-12/schema`:e.target===`draft-07`?i.$schema=`http://json-schema.org/draft-07/schema#`:e.target===`draft-04`?i.$schema=`http://json-schema.org/draft-04/schema#`:e.target,e.external?.uri){let n=e.external.registry.get(t)?.id;if(!n)throw Error("Schema is missing an `id` property");i.$id=e.external.uri(n)}kl(i,n.defId?n.schema:n.def??n.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&i.id===a&&delete i.id;let o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let t of e.seen.entries()){let e=t[1];e.def&&e.defId&&(e.def.id===e.defId&&delete e.def.id,Vr(o,e.defId,e.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target===`draft-2020-12`?i.$defs=o:i.definitions=o);try{let n=JSON.parse(JSON.stringify(i));return Object.defineProperty(n,"~standard",{value:{...t[`~standard`],jsonSchema:{input:Hl(t,`input`,e.processors),output:Hl(t,`output`,e.processors)}},enumerable:!1,writable:!1}),n}catch{throw Error(`Error converting schema to JSON.`)}}function I(e,t){let n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);let r=e._zod.def;if(r.type===`transform`)return!0;if(r.type===`array`)return I(r.element,n);if(r.type===`set`)return I(r.valueType,n);if(r.type===`lazy`)return I(r.getter(),n);if(r.type===`promise`||r.type===`optional`||r.type===`nonoptional`||r.type===`nullable`||r.type===`readonly`||r.type==="default"||r.type===`prefault`||r.type===`catch`)return I(r.innerType,n);if(r.type===`intersection`)return I(r.left,n)||I(r.right,n);if(r.type===`record`||r.type===`map`)return I(r.keyType,n)||I(r.valueType,n);if(r.type===`pipe`)return e._zod.traits.has(`$ZodCodec`)?!0:I(r.in,n)||I(r.out,n);if(r.type===`object`){for(let e in r.shape)if(I(r.shape[e],n))return!0;return!1}if(r.type===`union`){for(let e of r.options)if(I(e,n))return!0;return!1}if(r.type===`tuple`){for(let e of r.items)if(I(e,n))return!0;return!!(r.rest&&I(r.rest,n))}return!1}var Vl=(e,t={})=>n=>{let r=Al({...n,processors:t});return F(e,r),Nl(r,e),Bl(r,e)},Hl=(e,t,n={})=>r=>{let{libraryOptions:i,target:a}=r??{},o=Al({...i??{},target:a,io:t,processors:n});return F(e,o),Nl(o,e),Bl(o,e)},Ul=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},Wl=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},Gl=(e,t)=>{Ul(e,`minimum`,t),Wl(e,`maximum`,t)},Kl=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},ql=(e,t)=>{e.patterns??=new Set,e.patterns.add(t)},Jl=(e,t)=>{e.mime=e.mime?e.mime.filter(e=>t.includes(e)):[...t]},Yl=(e,t)=>{e.format=t,t.includes(`int`)&&(e.isInt=!0)},Xl=(e,t)=>Ul(e,`minimum`,t.minimum),Zl=(e,t)=>Wl(e,`maximum`,t.maximum),Ql=e=>(t,n)=>{Yl(t,n.format);let[r,i]=e[n.format];Ul(t,`minimum`,r),Wl(t,`maximum`,i)},$l={greater_than:(e,t)=>Ul(e,t.inclusive?`minimum`:`exclusiveMinimum`,t.value),less_than:(e,t)=>Wl(e,t.inclusive?`maximum`:`exclusiveMaximum`,t.value),multiple_of:(e,t)=>Kl(e,t.value),number_format:Ql(si),bigint_format:Ql(ci),min_length:Xl,max_length:Zl,length_equals:(e,t)=>Gl(e,t.length),min_size:Xl,max_size:Zl,size_equals:(e,t)=>Gl(e,t.size),string_format:(e,t)=>{Yl(e,t.format),t.pattern&&ql(e,t.pattern),(t.format===`base64`||t.format===`base64url`)&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>Jl(e,t.mime)};function eu(e){let t={},n=e._zod.def,r=e._zod.traits.has(`$ZodCheck`)?[e,...n.checks??[]]:n.checks??[];for(let e of r)$l[e._zod.def.check]?.(t,e._zod.def);let i=e._zod.bag;i.minimum!==void 0&&Ul(t,`minimum`,i.minimum),i.exclusiveMinimum!==void 0&&Ul(t,`exclusiveMinimum`,i.exclusiveMinimum),i.maximum!==void 0&&Wl(t,`maximum`,i.maximum),i.exclusiveMaximum!==void 0&&Wl(t,`exclusiveMaximum`,i.exclusiveMaximum),i.multipleOf!==void 0&&Kl(t,i.multipleOf),i.format!==void 0&&(t.format??=i.format,i.format.includes(`int`)&&(t.isInt=!0)),i.mime&&Jl(t,i.mime);for(let e of i.patterns??[])ql(t,e);return t}var tu={guid:`uuid`,url:`uri`,datetime:`date-time`,json_string:`json-string`,regex:``},nu=new Map([[rs,Va],[as,Ha]]),ru=e=>nu.get(e)??e,iu=(e,t,n,r)=>{let i=n;i.type=`string`;let{minimum:a,maximum:o,format:s,patterns:c,contentEncoding:l,laxFormat:u}=eu(e);if(typeof a==`number`&&(i.minLength=a),typeof o==`number`&&(i.maxLength=o),s&&(i.format=tu[s]??s,i.format===``&&delete i.format,(s===`time`||u)&&delete i.format),l&&(i.contentEncoding=l),c&&c.size>0){let e=[...c].map(ru);e.length===1?i.pattern=e[0].source:e.length>1&&(i.allOf=[...e.map(e=>({...t.target===`draft-07`||t.target===`draft-04`||t.target===`openapi-3.0`?{type:`string`}:{},pattern:e.source}))])}},au=(e,t,n,r)=>{let i=n,{minimum:a,maximum:o,multipleOf:s,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=eu(e);i.type=u?`integer`:`number`;let d=typeof l==`number`&&l>=(a??-1/0),f=typeof c==`number`&&c<=(o??1/0),p=t.target===`draft-04`||t.target===`openapi-3.0`;if(d?p?(i.minimum=l,i.exclusiveMinimum=!0):i.exclusiveMinimum=l:typeof a==`number`&&(i.minimum=a),f?p?(i.maximum=c,i.exclusiveMaximum=!0):i.exclusiveMaximum=c:typeof o==`number`&&(i.maximum=o),s){let n=new Set;for(let a of s)Number.isFinite(a)&&a!==0?n.add(Math.abs(a)):jl(e,t,i,r,`A multipleOf divisor of ${a} cannot be represented in JSON Schema`);let[a,...o]=n;a!==void 0&&(i.multipleOf=a),o.length&&(i.allOf=[...i.allOf??[],...o.map(e=>({multipleOf:e}))])}},ou=(e,t,n,r)=>{n.type=`boolean`},su=(e,t,n,r)=>{n.not={}},cu=(e,t,n,r)=>{let i=jr(e._zod.def.entries);i.length===0?n.not={}:(i.every(e=>typeof e==`number`)&&(n.type=`number`),i.every(e=>typeof e==`string`)&&(n.type=`string`),n.enum=i)},lu=(e,t,n,r)=>{let i=e._zod.def;if(i.values.length===0){n.not={};return}let a=[];for(let o of i.values)if(o===void 0){if(jl(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o==`bigint`){if(jl(e,t,n,r,`BigInt literals cannot be represented in JSON Schema`))return;a.push(Number(o))}else a.push(o);if(a.length!==0){if(a.length===1){let e=a[0];n.type=e===null?`null`:typeof e,t.target===`draft-04`||t.target===`openapi-3.0`?n.enum=[e]:n.const=e}else a.every(e=>typeof e==`number`)&&(n.type=`number`),a.every(e=>typeof e==`string`)&&(n.type=`string`),a.every(e=>typeof e==`boolean`)&&(n.type=`boolean`),a.every(e=>e===null)&&(n.type=`null`),n.enum=a}},uu=(e,t,n,r)=>{jl(e,t,n,r,`Custom types cannot be represented in JSON Schema`)},du=(e,t,n,r)=>{jl(e,t,n,r,`Transforms cannot be represented in JSON Schema`)},fu=(e,t,n,r)=>{let i=n,a=e._zod.def,{minimum:o,maximum:s}=eu(e);typeof o==`number`&&(i.minItems=o),typeof s==`number`&&(i.maxItems=s),i.type=`array`,i.items=F(a.element,t,{...r,path:[...r.path,`items`]})};function pu(e){let t=e._zod.def;return t.type===`pipe`&&t.in._zod.traits.has(`$ZodTransform`)?pu(t.out):t.type===`catch`?pu(t.innerType):e._zod.optin}var mu=(e,t,n,r)=>{let i=n,a=e._zod.def,o=a.shape;if(Object.getOwnPropertySymbols(o).length&&jl(e,t,i,r,`Symbol keys cannot be represented in JSON Schema`))return;i.type=`object`,i.properties={};for(let e in o)Vr(i.properties,e,F(o[e],t,{...r,path:[...r.path,`properties`,e]}));let s=[];for(let e of Object.keys(o)){let n=a.shape[e];(t.io===`input`?pu(n)===void 0:n._zod.optout===void 0)&&s.push(e)}s.length>0&&(i.required=s),a.catchall?._zod.def.type===`never`?i.additionalProperties=!1:a.catchall?a.catchall&&(i.additionalProperties=F(a.catchall,t,{...r,path:[...r.path,`additionalProperties`]})):t.io===`output`&&(i.additionalProperties=!1)},hu=(e,t,n,r)=>{let i=e._zod.def,a=i.inclusive===!1,o=i.options.map((e,n)=>F(e,t,{...r,path:[...r.path,a?`oneOf`:`anyOf`,n]}));a?n.oneOf=o:n.anyOf=o},gu=(e,t,n,r)=>{let i=e._zod.def,a=F(i.left,t,{...r,path:[...r.path,`allOf`,0]}),o=F(i.right,t,{...r,path:[...r.path,`allOf`,1]}),s=e=>`allOf`in e&&Object.keys(e).length===1,c=[...s(a)?a.allOf:[a],...s(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)},_u=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`array`;let o=t.target===`draft-2020-12`?`prefixItems`:`items`,s=t.target===`draft-2020-12`||t.target===`openapi-3.0`?`items`:`additionalItems`,c=a.items.map((e,n)=>F(e,t,{...r,path:[...r.path,o,n]})),l=a.rest?F(a.rest,t,{...r,path:[...r.path,s,...t.target===`openapi-3.0`?[a.items.length]:[]]}):null,u=a.items.length;for(;u>0;){let e=a.items[u-1];if(!(t.io===`input`?pu(e)!==void 0:e._zod.optout===`optional`))break;u--}let d=a.items.length,f=!a.rest;t.target===`draft-2020-12`?(i.prefixItems=c,f?i.items=!1:l&&(i.items=l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):t.target===`openapi-3.0`?(i.items={anyOf:c},l&&i.items.anyOf.push(l),u>0&&(i.minItems=u),f&&(i.maxItems=d)):(i.items=c,f?i.additionalItems=!1:l&&(i.additionalItems=l),u>0&&(i.minItems=u),f&&(i.maxItems=d));let{minimum:p,maximum:m}=eu(e);typeof p==`number`&&(i.minItems=p),typeof m==`number`&&(i.maxItems=m)};function vu(e,t,n){if(t.$ref){if(n.has(t))return t;n.add(t);let r=e.get(t)?.def;if(!r)return t;let i=vu(e,r,n);return i===r?t:i}for(let r of[`anyOf`,`oneOf`]){let i=t[r];if(!Array.isArray(i))continue;let a=i.map(t=>vu(e,t,n));a.some((e,t)=>e!==i[t])&&(t={...t,[r]:a})}let r=Array.isArray(t.type)?t.type:[t.type],i=!r.includes(`string`)&&r.some(e=>e===`number`||e===`integer`),a=t.enum??(t.const===void 0?void 0:[t.const]);if(!i&&!a?.some(e=>typeof e==`number`))return t;let{minimum:o,maximum:s,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:d,id:f,...p}=t;return p.enum?p.enum=p.enum.map(e=>typeof e==`number`?String(e):e):typeof p.const==`number`&&(p.const=String(p.const)),i&&(p.type=`string`,a||(p.pattern=(r.includes(`number`)?$a:Qa).source)),p}var yu=new WeakMap;function bu(e){let t=new Map;for(let n of e.seen.values())n.def&&!t.has(n.schema)&&t.set(n.schema,n);let n=new Map;for(let r of yu.get(e)??[]){let i=e.seen.get(r),a=(i?.def??i?.schema)?.propertyNames;if(!a||a===!0||n.has(a))continue;let o=vu(t,a,new Set);o!==a&&n.set(a,o)}if(n.size)for(let t of e.seen.values())for(let e of[t.schema,t.def]){let t=e&&n.get(e.propertyNames);t&&(e.propertyNames=t)}}var xu=(e,t,n,r)=>{let i=n,a=e._zod.def;i.type=`object`;let o=a.keyType,s=eu(o).patterns;if(a.mode===`loose`&&s&&s.size>0){let e=F(a.valueType,t,{...r,path:[...r.path,`patternProperties`,`*`]});i.patternProperties={};for(let t of s)Vr(i.patternProperties,ru(t).source,e)}else{if(t.target===`draft-07`||t.target===`draft-2020-12`){i.propertyNames=F(a.keyType,t,{...r,path:[...r.path,`propertyNames`]});let n=yu.get(t);n||(n=[],yu.set(t,n),t.deferred.push(()=>bu(t))),n.push(e)}i.additionalProperties=F(a.valueType,t,{...r,path:[...r.path,`additionalProperties`]})}let c=o._zod.values,l=t.io===`input`&&pu(a.valueType)!==void 0;if(c&&!a.partial&&!l){let e=[...c].filter(e=>typeof e==`string`||typeof e==`number`);e.length>0&&(i.required=e.map(String))}},Su=(e,t,n,r)=>{let i=e._zod.def,a=F(i.innerType,t,r),o=t.seen.get(e);t.target===`openapi-3.0`?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[a,{type:`null`}]},Cu=(e,t,n,r)=>{let i=e._zod.def;F(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},wu=Symbol();function Tu(e,t,n,r,i){let a=!1,o=JSON.stringify(e,(e,t)=>typeof t==`bigint`?(a=!0,null):t);return a?(jl(t,n,r,i,`BigInt defaults cannot be represented in JSON Schema`),wu):JSON.parse(o)}var Eu=(e,t,n,r)=>{let i=e._zod.def;F(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o=Tu(i.defaultValue,e,t,n,r);o!==wu&&(n.default=o)},Du=(e,t,n,r)=>{let i=e._zod.def;F(i.innerType,t,r);let a=t.seen.get(e);if(a.ref=i.innerType,t.io!==`input`)return;let o=Tu(i.defaultValue,e,t,n,r);o!==wu&&(n._prefault=o)},Ou=(e,t,n,r)=>{let i=e._zod.def;F(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType;let o;try{o=i.catchValue(void 0)}catch{jl(e,t,n,r,`Dynamic catch values are not supported in JSON Schema`);return}n.default=o},ku=(e,t,n,r)=>{let i=e._zod.def,a=i.in._zod.traits.has(`$ZodTransform`),o=t.io===`input`?a?i.out:i.in:i.out;F(o,t,r);let s=t.seen.get(e);s.ref=o},Au=(e,t,n,r)=>{let i=e._zod.def;F(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType,n.readOnly=!0},ju=(e,t,n,r)=>{let i=e._zod.def;F(i.innerType,t,r);let a=t.seen.get(e);a.ref=i.innerType},Mu=(e,t,n,r)=>{let i=e._zod.innerType;F(i,t,r);let a=t.seen.get(e);a.ref=i},Nu=new WeakSet([Object.prototype,Error.prototype]);function Pu(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let e=n(this);return Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0}),e},set(e){Object.defineProperty(this,t,{value:e,configurable:!0,writable:!0})}})}var Fu=j(`ZodError`,(e,t)=>{ta.init(e,t),e.name=`ZodError`;let n=Object.getPrototypeOf(e);Nu.has(n)||(Nu.add(n),Pu(n,`format`,e=>t=>ia(e,t)),Pu(n,`flatten`,e=>t=>ra(e,t)),Pu(n,`addIssue`,e=>t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,Nr,2)}),Pu(n,`addIssues`,e=>t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,Nr,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),Iu=oa(Fu),Lu=sa(Fu),Ru=ca(Fu),zu=ua(Fu),Bu=ga(Fu),Vu=_a(Fu),Hu=va(Fu),Uu=ya(Fu),Wu=ba(Fu),Gu=xa(Fu),Ku=Sa(Fu),qu=Ca(Fu);function Ju(){Ji.localeError||Yi(xc())}function Yu(){Ji.memoizer||Yi({memoizer:vc()})}var L=j(`ZodType`,(e,t)=>(Ju(),N.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(Jr(t,{checks:[...t.checks??[],...e.map(e=>typeof e==`function`?{_zod:{check:e,def:{check:`custom`},onattach:[]}}:e)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return ii(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(mf(e,t))},superRefine(e,t){return this.check(hf(e,t))},overwrite(e){return this.check(yl(e))},optional(){return qd(this)},exactOptional(){return Yd(this)},nullable(){return Zd(this)},nullish(){return qd(Zd(this))},nonoptional(e){return rf(this,e)},array(){return V(this)},or(e){return Nd([this,e])},and(e){return Fd(this,e)},transform(e){return cf(this,Gd(e))},default(e){return $d(this,e)},prefault(e){return tf(this,e)},catch(e){return of(this,e)},pipe(e){return cf(this,e)},readonly(){return uf(this)},describe(e){let t=this.clone();return Tc.add(t,{description:e}),t},meta(...e){if(e.length===0)return Tc.get(this);let t=this.clone();return Tc.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return Mi(this,`~standard`,{...To(this),jsonSchema:{input:Hl(this,`input`),output:Hl(this,`output`)}})},set"~standard"(e){ji(this,`~standard`,e)},parse:function e(t,n){return Iu(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await Lu(this,t,n,{callee:e})},safeParse(e,t){return Ru(this,e,t)},async safeParseAsync(e,t){return zu(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){ji(this,`spa`,e)},validate(e,t){return pa(this,e,t)},validateAsync(e,t){return ha(this,e,t)},encode:function e(t,n){return Bu(this,t,n,{callee:e})},decode:function e(t,n){return Vu(this,t,n,{callee:e})},encodeAsync:async function e(t,n){return await Hu(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await Uu(this,t,n,{callee:e})},safeEncode(e,t){return Wu(this,e,t)},safeDecode(e,t){return Gu(this,e,t)},async safeEncodeAsync(e,t){return Ku(this,e,t)},async safeDecodeAsync(e,t){return qu(this,e,t)},toJSONSchema(e){return Vl(this,{})(e)},get description(){return Tc.get(this)?.description},get _def(){return this._zod.def}}),Xu=j(`_ZodString`,(e,t)=>{Eo.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>iu(e,t,n,r)},Ni({format:e=>eu(e).format??null,minLength:e=>eu(e).minimum??null,maxLength:e=>eu(e).maximum??null},{regex(...e){return this.check(pl(...e))},includes(...e){return this.check(gl(...e))},startsWith(...e){return this.check(_l(...e))},endsWith(...e){return this.check(vl(...e))},min(...e){return this.check(dl(...e))},max(...e){return this.check(ul(...e))},length(...e){return this.check(fl(...e))},nonempty(...e){return this.check(dl(1,...e))},lowercase(e){return this.check(ml(e))},uppercase(e){return this.check(hl(e))},trim(){return this.check(xl())},normalize(...e){return this.check(bl(...e))},toLowerCase(){return this.check(Sl())},toUpperCase(){return this.check(Cl())},slugify(){return this.check(wl())}})),Zu=j(`ZodString`,(e,t)=>{Eo.init(e,t),Xu.init(e,t)},{email(e){return this.check(Oc(nd,e))},url(e){return this.check(Pc(ad,e))},jwt(e){return this.check(Yc(bd,e))},emoji(e){return this.check(Fc(od,e))},guid(e){return this.check(kc(rd,e))},uuid(e){return this.check(Ac(id,e))},uuidv4(e){return this.check(jc(id,e))},uuidv6(e){return this.check(Mc(id,e))},uuidv7(e){return this.check(Nc(id,e))},nanoid(e){return this.check(Ic(sd,e))},cuid(e){return this.check(Lc(cd,e))},cuid2(e){return this.check(Rc(ld,e))},ulid(e){return this.check(zc(ud,e))},base64(e){return this.check(Kc(_d,e))},base64url(e){return this.check(qc(vd,e))},xid(e){return this.check(Bc(dd,e))},ksuid(e){return this.check(Vc(fd,e))},ipv4(e){return this.check(Hc(pd,e))},ipv6(e){return this.check(Uc(md,e))},cidrv4(e){return this.check(Wc(hd,e))},cidrv6(e){return this.check(Gc(gd,e))},e164(e){return this.check(Jc(yd,e))},datetime(e){return this.check(Xc(Qu,e))},date(e){return this.check(Zc($u,e))},time(e){return this.check(Qc(ed,e))},duration(e){return this.check($c(td,e))}});function R(e){return Dc(Zu,e)}var z=j(`ZodStringFormat`,(e,t)=>{P.init(e,t),Xu.init(e,t)}),Qu=j(`ZodISODateTime`,(e,t)=>{Go.init(e,t),z.init(e,t)}),$u=j(`ZodISODate`,(e,t)=>{Ko.init(e,t),z.init(e,t)}),ed=j(`ZodISOTime`,(e,t)=>{qo.init(e,t),z.init(e,t)}),td=j(`ZodISODuration`,(e,t)=>{Jo.init(e,t),z.init(e,t)}),nd=j(`ZodEmail`,(e,t)=>{ko.init(e,t),z.init(e,t)}),rd=j(`ZodGUID`,(e,t)=>{Do.init(e,t),z.init(e,t)}),id=j(`ZodUUID`,(e,t)=>{Oo.init(e,t),z.init(e,t)}),ad=j(`ZodURL`,(e,t)=>{Lo.init(e,t),z.init(e,t)}),od=j(`ZodEmoji`,(e,t)=>{Ro.init(e,t),z.init(e,t)}),sd=j(`ZodNanoID`,(e,t)=>{zo.init(e,t),z.init(e,t)}),cd=j(`ZodCUID`,(e,t)=>{Bo.init(e,t),z.init(e,t)}),ld=j(`ZodCUID2`,(e,t)=>{Vo.init(e,t),z.init(e,t)}),ud=j(`ZodULID`,(e,t)=>{Ho.init(e,t),z.init(e,t)}),dd=j(`ZodXID`,(e,t)=>{Uo.init(e,t),z.init(e,t)}),fd=j(`ZodKSUID`,(e,t)=>{Wo.init(e,t),z.init(e,t)}),pd=j(`ZodIPv4`,(e,t)=>{Yo.init(e,t),z.init(e,t)}),md=j(`ZodIPv6`,(e,t)=>{Qo.init(e,t),z.init(e,t)}),hd=j(`ZodCIDRv4`,(e,t)=>{$o.init(e,t),z.init(e,t)}),gd=j(`ZodCIDRv6`,(e,t)=>{ts.init(e,t),z.init(e,t)}),_d=j(`ZodBase64`,(e,t)=>{is.init(e,t),z.init(e,t)}),vd=j(`ZodBase64URL`,(e,t)=>{ss.init(e,t),z.init(e,t)}),yd=j(`ZodE164`,(e,t)=>{cs.init(e,t),z.init(e,t)}),bd=j(`ZodJWT`,(e,t)=>{us.init(e,t),z.init(e,t)}),xd=j(`ZodNumber`,(e,t)=>{ds.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>au(e,t,n,r),e.isFinite=!0},Ni({minValue:e=>{let{minimum:t,exclusiveMinimum:n}=eu(e);return Math.max(t??-1/0,n??-1/0)},maxValue:e=>{let{maximum:t,exclusiveMaximum:n}=eu(e);return Math.min(t??1/0,n??1/0)},isInt:e=>{let{isInt:t,multipleOf:n}=eu(e);return!!t||!!n?.some(Number.isSafeInteger)},format:e=>eu(e).format??null},{gt(e,t){return this.check(sl(e,t))},gte(e,t){return this.check(cl(e,t))},min(e,t){return this.check(cl(e,t))},lt(e,t){return this.check(al(e,t))},lte(e,t){return this.check(ol(e,t))},max(e,t){return this.check(ol(e,t))},int(e){return this.check(Cd(e))},safe(e){return this.check(Cd(e))},positive(e){return this.check(sl(0,e))},nonnegative(e){return this.check(cl(0,e))},negative(e){return this.check(al(0,e))},nonpositive(e){return this.check(ol(0,e))},multipleOf(e,t){return this.check(ll(e,t))},step(e,t){return this.check(ll(e,t))},finite(){return this}}));function B(e){return el(xd,e)}var Sd=j(`ZodNumberFormat`,(e,t)=>{fs.init(e,t),xd.init(e,t)});function Cd(e){return tl(Sd,e)}var wd=j(`ZodBoolean`,(e,t)=>{ps.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ou(e,t,n,r)});function Td(e){return nl(wd,e)}var Ed=j(`ZodUnknown`,(e,t)=>{ms.init(e,t),L.init(e,t),e._zod.processJSONSchema=(e,t,n)=>void 0});function Dd(){return rl(Ed)}var Od=j(`ZodNever`,(e,t)=>{hs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>su(e,t,n,r)});function kd(e){return il(Od,e)}var Ad=j(`ZodArray`,(e,t)=>{Yu(),ys.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>fu(e,t,n,r),e.element=t.element},{min(e,t){return this.check(dl(e,t))},nonempty(e){return this.check(dl(1,e))},max(e,t){return this.check(ul(e,t))},length(e,t){return this.check(fl(e,t))},unwrap(){return this.element}});function V(e,t){return Tl(Ad,e,t)}var jd=j(`ZodObject`,(e,t)=>{Yu(),Ts.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>mu(e,t,n,r),zi(e,`shape`,e=>e._zod.def.shape,!1)},{keyof(){return Vd(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Jr(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Jr(this._zod.def,{catchall:Dd()}))},loose(){return this.clone(Jr(this._zod.def,{catchall:Dd()}))},strict(){return this.clone(Jr(this._zod.def,{catchall:kd()}))},strip(){return this.clone(Jr(this._zod.def,{catchall:void 0}))},extend(e){return fi(this,e)},safeExtend(e){return mi(this,e)},merge(e){return hi(this,e)},pick(e){return li(this,e)},omit(e){return di(this,e)},partial(...e){return gi(Kd,this,e[0])},exactPartial(...e){return gi(Jd,this,e[0],`exactPartial`)},required(...e){return _i(nf,this,e[0])}});function H(e,t){return new jd({type:`object`,shape:e,catchall:kd(),...k(t)})}var Md=j(`ZodUnion`,(e,t)=>{Ds.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>hu(e,t,n,r),e.options=t.options});function Nd(e,t){return new Md({type:`union`,options:e,...k(t)})}var Pd=j(`ZodIntersection`,(e,t)=>{Os.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>gu(e,t,n,r)});function Fd(e,t){return new Pd({type:`intersection`,left:e,right:t})}var Id=j(`ZodTuple`,(e,t)=>{Yu(),js.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>_u(e,t,n,r)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){let e=this._zod.def;if(e.checks?.length)throw Error(`.partial() cannot be used on tuple schemas containing refinements`);return this.clone({...e,items:e.items.map(e=>new Kd({type:`optional`,innerType:e}))})}});function Ld(e,t,n){let r=t instanceof N;return new Id({type:`tuple`,items:e,rest:r?t:null,...k(r?n:t)})}var Rd=j(`ZodRecord`,(e,t)=>{Yu(),Fs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>xu(e,t,n,r),e.keyType=t.keyType,e.valueType=t.valueType});function U(e,t,n){return!t||!t._zod?new Rd({type:`record`,keyType:R(),valueType:e,...k(t)}):new Rd({type:`record`,keyType:e,valueType:t,...k(n)})}function zd(e,t,n){return new Rd({type:`record`,keyType:e,valueType:t,...k(n),partial:!0})}var Bd=j(`ZodEnum`,(e,t)=>{Is.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>cu(e,t,n,r),e.enum=t.entries,e.options=[...e._zod.values];let n=new Set(Object.keys(t.entries));e.extract=(e,r)=>{let i={};for(let r of e)if(n.has(r))i[r]=t.entries[r];else throw Error(`Key ${r} not found in enum`);return new Bd({...t,checks:[],...k(r),entries:i})},e.exclude=(e,r)=>{let i={...t.entries};for(let t of e)if(n.has(t))delete i[t];else throw Error(`Key ${t} not found in enum`);return new Bd({...t,checks:[],...k(r),entries:i})}});function Vd(e,t){return new Bd({type:`enum`,entries:Array.isArray(e)?Object.fromEntries(e.map(e=>[e,e])):e,...k(t)})}var Hd=j(`ZodLiteral`,(e,t)=>{Ls.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>lu(e,t,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function Ud(e,t){return new Hd({type:`literal`,values:Array.isArray(e)?e:[e],...k(t)})}var Wd=j(`ZodTransform`,(e,t)=>{Yu(),Rs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>du(e,t,n,r),e._zod.parse=(n,r)=>{if(r.direction===`backward`)throw new qi(e.constructor.name);n.addIssue=r=>{if(typeof r==`string`)n.issues.push(ki(r,n.value,t));else{let t=r;t.fatal&&(t.continue=!1),t.code??=`custom`,`input`in t||(t.input=n.value),t.inst??=e,n.issues.push(ki(t))}};let i=t.transform(n.value,n);return i instanceof Promise?i.then(e=>(n.value=e,n)):(n.value=i,n)}});function Gd(e){return new Wd({type:`transform`,transform:e})}var Kd=j(`ZodOptional`,(e,t)=>{Bs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ju(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function qd(e){return new Kd({type:`optional`,innerType:e})}var Jd=j(`ZodExactOptional`,(e,t)=>{Vs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ju(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Yd(e){return new Jd({type:`optional`,innerType:e})}var Xd=j(`ZodNullable`,(e,t)=>{Hs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Su(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function Zd(e){return new Xd({type:`nullable`,innerType:e})}var Qd=j(`ZodDefault`,(e,t)=>{Us.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Eu(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function $d(e,t){return new Qd({type:`default`,innerType:e,get defaultValue(){return typeof t==`function`?t():ti(t)}})}var ef=j(`ZodPrefault`,(e,t)=>{Gs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Du(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function tf(e,t){return new ef({type:`prefault`,innerType:e,get defaultValue(){return typeof t==`function`?t():ti(t)}})}var nf=j(`ZodNonOptional`,(e,t)=>{Ks.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Cu(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function rf(e,t){return new nf({type:`nonoptional`,innerType:e,...k(t)})}var af=j(`ZodCatch`,(e,t)=>{Ys.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Ou(e,t,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function of(e,t){return new af({type:`catch`,innerType:e,catchValue:typeof t==`function`?t:Vi(t)})}var sf=j(`ZodPipe`,(e,t)=>{Xs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>ku(e,t,n,r),e.in=t.in,e.out=t.out});function cf(e,t){return new sf({type:`pipe`,in:e,out:t})}var lf=j(`ZodReadonly`,(e,t)=>{Qs.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Au(e,t,n,r),e.unwrap=()=>e._zod.def.innerType});function uf(e){return new lf({type:`readonly`,innerType:e})}var df=j(`ZodLazy`,(e,t)=>{ec.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>Mu(e,t,n,r),e.unwrap=()=>e._zod.def.getter()});function ff(e){return new df({type:`lazy`,getter:e})}var pf=j(`ZodCustom`,(e,t)=>{tc.init(e,t),L.init(e,t),e._zod.processJSONSchema=(t,n,r)=>uu(e,t,n,r)});function mf(e,t={}){return El(pf,e,t)}function hf(e,t){return Dl(e,t)}var W=R().regex(/^[a-z0-9_]+$/,`identificador: només minúscules, xifres i _`),gf=Vd([`historica`,`versemblant`,`fantastica`]),_f=Nd([R().min(1),V(R().min(1)).min(1)]),G=R(),K=Nd([G,V(Nd([G,H({conte:G}),H({vers:G})])).min(1)]),vf=H({missio:W.optional(),estat:B().int().optional(),estat_menor:B().int().optional(),estat_minim:B().int().optional(),te:W.optional(),estadistica:W.optional(),minim:B().optional(),nit:Td().optional(),sala:W.optional(),missions_completes:V(W).min(1).optional(),qualitat_minima:B().optional(),fidelitat_minima:B().optional(),text_conte:V(R().min(1)).min(1).optional(),talent:W.optional()}).superRefine((e,t)=>{Object.keys(e).length===0&&t.addIssue({code:`custom`,message:`condició buida`});let n=[e.estat,e.estat_menor,e.estat_minim].filter(e=>e!==void 0).length;e.missio&&n!==1&&t.addIssue({code:`custom`,message:`«missio» necessita exactament un de: estat, estat_menor, estat_minim`}),!e.missio&&n&&t.addIssue({code:`custom`,message:`estat sense «missio»`}),e.estadistica===void 0!=(e.minim===void 0)&&t.addIssue({code:`custom`,message:`«estadistica» i «minim» van junts`})}),yf=Nd([vf,V(vf).min(1)]),bf=Nd([B().int(),H({base:B(),qualitat:B().optional(),talents:Td().optional(),fidelitat:H({sobre:B(),factor:B()}).optional()})]),xf=[`content`,`contrariat`],Sf=[`dona`,`treu`,`inicia`,`completa`,`apren`,`saber`,`diners`,`paper`,`diu`,`narra`,`pista`,`guany`,`dia_minim`,`minut`,`situa`,`bloc_sala`,`neteja_imatges`,`cara`,`fi_capitol`,`si`],q=ff(()=>H({dona:W.optional(),treu:W.optional(),inicia:W.optional(),completa:W.optional(),apren:W.optional(),saber:bf.optional(),diners:B().int().optional(),paper:B().int().optional(),diu:K.optional(),narra:K.optional(),pista:K.optional(),guany:K.optional(),dia_minim:B().int().optional(),minut:B().int().min(0).max(1439).optional(),situa:W.optional(),bloc_sala:H({nom:G,descripcio:K}).optional(),neteja_imatges:Ud(!0).optional(),cara:H({pnj:W,expressio:Vd(xf)}).optional(),fi_capitol:K.optional(),si:yf.optional(),fa:V(q).optional(),altrament:V(q).optional()}).superRefine((e,t)=>{let n=Sf.filter(t=>e[t]!==void 0).length;n!==1&&t.addIssue({code:`custom`,message:`cada efecte fa una sola cosa (n'hi ha ${n}): ${Object.keys(e).join(`, `)}`}),e.si!==void 0&&!e.fa&&t.addIssue({code:`custom`,message:`un efecte amb «si» necessita «fa»`}),e.si===void 0&&(e.fa||e.altrament)&&t.addIssue({code:`custom`,message:`«fa» i «altrament» només van amb «si»`})})),Cf={natura:gf,font:_f.optional()},wf=H({id:W,text:G,definicio:G,...Cf}),Tf=H({id:W,nom:G,alies:V(R().min(1)).min(1),descripcio:G,menjar:H({anim:B().int(),missatge:G}).optional(),...Cf}),Ef=H({text:G,llegit:G.optional(),mirada:B().int().optional(),paraula:W.optional(),saber:B().int().optional(),natura:gf.optional(),font:_f.optional()}),Df=H({mots:V(R().min(1)).min(1),preu:B().int().min(0),nomes_de_dia:Td().optional(),fora_de_lloc:G,sense_diners:G,fa:V(q),rebaixa:H({si:yf,preu:B().int().min(0),fa:V(q)}).optional()}),Of=Vd([`n`,`s`,`e`,`o`,`amunt`,`avall`,`dins`,`fora`]),kf=H({id:W,nom:G,zona:Vd([`ciutat`,`porta`,`fora`]),...Cf,descripcio:K,descripcio_nit:K.optional(),pnj:V(W).optional(),sortides:zd(Of,W),porta_muralla:Of.optional(),detalls:U(R(),Ef).optional(),ven:V(Df).optional(),entrada:H({si:yf,fa:V(q).min(1)}).optional(),escena:R().optional(),escena_nit:R().optional(),figures:U(W,H({x:B().min(0).max(100),y:B().min(0).max(100),alt:B().positive().max(100)})).optional(),mapa:Ld([B(),B()]).optional(),destacada:Td().optional(),interior_de:W.optional(),interior:Td().optional()}),Af=Nd([H({si:yf.optional(),fa:V(q).optional(),diu:K.optional()}),H({altrament:V(K).min(1)})]),jf=H({text:G,paraula:W.optional(),natura:gf.optional(),font:_f.optional()}),Mf=H({id:W,nom:G,alies:V(R().min(1)).min(1),descripcio:G,retrat:R().optional(),cos_sencer:Td().optional(),expressions:zd(Vd(xf),R()).optional(),nomes_de_dia:Td().optional(),...Cf,dialeg:V(Af).optional(),temes:U(R(),jf).optional(),rep:U(W,V(q).min(1)).optional(),escolta:Td().optional()}),Nf=H({id:W,nom:G,objectiu:G,...Cf,opcional:Td().optional(),escriptura:H({genere:W,sala:W.optional(),requisit:V(R().min(1)).optional(),mestre:W.optional(),paper_del_client:Td().optional(),si_no_te:W.optional(),rima_obligada:H({versos:V(B().int().min(1)).min(1),amb:G}).optional(),sense_deixar:Td().optional(),exit:V(q).min(1),fracas:V(q).min(1),copiada:V(q).min(1).optional()}).optional(),copia:H({sala:W,text:G,exigencia:H({base:B(),per_mirada:B(),mirada_ref:B(),minima:B()}),exit:V(q).min(1),fracas:V(q).min(1),repeticio:H({exit:V(q).min(1),feta_avui:K}).optional()}).optional(),endevinalla:H({sala:W,respostes:V(R().min(1)).min(1),encert:V(q).min(1),error:V(q).min(1)}).optional(),inici_automatic:H({si:yf,fa:V(q).min(1)}).optional()}),Pf=H({id:W,branca:W,cami:G,nom:G,nivell:B().int().min(1),requereix:W.optional(),descripcio:G,efectes:H({qualitat:U(W,B()).optional(),saber:U(W,B()).optional(),estadistica:U(W,B().int()).optional(),desbloqueja:W.optional(),rima_assonant_plena:V(W).optional(),cost_vers:B().int().optional(),qualitat_tipus:zd(Vd([`vers`,`prosa`]),B()).optional(),cost:U(W,B().int().min(0)).optional(),saber_lliure:U(W,B()).optional(),estadistica_alternativa:H({tipus:Vd([`vers`,`prosa`]),estadistica:W}).optional(),oral:V(W).min(1).optional(),contar:H({generes:V(W).min(1),qualitat_minima:B()}).optional(),cita_final:H({genere:W,qualitat_minima:B()}).optional()}),...Cf}),Ff=H({id:W,titol:G,avis:G,s_obre_amb:W,tancada:G}),If=V(R().min(1)).min(1),Lf=H({nom:G,punts:B(),comenca:If.optional(),conte:If.optional(),acaba:If.optional(),mots:If.optional(),patrons:If.optional(),minim:B().int().min(1).optional(),paraules_minimes:B().int().optional(),paraules_maximes:B().int().optional(),parcial:H({paraules:B().int(),punts:B()}).optional(),nomes_si:yf.optional()}).superRefine((e,t)=>{[`comenca`,`conte`,`acaba`,`mots`,`patrons`,`paraules_minimes`].filter(t=>e[t]!==void 0).length!==1&&t.addIssue({code:`custom`,message:`cada criteri té una sola prova: comenca, conte, acaba, mots, patrons o paraules_minimes`}),e.parcial&&e.paraules_minimes===void 0&&t.addIssue({code:`custom`,message:`«parcial» només per a criteris de llargària`}),e.paraules_maximes!==void 0&&e.paraules_minimes===void 0&&t.addIssue({code:`custom`,message:`«paraules_maximes» va amb «paraules_minimes»`}),e.minim!==void 0&&!e.conte&&!e.mots&&t.addIssue({code:`custom`,message:`«minim» només amb «conte» o «mots»`})}),Rf=H({id:W,nom:G,formes:H({un:G,el:G,del:G}),alies:V(R().min(1)).optional(),tipus:Vd([`vers`,`prosa`]),oral:Td(),estadistica:W.optional(),requereix_talent:W.optional(),bloquejat:G.optional(),norma:G.optional(),versos:B().int().optional(),sillabes:B().int().optional(),rimes:V(Ld([B().int().min(1),B().int().min(1)])).optional(),sense_rima:Td().optional(),materia:H({nom:G,conte:If,penalitzacio:B()}).optional(),criteris:V(Lf).optional(),...Cf}).superRefine((e,t)=>{e.bloquejat||(e.estadistica&&e.norma||t.addIssue({code:`custom`,message:`un gènere jugable necessita «estadistica» i «norma»`}),e.tipus!==`vers`||e.versos&&e.sillabes&&!e.rimes!=!e.sense_rima||t.addIssue({code:`custom`,message:`un gènere de vers necessita versos, sillabes i, o bé rimes, o bé sense_rima`}),e.tipus===`prosa`&&!e.criteris&&t.addIssue({code:`custom`,message:`un gènere de prosa necessita criteris`}))}),zf=H({id:W,nom:G,de:G,etiqueta:G,estadistiques:U(W,B().int()),obrador:G,pare:G,...Cf}),Bf=H({id:W,titol:G,subtitol:G,sala_inicial:W,sala_descans:W,dia:B().int(),minut:B().int(),diners:B().int(),anim:B().int(),estadistiques:U(W,B().int()),limit_dia:H({dia:B().int().min(1),fins_missio:W}).optional(),lletra:yf,eines_escriptura:V(W),intro:K,benvinguda:K,pista_inicial:K}),Vf={lliure:B().min(0).max(1),copia:B().min(0).max(1)},Hf=H({nivells:V(H({saber:B().int(),titol:G})).min(1),estadistiques:U(W,H({nom:G,descripcio:G})),hores:V(H({minut:B().int(),nom:G,campana:G})).min(1),nit:H({des_de:B().int(),fins_a:B().int()}),graus:V(H({fins_a:B(),nom:G})).min(1),calendari:H({mes_inicial:B().int().min(1),mesos:V(H({de:G,dies:B().int().min(28).max(31)})).length(12),any_comenca:H({mes:B().int().min(1).max(12),dia:B().int().min(1).max(31)}),anys:V(G).min(1)}),vers:H({diversitat_minima:B().min(0).max(1),algaravia_maxima:B().min(0).max(1),factor_minim:B().min(0).max(1),penalitzacions:H({repeticio:B(),algaravia:B(),sillabes:B()}),lletres_per_mot:B().min(0)}).optional(),originalitat:H({seguides:B().int().min(2),...Vf,factor_copia:B().min(0).max(1),formules:V(R().min(1)),marge_generes:U(W,H(Vf)).optional()}).optional(),ofici:H({punts:B().min(0),maxim:B().min(0),eix:H({recurs:B(),paraula:B()}),no_comparacio:V(R().min(1))}).optional(),prosa:H({mots_funcionals:V(R().min(1)).min(10),proporcio_funcionals:B().min(0).max(1),diversitat_minima:B().min(0).max(1),repeticions_maximes:B().int().min(1),algaravia_maxima:B().min(0).max(1),paraules_per_frase:B().int().min(1),tancament_paraules:B().int().min(1),factor_minim:B().min(0).max(1),penalitzacions:H({llista:B(),repeticio:B(),algaravia:B(),sense_frases:B()})}).optional()}),Uf=H({direccions:U(Of,H({nom:G,sinonims:V(R().min(1)).min(1)})),verbs:U(W,V(R().min(1)).min(1)),anar_preposicions:V(R().min(1)),lloc_preposicions:V(R().min(1)),lloc_articles:V(R().min(1)),detall_articles:V(R().min(1)),pnj_articles:V(R().min(1)),pnj_apostrof:R(),pregunta_preposicions:V(R().min(1)),dona_preposicio:R().min(1),llegeix_obra:R().min(1),confirma:R().min(1),cancel_prefix:R().min(1),fi_prosa:R().min(1),genere_femeni:R().min(1),genere_masculi:R().min(1),quick:V(R().min(1))}),Wf=U(R(),K),Gf=U(R(),R()),Kf={"sales.yaml":kf,"pnj.yaml":Mf,"missions.yaml":Nf,"objectes.yaml":Tf,"vocabulari.yaml":wf,"talents.yaml":Pf,"branques.yaml":Ff,"generes.yaml":Rf,"origens.yaml":zf},qf={"sales.yaml":`sales`,"pnj.yaml":`pnj`,"missions.yaml":`missions`,"objectes.yaml":`objectes`,"vocabulari.yaml":`vocabulari`,"talents.yaml":`talents`,"branques.yaml":`branques`,"generes.yaml":`generes`,"origens.yaml":`origens`};function Jf(e){return e.map(e=>typeof e==`number`?`[${e}]`:`.`+String(e)).join(``).replace(/^\./,``)}function Yf(e,t,n){let r=e[t];if(r===void 0)n.push({fitxer:t,on:``,missatge:`falta el fitxer`,greu:!0});else try{return Ar(r)}catch(e){n.push({fitxer:t,on:``,missatge:`YAML mal format: `+e.message,greu:!0});return}}function Xf(e,t,n,r,i){let a=e.safeParse(t);if(a.success)return a.data;for(let e of a.error.issues)i.push({fitxer:n,on:[r,Jf(e.path)].filter(Boolean).join(` → `),missatge:e.message,greu:!0})}function Zf(e,t=`capitol-0`){let n=[],r={};for(let[i,a]of Object.entries(Kf)){let o=`${t}/${i}`,s=Yf(e,o,n);if(s===void 0)continue;if(!Array.isArray(s)){n.push({fitxer:o,on:``,missatge:`ha de ser una llista d'entrades`,greu:!0});continue}let c={};s.forEach((e,t)=>{let r=e&&typeof e==`object`&&`id`in e?String(e.id):`[${t}]`,i=Xf(a,e,o,r,n);i&&(c[i.id]&&n.push({fitxer:o,on:i.id,missatge:`identificador repetit`,greu:!0}),c[i.id]=i)}),r[qf[i]]=c}let i=[[`${t}/capitol.yaml`,`capitol`,Bf],[`comu/regles.yaml`,`regles`,Hf],[`comu/ordres.yaml`,`ordres`,Uf],[`comu/textos.yaml`,`textos`,Wf],[`comu/interficie.yaml`,`interficie`,Gf]];for(let[t,a,o]of i){let i=Yf(e,t,n);if(i===void 0)continue;let s=Xf(o,i,t,``,n);s&&(r[a]=s)}return n.some(e=>e.greu)?{errors:n}:{contingut:r,errors:n}}var Qf=()=>({k:`br`}),J=(e,t,...n)=>t?{k:e,c:t,f:n}:{k:e,f:n},$f=(e,...t)=>({k:`enllac`,ordre:e,f:t.length?t:[e]});function Y(e,t){let n=typeof t==`string`?[t]:t,r=[];return e.forEach((e,t)=>{t&&r.push(...n),r.push(...e)}),r}function ep(e){return e.map(e=>typeof e==`string`?e:e.k===`br`?`
`:ep(e.f||[])).join(``)}var tp=new Map;function np(e){let t=tp.get(e);return t||(t=rp(e),tp.set(e,t)),t}function rp(e){let t=[],n=[],r=()=>n.length?n[n.length-1].f:t,i=``,a=()=>{i&&=(r().push({t:`text`,v:i}),``)},o=e=>{if(a(),n.length&&n[n.length-1].k===e){let e=n.pop();r().push({t:`marca`,k:e.k,f:e.f})}else n.push({k:e,f:[]})};for(let t=0;t<e.length;t++){let n=e[t];if(n===`[`&&e[t+1]===`[`){let n=e.indexOf(`]]`,t+2);if(n<0)throw Error(`enllaç sense tancar: ${e}`);a();let i=e.slice(t+2,n),o=i.indexOf(`|`);r().push(o<0?{t:`enllac`,ordre:rp(i),etiqueta:null}:{t:`enllac`,ordre:rp(i.slice(0,o)),etiqueta:rp(i.slice(o+1))}),t=n+1}else if(n===`{`){let n=e.indexOf(`}`,t+1);if(n<0)throw Error(`variable sense tancar: ${e}`);a();let i=e.slice(t+1,n),o=i.indexOf(`:`);o<0?r().push({t:`var`,nom:i}):i.slice(0,o)===`g`?r().push({t:`var`,nom:`g`,alt:i.slice(o+1).split(`|`)}):r().push({t:`var`,nom:i.slice(0,o),arg:i.slice(o+1)}),t=n}else n===`*`&&e[t+1]===`*`?(o(`b`),t++):n===`*`?o(`i`):n===`~`?o(`dim`):n===`
`?(a(),r().push({t:`br`})):i+=n}if(a(),n.length)throw Error(`marca sense tancar (${n[n.length-1].k}): ${e}`);return t}function ip(e,t){let n=[];for(let r of e)switch(r.t){case`text`:n.push(r.v);break;case`br`:n.push(Qf());break;case`marca`:n.push(r.k===`dim`?J(`span`,`dim`,...ip(r.f,t)):J(r.k,void 0,...ip(r.f,t)));break;case`enllac`:{let e=ep(ip(r.ordre,t));n.push({k:`enllac`,ordre:e,f:r.etiqueta?ip(r.etiqueta,t):[e]});break}case`var`:{if(r.alt){n.push(t.g(r.alt[0]??``,r.alt[1]??``));break}let e=t.variable(r.nom,r.arg);if(e===void 0)throw Error(`variable desconeguda: {${r.nom}${r.arg===void 0?``:`:`+r.arg}}`);n.push(...e)}}return n}function ap(e,t){return ip(np(e),t)}function op(e,t){if(typeof e==`string`)return ap(e,t);let n=[];for(let r of e)typeof r==`string`?n.push(...ap(r,t)):`conte`in r?n.push(J(`div`,`tale`,...ap(r.conte,t))):n.push(J(`div`,`verse`,...ap(r.vers,t)));return n}var sp=`aeiouàáèéíòóúïü`,cp=`àáèéíòóú`,lp=`'-`,up=new Set([`me`,`te`,`se`,`ne`,`nos`,`vos`,`los`,`les`,`lo`,`la`,`li`,`ho`,`hi`,`en`,`el`,`m`,`t`,`s`,`n`,`l`,`ns`,`ls`,`us`]),dp=new Set(`el.la.els.les.lo.los.es.sa.ses.so.sos.un.en.na.n.de.a.amb.per.i.o.que.qui.si.ni.em.et.ens.us.me.te.se.ne.li.hi.ho.mon.ton.son.ma.ta.mos.tos.mes.tes.com.quan.pus.sens`.split(`.`));function fp(e){return!!e&&sp.indexOf(e)>=0}function pp(e){return e.toLowerCase().replace(/[·•'’‘-]/g,``).replace(/[^a-zàáèéíòóúïüç]/g,``)}function mp(e){return e.toLowerCase().replace(/[\u2018\u2019\u00b4\u0060]/g,`'`).replace(/[•]/g,`·`).replace(/[^a-zàáèéíòóúïüç'·-]/g,``).replace(/^['-]+|['-]+$/g,``)}function hp(e,t){let n=t-1;for(;n>=0&&(lp.indexOf(e[n])>=0||e[n]===`·`);)n--;return n}function gp(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];if(!fp(r))continue;let i=hp(e,n),a=i>=0?e[i]:void 0,o=e[n+1];if(r!==`u`&&r!==`ü`||a!==`q`&&a!==`g`||!fp(o)){if(r===`i`||r===`u`){let t=i>=0?hp(e,i):-1,s=(a===`u`||a===`ü`)&&t>=0&&(e[t]===`q`||e[t]===`g`),c=r===`i`&&/^(r|rà|ré|ràs|rem|reu|ran|ria|ries|ríem|ríeu|rien)$/.test(e.slice(n+1).replace(/['-].*$/,``));if(fp(a)&&!s&&!(a===r&&n<e.length-1)&&!c||(i<0||a===`h`&&t<0)&&fp(o)&&o!==`i`&&o!==`u`)continue}t.push(n)}}return t}function _p(e,t){if(t.length<=1)return t.length-1;for(let n=0;n<t.length;n++)if(cp.indexOf(e[t[n]])>=0)return n;let n=t[t.length-1],r=e.slice(n+1).replace(/['·-]/g,``),i=e[n];return r===``||r===`s`||r===`n`&&(i===`e`||i===`i`)?t.length-2:t.length-1}function vp(e){return e.replace(/[àá]/g,`a`).replace(/[èé]/g,`e`).replace(/[íï]/g,`i`).replace(/[òó]/g,`o`).replace(/[úü]/g,`u`)}function yp(e){let t=e,n=``;for(;;){let e=/^(.*[a-zàèéíòóúïüç])([-'])([a-z]+)$/.exec(t);if(!e||!up.has(e[3]))break;t=e[1],n=e[2]+e[3]+n}return{arrel:t,clitics:n}}function bp(e){let t=[],n=e.replace(/[\u2018\u2019\u00b4\u0060]/g,`'`).split(/\s+|—|–/).filter(Boolean);for(let e of n){let n=/[,.;:!?»"”)]$/.test(e),r=[];for(let t of e.split(`-`)){let e=mp(t);e&&(r.length&&up.has(e.replace(/^.*'/,``))&&/^[a-z']+$/.test(e)&&(up.has(e)||/^[a-z]+'[a-z]+$/.test(e))?r[r.length-1]+=`-`+e:r.push(e))}r.forEach((e,i)=>{let{arrel:a}=yp(e),o=gp(e),s=gp(a),c=pp(e),l=dp.has(c)||/^[a-z]+'[a-z]+$/.test(e)&&dp.has(pp(a))&&s.length<=1;t.push({w:e,n:o,ton:o.length?_p(a,s):-1,aton:l,pausa:n&&i===r.length-1})})}return t.filter(e=>e.n.length>0||t.length===1)}function xp(e,t=gp(e)){if(t.length<=1)return[e];let n=[];for(let r=0;r<t.length-1;r++){let i=t[r],a=t[r+1],o=e.slice(i+1,a),s=i+1;o.length>1&&(o[0]===`i`||o[0]===`u`)&&(s++,o=o.slice(1));let c=Math.max(o.lastIndexOf(`'`),o.lastIndexOf(`-`),o.lastIndexOf(`·`));if(c>=0)s+=c+1;else if(o.length>=2){let e=/^(bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|tr|ll|ny|qu|gu|gü)$/.test(o.slice(-2));s+=o.length-(e?2:1)}n.push(Math.min(s,a))}let r=[],i=0;for(let t of n)r.push(e.slice(i,t)),i=t;return r.push(e.slice(i)),r}var Sp=new Set([`a`,`es`,`el`,`et`,`em`,`en`]);function Cp(e){let t=bp(e),n={total:0,metric:0,min:0,max:0,rhyme:``,ass:``,last:``,final:``,escansio:{compten:[],sobren:[],sinalefes:[],possibles:[],text:``}},r=t.length-1;for(;r>=0&&t[r].n.length===0;)r--;if(r<0)return n;let i=[];t.forEach((e,t)=>e.n.forEach((e,n)=>i.push({p:t,k:n})));let a=t[r],o=a.ton<0?a.n.length-1:a.ton,s=i.findIndex(e=>e.p===r&&e.k===o),c=[],l=new Set;for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1],u=t[n.p],d=t[s.p];if(n.p===s.p){let t=u.w[u.n[n.k]],r=u.n[n.k];(t===`i`||t===`u`)&&u.n[n.k+1]===r+1&&n.k!==u.ton&&c.push({i:e,tipus:`sinèresi`,preferida:u.ton>=0&&n.k>u.ton});continue}if(n.k!==u.n.length-1||s.k!==0)continue;let f=u.n[n.k]===u.w.length-2&&u.w.endsWith(`r`)&&Sp.has(pp(d.w));if(u.n[n.k]!==u.w.length-1&&!f)continue;let p=d.n[0];if(!(p===0||p===1&&d.w[0]===`h`))continue;let m=!u.aton&&u.ton===u.n.length-1;if(s.p===r&&s.k===o&&(a.n.length===1||m))continue;let h=!f,g=pp(u.w),_=pp(d.w);/^([a-z]')?hi$/.test(u.w)&&(h=!1),g===`a`&&(_===`un`||_===`una`)&&(h=!1),!u.aton&&u.ton===u.n.length-1&&_===`i`&&(h=!1),u.n.length===1&&l.has(e-1)&&(h=!1),h&&l.add(e),c.push({i:e,tipus:`sinalefa`,preferida:h})}let u=i.length,d=i.length-1-s,f=s+1,p=c.filter(e=>e.i+1<=s),m=f-p.filter(e=>e.preferida).length,h=f-p.length,g=[];t.forEach(e=>{e.n.length&&g.push(...xp(e.w,e.n))});let _=new Set(p.filter(e=>e.preferida).map(e=>e.i)),v=[],y=[],b=[];for(let e=0;e<=s;e++)if(e>0&&_.has(e-1)){let t=c.find(t=>t.i===e-1),n=t.tipus===`sinalefa`?`‿`:``;v[v.length-1]+=n+g[e],t.tipus===`sinalefa`&&y.push(g[e-1]+`‿`+g[e])}else v.push(g[e]);for(let e of p)e.preferida||b.push(g[e.i]+(e.tipus===`sinalefa`?`‿`:``)+g[e.i+1]);let x=g.slice(s+1),S=[],C=0;t.forEach(e=>{if(!e.n.length)return;let t=``;e.n.forEach((e,n)=>{let r=g[C],i=n===0||/['-]$/.test(t)||_.has(C-1)?``:`·`;C===s+1?t+=i+`(`+r:t+=i+r,C++}),S.push(t)});let w=``;C=0,t.forEach(e=>{e.n.length&&(w&&(w+=_.has(C-1)?`‿`:` `),w+=S.shift(),C+=e.n.length)}),d>0&&(w+=`)`);let T=vp(pp(a.w.slice(a.n[o])));return{total:u,metric:m,min:h,max:f,rhyme:T,ass:T.replace(/[^aeiou]/g,``),last:pp(a.w),final:d===0?`aguda`:d===1?`plana`:`esdruixola`,escansio:{compten:v,sobren:x,sinalefes:y,possibles:b,text:w}}}function wp(e,t){return t>=e.min&&t<=e.max}function Tp(e,t){return!e.rhyme||!t.rhyme?0:e.last===t.last?.4:e.rhyme===t.rhyme?1:e.ass===t.ass?.6:0}var Ep=[`crea`,`composicio`,`camins`,`parla`,`examina`,`coses`,`escriptura`,`tu`];function Dp(e){let t=``;return[[1e3,`M`],[900,`CM`],[500,`D`],[400,`CD`],[100,`C`],[90,`XC`],[50,`L`],[40,`XL`],[10,`X`],[9,`IX`],[5,`V`],[4,`IV`],[1,`I`]].forEach(n=>{for(;e>=n[0];)t+=n[1],e-=n[0]}),t}var Op=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);function kp(e,t){let n=e.length,r=t.length,i=[];for(let e=0;e<=n;e++)i[e]=[e];for(let e=0;e<=r;e++)i[0][e]=e;for(let a=1;a<=n;a++)for(let n=1;n<=r;n++)i[a][n]=Math.min(i[a-1][n]+1,i[a][n-1]+1,i[a-1][n-1]+(e[a-1]===t[n-1]?0:1));return i[n][r]}function X(e){return vp(String(e).toLowerCase()).replace(/·/g,``).replace(/[^a-zç0-9 ']/g,` `).replace(/\s+/g,` `).trim()}var Ap=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),jp=e=>`(`+e.map(Ap).join(`|`)+`)`,Mp=(e,t)=>(` `+e+` `).indexOf(` `+t+` `)>=0||t.indexOf(` `)>0&&e.indexOf(t)>=0,Np=(e,t)=>new Set(e.filter(t)).size;function Pp(e){return/^\d+$/.test(e)?!1:!/[aeiou]/.test(e)||/(.)\1\1/.test(e)||e.length>18}function Fp(e,t){let n=X(e).split(/[ ']/).filter(Boolean),r=n.length,i=new Set(t.mots_funcionals.map(X)),a=[],o=new Map,s=0,c=0;for(let e of n){if(Pp(e)){c++;continue}let n=(o.get(e)??0)+1;o.set(e,n),(i.has(e)||n<=t.repeticions_maximes)&&s++}if(r>=8){n.filter(e=>i.has(e)).length/r<t.proporcio_funcionals&&a.push(`llista`);let o=n.filter(e=>!i.has(e));r>=15&&o.length&&new Set(o).size/o.length<t.diversitat_minima&&a.push(`repeticio`),c/r>t.algaravia_maxima&&a.push(`algaravia`);let s=(e.match(/[.!?;:]+(\s|$)/g)??[]).length+(e.match(/,/g)??[]).length/3;r>=2*t.paraules_per_frase&&s<r/(2*t.paraules_per_frase)&&a.push(`sense_frases`)}let l=1;for(let e of a)l*=t.penalitzacions[e];return{factor:Math.max(t.factor_minim,l),motius:a,paraules:s}}function Ip(e,t){let n=e.flatMap(e=>X(e).split(/[ ']/)).filter(Boolean),r=[],i=n.filter(e=>e.length>1);return n.length&&new Set(n).size/n.length<t.diversitat_minima&&r.push(`repeticio`),i.filter(Pp).length/Math.max(1,n.length)>t.algaravia_maxima&&r.push(`algaravia`),i.length&&i.join(``).length/i.length<t.lletres_per_mot&&r.push(`sillabes`),{factor:Math.max(t.factor_minim,r.reduce((e,n)=>e*t.penalitzacions[n],1)),motius:r}}function Lp(e,t,n,r){let i=X(e),a=r?Fp(e,r):{factor:1,motius:[],paraules:i.split(` `).filter(Boolean).length},o=a.paraules,s=r?i.split(` `).slice(-r.tancament_paraules).join(` `):i,c=t.map((e,t)=>{let r=!1,a=0;e.comenca?r=RegExp(`^`+jp(e.comenca)).test(i):e.conte?r=Np(e.conte,e=>i.indexOf(e)>=0)>=(e.minim??1):e.acaba?r=new RegExp(jp(e.acaba)).test(s):e.mots?r=Np(e.mots,e=>Mp(i,e))>=(e.minim??1):e.patrons?r=e.patrons.some(e=>new RegExp(e).test(i)):e.paraules_minimes!==void 0&&(r=o>=e.paraules_minimes&&(e.paraules_maximes===void 0||o<=e.paraules_maximes),a=e.parcial&&o>=e.parcial.paraules?e.parcial.punts:0),n(t)||(r=!0);let c=e.paraules_minimes!==void 0&&o<e.paraules_minimes&&!a;return{ok:r,punts:r?e.punts:a,llarg:e.paraules_minimes!==void 0,curt:c}}),l=c.reduce((e,t)=>e+t.punts,0),u=c.find(e=>e.llarg),d=!!u&&!u.ok&&u.curt;return d&&(l*=.6),l*=a.factor,{criteris:c.map(({ok:e,punts:t})=>({ok:e,punts:t})),paraules:o,massaCurta:d,coherencia:{factor:a.factor,motius:a.motius},score:l}}var Rp={vers:Cp,encaixa:wp,rimen:Tp,prosa:Lp};function zp(e,t){return t<e.min?e.min-t:t>e.max?t-e.max:0}var Bp=`propia`,Vp=e=>X(e).split(/[ ']/).filter(Boolean);function Hp(e,t,n=new Map){for(let r of e){let e=Vp(r.text);for(let i=0;i+t<=e.length;i++){let a=e.slice(i,i+t).join(` `);n.has(a)||n.set(a,r.de)}}return n}function Up(e,t,n){let r=Vp(e),i=n.seguides,a=Array(r.length).fill(!1),o=Array(r.length).fill(void 0);for(let e of n.formules.map(Vp))for(let t=0;t+e.length<=r.length;t++)e.every((e,n)=>r[t+n]===e)&&a.fill(!0,t,t+e.length);for(let e=0;e+i<=r.length;e++){let n=r.slice(e,e+i).join(` `),a=t.find(e=>e.has(n));if(a)for(let t=e;t<e+i;t++)o[t]===void 0&&(o[t]=a.get(n))}let s=r.map((e,t)=>t).filter(e=>!a[e]),c=s.filter(e=>o[e]!==void 0),l=s.length?c.length/s.length:0,u=l<=n.lliure?1:l>=n.copia?n.factor_copia:1-(1-n.factor_copia)*(l-n.lliure)/(n.copia-n.lliure),d=new Map;for(let e of c)d.set(o[e],(d.get(o[e])??0)+1);let f=u<1?[...d].sort((e,t)=>t[1]-e[1])[0][0]:null;return{presa:l,factor:u,copia:l>=n.copia,de:f}}var Wp=[`anafora`,`alliteracio`,`parallelisme`,`comparacio`,`leixa_pren`];function Gp(e){return/^(qu|k|c(?![eiç]))/.test(e)?`k`:/^(c[ei]|ç|s)/.test(e)?`s`:/^(g[ei]|j)/.test(e)?`j`:/^[aeiouh]/.test(e)||!e?null:e[0]}function Kp(e,t,n,r){let i=(t===`vers`?e:e.join(` `).split(/[.;:!?,]+/)).map(e=>X(e)).filter(Boolean),a=i.map(e=>e.split(/[ ']/).filter(Boolean)),o={},s=(e,t)=>{o[e]??=t},c=e=>e.length>2&&!n.has(e);for(let e=0;e<a.length;e++){let r=a[e],o=a[e+1];if(r.length<=14){let e=new Map;for(let t of r.filter(c)){let n=Gp(t);n&&e.set(n,(e.get(n)??new Set).add(t))}for(let t of e.values())t.size>=3&&s(`alliteracio`,[...t].join(`, `))}if(!o||i[e]===i[e+1])continue;r.length>2&&o.length>2&&(r[0]===o[0]&&r[1]===o[1]?s(`anafora`,`${r[0]} ${r[1]}`):r[0]===o[0]&&c(r[0])&&s(`anafora`,r[0]));let l=e=>e.map(e=>n.has(e)?e:`*`).join(` `),u=l(r),d=r.filter(e=>n.has(e)).length;d>=2&&r.length-d>=2&&u===l(o)&&s(`parallelisme`,`${i[e]} / ${i[e+1]}`);let f=r[r.length-1];t===`vers`&&c(f)&&o.slice(0,3).includes(f)&&s(`leixa_pren`,f)}for(let e of i){let t=e.match(/\b(?:com|igual que|talment|mes \w+ que|tan \w+ com) (?:l'\S+|(?:un|una|uns|unes|el|la|els|les|es|sa|ses|en|na) \S+|(?:tu|jo|ell|ella|si)\b)|\bsemblant a \S+/);t&&!r.no_comparacio.some(e=>t[0].startsWith(e))&&s(`comparacio`,t[0])}return Wp.filter(e=>o[e]).map(e=>({recurs:e,mostra:o[e]}))}var qp=class{S=null;sortida=[];C;E;rnd;verbs;dirs;re;V;assistida;constructor(e,t={}){this.C=e,this.E=t,this.rnd=t.aleatori??Math.random,this.V=t.valorador??Rp,this.assistida=t.assistida??!0;let n=e.ordres;this.verbs={};for(let[e,t]of Object.entries(n.verbs))this.verbs[e]=t.map(e=>e.includes(` `)?e:X(e)).filter(Boolean);this.dirs={};for(let[e,t]of Object.entries(n.direccions))for(let n of t.sinonims)this.dirs[X(n)]=e;let r=e=>RegExp(`^(?:`+e.map(e=>Op(e)+(e.endsWith(`'`)?``:` `)).join(`|`)+`)`),i=e=>[...e].sort((e,t)=>t.length-e.length);this.re={anarPrep:RegExp(`^`+jp(n.anar_preposicions)+`$`),llocPrep:RegExp(`^`+jp(i(n.lloc_preposicions))+` `),llocArt:r(n.lloc_articles),detallArt:r(n.detall_articles),pnjArt:RegExp(`^`+jp(n.pnj_articles)+` `),pnjApos:RegExp(`^`+Op(n.pnj_apostrof)),pregunta:RegExp(`^(.*?)\\s*`+jp(n.pregunta_preposicions)+`\\s+(.+)$`),dona:RegExp(`^(.+?)\\s+`+Op(n.dona_preposicio)+`\\s+(.+)$`),llegeixObra:new RegExp(n.llegeix_obra),cancel:RegExp(`^`+Op(X(n.cancel_prefix))),femeni:new RegExp(n.genere_femeni),masculi:new RegExp(n.genere_masculi)}}textPla(e,t={}){return ep(this.T(e,t))}buida(){let e=this.sortida;return this.sortida=[],e}diu(e,t=``){this.sortida.push({classe:t,f:e})}g(e,t){return this.S&&this.S.genere===`f`?t:e}ctx(e={}){return{g:(e,t)=>this.g(e,t),variable:(t,n)=>{if(n!==void 0)return t===`pnj`?this.C.pnj[n]?[J(`b`,`np`,this.C.pnj[n].nom)]:void 0:t===`paraula`?this.C.vocabulari[n]?[this.w(n)]:void 0:t===`objecte`?this.C.objectes[n]?[this.it(n)]:void 0:t===`cap`?[J(`span`,`cap`,n)]:t===`copia`&&this.C.missions[n]?.copia?[this.C.missions[n].copia.text]:void 0;if(t in e){let n=e[t];return Array.isArray(n)?n:[String(n)]}if(t.startsWith(`origen.`)&&this.S){let e=this.C.origens[this.S.origen][t.slice(7)];return e===void 0?void 0:[e]}}}}T(e,t={}){let n=this.C.textos[e];if(n===void 0)throw Error(`falta el text «${e}» a contingut/comu/textos.yaml`);return op(n,this.ctx(t))}R(e,t={}){return op(e,this.ctx(t))}w(e){let t=this.C.vocabulari[e];return{k:`paraula`,titol:t?t.definicio:``,f:[t?t.text:e]}}it(e){return J(`span`,`it`,this.C.objectes[e].nom)}np(e){return J(`b`,`np`,this.C.pnj[e].nom)}pick(e){return e[Math.floor(this.rnd()*e.length)]}textDe(e){return this.R(e).map(e=>typeof e==`string`?e:``).join(``)}qs(e){return this.S.missions[e]||0}te(e){return this.S.inventari.indexOf(e)>=0}treu(e){let t=this.S.inventari.indexOf(e);t>=0&&this.S.inventari.splice(t,1)}dona(e){this.S.inventari.push(e),this.diu(this.T(`reps`,{objecte:[this.it(e)]}),`gain`)}formes(e){return{un_genere:e.formes.un,el_genere:e.formes.el,del_genere:e.formes.del}}sala(e=this.S.sala){return this.C.sales[e]}desaAuto(){this.S&&!(this.S.mode&&this.S.mode.t===`crea`)&&this.desa()}desa(){try{this.E.magatzem?.escriu(JSON.stringify(this.S))}catch{}}},Jp=class extends qp{hora(){let e=this.C.regles.hores[0].nom;return this.C.regles.hores.forEach(t=>{this.S.minut>=t.minut&&(e=t.nom)}),e}nit(){let e=this.C.regles.nit;return this.S.minut>=e.des_de||this.S.minut<e.fins_a}rellotge(){let e=Math.floor(this.S.minut/60),t=this.S.minut%60;return(e<10?`0`:``)+e+`:`+(t<10?`0`:``)+t}data(){return this.T(`data`,this.dataVars(this.S.dia))}dataVars(e){let t=this.C.regles.calendari,n=t.any_comenca,r=t.mes_inicial,i=0,a=e;for(;a>t.mesos[r-1].dies;)a-=t.mesos[r-1].dies,r===n.mes&&n.dia>1&&i++,r=r===t.mesos.length?1:r+1,r===n.mes&&n.dia===1&&i++;return r===n.mes&&n.dia>1&&a>=n.dia&&i++,{dia:Dp(a),xifra:a,de_mes:t.mesos[r-1].de,any:t.anys[Math.min(i,t.anys.length-1)]}}nouDia(){let e=this.S,t=this.C.capitol.limit_dia;e.jornada=this.jornada()+1,t&&this.qs(t.fins_missio)<1&&e.dia>=t.dia||e.dia++}jornada(){return this.S.jornada??this.S.dia}passa(e){let t=this.S,n=this.hora();t.minut+=e,t.minut>=1440&&(t.minut-=1440,this.nouDia());let r=this.hora();if(r!==n){let e=this.C.regles.hores.find(e=>e.nom===r);e&&this.diu(this.T(`campana`,{text:e.campana}),`bell`)}}},Yp=class extends Jp{tal(e){return!!this.S.talents[e]}efectes(){return Object.keys(this.S.talents).map(e=>this.C.talents[e].efectes)}rang(e){let t=1,n=this.C.talents[e];for(;n.requereix;)t++,n=this.C.talents[n.requereix];return t}titolNivell(e){return this.textDe(this.C.regles.nivells[e-1].titol)}maxAnim(){return 10+2*(this.S.nivell-1)}guanyaSaber(e,t=!1){let n=this.S,r=this.C.regles.nivells;for(n.saber+=e,t||this.diu(this.T(`saber_guany`,{n:e}),`gain`);n.nivell<r.length&&n.saber>=r[n.nivell].saber;)n.nivell++,n.puntsTalent++,n.puntsEstad++,n.anim=this.maxAnim(),this.diu(this.T(`nivell_nou`,{nivell:Dp(n.nivell),titol:this.titolNivell(n.nivell)}),`lvl`)}apren(e){let t=this.S;this.C.vocabulari[e]&&!t.paraules[e]&&(t.paraules[e]=1,this.diu(this.T(`paraula_nova`,{paraula:[this.w(e)],definicio:this.C.vocabulari[e].definicio}),`gain`),this.guanyaSaber(5,!0))}estatTalent(e){let t=this.S,n=this.C.talents[e];if(this.tal(e))return{estat:`apres`,motiu:[]};let r=this.C.branques[n.branca];return t.branques[n.branca]?n.requereix&&!this.tal(n.requereix)?{estat:`bloquejat`,motiu:this.T(`talent_motiu_requereix`,{talent:this.C.talents[n.requereix].nom})}:t.nivell<n.nivell?{estat:`bloquejat`,motiu:this.T(`talent_motiu_nivell`,{nivell:Dp(n.nivell)})}:t.puntsTalent<1?{estat:`bloquejat`,motiu:this.T(`talent_motiu_punts`)}:{estat:`disponible`,motiu:[]}:{estat:`bloquejat`,motiu:this.T(`talent_motiu_branca`,{condicio:r.tancada})}}camins(e){let t={};return Object.values(this.C.talents).forEach(n=>{n.branca===e&&(t[n.cami]=t[n.cami]||[]).push(n.id)}),Object.entries(t).map(([e,t])=>[e,t.sort((e,t)=>this.rang(e)-this.rang(t))])}fitxaDe(e,t=!0){let n=this.C.talents[e],r=this.estatTalent(e),i=[...this.T(`talent_fitxa`,{nom:n.nom,cami:n.cami,rang:Dp(this.rang(e)),branca:this.C.branques[n.branca].titol,descripcio:n.descripcio,nivell:Dp(n.nivell),requisit:n.requereix?this.T(`talent_requisit`,{talent:this.C.talents[n.requereix].nom}):``})],a=n.efectes.desbloqueja?this.C.generes[n.efectes.desbloqueja]:void 0;return a?.norma&&i.push({k:`br`},...this.T(`talent_fitxa_genere`,{genere:a.nom,norma:this.R(a.norma)})),i.push({k:`br`}),r.estat===`apres`?i.push(...this.T(`talent_estat_apres`)):r.estat===`disponible`?i.push(...t?this.T(`talent_estat_disponible`,{id:e,punts:this.S.puntsTalent}):this.T(`talent_estat_pots`,{punts:this.S.puntsTalent})):i.push(...this.T(`talent_estat_bloquejat`,{motiu:r.motiu})),i}trobaTalent(e){let t=X(e).replace(/ /g,``);return Object.keys(this.C.talents).find(e=>e===t||X(this.C.talents[e].nom).replace(/ /g,``)===t)}fitxaTalent(e){let t=this.trobaTalent(e);t?this.diu([J(`div`,`sheet`,...this.fitxaDe(t))],`sys`):this.diu(this.T(`talent_desconegut`),`err`)}llistaTalents(){let e=this.S,t=this.T(`talents_cap`,{punts:e.puntsTalent});for(let n of Object.values(this.C.branques)){t.push({k:`br`},J(`b`,void 0,n.titol)),e.branques[n.id]||t.push(` `,J(`span`,`dim`,...this.T(`branca_tancada`,{condicio:n.tancada}))),t.push({k:`br`});for(let[e,r]of this.camins(n.id))t.push(`\xA0\xA0`,J(`i`,void 0,e),`: `),t.push(...Y(r.map(e=>{let t={id:e,nom:this.C.talents[e].nom,rang:Dp(this.rang(e))},n=this.estatTalent(e).estat;return this.T(n===`apres`?`talent_apres`:n===`disponible`?`talent_disponible`:`talent_tancat`,t)}),` · `),{k:`br`})}t.push(...this.T(`talents_peu`)),this.diu([J(`div`,`sheet`,...t)],`sys`)}arbreTalents(){let e=this.S;return e?{punts:e.puntsTalent,ordreAprendre:this.C.ordres.verbs.aprendre[0],branques:Object.values(this.C.branques).map(t=>({id:t.id,titol:t.titol,oberta:!!e.branques[t.id],tancada:ep(this.T(`branca_tancada`,{condicio:t.tancada})),camins:this.camins(t.id).map(([e,t])=>({nom:e,talents:t.map(e=>{let t=this.estatTalent(e);return{id:e,nom:this.C.talents[e].nom,rang:Dp(this.rang(e)),estat:t.estat,motiu:ep(t.motiu),fitxa:this.fitxaDe(e,!1)}})}))}))}:null}aprenTalent(e){let t=this.S,n=this.trobaTalent(e);if(!n){this.diu(this.T(`talent_desconegut`),`err`);return}let r=this.C.talents[n];if(this.tal(n))this.diu(this.T(`talent_ja`),`err`);else if(!t.branques[r.branca])this.diu(this.T(`talent_branca_tancada`,{branca:r.branca}),`err`);else if(t.puntsTalent<1)this.diu(this.T(`sense_punts_talent`),`err`);else if(t.nivell<r.nivell)this.diu(this.T(`talent_nivell`,{nivell:r.nivell}),`err`);else if(r.requereix&&!this.tal(r.requereix))this.diu(this.T(`talent_requereix`,{talent:this.C.talents[r.requereix].nom}),`err`);else{t.talents[n]=1,t.puntsTalent--;for(let[e,n]of Object.entries(r.efectes.estadistica??{}))t.estad[e]+=n;this.diu(this.T(`talent_apres_avis`,{nom:r.nom,cami:r.cami,descripcio:r.descripcio}),`lvl`)}}millora(e){let t=this.S,n=X(e),r=Object.keys(this.C.regles.estadistiques).filter(e=>X(this.C.regles.estadistiques[e].nom)===n||e===n)[0];r?t.puntsEstad<1?this.diu(this.T(`sense_punts_estadistica`),`err`):t.estad[r]>=10?this.diu(this.T(`estadistica_maxim`),`err`):(t.estad[r]++,t.puntsEstad--,this.diu(this.T(`estadistica_puja`,{estadistica:this.C.regles.estadistiques[r].nom,valor:t.estad[r]}),`gain`)):this.diu(this.T(`estadistica_quina`),`err`)}},Xp=class extends Yp{compleix(e,t={}){return!e||(Array.isArray(e)?e:[e]).every(e=>this.compleixSimple(e,t))}compleixSimple(e,t){let n=this.S;if(e.missio!==void 0){let t=this.qs(e.missio);if(e.estat!==void 0&&t!==e.estat||e.estat_menor!==void 0&&!(t<e.estat_menor)||e.estat_minim!==void 0&&!(t>=e.estat_minim))return!1}return!(e.te!==void 0&&!this.te(e.te)||e.estadistica!==void 0&&!(n.estad[e.estadistica]>=e.minim)||e.nit!==void 0&&this.nit()!==e.nit||e.sala!==void 0&&n.sala!==e.sala||e.missions_completes&&!e.missions_completes.every(e=>this.qs(e)===2)||e.qualitat_minima!==void 0&&!((t.qualitat??0)>=e.qualitat_minima)||e.fidelitat_minima!==void 0&&!((t.fidelitat??0)>=e.fidelitat_minima)||e.text_conte&&!e.text_conte.some(e=>(t.text??``).indexOf(X(e))>=0)||e.talent!==void 0&&!this.tal(e.talent))}executa(e,t={},n=1){this.niuEfectes++;try{this.aplicaEfectes(e,t,n)}finally{this.niuEfectes--}this.niuEfectes===0&&this.iniciaAutomatiques()}niuEfectes=0;iniciaAutomatiques(){for(let e of Object.values(this.C.missions))e.inici_automatic&&this.qs(e.id)===0&&this.compleix(e.inici_automatic.si)&&this.executa(e.inici_automatic.fa)}aplicaEfectes(e,t,n){let r=this.S;for(let i of e)if(i.si!==void 0)this.executa(this.compleix(i.si,t)?i.fa:i.altrament??[],t,n);else{if(i.completa!==void 0&&this.qs(i.completa)===2)return;if(i.dona!==void 0)this.dona(i.dona);else if(i.treu!==void 0)this.treu(i.treu);else if(i.inicia!==void 0)this.posaMissio(i.inicia,1);else if(i.completa!==void 0)this.posaMissio(i.completa,2);else if(i.apren!==void 0)this.apren(i.apren);else if(i.saber!==void 0){let e=i.saber;if(typeof e==`number`)this.guanyaSaber(e);else{let r=e.base+(e.qualitat??0)*(t.qualitat??0);e.fidelitat&&(r+=Math.max(0,(t.fidelitat??0)-e.fidelitat.sobre)*e.fidelitat.factor),this.guanyaSaber(Math.round(r*(e.talents?n:1)))}}else i.diners===void 0?i.paper===void 0?i.diu===void 0?i.narra===void 0?i.pista===void 0?i.guany===void 0?i.dia_minim===void 0?i.minut===void 0?i.situa===void 0?i.bloc_sala===void 0?i.neteja_imatges?(this.E.escena?.(null),this.E.retrat?.(null,null)):i.cara?this.E.retrat?.(i.cara.pnj,this.C.pnj[i.cara.pnj].nom,i.cara.expressio):i.fi_capitol!==void 0&&(this.diu([J(`div`,`end`,...this.R(i.fi_capitol,{obres:r.obres.length,titol:this.titolNivell(r.nivell),nivell:Dp(r.nivell)}))],`lvl`),this.citaFinal()):this.diu([J(`div`,`rname`,...this.R(i.bloc_sala.nom)),J(`div`,`rdesc`,...this.R(i.bloc_sala.descripcio))],`room`):(r.sala=i.situa,r.vistes[i.situa]=1,this.E.retrat?.(null,null),this.E.escena?.(i.situa)):r.minut=i.minut:r.dia<i.dia_minim&&(r.jornada=this.jornada()+i.dia_minim-r.dia,r.dia=i.dia_minim):this.diu(this.R(i.guany),`gain`):this.diu(this.R(i.pista),`hint`):this.diu(this.R(i.narra),`sys`):this.diu(this.R(i.diu),`npc`):r.paper+=i.paper:r.diners+=i.diners}}citaFinal(){for(let e of this.efectes()){let t=e.cita_final;if(!t)continue;let n=this.S.obres.filter(e=>e.genere===t.genere&&e.qualitat>=t.qualitat_minima).sort((e,t)=>t.qualitat-e.qualitat)[0];n&&(this.diu(this.T(`cita_final`,this.formes(this.C.generes[t.genere])),`sys`),this.diu([J(`div`,`tale`,...Y(n.text.split(`
`).map(e=>[e]),[{k:`br`}]))],`sys`))}}posaMissio(e,t){let n=this.S,r=this.C.missions[e];n.missions[e]=t,t===1&&this.diu(this.T(`missio_nova`,{nom:r.nom,objectiu:this.R(r.objectiu)}),`quest`),t===2&&this.diu(this.T(`missio_completada`,{nom:r.nom}),`quest`);for(let r of Object.values(this.C.branques))r.s_obre_amb===e&&t===2&&!n.branques[r.id]&&(n.branques[r.id]=!0,this.diu(this.R(r.avis),`lvl`))}diari(){let e=Object.values(this.C.missions).filter(e=>this.qs(e.id)>0).map(e=>this.T(this.qs(e.id)===2?`diari_feta`:`diari_activa`,{nom:e.nom,objectiu:this.R(e.objectiu)}));this.diu([J(`div`,`sheet`,...this.T(`diari`,{llista:e.length?Y(e,[{k:`br`}]):this.T(`diari_buit`)}))],`sys`)}},Zp=class extends Xp{mapa(){this.E.obreMapa?.();let e=Object.keys(this.S.vistes).length;this.diu(this.T(`mapa_obert`,{sala:this.sala().nom,vistes:e,total:Object.keys(this.C.sales).length}),`sys`)}presents(){return(this.sala().pnj??[]).filter(e=>!this.C.pnj[e].nomes_de_dia||!this.nit())}enllacosPnj(e){return Y(e.map(e=>[$f(this.textPla(`ordre_parla`,{pnj:this.C.pnj[e].alies[0]}),this.C.pnj[e].nom)]),`, `)}mira(){let e=this.S,t=this.sala();e.vistes[e.sala]=1,this.E.escena?.(e.sala);let n=this.R(this.nit()&&t.descripcio_nit?t.descripcio_nit:t.descripcio);this.nit()&&t.zona!==`fora`&&!t.interior&&n.push(` `,J(`i`,void 0,...this.T(`nit_carrers`)));let r=[J(`div`,`rname`,t.nom),J(`div`,`rdesc`,...n)],i=this.presents();i.length&&r.push(J(`div`,`rnpc`,...this.T(`sala_pnj`,{llista:this.enllacosPnj(i)})));let a=Object.keys(t.detalls??{});a.length&&r.push(J(`div`,`rdet`,...this.T(`sala_detalls`,{llista:Y(a.map(e=>[$f(this.textPla(`ordre_examina`,{cosa:e}),e)]),`, `)})));let o=Object.entries(t.sortides).map(([e,t])=>this.T(`sortida_item`,{dir:e,nom_dir:this.C.ordres.direccions[e].nom,sala:this.C.sales[t].nom}));r.push(J(`div`,`rexit`,...this.T(`sala_sortides`,{llista:Y(o,` · `)}))),this.diu(r,`room`)}mou(e,t=!1){let n=this.S,r=this.sala(),i=r.sortides[e];if(!i){this.diu(this.T(`no_pots_anar`,{direccio:this.C.ordres.direccions[e]?.nom??e}),`err`);return}if(r.porta_muralla===e&&this.nit()){if(t)return!1;this.diu(this.T(`porta_tancada`),`err`);return}if(this.C.sales[i].porta_muralla&&r.zona===`fora`&&this.nit()){if(t)return!1;this.diu(this.T(`porta_tancada_fora`),`err`);return}let a=this.C.sales[i].entrada;return a&&this.compleix(a.si)?(n.sala=i,this.passa(5),this.executa(a.fa),`fi`):(n.sala=i,n.vistes[i]=1,this.passa(r.zona===`fora`||this.C.sales[i].zona===`fora`?20:10),this.E.retrat?.(null,null),t||this.mira(),!0)}trobaSala(e){let t=X(e).replace(this.re.llocPrep,``).replace(this.re.llocArt,``);if(!t)return null;let n=Object.keys(this.C.sales);return n.filter(e=>e===t.replace(/ /g,`_`))[0]||n.filter(e=>X(this.C.sales[e].nom)===t)[0]||n.filter(e=>X(this.C.sales[e].nom).indexOf(t)>=0)[0]||null}viatja(e){let t=this.S,n=this.trobaSala(e);if(!n){this.diu(this.T(`lloc_desconegut`),`err`);return}if(n===t.sala){this.diu(this.T(`ja_hi_ets`),`err`);return}let r={[t.sala]:null},i=[t.sala];for(;i.length;){let e=i.shift();if(e===n)break;for(let[t,n]of Object.entries(this.C.sales[e].sortides))n in r||(r[n]=[e,t],i.push(n))}if(!(n in r)){this.diu(this.T(`sense_cami`),`err`);return}let a=[],o=n;for(;r[o];)a.unshift(r[o][1]),o=r[o][0];let s=[];for(let e of a){let t=this.mou(e,!0);if(t===`fi`)return;if(!t){this.diu(this.T(`cami_tallat`),`err`);break}s.push(this.sala().nom)}s.length&&this.diu(this.T(`camines`,{cami:s.join(` → `)}),`sys`),this.mira()}examina(e){let t=this.S,n=this.sala(),r=X(e).replace(this.re.detallArt,``),i=this.trobaPnj(r);if(i){this.diu(this.R(this.C.pnj[i].descripcio),`sys`),this.E.retrat?.(i,this.C.pnj[i].nom);return}let a=this.trobaObjecte(r,t.inventari);if(a){this.diu(this.R(this.C.objectes[a].descripcio),`sys`);return}let o=Object.keys(n.detalls??{}).filter(e=>X(e)===r||r.indexOf(X(e))>=0||X(e).indexOf(r)===0)[0];if(!o){this.diu(this.T(`res_especial`),`err`);return}let s=n.detalls[o];if(s.mirada&&t.estad.mir<s.mirada){this.diu(this.T(`manca_mirada`,{mirada:s.mirada}),`sys`);return}this.diu(this.R(s.llegit&&this.compleix(this.C.capitol.lletra)?s.llegit:s.text),`sys`),this.passa(2);let c=t.sala+`:`+o;t.trobats[c]||(t.trobats[c]=1,s.paraula&&this.apren(s.paraula),s.saber&&this.guanyaSaber(s.saber))}trobaPnj(e){let t=this.presents();if(e=X(e).replace(this.re.pnjArt,``).replace(this.re.pnjApos,``),e)return t.filter(t=>this.C.pnj[t].alies.some(t=>X(t)===e||X(t).indexOf(e)===0)||X(this.C.pnj[t].nom).indexOf(e)>=0)[0]}trobaObjecte(e,t){return e=X(e),t.filter(t=>this.C.objectes[t].alies.some(t=>e.indexOf(t)>=0))[0]}compra(e){let t=this.S,n=X(e);for(let e of Object.values(this.C.sales))for(let r of e.ven??[]){if(!new RegExp(jp(r.mots.map(X))).test(n))continue;if(t.sala!==e.id||r.nomes_de_dia&&this.nit()){this.diu(this.R(r.fora_de_lloc),`err`);return}let i=r.rebaixa&&this.compleix(r.rebaixa.si)?r.rebaixa:null,a=i?i.preu:r.preu;if(t.diners<a){this.diu(this.R(r.sense_diners,{preu:a}),`err`);return}t.diners-=a,this.executa(i?i.fa:r.fa);return}this.diu(this.T(`compra_que`),`err`)}dorm(){let e=this.S;if(e.sala!==this.C.capitol.sala_descans){this.diu(this.T(`dormir_lloc`),`err`);return}let t=e.minut>=360&&e.minut<1080;t?this.diu(this.T(`becada`),`sys`):(e.minut>=1080&&this.nouDia(),this.diu(this.T(`dorms`),`sys`)),e.minut=t?e.minut+120:390,e.anim=this.maxAnim(),this.diu(this.T(`anim_recuperat`,{anim:e.anim,rellotge:this.rellotge(),data:this.data()}),`gain`)}},Qp=class extends Zp{parla(e){let t=this.C.pnj[e];this.E.retrat?.(e,t.nom);let n=this.sortida;this.sortida=[];let r;try{r=this.liniaDialeg(e)}finally{let e=this.sortida;this.sortida=n,this.pendents=e}if(this.diu([this.np(e),`: `,...r??this.T(`pnj_silenci`)],`npc`),this.sortida.push(...this.pendents),this.pendents=[],t.temes){let e=Object.keys(t.temes).map(e=>[$f(this.textPla(`ordre_pregunta`,{pnj:t.alies[0],tema:e}),e)]);this.diu(this.T(`temes_pista`,{temes:Y(e,`, `)}),`hint`)}this.passa(5)}pendents=[];liniaDialeg(e){let t=this.C.pnj[e].dialeg??[];for(let e of t){if(`altrament`in e)return this.R(this.pick(e.altrament));if(this.compleix(e.si))return e.fa&&this.executa(e.fa),e.diu===void 0?null:this.R(e.diu)}return null}pregunta(e){let t=e.match(this.re.pregunta),n,r;t?(n=t[1],r=t[3]):(r=e,n=``);let i=n?this.trobaPnj(n):this.presents().filter(e=>this.C.pnj[e].temes)[0];if(!i){this.diu(this.T(`pregunta_a_qui`),`err`);return}let a=this.C.pnj[i],o=a.temes??{},s=Object.keys(o).filter(e=>X(r).indexOf(X(e))>=0||X(e).indexOf(X(r))===0)[0];this.E.retrat?.(i,a.nom),s?(this.diu([this.np(i),`: `,...this.R(o[s].text)],`npc`),this.passa(5),o[s].paraula&&this.apren(o[s].paraula)):this.diu(this.T(`no_en_se_res`,{pnj:[this.np(i)]}),`npc`)}repPnj(e,t){let n=this.C.pnj[e].rep?.[t];return n?.some(e=>e.completa!==void 0&&this.qs(e.completa)===2)?void 0:n}donaA(e){let t=e.match(this.re.dona);if(!t){this.diu(this.T(`dona_us`),`err`);return}let n=this.trobaObjecte(t[1],this.S.inventari),r=this.trobaPnj(t[2]);if(!n){this.diu(this.T(`no_dus`),`err`);return}if(!r){this.diu(this.T(`ningu_aixi`),`err`);return}let i=this.C.pnj[r];this.E.retrat?.(r,i.nom);let a=this.repPnj(r,n);a?this.executa(a):this.diu(this.T(`no_ho_vol`,{nom:i.nom}),`err`)}respon(e){let t=Object.values(this.C.missions).find(e=>e.endevinalla&&e.endevinalla.sala===this.S.sala&&this.qs(e.id)===1);if(!t){this.diu(this.T(`ningu_demana`),`err`);return}let n=t.endevinalla,r=X(e);this.executa(new RegExp(jp(n.respostes.map(X))).test(r)?n.encert:n.error)}},$p=class extends Qp{multEstad(e){return .8+this.S.estad[e]*.04}multTalent(e){let t=this.C.generes[e].tipus,n=1;for(let r of this.efectes())r.qualitat?.[e]&&(n*=r.qualitat[e]),r.qualitat_tipus?.[t]&&(n*=r.qualitat_tipus[t]);return n}multSaber(e){let t=1;for(let n of this.efectes())n.saber?.[e]&&(t*=n.saber[e]);return t}multSaberLliure(e){let t=1;for(let n of this.efectes())n.saber_lliure?.[e]&&(t*=n.saber_lliure[e]);return t}estadisticaObra(e){let t=e.estadistica;for(let n of this.efectes()){let r=n.estadistica_alternativa;r&&r.tipus===e.tipus&&this.S.estad[r.estadistica]>this.S.estad[t]&&(t=r.estadistica)}return t}rima(e,t,n){let r=this.V.rimen(t,n);return r===.6&&this.efectes().some(t=>t.rima_assonant_plena?.includes(e.id))?1:r}grau(e){let t=this.C.regles.graus;return(t.find(t=>e<t.fins_a)??t[t.length-1]).nom}vocabulariUsat(e){let t=` `+X(e)+` `,n=[];return Object.keys(this.S.paraules).forEach(e=>{this.C.vocabulari[e].text.split(`/`).map(e=>X(e)).forEach(r=>{r&&t.indexOf(` `+r)>=0&&n.indexOf(e)<0&&n.push(e)})}),n}valora(e,t,n){let r=this.C.regles,i=e.tipus===`vers`?this.valoraVers(e,t):this.valoraProsa(e,n);if(e.materia){let t=new RegExp(jp(e.materia.conte)).test(X(n));i.forma.rep.push(this.T(t?`criteri_ok`:`criteri_ko`,{nom:e.materia.nom})),t||(i.score*=e.materia.penalitzacio,i.forma.valor*=e.materia.penalitzacio)}let a=this.comparaOriginalitat(e,n),o=Math.round(a.presa*100),s={valor:100-o,rep:[]};a.factor===1?s.rep.push(this.T(o?`originalitat_poc`:`originalitat_ok`,{percent:o})):s.rep.push(this.T(a.de===`propia`?`originalitat_propia`:a.de?`originalitat_pnj`:`originalitat_text`,{percent:o,pnj:a.de&&a.de!==`propia`?[this.np(a.de)]:``}));let c={valor:0,rep:[]},l=0;if(i.coherent&&a.factor===1){let i=r.ofici,a=i?Kp(t,e.tipus,this.funcionals(),i):[],o=this.vocabulariUsat(n),s=Math.min(15,o.length*5),u=i?Math.min(i.maxim,a.length*i.punts):0;for(let e of a)c.rep.push(this.T(`recurs`,{nom:this.T(`recurs_${e.recurs}`),mostra:e.mostra}));u&&c.rep.push(this.T(`recursos_punts`,{punts:u})),o.length&&c.rep.push(this.T(`valoracio_paraules`,{paraules:Y(o.map(e=>[this.w(e)]),`, `),punts:s})),i&&(c.valor=Math.min(100,a.length*i.eix.recurs+o.length*i.eix.paraula)),l=s+u}c.rep.length||c.rep.push(this.T(`ofici_cap`));let u=this.estadisticaObra(e),d=[...i.avisos];a.factor<1&&d.push(this.T(`valoracio_originalitat`,{factor:a.factor.toFixed(2)}));let f=this.T(`valoracio_estadistica`,{estadistica:r.estadistiques[u].nom,factor:this.multEstad(u).toFixed(2)});return this.multTalent(e.id)>1&&f.push(...this.T(`valoracio_talents`,{factor:this.multTalent(e.id).toFixed(2)})),{score:Math.round(Math.min(100,(i.score+l)*this.multEstad(u)*this.multTalent(e.id))*a.factor),mesura:i.mesura,forma:i.forma,originalitat:s,ofici:c,avisos:d,multiplicadors:f,copia:a.copia?a.de??``:null}}informe(e,t){let n=(e,t)=>{let n=Math.round(t.valor),r=Math.round(n/20);return[[J(`b`,`eix`,...this.T(e)),` `,J(`span`,`bar`,`■`.repeat(r),J(`span`,`dim`,`□`.repeat(5-r))),` ${n}`],...t.rep]};return Y([this.T(`valoracio_titol`,this.formes(e)),...n(`eix_mesura`,t.mesura),...n(e.tipus===`vers`?`eix_rima`:`eix_forma`,t.forma),...n(`eix_originalitat`,t.originalitat),...n(`eix_ofici`,t.ofici),...t.avisos,t.multiplicadors,this.T(`valoracio_qualitat`,{qualitat:t.score,grau:this.grau(t.score)}),this.T(`valoracio_que_mira`)],[{k:`br`}])}eixosObra(e){return{mesura:Math.round(e.mesura.valor),forma:Math.round(e.forma.valor),originalitat:Math.round(e.originalitat.valor),ofici:Math.round(e.ofici.valor)}}comparaOriginalitat(e,t){let n=this.C.regles.originalitat;if(!n)return{presa:0,factor:1,copia:!1,de:null};let r=Hp(this.S.obres.filter(e=>this.premiada(e)).map(e=>({text:e.text,de:Bp})),n.seguides),i=Up(t,[this.indexJoc(n.seguides)],{...n,...n.marge_generes?.[e.id]}),a=Up(t,[r],n);return a.factor<i.factor||a.factor===i.factor&&a.presa>i.presa?a:i}premiada(e){return e.premiada??e.qualitat>=55}index=null;indexJoc(e){let t=this.S.genere;if(this.index?.genere!==t){let n=[],r=e=>e.replace(/\{g:([^|}]*)\|([^}]*)\}/g,t===`f`?`$2`:`$1`).replace(/\{[^}]*\}/g,` `).replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g,`$1`).replace(/\[\[|\]\]/g,``),i=(e,t)=>{if(typeof e==`string`)n.push({text:r(e),de:t});else if(Array.isArray(e))e.forEach(e=>i(e,t));else if(e&&typeof e==`object`)for(let[n,r]of Object.entries(e))n!==`font`&&n!==`natura`&&i(r,t)};for(let[e,t]of Object.entries(this.C.pnj))i(t,e);i([Object.values(this.C.sales),Object.values(this.C.missions),Object.values(this.C.vocabulari),this.C.capitol],null),this.index={genere:t,ix:Hp(n,e)}}return this.index.ix}funcionals(){return new Set(this.C.regles.prosa?.mots_funcionals.map(X))}valoraVers(e,t){let n=this.mesuraVers(e,t),r=this.C.regles.vers;if(!r)return{...n,avisos:[],coherent:!0};let i=Ip(t,r),a=i.motius.map(e=>this.T(`coherencia_${e}`));return i.factor<1&&a.push(this.T(`valoracio_coherencia`,{factor:i.factor.toFixed(2)})),{...n,score:n.score*i.factor,avisos:a,coherent:i.motius.length===0}}mesuraVers(e,t){let n=this.V,r=t.map(e=>n.vers(e)),i={valor:0,rep:[]},a={valor:0,rep:[]},o=0;r.forEach((t,r)=>{let a=n.encaixa(t,e.sillabes),s=!a&&this.assistida&&zp(t,e.sillabes)===1;o+=a?1:s?.5:0;let c=this.assistida?String(a?e.sillabes:t.metric):t.min===t.max?String(t.max):t.min+`–`+t.max;i.rep.push(this.T(a?`vers_ok`:s?`vers_quasi`:`vers_ko`,{n:r+1,sillabes:c,objectiu:e.sillabes,rima:t.rhyme}))});let s;if(e.sense_rima){let t=0;for(let e=1;e<r.length;e++)n.rimen(r[e-1],r[e])>0?a.rep.push(this.T(`rima_sobra`,{a:e,b:e+1})):t++;t===r.length-1&&a.rep.push(this.T(`sense_rima_ok`)),s=t/Math.max(1,e.versos-1)}else{let t=0;for(let[n,i]of e.rimes){let o=this.rima(e,r[n-1],r[i-1]);t+=o,a.rep.push(this.T(o>=1?`rima_consonant`:o===.6?`rima_assonant`:o===.4?`rima_repetida`:`rima_cap`,{a:n,b:i}))}s=t/e.rimes.length}return i.valor=100*o/e.versos,a.valor=100*s,{score:45*o/e.versos+45*s+10,mesura:i,forma:a}}valoraProsa(e,t){let n=e.criteris,r=this.V.prosa(t,n,e=>!n[e].nomes_si||this.compleix(n[e].nomes_si),this.C.regles.prosa),i={valor:0,rep:[]},a={valor:0,rep:[]},o={mesura:0,forma:0},s={mesura:0,forma:0};n.forEach((e,t)=>{let n=r.criteris[t],c=e.paraules_minimes===void 0?`forma`:`mesura`;s[c]+=e.punts,o[c]+=n.punts,(c===`mesura`?i:a).rep.push(this.T(n.ok?`criteri_ok`:n.punts?`criteri_parcial`:`criteri_ko`,{nom:this.R(e.nom,{paraules:r.paraules})}))}),r.massaCurta&&i.rep.push(this.T(`massa_curta`)),i.valor=s.mesura?100*o.mesura/s.mesura:100,a.valor=s.forma?100*o.forma/s.forma:100;let c=r.coherencia.motius.map(e=>this.T(`coherencia_${e}`));return r.coherencia.factor<1&&c.push(this.T(`valoracio_coherencia`,{factor:r.coherencia.factor.toFixed(2)})),{score:r.score,mesura:i,forma:a,avisos:c,coherent:r.coherencia.motius.every(e=>e===`sense_frases`)}}},em=e=>new Set(e.map(X));function tm(e,t,n){let r=new Map;for(let i of e.join(`
`).toLowerCase().match(/[a-zàèéíòóúïüç·]+/g)??[]){if(X(i).length<3||t.has(X(i))||!/[aeiouàèéíòóúïü]/.test(i))continue;let e=n(i);e&&r.set(e,(r.get(e)??new Set).add(i))}let i=(e,t)=>e.localeCompare(t,`ca`);return[...r].sort((e,t)=>i(e[0],t[0])).map(([e,t])=>({rima:e,mots:[...t].sort(i)}))}var nm=class extends $p{quadernRimes(){let e=this.S;return e?tm([...Object.keys(e.paraules).map(e=>this.C.vocabulari[e]?.text??``),...e.obres.map(e=>e.text)],em(this.C.regles.prosa?.mots_funcionals??[]),e=>this.V.vers(e).rhyme):[]}rimesAmb(e){let t=this.V.vers(e),n={rima:t.rhyme,consonants:[],assonants:[]};if(!t.max)return n;for(let e of this.quadernRimes().flatMap(e=>e.mots)){let r=this.V.rimen(t,this.V.vers(e));r===1?n.consonants.push(e):r===.6&&n.assonants.push(e)}return n}rimes(e){let t=this.C.ordres.verbs.rimes[0],n=this.quadernRimes();if(!n.length){this.diu(this.T(`rimes_buit`),`sys`);return}if(e){let t=this.rimesAmb(e),n=e=>e.length?e.join(`, `):this.T(`rimes_cap`);this.diu([J(`div`,`sheet`,...this.T(`rimes_amb`,{mot:e,rima:t.rima,consonants:n(t.consonants),assonants:n(t.assonants)}))],`sys`);return}let r=e=>this.S.mode?[`-${e.rima}`]:[$f(`${t} ${e.mots[0]}`,`-${e.rima}`)],i=n.map(e=>this.T(`rimes_item`,{rima:r(e),mots:e.mots.join(`, `)}));this.diu([J(`div`,`sheet`,...this.T(`rimes`,{llista:Y(i,[{k:`br`}])}))],`sys`)}llegeixObra(e){let t=this.S.obres[e-1];t?(this.diu([J(`div`,this.C.generes[t.genere].tipus===`vers`?`verse`:`tale`,...Y(t.text.split(`
`).map(e=>[e]),[{k:`br`}]))],`sys`),t.eixos&&this.diu(this.eixosText(t.genere,t.eixos),`hint`)):this.diu(this.T(`obra_inexistent`),`err`)}eixosText(e,t){return this.T(`obra_eixos`,{...t,nom_forma:this.T(this.C.generes[e].tipus===`vers`?`eix_rima`:`eix_forma`)})}exporta(){let e=this.S;e.obres.length?this.E.exporta?(this.E.exporta(this.textPla(`exporta_fitxer`,{nom:e.nom}),this.textObres()),this.diu(this.T(`exporta_fet`,{n:e.obres.length}),`sys`)):this.diu(this.T(`exporta_no`),`err`):this.diu(this.T(`obres_cap`),`sys`)}textObres(){let e=this.S,t=e.obres.map((e,t)=>[this.textPla(`exporta_obra`,{n:t+1,genere:this.C.generes[e.genere].nom,data:this.T(`data`,this.dataVars(e.dia))}),e.text,...e.eixos?[ep(this.eixosText(e.genere,e.eixos))]:[],this.textPla(`exporta_nota`,{qualitat:e.qualitat,grau:this.grau(e.qualitat)}),this.textPla(`exporta_rubrica`)].join(`

`));return[this.textPla(`exporta_cap`,{titol:this.C.capitol.titol,nom:e.nom,nivell:this.titolNivell(e.nivell)}),...t].join(`


`)+`
`}obresContables(){let e=this.efectes().map(e=>e.contar).filter(e=>!!e);return this.S.obres.map((t,n)=>e.some(e=>e.generes.includes(t.genere)&&t.qualitat>=e.qualitat_minima)?n+1:0).filter(Boolean)}oients(){let e=this.S.contades??{};return this.presents().filter(t=>this.C.pnj[t].escolta&&e[t]!==this.jornada())}conta(e){let t=this.S;if(!this.efectes().some(e=>e.contar)){this.diu(this.T(`conta_sense_talent`),`err`);return}let n=e.match(RegExp(`^(\\d+)(?:\\s+`+Op(this.C.ordres.dona_preposicio)+`\\s+(.+))?$`)),r=this.obresContables();if(!n){let e=r.map(e=>[$f(`${this.C.ordres.verbs.contar[0]} ${e}`,`${e}. ${this.C.generes[t.obres[e-1].genere].nom}`)]);this.diu(e.length?this.T(`conta_quina`,{obres:Y(e,`, `)}):this.T(`conta_cap_obra`),`err`);return}let i=parseInt(n[1],10);if(!t.obres[i-1]){this.diu(this.T(`obra_inexistent`),`err`);return}if(!r.includes(i)){this.diu(this.T(`conta_no_val`),`err`);return}let a=t.contades??={},o;if(n[2]){if(o=this.trobaPnj(n[2]),!o){this.diu(this.T(`ningu_aixi`),`err`);return}if(!this.C.pnj[o].escolta){this.diu(this.T(`conta_no_escolta`,{pnj:[this.np(o)]}),`err`);return}if(a[o]===this.jornada()){this.diu(this.T(`conta_avui`,{pnj:[this.np(o)]}),`err`);return}if(a[`${o}:${i}`]){this.diu(this.T(`conta_ja`,{pnj:[this.np(o)]}),`err`);return}}else if(o=this.oients().find(e=>!a[`${e}:${i}`]),!o){this.diu(this.T(`conta_ningu`),`err`);return}let s=t.obres[i-1];a[o]=this.jornada(),a[`${o}:${i}`]=1,this.E.retrat?.(o,this.C.pnj[o].nom),this.passa(30),this.diu(this.T(`conta_escolta`,{pnj:[this.np(o)],genere:this.C.generes[s.genere].nom}),`npc`),this.guanyaSaber(Math.round(s.qualitat/5*this.multSaber(s.genere)))}};function rm(e){let t=Array(e.versos).fill(null),n=0;for(let r of e.rimes??[]){let e=r.map(e=>t[e-1]).find(e=>e)??String.fromCharCode(97+n++);for(let n of r)t[n-1]=e}return t}var im=class extends nm{generesDisponibles(){return Object.values(this.C.generes).filter(e=>!e.requereix_talent||this.tal(e.requereix_talent)).filter(e=>!e.bloquejat).map(e=>e.id)}trobaGenere(e){let t=X(e);return this.C.generes[t]??Object.values(this.C.generes).find(e=>[e.nom,...e.alies??[],e.formes.un,e.formes.el].some(e=>X(e)===t))}comencaEscriure(e){let t=this.S,n=this.trobaGenere(e);if(!n){let e=this.generesDisponibles().map(e=>[$f(this.textPla(`ordre_escriu`,{genere:e}),e)]);this.diu(this.T(`genere_quin`,{generes:Y(e,`, `)}),`err`);return}if(n.requereix_talent&&!this.tal(n.requereix_talent)){this.diu(this.T(`genere_sense_talent`,{...this.formes(n),talent:this.C.talents[n.requereix_talent].nom}),`err`);return}if(n.bloquejat){this.diu(this.R(n.bloquejat),`err`);return}let r=!!this.missioEscriptura(n.id)?.escriptura.paper_del_client;if(!this.esOral(n)){if(!this.compleix(this.C.capitol.lletra)){this.diu(this.T(`sense_lletra`),`err`);return}if(!this.C.capitol.eines_escriptura.every(e=>this.te(e))){this.diu(this.T(`sense_eines`),`err`);return}if(t.paper<1&&!r){this.diu(this.T(`sense_paper`),`err`);return}}let i=this.costEscriure(n);if(t.anim<i){this.diu(this.T(`massa_cansat`,{anim:t.anim,max:this.maxAnim()}),`err`);return}let a=t.esborranys?.[n.id];t.mode={t:`escriu`,genere:n.id,linies:a?[...a]:[],cost:i,...a&&n.tipus===`prosa`?{paragrafs:!0}:{}},this.presentaEscriptura()}presentaEscriptura(){let e=this.mode(),t=this.C.generes[e.genere];this.E.escena?.(`escriptori`),this.diu(this.T(`compons`,{...this.formes(t),norma:this.R(t.norma)}),`sys`),this.missioEscriptura(t.id)?.escriptura.paper_del_client&&!this.esOral(t)&&this.diu(this.T(`paper_del_client`),`hint`),t.tipus===`vers`?this.diu(this.T(`vers_instruccions`,{n:t.versos}),`hint`):this.diu(this.T(`prosa_instruccions`),`hint`),e.linies.length&&(this.diu(this.T(`esborrany_represa`),`hint`),this.relleg())}mode(){return this.S.mode}posicio(e){if(e.corregeix)return e.corregeix-1;let t=e.linies.findIndex(e=>!e.trim());return t<0||this.C.generes[e.genere].tipus===`prosa`?e.linies.length:t}complet(e){let t=this.C.generes[e.genere],n=e.linies.filter(e=>e.trim()).length;return t.tipus===`vers`?n>=t.versos:n>0}escriuLinia(e){let t=this.mode(),n=this.C.generes[t.genere],r=X(e);if(this.re.cancel.test(r)){this.deixaEscriptura();return}if(n.tipus===`prosa`&&r===X(this.C.ordres.fi_prosa)){this.acabaEscriure();return}if(this.ordreEscriptura(r,e))return;let i=this.posicio(t);if(n.tipus===`prosa`){t.linies[i]=e,delete t.corregeix,this.diu([J(`span`,`vl`,e)],`echo`);return}if(i>=n.versos){this.diu(this.T(`versos_complets`,{n:n.versos}),`hint`);return}let a=t.corregeix!==void 0;if(t.pendent!==void 0&&this.esDeixa(e))this.eco(e),t.linies[i]=t.pendent;else{this.diu([J(`span`,`vl`,i+1+`. `+e)],`echo`),delete t.pendent;let r=this.V.vers(e);if(this.assistida&&!this.V.encaixa(r,n.sillabes)){t.pendent=e,this.diu(this.glossaVers(r,n.sillabes),`npc`),this.diu(this.T(`coix_tria`,{n:i+1}),`hint`);return}t.linies[i]=e}delete t.pendent,delete t.corregeix,this.complet(t)&&(a?this.diu(this.T(`versos_complets`,{n:n.versos}),`hint`):this.acabaEscriure())}eco(e){this.diu([J(`span`,`you`,...this.T(`eco`,{ordre:e}))],`echo`)}ordreEscriptura(e,t){let n=this.mode(),[r,i,...a]=e.split(` `);if(a.length)return!1;let o=e=>this.verbs[e].includes(r);if(o(`corregir`)&&/^\d+$/.test(i??``)){this.eco(t);let e=Number(i),r=n.linies[e-1];return r===void 0||!r.trim()?(this.diu(this.T(`corregeix_quina`),`err`),!0):(delete n.pendent,n.corregeix=e,this.diu(this.T(`corregeix`,{n:e,text:r}),`hint`),!0)}if(o(`rimes`))return this.eco(t),this.rimes(i?t.trim().split(/\s+/)[1]:``),!0;if(i)return!1;if(o(`rellegir`))return this.eco(t),this.relleg(),!0;if(o(`esborrar`))return this.eco(t),n.linies=[],delete n.pendent,delete n.corregeix,delete this.S.esborranys?.[n.genere],this.diu(this.T(`esborrany_net`),`sys`),!0;if(o(`lliurar`)){this.eco(t);let e=this.C.generes[n.genere];if(e.tipus===`vers`&&!this.complet(n))return this.diu(this.T(`lliura_falten`,{n:e.versos-n.linies.filter(e=>e.trim()).length}),`err`),!0;let r=n.linies.filter(e=>e.trim());return r.length&&this.diu([J(`div`,e.tipus===`vers`?`verse`:`tale`,...Y(r.map(e=>[e]),[{k:`br`}]))],`echo`),this.acabaEscriure(),!0}return!1}relleg(){let e=this.mode(),t=this.C.ordres.verbs.corregir[0],n=this.escriptori();if(!e.linies.some(e=>e.trim())){this.diu(this.T(`esborrany_buit`),`sys`);return}let r=n.tipus===`vers`?n.versos.filter(e=>!e.buit).map(e=>this.T(`relleg_vers`,{n:[$f(`${t} ${e.n}`,`${e.n}.`)],text:e.text,sillabes:e.sillabes,objectiu:e.objectiu,senyal:e.ok?`✓`:`✗`,rima:e.lletra??`–`})):e.linies.map((e,n)=>this.T(`relleg_linia`,{n:[$f(`${t} ${n+1}`,`${n+1}.`)],text:e}));this.diu([J(`div`,`sheet`,...Y(r,[{k:`br`}]))],`sys`)}deixaEscriptura(){let e=this.S,t=this.mode(),n=t.linies.some(e=>e.trim());n?(e.esborranys??={})[t.genere]=t.linies:delete e.esborranys?.[t.genere],e.mode=null,this.E.escena?.(e.sala),this.diu(this.T(n?`composicio_desada`:`composicio_cancel`),`sys`)}esborrany(e){let t=this.S?.mode;if(t?.t!==`escriu`)return;let n=this.C.generes[t.genere];for(t.linies=e.map(e=>e.replace(/\s+/g,` `).slice(0,n.tipus===`vers`?200:6e3)),n.tipus===`vers`?t.linies.length=Math.min(t.linies.length,n.versos):(t.paragrafs=!0,t.linies=t.linies.filter(e=>e.trim()));t.linies.length&&!t.linies[t.linies.length-1].trim();)t.linies.pop();delete t.pendent,delete t.corregeix,this.desaAuto()}escriptori(){let e=this.S?.mode;if(e?.t!==`escriu`)return null;let t=this.C.generes[e.genere],n=this.missioEscriptura(t.id)?.escriptura,r={genere:t.id,titol:this.T(`escriptori_titol`,this.formes(t)),norma:this.R(t.norma),linies:[...e.linies],pot:this.complet(e)};if(t.tipus===`prosa`){let n=e.linies.join(`
`),i=t.criteris,a=this.V.prosa(n,i,e=>!i[e].nomes_si||this.compleix(i[e].nomes_si),this.C.regles.prosa);return{...r,tipus:`prosa`,versos:[],criteris:i.map((e,t)=>({nom:ep(this.R(e.nom,{paraules:a.paraules})),ok:!!n.trim()&&a.criteris[t].ok}))}}let i=Array.from({length:t.versos},(t,n)=>e.linies[n]?.trim()?this.V.vers(e.linies[n]):null),a=rm(t),o=n?.rima_obligada,s=i.map((n,r)=>{let s=!!n&&this.V.encaixa(n,t.sillabes),c=t.rimes?.find(e=>e.includes(r+1))?.find(e=>e!==r+1)??null,l=c?i[c-1]:null,u=n&&l?this.rima(t,n,l):null;return{n:r+1,text:e.linies[r]??``,buit:!n,ok:s,sillabes:n?s?t.sillabes:n.metric:0,objectiu:t.sillabes,escansio:n?.escansio.text??``,final:n?.rhyme??``,lletra:a[r],parella:c,rima:u===null?null:u>=1?`consonant`:u===.6?`assonant`:u===.4?`repetida`:`cap`,obligada:o?.versos.includes(r+1)?this.V.vers(this.textDe(o.amb)).rhyme:null,glossa:n&&!s?this.glossaVers(n,t.sillabes):null}});return{...r,tipus:`vers`,versos:s,criteris:[]}}esDeixa(e){let t=e=>X(e.replace(/[\u2018\u2019\u00b4\u0060]/g,`'`)).replace(/['-]/g,``);return t(e)===t(this.textPla(`ordre_deixa`))}missioEscriptura(e){let t=Object.values(this.C.missions).filter(t=>{let n=t.escriptura;return n&&n.genere===e&&this.qs(t.id)===1&&(!n.sala||this.S.sala===n.sala)&&!(n.si_no_te&&this.te(n.si_no_te))});return t.find(e=>e.escriptura.sala)??t[0]}glossaVers(e,t){let n=(e,t)=>e===1?this.textPla(`${t}_u`):this.textPla(`${t}_n`,{n:e}),r=this.missioEscriptura(this.mode().genere)?.escriptura?.mestre,i=e.escansio.sobren.join(`·`),a=e.escansio.sobren.length,o;o=e.max<t&&a&&t>=e.min+a&&t<=e.max+a?this.T(r?`consell_final_mestre`:`consell_final`,{sobren:i}):e.min>t?this.T(`consell_sobra`,{quantes:n(e.min-t,`sobra`)}):this.T(`consell_falta`,{quantes:n(t-e.max,`falta`)});let s={escansio:e.escansio.text,sillabes:e.metric,objectiu:t,consell:o};return r?this.T(`coix_mestre`,{...s,pnj:[this.np(r)]}):this.T(`coix_narrador`,s)}vistaEscriptura(){let e=this.S?.mode;if(!e||e.t!==`escriu`)return null;let t=this.C.generes[e.genere];return{tipus:t.tipus,vers:this.posicio(e)+1,de:t.versos??0,objectiu:t.sillabes??0,pendent:e.pendent!==void 0}}esOral(e){return e.oral||this.efectes().some(t=>t.oral?.includes(e.id))}costEscriure(e){let t=3;if(e.tipus===`vers`)for(let e of this.efectes())e.cost_vers!==void 0&&(t=e.cost_vers);for(let n of this.efectes())n.cost?.[e.id]!==void 0&&(t=Math.min(t,n.cost[e.id]));return t}acabaEscriure(){let e=this.S,t=this.mode(),n=this.C.generes[t.genere],r=t.linies.join(n.tipus===`vers`||t.paragrafs?`
`:` `);if(e.mode=null,delete e.esborranys?.[n.id],this.E.escena?.(e.sala),!r.trim()){this.diu(this.T(`no_has_escrit`),`sys`);return}let i=this.missioEscriptura(n.id)?.escriptura,a=this.valora(n,t.linies,r),o=!0;if(i?.rima_obligada){let e=this.V.vers(this.textDe(i.rima_obligada.amb)),r=i.rima_obligada.versos.every(r=>t.linies[r-1]!==void 0&&this.rima(n,this.V.vers(t.linies[r-1]),e)>=1);a.forma.rep.push(this.T(r?`rima_obligada_ok`:`rima_obligada_ko`,{versos:i.rima_obligada.versos.join(` i `),rima:e.rhyme})),o&&=r}i?.sense_deixar&&this.assistida&&t.linies.some(e=>!this.V.encaixa(this.V.vers(e),n.sillabes))&&(a.mesura.rep.push(this.T(`vers_deixat_missio`)),o=!1),e.anim-=t.cost,this.passa(n.tipus===`vers`?30:60),!this.esOral(n)&&!i?.paper_del_client&&e.paper--,this.diu([J(`div`,`report`,...this.informe(n,a))],`report`);let s=a.score,c=X(r),l=e.obres.find(e=>e.genere===n.id&&X(e.text)===c),u=l??{genere:n.id,text:r,qualitat:s,dia:e.dia,premiada:!1};if(l?(l.premiada=this.premiada(l),s>=l.qualitat&&(l.qualitat=s,l.eixos=this.eixosObra(a))):(u.eixos=this.eixosObra(a),e.obres.push(u)),a.copia!==null){i?.copiada&&a.copia!==`propia`&&this.executa(i.copiada),this.diu(this.T(a.copia===`propia`?`obra_repetida`:`obra_copiada`),`hint`);return}let d=s>=55,f=this.multSaber(n.id);if(i){let e={qualitat:s,text:c},t=!i.requisit||i.requisit.some(e=>c.indexOf(X(e))>=0),n=d&&t&&o;n&&(u.premiada=!0),this.executa(n?i.exit:l?i.fracas.filter(e=>e.saber===void 0):i.fracas,e,f)}else l?this.diu(this.T(`obra_repetida`),`hint`):d?(u.premiada=!0,this.guanyaSaber(Math.round(s/10*f*this.multSaberLliure(n.id)))):this.diu(this.T(`escriptura_insuficient`),`hint`)}missioCopia(){return Object.values(this.C.missions).find(e=>e.copia&&e.copia.sala===this.S.sala&&(this.qs(e.id)===1||this.qs(e.id)===2&&e.copia.repeticio&&!this.copiaFetaAvui(e.id)))}copiaFetaAvui(e){return this.S.copies?.[e]===this.jornada()}copia(e){let t=this.S;t.mode=null;let n=this.missioCopia();if(!n){this.diu(this.T(`copia_res`),`err`);return}let r=n.copia,i=this.jornada(),a=r.text.toLowerCase(),o=e.trim().toLowerCase(),s=1-kp(a,o)/Math.max(a.length,o.length),c=Math.max(r.exigencia.minima,r.exigencia.base-(t.estad.mir-r.exigencia.mirada_ref)*r.exigencia.per_mirada),l=Math.round(s*100);if(this.passa(30),t.anim=Math.max(0,t.anim-2),this.diu([J(`div`,`report`,...this.T(`copia_informe`,{original:r.text,teva:e,fidelitat:l,necessaria:Math.round(c*100)}))],`report`),s<c){this.executa(r.fracas,{fidelitat:l});return}let u=this.qs(n.id)===2;u&&((t.copies??={})[n.id]=i),this.executa(u?r.repeticio.exit:r.exit,{fidelitat:l})}},am=class extends im{titol(e){this.diu([J(`div`,`title`,this.C.capitol.titol),J(`div`,`sub`,...e)],`intro`)}origenEtiqueta(){return this.R(this.C.origens[this.S.origen].etiqueta)}fitxa(){let e=this.S,t=this.C.regles.nivells,n=e.nivell<t.length?t[e.nivell].saber:e.saber,r=this.T(`fitxa_cap`,{nom:e.nom,titol:this.titolNivell(e.nivell),nivell:Dp(e.nivell),origen:this.origenEtiqueta(),saber:e.saber,seguent:n,anim:e.anim,max_anim:this.maxAnim(),diners:e.diners,paper:e.paper});for(let[t,n]of Object.entries(this.C.regles.estadistiques)){let i=e.estad[t];r.push(J(`b`,void 0,n.nom),` `+i+` `,J(`span`,`bar`,`■`.repeat(i),J(`span`,`dim`,`□`.repeat(Math.max(0,10-i)))),` `,J(`span`,`dim`,n.descripcio),{k:`br`})}e.puntsEstad&&r.push(...this.T(`fitxa_punts`,{punts:e.puntsEstad})),this.diu([J(`div`,`sheet`,...r)],`sys`)}crea(e){let t=this.S,n=t.mode;if(n.pas===0){let r=e.trim().replace(/[<>]/g,``).slice(0,24);if(!r){this.diu(this.T(`com_et_dius`),`sys`);return}t.nom=r.charAt(0).toUpperCase()+r.slice(1),n.pas=1,this.diu([J(`span`,`you`,...this.T(`eco`,{ordre:t.nom}))],`echo`),this.diu(this.T(`ets_allot`),`sys`);return}if(n.pas===1){let r=X(e);if(this.re.femeni.test(r))t.genere=`f`;else if(this.re.masculi.test(r))t.genere=`m`;else{this.diu(this.T(`escriu_allot`),`sys`);return}n.pas=2,this.diu([J(`span`,`you`,...this.T(`eco`,{ordre:e}))],`echo`);let i=Object.values(this.C.origens).map((e,t)=>this.T(`origen_item`,{n:t+1,etiqueta:this.R(e.etiqueta),estadistiques:Y(Object.entries(e.estadistiques).map(([e,t])=>this.T(`origen_estadistica`,{n:t,estadistica:this.C.regles.estadistiques[e].nom})),`, `)}));this.diu(this.T(`origen_pregunta`,{llista:Y(i,[{k:`br`}])}),`sys`);return}let r=Object.keys(this.C.origens),i=r[parseInt(e,10)-1]||r.filter(t=>X(e).indexOf(t.slice(0,5))>=0)[0];if(!i)this.diu(this.T(`tria_origen`),`sys`);else{t.origen=i;for(let[e,n]of Object.entries(this.C.origens[i].estadistiques))t.estad[e]+=n;t.mode=null,this.diu([J(`div`,`intro`,...this.R(this.C.capitol.intro,{data_curta:this.T(`data_curta`,this.dataVars(t.dia)),nom:t.nom,origen:this.C.origens[i].nom}))],`intro`),this.diu(this.R(this.C.capitol.pista_inicial),`hint`),this.mira(),this.desaAuto()}}estatNou(){let e=this.C.capitol;return{v:1,nom:``,genere:`m`,origen:Object.keys(this.C.origens)[0],sala:e.sala_inicial,estad:{...e.estadistiques},saber:0,nivell:1,puntsTalent:0,puntsEstad:0,talents:{},branques:Object.fromEntries(Object.keys(this.C.branques).map(e=>[e,!1])),anim:e.anim,inventari:[],diners:e.diners,paper:0,paraules:{},missions:{},dia:e.dia,jornada:e.dia,minut:e.minut,vistes:{},trobats:{},obres:[],mode:{t:`crea`,pas:0}}}partidaNova(){this.S=this.estatNou(),this.E.retrat?.(null,null),this.E.escena?.(null),this.titol(this.R(this.C.capitol.subtitol)),this.diu(this.T(`com_et_dius`),`sys`)}carrega(){try{let e=this.E.magatzem?.llegeix();if(!e)return!1;let t=JSON.parse(e);if(!t||t.v!==1)return!1;this.S=t,t.jornada??=t.dia;let n=this.C.capitol.limit_dia;n&&this.qs(n.fins_missio)<1&&(t.dia=Math.min(t.dia,n.dia));let r=this.S.mode;return r&&r.t!==`crea`&&!(r.t===`escriu`&&this.C.generes[r.genere]&&Array.isArray(r.linies))&&(this.S.mode=null),!0}catch{return!1}}esborraDesat(){try{this.E.magatzem?.esborra()}catch{}}},om=class extends am{es(e,t){return this.verbs[t]?.includes(e)??!1}cmd(e){let t=String(e||``).trim(),n=this.S;if(!n)return;if(n.mode&&n.mode.t===`crea`){this.crea(t);return}if(!t)return;if(n.mode&&n.mode.t===`escriu`){this.escriuLinia(t),this.desaAuto();return}if(n.mode&&n.mode.t===`copia`){this.re.cancel.test(X(t))?(n.mode=null,this.diu(this.T(`copia_deixes`),`sys`)):this.copia(t),this.desaAuto();return}this.diu([J(`span`,`you`,...this.T(`eco`,{ordre:t}))],`echo`);let r=X(t),i=r.split(` `),a=i[0],o=i.slice(1).join(` `),s=this.es(a,`anar`)&&i.length>2?this.direccio(o):void 0;if(s)this.mou(s),this.desaAuto();else if(this.es(a,`anar`)&&this.re.anarPrep.test(i[1]||``)&&i.length>2)this.viatja(i.slice(1).join(` `)),this.desaAuto();else{if(this.es(a,`anar`)&&(a=i[1]||``,o=``),this.dirs[a]&&!o)this.mou(this.dirs[a]);else if(this.es(a,`mirar`)&&!o)this.mira();else if(this.es(a,`examinar`)&&o&&!(this.es(a,`llegir`)&&this.re.llegeixObra.test(o)))this.examina(o);else if(this.es(a,`parlar`)){let e=this.C.ordres.pnj_articles.includes(o)?``:o,t=this.presents(),n=e?this.trobaPnj(e):t.length===1?t[0]:void 0;n?this.parla(n):e?this.diu(this.T(`ningu_aixi`),`err`):t.length?this.diu(this.T(`parla_amb_qui`,{llista:this.enllacosPnj(t)}),`err`):this.diu(this.T(`parla_ningu`),`err`)}else if(this.es(a,`preguntar`))this.pregunta(o);else if(this.es(a,`donar`))this.donaA(o);else if(this.es(a,`inventari`))this.diu(this.T(`inventari`,{objectes:n.inventari.length?Y(n.inventari.map(e=>[this.it(e)]),`, `):this.T(`inventari_res`),diners:n.diners,paper:n.paper}),`sys`);else if(this.es(a,`fitxa`))this.fitxa();else if(this.es(a,`talents`))o?this.fitxaTalent(o):(this.llistaTalents(),this.E.obreTalents?.());else if(this.es(a,`aprendre`))this.aprenTalent(o);else if(this.es(a,`millorar`))this.millora(o);else if(this.es(a,`paraules`)){let e=Object.keys(n.paraules).map(e=>this.T(`quadern_item`,{paraula:[this.w(e)],definicio:this.C.vocabulari[e].definicio}));this.diu([J(`div`,`sheet`,...this.T(`quadern`,{n:Object.keys(n.paraules).length,total:Object.keys(this.C.vocabulari).length,llista:e.length?Y(e,[{k:`br`}]):this.T(`quadern_buit`)}))],`sys`)}else if(this.es(a,`escriure`))this.comencaEscriure(o);else if(this.es(a,`copiar`)){let e=this.missioCopia();if(e)n.mode={t:`copia`},this.diu(this.T(`copia_inici`,{text:e.copia.text}),`sys`);else{let e=Object.values(this.C.missions).find(e=>e.copia?.repeticio&&e.copia.sala===n.sala&&this.copiaFetaAvui(e.id));this.diu(e?this.R(e.copia.repeticio.feta_avui):this.T(`copia_res`),e?`npc`:`err`)}}else if(this.es(a,`obres`))this.diu(n.obres.length?Y(n.obres.map((e,t)=>this.T(`obra_item`,{n:t+1,genere:this.C.generes[e.genere].nom,qualitat:e.qualitat,grau:this.grau(e.qualitat),...this.dataVars(e.dia)})),[{k:`br`}]):this.T(`obres_cap`),`sys`);else if(this.es(a,`llegir`))this.llegeixObra(parseInt(o.replace(/\D/g,``),10));else if(this.es(a,`rimes`))this.rimes(o);else if(this.es(a,`exportar`))this.exporta();else if([`lliurar`,`corregir`,`rellegir`,`esborrar`].some(e=>this.es(a,e)))this.diu(this.T(`no_compons`),`err`);else if(this.es(a,`respondre`))this.respon(o);else if(this.es(a,`contar`))this.conta(o);else if(this.es(a,`comprar`))this.compra(o);else if(this.es(a,`menjar`)){let e=Object.keys(this.C.objectes).find(e=>this.C.objectes[e].menjar&&this.te(e));if(e){let t=this.C.objectes[e].menjar;this.treu(e),n.anim=Math.min(this.maxAnim(),n.anim+t.anim),this.diu(this.R(t.missatge),`gain`)}else this.diu(this.T(`no_menjar`),`err`)}else if(this.es(a,`esperar`))this.passa(60),this.diu(this.T(`espera`,{rellotge:this.rellotge(),hora:this.hora()}),`sys`);else if(this.es(a,`dormir`))this.dorm();else if(this.es(a,`missions`))this.diari();else if(this.es(a,`mapa`))this.mapa();else if(this.es(a,`hora`))this.diu(this.T(`hora`,{rellotge:this.rellotge(),hora:this.hora(),data:this.data()}),`sys`);else if(this.es(a,`ajuda`))this.diu([J(`div`,`sheet`,...this.T(`ajuda`))],`sys`);else if(this.es(a,`agafar`))this.diu(this.T(`agafa`),`err`);else if(this.es(a,`desar`))this.desa(),this.diu(this.T(`desat`),`sys`);else if(this.es(a,`carregar`))this.carrega()?(this.diu(this.T(`carregada`),`sys`),this.mira()):this.diu(this.T(`sense_desat`),`err`);else if(this.es(a,`reiniciar`))o===X(this.C.ordres.confirma)?(this.esborraDesat(),this.partidaNova()):this.diu(this.T(`reinicia_avis`,{ordre:[$f(`${a} ${this.C.ordres.confirma}`,`${a} ${this.C.ordres.confirma}`)]}),`hint`);else{let e=this.direccio(r);e?this.mou(e):this.diu(this.T(`no_entenc`),`err`)}this.desaAuto()}}direccio(e){return this.dirs[X(e).replace(this.re.llocPrep,``).replace(this.re.llocArt,``)]}},sm=class extends om{inicia(){return this.sortida=[],this.carrega()&&this.S.nom?(this.titol(this.R(this.C.capitol.benvinguda,{nom:this.S.nom})),this.mira(),this.S.mode?.t===`escriu`&&this.presentaEscriptura()):this.partidaNova(),this.buida()}ordre(e){return this.sortida=[],this.cmd(e),this.buida()}estat(){return this.S}vista(){let e=this.S;if(!e)return null;let t=this.sala();return{estat:e,sales:Object.values(this.C.sales).map(t=>({id:t.id,nom:t.nom,vista:!!e.vistes[t.id],mapa:t.mapa,destacada:!!t.destacada,interior_de:t.interior_de})),sala:e.sala,nit:this.nit(),presents:e.nivell?this.presents():[],nomSala:t.nom,sortides:Object.entries(t.sortides).map(([e,t])=>({dir:e,nomDir:this.C.ordres.direccions[e].nom,nomSala:this.C.sales[t].nom})),hora:this.hora(),rellotge:this.rellotge(),data:this.textPla(`data`,this.dataVars(e.dia)),titol:e.nivell?this.titolNivell(e.nivell):``,nivellRoma:Dp(e.nivell||1),maxAnim:this.maxAnim(),seguent:e.nivell<this.C.regles.nivells.length?this.C.regles.nivells[e.nivell].saber:e.saber,anterior:this.C.regles.nivells[e.nivell-1]?.saber??0,estadistiques:Object.fromEntries(Object.entries(this.C.regles.estadistiques).map(([e,t])=>[e,t.nom])),mode:e.mode?e.mode.t:null,missio:Object.values(this.C.missions).find(e=>this.qs(e.id)===1)?.nom??null,totalParaules:Object.keys(this.C.vocabulari).length,escriptura:this.vistaEscriptura()}}accions(){let e=this.S;if(!e)return[];let t=this.C.ordres,n=e=>t.verbs[e][0],r=[],i=(e,t,n,i=!1)=>r.push(i?{ordre:t,etiqueta:n,grup:e,prepara:i}:{ordre:t,etiqueta:n,grup:e});if(e.mode&&e.mode.t===`crea`)return e.mode.pas===1?(i(`crea`,this.textPla(`ordre_allot`),this.textPla(`accio_allot`)),i(`crea`,this.textPla(`ordre_allota`),this.textPla(`accio_allota`))):e.mode.pas===2&&Object.values(this.C.origens).forEach((e,t)=>i(`crea`,String(t+1),ep(this.R(e.etiqueta)))),r;if(e.mode&&e.mode.t===`escriu`){let t=this.escriptori(),a=t.linies.some(e=>e.trim());return t.pot&&i(`composicio`,n(`lliurar`),this.textPla(`accio_lliura`)),e.mode.pendent!==void 0&&i(`composicio`,this.textPla(`ordre_deixa`),this.textPla(`accio_deixa`)),a&&(i(`composicio`,n(`rellegir`),this.textPla(`accio_relleg`)),t.linies.forEach((e,t)=>{e.trim()&&i(`composicio`,`${n(`corregir`)} ${t+1}`,this.textPla(`accio_corregeix`,{n:t+1}))}),i(`composicio`,n(`esborrar`),this.textPla(`accio_esborra`))),this.quadernRimes().length&&i(`composicio`,n(`rimes`),this.textPla(`accio_rimes`)),i(`composicio`,this.textPla(`ordre_cancel`),this.textPla(`accio_cancel`)),r}if(e.mode&&e.mode.t===`copia`)return i(`composicio`,this.textPla(`ordre_cancel`),this.textPla(`accio_cancel`)),r;let a=this.sala(),o=this.presents();for(let[e,n]of Object.entries(a.sortides)){let r=t.direccions[e].nom;i(`camins`,r,this.textPla(`accio_sortida`,{direccio:r,sala:this.C.sales[n].nom}))}for(let e of o)i(`parla`,this.textPla(`ordre_parla`,{pnj:this.C.pnj[e].alies[0]}),this.C.pnj[e].nom);for(let e of Object.keys(a.detalls??{}))i(`examina`,this.textPla(`ordre_examina`,{cosa:e}),e);for(let e of a.ven??[])e.nomes_de_dia&&this.nit()||i(`coses`,`${n(`comprar`)} ${e.mots[0]}`,this.textPla(`accio_compra`,{cosa:e.mots[0]}));for(let r of[...new Set(e.inventari)]){let e=this.C.objectes[r];for(let a of o)this.repPnj(a,r)&&i(`coses`,`${n(`donar`)} ${e.alies[0]} ${t.dona_preposicio} ${this.C.pnj[a].alies[0]}`,this.textPla(`accio_dona`,{objecte:e.nom,pnj:this.C.pnj[a].nom}));e.menjar&&i(`coses`,`${n(`menjar`)} ${e.alies[0]}`,this.textPla(`accio_menja`,{objecte:e.nom}))}let s=this.compleix(this.C.capitol.lletra);for(let e of this.generesDisponibles()){let t=this.C.generes[e];(this.esOral(t)||s)&&i(`escriptura`,this.textPla(`ordre_escriu`,{genere:e}),this.textPla(`accio_escriu`,{genere:t.nom}))}if(this.missioCopia()&&i(`escriptura`,n(`copiar`),this.textPla(`accio_copia`)),this.efectes().some(e=>e.contar)){let r=e.contades??{},a=this.oients();for(let o of this.obresContables()){let s=a.find(e=>!r[`${e}:${o}`]);s&&i(`escriptura`,`${n(`contar`)} ${o} ${t.dona_preposicio} ${this.C.pnj[s].alies[0]}`,this.textPla(`accio_conta`,{obra:`${o}. ${this.C.generes[e.obres[o-1].genere].nom}`,pnj:this.C.pnj[s].nom}))}}if(Object.values(this.C.missions).some(t=>t.endevinalla&&t.endevinalla.sala===e.sala&&this.qs(t.id)===1)&&i(`escriptura`,n(`respondre`),this.textPla(`accio_respon`),!0),e.sala===this.C.capitol.sala_descans&&i(`tu`,n(`dormir`),this.textPla(`accio_dorm`)),i(`tu`,n(`esperar`),this.textPla(`accio_espera`)),e.puntsTalent>0)for(let t of Object.values(this.C.talents))this.tal(t.id)||!e.branques[t.branca]||e.nivell<t.nivell||t.requereix&&!this.tal(t.requereix)||i(`tu`,`${n(`aprendre`)} ${t.id}`,this.textPla(`accio_apren`,{talent:t.nom}));if(e.puntsEstad>0)for(let[t,r]of Object.entries(this.C.regles.estadistiques))e.estad[t]<10&&i(`tu`,`${n(`millorar`)} ${r.nom.toLowerCase()}`,this.textPla(`accio_millora`,{estadistica:r.nom}));return r}};function cm(e){return[`desar`,`carregar`,`exportar`,`reiniciar`].map(t=>e.ordres.verbs[t][0])}function lm(e,t){return(e.interficie.ordre_anar??``).replace(`{lloc}`,t.toLowerCase())}function um(e){return e.sales.filter(e=>!e.interior_de)}function dm(e,t,n){return!t?.mode||n.some(t=>t.ordre===e)}function Z(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function fm(e){let t=``;for(let n of e){if(typeof n==`string`){t+=Z(n);continue}let e=fm(n.f??[]);switch(n.k){case`br`:t+=`<br>`;break;case`enllac`:t+=`<span class="cm" role="button" tabindex="0" data-c="${Z(n.ordre??``)}">${e}</span>`;break;case`paraula`:t+=`<span class="wd" role="button" tabindex="0" data-def title="${Z(n.titol??``)}">${e}</span>`;break;default:t+=n.c?`<${n.k} class="${Z(n.c)}">${e}</${n.k}>`:`<${n.k}>${e}</${n.k}>`}}return t}var pm=600;function mm({motor:e,C:t,R:n,executa:r}){let i=e=>document.getElementById(e),a=i(`escriptori`),o=i(`esc-versos`),s=i(`esc-prosa`),c=i(`esc-criteris`),l=i(`esc-glossa`),u=i(`esc-cerca`),d=i(`esc-rimes`),f=i(`esc-lliura`),p=i(`esc-esborra`),m=i(`esc-deixa`),h=()=>[...o.querySelectorAll(`input`)],g=0,_=0,v=!1;function y(){let t=e.escriptori();if(!t)return;i(`esc-titol`).innerHTML=fm(t.titol),i(`esc-norma`).innerHTML=fm(t.norma);let r=e.estat().mode,a=[...t.linies];r.pendent!==void 0&&(a[e.vista().escriptura.vers-1]=r.pendent),o.hidden=t.tipus!==`vers`,s.hidden=c.hidden=t.tipus!==`prosa`,document.querySelector(`.esc-quadern`).open=t.tipus===`vers`,o.innerHTML=t.versos.map(e=>`<li class="vers"><label class="num" for="esc-v${e.n}"><span class="nomes-lector">${Z(n(`escriptori_vers`,{n:e.n}))}</span><span aria-hidden="true">${e.n}</span></label><input id="esc-v${e.n}" type="text" maxlength="200" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="next" aria-describedby="esc-m${e.n}" value="${Z(a[e.n-1]??``)}"><span class="marge" id="esc-m${e.n}"></span><span class="esc" aria-hidden="true"></span></li>`).join(``),s.value=t.tipus===`prosa`?a.join(`
`):``,u.value=``;let l=t.versos.findIndex(e=>!a[e.n-1]?.trim());g=l<0?0:l,T(),r.pendent===void 0?x():b(),S()}function b(){e.esborrany(o.hidden?s.value.split(`
`):h().map(e=>e.value)),x()}function x(){let t=e.escriptori();t&&(o.querySelectorAll(`li`).forEach((e,r)=>{let i=t.versos[r];e.classList.toggle(`ok`,i.ok),e.classList.toggle(`ko`,!i.buit&&!i.ok),e.classList.toggle(`actiu`,r===g);let a=i.rima===`consonant`||i.rima===`assonant`?` be`:i.rima?` mal`:``;e.querySelector(`.marge`).innerHTML=`<b class="sil">${Z(n(`escriptori_sillabes`,{sillabes:i.sillabes,objectiu:i.objectiu}))}</b>`+(i.lletra?` <span class="rima${a}"><span class="nomes-lector">${Z(n(`escriptori_rima`))} </span>${Z(i.lletra)}</span>`:``),e.querySelector(`.esc`).textContent=i.escansio}),c.innerHTML=t.criteris.map(e=>`<li class="${e.ok?`ok`:``}">${Z(e.nom)}<span class="nomes-lector"> ${Z(n(e.ok?`escriptori_hi_es`:`escriptori_no_hi_es`))}</span></li>`).join(``),f.disabled=!t.pot,p.disabled=!t.linies.some(e=>e.trim()))}function S(){let t=e.escriptori();if(!t)return;let n=t.versos[g],r=n?C(t,n):``;l.innerHTML!==r&&(l.innerHTML=r),w(t,n)}function C(e,t){let r=[`<p class="rub">${Z(n(`escriptori_vers`,{n:t.n}))}</p>`];t.buit?r.push(`<p>${Z(n(`escriptori_buit`,{objectiu:t.objectiu}))}</p>`):t.glossa?r.push(`<p>${fm(t.glossa)}</p>`):r.push(`<p class="be">${Z(n(`escriptori_be`,{sillabes:t.sillabes}))}</p>`);let i=t.parella?e.versos[t.parella-1]:null;if(t.obligada)r.push(`<p>${Z(n(`escriptori_obligada`,{rima:t.obligada}))}</p>`);else if(i){let e=t.rima?`escriptori_rima_${t.rima}`:`escriptori_rima_falta`;r.push(`<p class="${t.rima===`consonant`?`be`:``}">${Z(n(e,{n:i.n,final:t.final,altre:i.final}))}</p>`)}return r.join(``)}function w(t,r){let i=e.quadernRimes();if(!i.length){d.innerHTML=`<p>${Z(n(`rimes_buit`))}</p>`;return}let a=r?.parella?t.versos[r.parella-1].text:``,o=u.value.trim()||r?.obligada||(r?.lletra?a.trim()||r.text:``),s=o?e.rimesAmb(o):null,c=(e,t)=>`<p><b>${Z(n(e))}</b> ${Z(t.length?t.join(`, `):n(`rimes_cap`))}</p>`;d.innerHTML=s?.rima?`<p class="rima-de">${Z(n(`rimes_de`,{rima:s.rima}))}</p>`+c(`rimes_consonants`,s.consonants)+c(`rimes_assonants`,s.assonants):`<ul>${i.map(e=>`<li><b>-${Z(e.rima)}</b> ${Z(e.mots.join(`, `))}</li>`).join(``)}</ul>`}function T(){v=!1,p.textContent=n(`escriptori_esborra`)}let ee=()=>{clearTimeout(_),_=window.setTimeout(S,pm)};function E(e){let t=h()[e];t?t.focus():e>=h().length&&!f.disabled&&f.focus()}a.addEventListener(`input`,e=>{T(),e.target===u?S():(b(),ee())}),o.addEventListener(`focusin`,e=>{let t=h().indexOf(e.target);if(t<0)return;let n=t!==g;g=t,o.querySelectorAll(`li`).forEach((e,n)=>e.classList.toggle(`actiu`,n===t)),n&&(u.value=``,clearTimeout(_),S())}),o.addEventListener(`keydown`,e=>{if(e.isComposing)return;let t=h().indexOf(e.target);t<0||(e.key===`Enter`||e.key===`ArrowDown`?(e.preventDefault(),E(t+1)):e.key===`ArrowUp`&&t>0&&(e.preventDefault(),E(t-1)))}),o.addEventListener(`paste`,e=>{let t=(e.clipboardData?.getData(`text`)??``).split(/\r?\n/).filter(e=>e.trim()),n=h().indexOf(e.target);n<0||t.length<2||(e.preventDefault(),t.slice(0,h().length-n).forEach((e,t)=>{h()[n+t].value=e.trim().slice(0,200)}),b(),S())});let D=e=>t.ordres.verbs[e][0];return f.addEventListener(`click`,()=>r(D(`lliurar`))),m.addEventListener(`click`,()=>r(e.textPla(`ordre_cancel`))),p.addEventListener(`click`,()=>{v?r(D(`esborrar`)):(v=!0,p.textContent=n(`escriptori_esborra_segur`))}),{obre:y,enfoca(){(o.hidden?s:h()[g])?.focus()}}}var hm=`ciutat-de-paraules/partida-v1`,gm=`ciutat-de-paraules/mode`,_m=`ciutat-de-paraules/tema`,vm=[1344,756],Q=e=>document.getElementById(e),ym=Q(`foli`),bm=Q(`out`),xm=Q(`accions`),Sm=Q(`definicio`),$=Q(`cmd`),Cm=Q(`f`),wm=Q(`pimg`),Tm=Q(`quadre`),Em=Q(`pnm`),Dm=Q(`pcap`),Om=Q(`por`),km=Q(`mapdlg`),Am=Q(`taldlg`),jm=e=>{try{return localStorage.getItem(e)}catch{return null}},Mm=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},Nm=[`light`,`dark`,`auto`].find(e=>e===jm(_m))??`auto`;function Pm(){Nm===`auto`?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=Nm;for(let e of document.querySelectorAll(`[data-tema]`))e.setAttribute(`aria-pressed`,String(e.dataset.tema===Nm))}Pm();var Fm=Zf(Object.fromEntries(Object.entries(Object.assign({"/contingut/capitol-0/branques.yaml":e,"/contingut/capitol-0/capitol.yaml":t,"/contingut/capitol-0/generes.yaml":n,"/contingut/capitol-0/missions.yaml":r,"/contingut/capitol-0/objectes.yaml":i,"/contingut/capitol-0/origens.yaml":a,"/contingut/capitol-0/pnj.yaml":o,"/contingut/capitol-0/sales.yaml":s,"/contingut/capitol-0/talents.yaml":c,"/contingut/capitol-0/vocabulari.yaml":l,"/contingut/comu/interficie.yaml":u,"/contingut/comu/ordres.yaml":d,"/contingut/comu/regles.yaml":f,"/contingut/comu/textos.yaml":p})).map(([e,t])=>[e.replace(/^\/contingut\//,``),t]))),Im=[...Fm.errors,...(Fm.contingut,[])].filter(e=>e.greu);!Fm.contingut||Im.length?Lm(Im):zm(Fm.contingut);function Lm(e){bm.innerHTML=`<div class="err">${Z(Fm.contingut?.interficie.contingut_erroni??``)}</div><div class="errors-contingut">${Z(e.map(e=>`${e.fitxer} ${e.on}: ${e.missatge}`).join(`
`))}</div>`}function Rm(e){let t=[...e.matchAll(/(?:^|[\s'’])(\p{Lu})/gu)].map(e=>e[1]);return t[1]??t[0]??e.charAt(0).toUpperCase()}function zm(e){let t=(t,n={})=>(e.interficie[t]??t).replace(/\{(\w+)\}/g,(e,t)=>String(n[t]??``));document.title=e.capitol.titol,Q(`titol`).innerHTML=Z(e.capitol.titol).replace(/(^|\s)(\p{Lu})/gu,`$1<b>$2</b>`),Q(`subtitol`).textContent=e.capitol.subtitol??``;for(let e of document.querySelectorAll(`[data-t]`))e.textContent=t(e.dataset.t);for(let e of document.querySelectorAll(`[data-t-alt]`))e.alt=t(e.dataset.tAlt);for(let e of document.querySelectorAll(`[data-t-aria]`))e.setAttribute(`aria-label`,t(e.dataset.tAria));for(let e of document.querySelectorAll(`[data-t-title]`))e.title=t(e.dataset.tTitle);let n=(e,t=e)=>`<button type="button" data-c="${Z(e)}">${Z(t)}</button>`;Q(`quick`).innerHTML=e.ordres.quick.map(e=>n(e)).join(``),Q(`menu-partida`).innerHTML=cm(e).map(e=>n(e)).join(``),Pm();let r=t=>{let n=e.sales[t];return`img/${(o.vista()?.nit&&n?.escena_nit||n?.escena)??`retall-${t}`}.webp`},i=null,a=null,o=new sm(e,{escena:e=>{i=e,u()},retrat:(t,n,r)=>{a=t&&e.pnj[t]?{id:t,nom:n??e.pnj[t].nom,cara:r}:null,u()},obreMapa:()=>oe(),obreTalents:()=>{d===`assistit`&&de()},exporta:s,magatzem:{llegeix:()=>jm(hm),escriu:e=>Mm(hm,e),esborra:()=>{try{localStorage.removeItem(hm)}catch{}}}});function s(e,t){let n=document.createElement(`a`);n.href=URL.createObjectURL(new Blob([t],{type:`text/plain;charset=utf-8`})),n.download=e.replace(/[\\/:*?"<>|]/g,`-`),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}function c(e){wm.hidden=!1,wm.getAttribute(`src`)!==e&&(wm.src=e)}function l(t,n){if(Tm.querySelectorAll(`.figura`).forEach(e=>e.remove()),Om.classList.toggle(`amb-gent`,!!t&&!!e.sales[t]?.figures),!t||!n||n.sala!==t)return;let r=o.accions();for(let[i,a]of Object.entries(e.sales[t]?.figures??{})){if(!n.presents.includes(i))continue;let t=e.pnj[i],o=r.find(e=>e.grup===`parla`&&e.etiqueta===t.nom)?.ordre,s=document.createElement(`button`);s.type=`button`,s.className=`figura`,s.title=t.nom,s.setAttribute(`aria-label`,t.nom),o?s.dataset.c=o:s.disabled=!0,s.style.cssText=`left:${a.x}%;top:${a.y-a.alt}%;height:${a.alt}%`;let c=document.createElement(`img`);c.src=`img/${t.retrat}.webp`,c.alt=``,s.appendChild(c),Tm.appendChild(s)}}function u(){let n=o.vista();if(Om.classList.remove(`miniatura`,`cos`),l(a?null:i,n),Dm.textContent=``,a){Om.classList.remove(`escena`),Em.textContent=a.nom;let n=e.pnj[a.id],r=a.cara&&n.expressions?.[a.cara]||n.retrat;Om.classList.toggle(`cos`,!!n.cos_sencer),r?(c(`img/${r}.webp`),wm.alt=t(`retrat_de`,{nom:a.nom})):(wm.hidden=!0,wm.alt=``,Om.classList.add(`miniatura`),Dm.textContent=Rm(a.nom)),Om.setAttribute(`aria-label`,t(`retrat_de`,{nom:a.nom}))}else Om.removeAttribute(`aria-label`),Om.classList.add(`escena`),wm.alt=``,i===`escriptori`?(c(r(n?.sala??e.capitol.sala_inicial)),Em.textContent=t(`compones`)):i?(c(r(i)),Em.textContent=n?.nomSala??``):(c(r(e.capitol.sala_inicial)),Em.textContent=n&&n.estat.nom?n.nomSala:t(`ciutat`))}let d=jm(gm)===`ordres`?`ordres`:`assistit`,f=null;function p(){document.body.classList.toggle(`mode-ordres`,d===`ordres`);for(let e of document.querySelectorAll(`[data-mode]`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===d));v(),x(),S()}for(let e of document.querySelectorAll(`[data-mode]`))e.addEventListener(`click`,()=>{d=e.dataset.mode===`ordres`?`ordres`:`assistit`,Mm(gm,d),p()});for(let e of document.querySelectorAll(`[data-tema]`))e.addEventListener(`click`,()=>{Nm=e.dataset.tema??`auto`,Mm(_m,Nm),Pm()});let m=mm({motor:o,C:e,R:t,executa:e=>ge(e,!0)}),h=document.querySelector(`.term`),g=!1,_=()=>d===`assistit`&&o.vista()?.mode===`escriu`;function v(){let e=_();e||(g=!1),Q(`escriptori`).hidden=!e||g,h.classList.toggle(`escrivint`,e&&!g),h.classList.toggle(`mirant`,e&&g),e&&!g&&m.obre()}function y(e){g=e,v(),x(),g?(ym.scrollTop=ym.scrollHeight,xm.querySelector(`button`)?.focus({preventScroll:!0})):m.enfoca()}Q(`esc-foli`).addEventListener(`click`,()=>y(!0));function b(e){if(!e)return!1;let t=e.estat.mode;return!!f||t?.t===`crea`&&t.pas===0||t?.t===`escriu`||t?.t===`copia`}function x(){if(xm.replaceChildren(),d!==`assistit`)return;if(_()){let e=document.createElement(`button`);e.type=`button`,e.textContent=t(`escriptori_torna`),e.addEventListener(`click`,()=>y(!1));let n=document.createElement(`div`);n.id=`accions-viu`,n.className=`accions`,n.appendChild(e),xm.appendChild(n);return}let e=o.vista(),n=o.accions(),r=b(e);if(!n.length&&!r)return;let i=document.createElement(`div`);i.id=`accions-viu`,i.className=`accions`,i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,t(`accions`));let a=``;r&&(a+=`<p class="hint escriu-tu">${Z(t(`escriu_tu`))}</p>`);for(let e of Ep){let r=n.filter(t=>t.grup===e);r.length&&(a+=`<div class="grup"><p class="rub">${Z(t(`grup_${e}`))}</p><div class="botons">`+r.map(e=>`<button type="button" ${e.prepara?`data-p`:`data-c`}="${Z(e.ordre)}">${Z(e.etiqueta)}</button>`).join(``)+`</div></div>`)}i.innerHTML=a,xm.appendChild(i)}function S(){let e=o.vista(),t=o.accions();for(let n of document.querySelectorAll(`.term [data-c], .side [data-c]`)){let r=dm(n.dataset.c,e,t);n instanceof HTMLButtonElement?n.disabled=!r:(n.setAttribute(`aria-disabled`,String(!r)),n.tabIndex=r?0:-1)}}let C=null;function w(e){C=null,Sm.replaceChildren();for(let t of e){let e=document.createElement(`div`);e.className=t.classe,e.innerHTML=fm(t.f),bm.appendChild(e),C??=e}for(;bm.children.length>400;)bm.removeChild(bm.firstChild);re(),v(),x(),S(),ym.scrollTop=C?C.offsetTop-8:ym.scrollHeight}function T(){let e=xm.querySelector(`button`),t=C?C.offsetTop-8:ym.scrollHeight;e&&e.offsetTop+e.offsetHeight<=t+ym.clientHeight?e.focus({preventScroll:!0}):C&&(C.tabIndex=-1,C.focus({preventScroll:!0}))}let ee=``;function E(){let e=o.vista()?.escriptura,n=Q(`comptador`);if(!e||e.tipus!==`vers`){n.hidden=!0,ee=``;return}n.hidden=!1;let r=$.value.trim(),i=r?Cp(r):null,a=!!i&&wp(i,e.objectiu),s=!i||!i.max?t(`comptador_buit`,{vers:e.vers,de:e.de,objectiu:e.objectiu}):t(`comptador`,{vers:e.vers,de:e.de,sillabes:a?e.objectiu:i.metric,objectiu:e.objectiu});n.classList.toggle(`ok`,a),n.classList.toggle(`ko`,!!i?.max&&!a),s!==ee&&(Q(`comptador-n`).textContent=s,ee=s),Q(`comptador-esc`).textContent=i?.max?i.escansio.text:``}let D=(e,t)=>Math.max(0,Math.min(100,t?e/t*100:100)).toFixed(0)+`%`,te=e=>`left:${e[0]/vm[0]*100}%;top:${e[1]/vm[1]*100}%`,ne=(e,t)=>e.sales.find(e=>e.id===t)?.interior_de??t;function re(){let r=o.vista();if(u(),E(),!r)return;let i=r.estat;if($.placeholder=t(f?`placeholder_resposta`:i.mode?.t===`crea`&&i.mode.pas===0?`placeholder_nom`:r.mode===`escriu`?`placeholder_escriu`:r.mode===`copia`?`placeholder_copia`:`placeholder_ordre`),!i.nom||r.mode===`crea`){Q(`who`).textContent=t(`crea_personatge`);return}let a=i.inventari.map(t=>e.objectes[t]?.nom??t),s=o.accions().filter(t=>t.ordre.startsWith(e.ordres.verbs.millorar[0]+` `));Q(`who`).innerHTML=`<div class="row"><b>${Z(i.nom)}</b><span>${Z(t(`nivell`,{nivell:r.nivellRoma}))}</span></div><div class="q"><i>${Z(r.titol)}</i></div><div class="row" style="margin-top:8px"><span>${Z(t(`saber`))}</span><span>${i.saber} / ${r.seguent}</span></div><div class="meter xp"><i style="width:${D(i.saber-r.anterior,r.seguent-r.anterior)}"></i></div><div class="row"><span>${Z(t(`anim`))}</span><span>${i.anim} / ${r.maxAnim}</span></div><div class="meter"><i style="width:${D(i.anim,r.maxAnim)}"></i></div>`+Object.entries(r.estadistiques).map(([e,t])=>`<div class="st"><span>${Z(t)}</span><div class="meter"><i style="width:${(i.estad[e]??0)*10}%"></i></div><b>${Dp(i.estad[e]??0)}</b></div>`).join(``)+`<div class="row" style="margin-top:10px"><span>${Z(t(`diners_paper`,{diners:i.diners,paper:i.paper}))}</span><span>${Z(t(`paraules`,{n:Object.keys(i.paraules).length}))}</span></div><div class="q duus">${Z(a.length?t(`duus`,{objectes:a.join(`, `)}):t(`duus_res`))}</div>`+(i.puntsTalent||i.puntsEstad?`<div class="q" style="margin-top:6px;color:var(--verm)">${Z(t(`punts`,{talent:i.puntsTalent,estadistica:i.puntsEstad}))}</div>`:``)+(i.puntsTalent||s.length?`<div class="pad">${i.puntsTalent?n(e.ordres.verbs.talents[0]):``}${s.map(e=>n(e.ordre,e.etiqueta)).join(``)}</div>`:``)+(r.missio?`<div class="qq">${Z(r.missio)}</div>`:``);let c=e.sales[ne(r,r.sala)]?.mapa;c&&Q(`dot`).setAttribute(`style`,te(c)),km.hidden||ie(),Am.hidden||ue(),Q(`place`).textContent=r.nomSala,Q(`time`).textContent=`${r.hora} · ${r.data}`,Q(`pad`).innerHTML=r.sortides.map(e=>`<button type="button" data-c="${Z(e.nomDir)}" title="${Z(e.nomSala)}">${Z(e.nomDir)}</button>`).join(``)}function ie(){let t=o.vista();if(!t)return;let n=ne(t,t.sala),r=um(t);Q(`pins`).innerHTML=r.map(t=>t.mapa?`<button type="button" class="pin${t.destacada?``:` minor`}${t.id===n?` here`:``}" style="${te(t.mapa)}" data-c="${Z(lm(e,t.nom))}" aria-label="${Z(t.nom)}" title="${Z(t.nom)}"${t.id===n?` aria-current="location"`:``}><span>${Z(t.nom)}</span></button>`:``).join(``),Q(`legend`).innerHTML=r.map(t=>`<button type="button" class="${t.id===n?`here`:t.vista?``:`unseen`}" data-c="${Z(lm(e,t.nom))}"${t.id===n?` aria-current="location"`:``}>${Z(t.nom)}</button>`).join(``)}let ae=null;function oe(){ae=document.activeElement,ie(),km.hidden=!1,Q(`mapclose`).focus()}function se(){km.hidden=!0,(ae&&document.contains(ae)?ae:$).focus()}Q(`mapclose`).addEventListener(`click`,se),km.addEventListener(`click`,e=>{e.target===km&&se()});let ce=null,le=null;function ue(){let e=o.arbreTalents();if(!e)return;ce??=e.branques.find(e=>e.oberta)?.id??e.branques[0].id,Q(`talpunts`).textContent=t(`talents_punts`,{punts:e.punts}),Q(`talpest`).innerHTML=e.branques.map(e=>`<button type="button" data-branca="${Z(e.id)}" aria-pressed="${e.id===ce}">${Z(e.titol)}</button>`).join(``);let n={apres:t(`talent_estat_apres`),disponible:t(`talent_estat_disponible`),bloquejat:t(`talent_estat_bloquejat`)};Q(`arbre`).innerHTML=e.branques.map(e=>`<section class="pagina${e.oberta?``:` tancada`}${e.id===ce?` activa`:``}" aria-label="${Z(e.titol)}"><h3>${Z(e.titol)}</h3>`+(e.oberta?``:`<p class="avis">${Z(e.tancada)}</p>`)+`<div class="camins">`+e.camins.map(e=>`<div class="cami"><p class="nomcami">${Z(e.nom)}</p><ol class="rangs">`+e.talents.map(r=>`<li><button type="button" class="node ${r.estat}" data-talent="${Z(r.id)}" aria-pressed="${r.id===le}" aria-label="${Z(t(`talent_aria`,{cami:e.nom,rang:r.rang,nom:r.nom,estat:n[r.estat]}))}"><span class="r">${Z(r.rang)}</span><span class="n">${Z(r.nom)}</span></button></li>`).join(``)+`</ol></div>`).join(``)+`</div></section>`).join(``);let r=le?e.branques.flatMap(e=>e.camins.flatMap(e=>e.talents)).find(e=>e.id===le):void 0;Q(`glossa`).innerHTML=r?fm(r.fitxa)+(r.estat===`disponible`?`<button type="button" class="aprendre" data-c="${Z(`${e.ordreAprendre} ${r.id}`)}">${Z(t(`talents_aprendre`))}</button>`:``):``}function de(){Am.hidden?(ae=document.activeElement,le=null,ue(),Am.hidden=!1,Q(`talclose`).focus()):ue()}function fe(){Am.hidden=!0,(ae&&document.contains(ae)?ae:$).focus()}Q(`talclose`).addEventListener(`click`,fe),Am.addEventListener(`click`,e=>{if(e.target===Am){fe();return}let t=e.target,n=t.closest(`[data-talent]`),r=t.closest(`[data-branca]`);n?(le=n.dataset.talent,ue(),Am.querySelector(`[data-talent="${le}"]`)?.focus()):r&&(ce=r.dataset.branca,le=null,ue(),Am.querySelector(`[data-branca="${ce}"]`)?.focus())});let pe=()=>km.hidden?Am.hidden?null:Am:km;document.addEventListener(`keydown`,e=>{let t=pe();if(!t)return;if(e.key===`Escape`){t===km?se():fe();return}if(e.key!==`Tab`)return;let n=[...t.querySelectorAll(`button`)].filter(e=>e.offsetParent!==null);if(!n.length)return;let[r,i]=[n[0],n[n.length-1]];e.shiftKey&&document.activeElement===r?(i.focus(),e.preventDefault()):!e.shiftKey&&document.activeElement===i&&(r.focus(),e.preventDefault())});let me=[],he=0;function ge(e,t=!1){e&&!t&&(me.push(e),he=me.length);let n=o.ordre(e);t&&e&&n[0]?.classe!==`echo`&&(n=[{classe:`echo`,f:[J(`span`,`you`,o.textPla(`eco`,{ordre:e}))]},...n]),w(n),Am.hidden?km.hidden&&(_()?((h.getBoundingClientRect().top<0||matchMedia(`(max-width:900px)`).matches)&&h.scrollIntoView({block:`start`}),m.enfoca()):!t||b(o.vista())?$.focus():T()):(Am.querySelector(`[data-talent="${le}"]`)??Q(`talclose`)).focus()}Cm.addEventListener(`submit`,e=>{e.preventDefault();let t=$.value;$.value=``,f=null,ge(t)}),$.addEventListener(`input`,()=>{f&&!$.value.startsWith(f)&&(f=null,re()),E()}),$.addEventListener(`keydown`,e=>{e.key===`ArrowUp`&&he>0?(he--,$.value=me[he],e.preventDefault()):e.key===`ArrowDown`&&(he=Math.min(me.length,he+1),$.value=me[he]??``,e.preventDefault())});function _e(e){let t=document.createElement(`b`);t.textContent=e.textContent,Sm.replaceChildren(t,` ${e.title}`)}document.addEventListener(`keydown`,e=>{let t=e.target;(e.key===`Enter`||e.key===` `)&&t.matches(`span[role=button]`)&&(e.preventDefault(),t.click())}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-c],[data-p],[data-def]`);if(!t||t.getAttribute(`aria-disabled`)===`true`)return;if(t.dataset.def!==void 0){_e(t);return}if(t.dataset.p!==void 0){f=t.dataset.p+` `,$.value=f,re(),x(),$.focus();return}let n=t.dataset.c;!km.hidden&&km.contains(t)&&(km.hidden=!0);let r=Q(`menu`);r.contains(t)&&(r.open=!1),n.includes(`...`)?($.value=n.replace(`...`,``),$.focus()):(f=null,ge(n,!0))}),p(),w(o.inicia()),_()?m.enfoca():$.focus()}