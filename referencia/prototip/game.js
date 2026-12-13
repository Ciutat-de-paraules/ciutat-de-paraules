/* CIUTAT DE PARAULES — prototip MUD (pròleg). Motor + dades. */
var MUD = (function () {
  'use strict';
  var IO = { out: function () {}, update: function () {}, portrait: function () {}, scene: function () {} };
  var S = null;
  var SAVE_KEY = 'ciutat_de_paraules_v1';

  /* ---------- utilitats ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function say(h, cls) { IO.out(h, cls || ''); }
  function g(m, f) { return S && S.gen === 'f' ? f : m; }
  function fold(s) { return Metrica.deacc(String(s).toLowerCase()).replace(/·/g, '').replace(/[^a-zç0-9 ']/g, ' ').replace(/\s+/g, ' ').trim(); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function w(id) { return '<span class="wd" title="' + esc(WORDS[id] ? WORDS[id].d : '') + '">' + esc(WORDS[id] ? WORDS[id].t : id) + '</span>'; }
  function np(id) { return '<span class="np">' + esc(NPCS[id].name) + '</span>'; }
  function it(id) { return '<span class="it">' + esc(ITEMS[id].name) + '</span>'; }
  function cmdl(c, label) { return '<span class="cm" data-c="' + esc(c) + '">' + esc(label || c) + '</span>'; }

  /* ---------- vocabulari ---------- */
  var WORDS = {
    allot: { t: 'al·lot / al·lota', d: 'Noi, noia; també fill o filla. Mot general a Mallorca.' },
    mado: { t: 'madò', d: 'Tractament de respecte per a una dona casada o gran de condició popular (de «madona»).' },
    dema: { t: 'dematí', d: 'Les primeres hores del dia, el matí.' },
    horabaixa: { t: 'horabaixa', d: 'La tarda, sobretot quan el sol ja baixa.' },
    moix: { t: 'moix', d: 'Gat.' },
    paraire: { t: 'paraire', d: 'Artesà que prepara i adoba la llana abans i després de teixir-la. Ofici clau de la Ciutat medieval.' },
    possessio: { t: 'possessió', d: 'Finca rural gran, amb cases, terres i missatges.' },
    missatge: { t: 'missatge', d: 'A Mallorca, treballador assalariat d\'una possessió (no «missatge» com a recado).' },
    enclusa: { t: 'enclusa', d: 'Bloc de ferro on el ferrer bat el metall calent.' },
    fornal: { t: 'fornal', d: 'Fogar de la farga, on s\'escalfa el ferro.' },
    rondalla: { t: 'rondalla', d: 'Narració popular de transmissió oral, de meravelles, de por o d\'enginy.' },
    fameliar: { t: 'fameliar', d: 'Dimoniet servidor del folklore mallorquí: fa qualsevol feina, però no s\'atura mai de demanar-ne més.' },
    glosa: { t: 'glosa', d: 'Composició popular improvisada; a Mallorca, sovint una quarteta de set síl·labes que rima el 2n i el 4t vers.' },
    sinia: { t: 'sínia', d: 'Roda per treure aigua d\'un pou, moguda per un animal.' },
    comanda: { t: 'comanda', d: 'Contracte mercantil: un inversor confia mercaderia o diners a un mercader que viatja, i es parteixen el guany.' },
    nolit: { t: 'nòlit', d: 'Preu del transport de mercaderies per mar.' },
    llaut: { t: 'llaüt', d: 'Embarcació petita de pesca o de cabotatge, de vela llatina.' },
    llebeig: { t: 'llebeig', d: 'Vent del sud-oest. La rosa dels vents: tramuntana, gregal, llevant, xaloc, migjorn, llebeig, ponent, mestral.' },
    sibilla: { t: 'Sibil·la', d: 'Cant de les matines de Nadal sobre els senyals del Judici, posat en boca de la sibil·la Eritrea.' },
    endevinalla: { t: 'endevinalla', d: 'Joc de paraules en què s\'ha d\'endevinar una cosa a partir d\'una descripció enganyosa.' },
    creu: { t: 'creu de terme', d: 'Creu de pedra que marca l\'entrada d\'una ciutat o vila, o un encreuament de camins.' },
    escriva: { t: 'escrivà', d: 'Qui té per ofici escriure documents, actes o cartes per encàrrec.' }
  };
  function learn(id) {
    if (!WORDS[id] || S.words[id]) return;
    S.words[id] = 1;
    say('❧ Paraula nova al teu quadern: ' + w(id) + ' — ' + esc(WORDS[id].d), 'gain');
    gainXP(5, true);
  }

  /* ---------- objectes ---------- */
  var ITEMS = {
    fardell: { name: 'fardell de llana', al: ['fardell', 'llana'], d: 'Llana rentada i pentinada, lligada amb un cordill. Fa olor d\'ovella i de sabó.' },
    ploma: { name: 'ploma d\'oca', al: ['ploma'], d: 'Una ploma tallada a punta, com les de les monges copistes.' },
    tinter: { name: 'tinter de banya', al: ['tinter', 'tinta'], d: 'Un tinter fet d\'una banya, ple de tinta de gal·les.' },
    carta: { name: 'carta per a en Pere', al: ['carta'], d: 'La carta que has escrit per a Madò Joana. La tinta ja és seca.' },
    coca: { name: 'coca', al: ['coca'], d: 'Una coca de pa, encara tèbia.' },
    tauleta: { name: 'tauleta de cera', al: ['tauleta', 'cera'], d: 'Dues tauletes de fusta amb cera, per fer lletres amb un estil i esborrar-les.' }
  };
  function has(id) { return S.inv.indexOf(id) >= 0; }
  function give(id) { S.inv.push(id); say('Reps: ' + it(id) + '.', 'gain'); }
  function take(id) { var i = S.inv.indexOf(id); if (i >= 0) S.inv.splice(i, 1); }

  /* ---------- talents ---------- */
  var TALENTS = {
    ron1: { b: 'prosa', path: 'Rondaller', name: 'Això era i no era', lv: 2, req: null, d: '+15% de qualitat a les rondalles.', mult: { rondalla: 1.15 } },
    ron2: { b: 'prosa', path: 'Rondaller', name: 'Vetlada vora el foc', lv: 3, req: 'ron1', d: '+1 Memòria.', stat: ['mem', 1] },
    ron3: { b: 'prosa', path: 'Rondaller', name: 'Veu del poble', lv: 4, req: 'ron2', d: 'Les rondalles donen un 50% més de saber.', xp: { rondalla: 1.5 } },
    lul1: { b: 'prosa', path: 'Doctrinal (lul·lià)', name: 'L\'exemple', lv: 2, req: null, d: 'Desbloqueja el gènere «exemple»: narració breu amb moralitat, a la manera de Llull.', unlock: 'exemple' },
    lul2: { b: 'prosa', path: 'Doctrinal (lul·lià)', name: 'Art breu', lv: 3, req: 'lul1', d: '+1 Enginy.', stat: ['eng', 1] },
    lul3: { b: 'prosa', path: 'Doctrinal (lul·lià)', name: 'Arbre de ciència', lv: 4, req: 'lul2', d: '+15% de qualitat a tota la prosa.', mult: { rondalla: 1.15, carta: 1.15, exemple: 1.15 } },
    can1: { b: 'prosa', path: 'Cancelleria', name: 'Lletra clara', lv: 2, req: null, d: '+15% de qualitat a les cartes.', mult: { carta: 1.15 } },
    can2: { b: 'prosa', path: 'Cancelleria', name: 'Dictat de cancelleria', lv: 3, req: 'can1', d: '+1 Cortesia.', stat: ['cor', 1] },
    can3: { b: 'prosa', path: 'Cancelleria', name: 'Crònica', lv: 4, req: 'can2', d: 'Desbloquejarà la crònica (capítol I).', unlock: 'cronica' },
    glo1: { b: 'vers', path: 'Glosador', name: 'Quarteta', lv: 2, req: null, d: 'La rima assonant compta com a plena a les gloses.', assFull: true },
    glo2: { b: 'vers', path: 'Glosador', name: 'Resposta prompta', lv: 3, req: 'glo1', d: '+1 Oïda.', stat: ['oid', 1] },
    glo3: { b: 'vers', path: 'Glosador', name: 'Glosador de possessió', lv: 4, req: 'glo2', d: 'Les gloses donen un 50% més de saber.', xp: { glosa: 1.5 } },
    tro1: { b: 'vers', path: 'Trobador', name: 'Cobla', lv: 2, req: null, d: 'Desbloqueja la «cobla»: vuit versos de vuit síl·labes amb rimes encreuades.', unlock: 'cobla' },
    tro2: { b: 'vers', path: 'Trobador', name: 'Amor de lluny', lv: 3, req: 'tro1', d: '+1 Mirada.', stat: ['mir', 1] },
    tro3: { b: 'vers', path: 'Trobador', name: 'Gai Saber', lv: 4, req: 'tro2', d: '+15% de qualitat a tot el vers.', mult: { glosa: 1.15, cobla: 1.15, goig: 1.15 } },
    dev1: { b: 'vers', path: 'Devot', name: 'Goigs', lv: 2, req: null, d: 'Desbloqueja els «goigs»: quarteta devota.', unlock: 'goig' },
    dev2: { b: 'vers', path: 'Devot', name: 'Veu de matines', lv: 3, req: 'dev1', d: 'Escriure vers costa 1 d\'Ànim menys.', cheapVerse: true },
    dev3: { b: 'vers', path: 'Devot', name: 'Cobles de Passió', lv: 4, req: 'dev2', d: 'Els goigs donen el doble de saber.', xp: { goig: 2 } }
  };
  function tal(k) { return !!S.talents[k]; }

  /* ---------- nivells ---------- */
  var LV = [0, 150, 350, 600, 900, 1300, 1800, 2400, 3100, 4000];
  function title(l) {
    var t = [null, ['Al·lot de carrer', 'Al·lota de carrer'], ['Escoltador de rondalles', 'Escoltadora de rondalles'], ['Aprenent de lletra', 'Aprenenta de lletra'], ['Copista', 'Copista'], ['Escrivà', 'Escrivana'], ['Lletrat', 'Lletrada'], ['Trobador', 'Trobadora'], ['Mestre de paraula', 'Mestra de paraula'], ['Mestre en Gai Saber', 'Mestra en Gai Saber'], ['Veu de l\'Illa', 'Veu de l\'Illa']][l];
    return g(t[0], t[1]);
  }
  function maxAnim() { return 10 + 2 * (S.lvl - 1); }
  function gainXP(n, quiet) {
    S.xp += n;
    if (!quiet) say('+' + n + ' de saber.', 'gain');
    while (S.lvl < 10 && S.xp >= LV[S.lvl]) {
      S.lvl++; S.talPts++; S.statPts++; S.anim = maxAnim();
      say('❦ Has pujat a nivell ' + roman(S.lvl) + ': <b>' + esc(title(S.lvl)) + '</b>. Tens 1 punt de talent (' + cmdl('talents') + ') i 1 punt d\'estadística (' + cmdl('millora oïda', 'millora <estadística>') + ').', 'lvl');
    }
  }
  var STATN = { mem: 'Memòria', eng: 'Enginy', oid: 'Oïda', mir: 'Mirada', cor: 'Cortesia' };
  var STATD = { mem: 'recordar rondalles, refranys i fórmules', eng: 'resoldre, argumentar, endevinar', oid: 'ritme, rima i so de la llengua', mir: 'observar detalls i descriure', cor: 'tracte amb estaments i oficis' };

  /* ---------- temps ---------- */
  var HORES = [[0, 'Matines'], [180, 'Laudes'], [360, 'Prima'], [540, 'Tèrcia'], [720, 'Sexta'], [900, 'Nona'], [1080, 'Vespres'], [1260, 'Completes']];
  function hora() { var h = 'Matines'; HORES.forEach(function (x) { if (S.min >= x[0]) h = x[1]; }); return h; }
  function night() { return S.min >= 1260 || S.min < 360; }
  function clock() { var h = Math.floor(S.min / 60), m = S.min % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
  function roman(n) { var r = '', t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; t.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } }); return r; }
  function dateStr() { return 'dia ' + roman(S.day) + ' de desembre de MCCCCXCVIII'; }
  function tick(m) {
    var before = hora();
    S.min += m;
    if (S.min >= 1440) { S.min -= 1440; S.day++; }
    var after = hora();
    if (after !== before) {
      var b = { Prima: 'Les campanes de La Seu toquen a Prima. Ciutat es desperta.', Sexta: 'Toquen a Sexta: és migdia.', Vespres: 'Toquen a Vespres. El cel es tenyeix de color de codony.', Completes: 'Toquen a Completes. Les portes de la muralla es tanquen fins a l\'alba.', Tèrcia: 'Les campanes toquen a Tèrcia.', Nona: 'Toquen a Nona; l\'horabaixa comença.', Matines: 'Mitjanit. Només se sent la mar.', Laudes: 'Toquen a Laudes. Encara és fosc.' }[after];
      if (b) say('✠ ' + b, 'bell');
    }
  }

  /* ---------- sales ---------- */
  var ORIG = {
    paraires: { n: 'paraires', lab: 'Fill/a de paraires', st: { oid: 2, mir: 1 }, obr: 'velló de llana esperant les pintes de cardar, i el teler vell de la padrina', pare: 'Ton pare és a l\'obrador del carrer, cardant llana per a un mercader.' },
    mariners: { n: 'mariners', lab: 'Fill/a de mariners del moll', st: { cor: 2, mem: 1 }, obr: 'xarxes per adobar, un rem esquerdat i una alfàbia de sal', pare: 'Ton pare és a la mar, a un llaüt que pesca devers Portopí.' },
    hortolans: { n: 'hortolans', lab: 'Fill/a d\'hortolans del raval', st: { mir: 2, mem: 1 }, obr: 'paneres de cols i naps, i aixades recolzades a la paret', pare: 'Ton pare és a l\'hort, fora la Porta Pintada.' }
  };
  var IMGS = {ca_nostra: 'artesans', taller: 'artesans', farga: 'artesans', mercat: 'mercat', seu: 'seu', seu_int: 'seu', almudaina: 'almudaina', barri: 'mercantil', llotja: 'llotja', port: 'v_port', porta_sc: 'v_porta_sc', cami_bellver: 'v_cami_bellver', bellver: 'bellver', porta_pintada: 'v_porta_pintada', horts: 'v_horts', cami_real: 'v_cami_real', la_real: 'real', scriptori: 'real', santa_clara: 'v_santa_clara'};
  var DIRN = { n: 'nord', s: 'sud', e: 'est', o: 'oest', amunt: 'amunt', avall: 'avall', dins: 'dins', fora: 'fora' };
  var ROOMS = {
    ca_nostra: {
      name: 'Ca vostra', zone: 'ciutat', npcs: ['mare'],
      d: function () { return 'Una casa estreta d\'un carreró de la parròquia de Sant Miquel. A la planta baixa hi ha l\'obrador: ' + ORIG[S.origin].obr + '. Amunt, la cambra on dormiu tots. Pel portal entren l\'olor de fum i les veus del carrer. ' + ORIG[S.origin].pare; },
      x: { n: 'porta_pintada', s: 'farga', e: 'taller' },
      det: {
        foc: { t: 'El foc crema baix. Damunt la cendra, una olla de llegums fa xup-xup. Un ' + 'moix' + ' gris dormisqueja a la vora.', word: 'moix' },
        obrador: { t: 'Les eines de la família, gastades de tant d\'ús. Totes tenen nom, i sa mare te\'n sap dir la història de cadascuna.' },
        finestra: { mir: 5, t: 'Per la finestra veus el campanar de Sant Miquel i, més enllà, una gavina que ve de la mar. Comences a pensar en paraules per dir el color del cel del dematí.', word: 'dema', xp: 10 }
      }
    },
    taller: {
      name: 'Taller d\'en Tomeu', zone: 'ciutat', npcs: ['llorenc'],
      d: function () { return 'Un obrador fosc que fa olor de pi i d\'ullastre. Encenalls pel terra, un banc de fuster ple de marques, una garlopa i serres penjades a la paret. Les horabaixes, els veïns s\'hi aturen a escoltar en Tomeu, que conta les rondalles del seu padrí com ningú del barri.'; },
      x: { o: 'ca_nostra' },
      det: {
        banc: { t: 'El banc té escrites amb ganivet les inicials de tres generacions de fusters.' },
        encenalls: { t: 'Encenalls rinxolats com cabells. En Tomeu diu que són «es cabells de sa fusta».' },
        caixa: { mir: 6, t: 'Una caixa de núvia mig acabada. A la tapa, el mestre hi ha tallat lletres que no sap llegir: les ha copiades d\'un retaule. Hi dius «AVE MARIA» en veu baixa, i el mestre et mira sorprès.', xp: 15 }
      }
    },
    farga: {
      name: 'Carrer de la Farga', zone: 'ciutat', npcs: ['miquel'],
      d: function () { return 'El carrer ressona de cops de martell. A la farga de mestre Jordi, la fornal crema i la manxa bufa com un bou cansat. En Miquel, l\'aprenent, bat una peça damunt l\'enclusa, amb el davantal de cuiro cremat de guspires.'; },
      x: { n: 'ca_nostra', s: 'mercat' },
      det: {
        enclusa: { t: 'Una enclusa de ferro negre, polida per anys de cops.', word: 'enclusa' },
        fornal: { t: 'El carbó roent de la fornal. Hi fa tanta calor que les galtes et cremen.', word: 'fornal' },
        ferradures: { mir: 5, t: 'Penjades al portal hi ha ferradures de mides diferents. Una du una creu gravada: per a la mula d\'un canonge, endevines.', xp: 10 }
      }
    },
    mercat: {
      name: 'Plaça del Mercat', zone: 'ciutat', npcs: ['francina', 'fornera'],
      d: function () { return night() ? 'La plaça és buida. Només queden les taules de les parades i qualque ca que remena les deixalles.' : 'Parades de verdura, peix salat, figues seques, oli i roba. La cridòria és un mar de veus. N\'Aina, la sastressa, té la taula davall una vela; la fornera ven coques calentes.'; },
      x: { n: 'farga', s: 'seu', o: 'barri' },
      det: {
        parades: { t: 'Cebes, cols, naps, taronges agres, gerres d\'oli i, a una taula, teles de Flandes que ningú del barri no es pot permetre.' },
        gent: { mir: 6, t: 'Si pares l\'orella, sents parlar genovès, castellà, àrab i el català de les viles de fora. Hi ha mercaders, menestrals, pagesos i també captius, que treballen per als seus amos. Ciutat és un port, i tots els ports són mescla.', xp: 15 }
      }
    },
    seu: {
      name: 'Davant La Seu', zone: 'ciutat', npcs: [],
      d: function () { return 'La Seu s\'aixeca damunt la murada de la mar, tan alta que sembla que estiri el cel. Als peus de la façana encara hi treballen picapedrers: les obres fa més de dos-cents anys que duren. Al costat de la mar s\'obre el Portal del Mirador, ple d\'escultures. Pots entrar a dins.'; },
      x: { n: 'mercat', o: 'almudaina', e: 'santa_clara', dins: 'seu_int' },
      det: {
        portal: { mir: 6, t: 'Al Portal del Mirador hi ha sants de pedra que semblen a punt de parlar. Un picapedrer et diu que les figures de Sant Pere i Sant Pau les va fer mestre Guillem Sagrera, el mateix que va bastir La Llotja.', xp: 15 },
        bastides: { t: 'Uns picapedrers pugen pedres amb una grua de fusta moguda per una roda. Les obres no s\'acaben mai.' },
        mar: { t: 'Davall la murada, la badia brilla. Hi ha galeres ancorades i llaüts que tornen de pescar.' }
      }
    },
    seu_int: {
      name: 'Dins La Seu', zone: 'ciutat', npcs: ['canonge'],
      d: function () { return 'Una nau immensa, amb columnes primes com palmeres de pedra. La llum entra pels vitralls i taca el terra de colors. Al cor, els canonges canten; al costat d\'una trona, un escolà prepara ciris. Tot fa olor de cera i d\'encens.'; },
      x: { fora: 'seu' },
      det: {
        roseto: { t: 'La gran rosassa de llevant és un ull de vidre de colors. Quan hi toca el sol, la nau s\'omple de llum.' },
        trona: { t: 'La trona de fusta. Diuen que la nit de Nadal hi puja un infant a cantar la Sibil·la.' },
        columnes: { mir: 5, t: 'Comptes les columnes i et perds. Penses que una església és com un vers: pedres comptades perquè res no caigui.', xp: 10 }
      }
    },
    santa_clara: {
      name: 'Convent de Santa Clara', zone: 'ciutat', npcs: ['caterina'],
      d: function () { return 'Un carrer estret de la parròquia de Santa Eulàlia, entre l\'Almudaina i el barri de Calatrava, duu al convent de les clarisses, fundat en temps del rei en Jaume. Les monges viuen en clausura: només es pot parlar amb elles al locutori, a través d\'una reixa de ferro. Pel torn surten dolços i, de vegades, lliçons.'; },
      x: { o: 'seu' },
      det: {
        reixa: { t: 'Una reixa de ferro amb punxes. A l\'altra banda, la llum d\'un ciri i el fregadís d\'un hàbit.' },
        torn: { mir: 5, t: 'Un torn de fusta que gira: per aquí entren les almoines i surten els dolços de les monges, sense que ningú no es vegi la cara.', xp: 10 },
        retaule: { mir: 6, t: 'Per una porta entreoberta de l\'església veus un retaule gran de la Passió, amb or i colors vius. No t\'atreveixes a mirar-lo gaire estona.', xp: 15 }
      }
    },
    almudaina: {
      name: 'Portal de l\'Almudaina', zone: 'ciutat', npcs: ['guarda'],
      d: function () { return 'El palau reial de l\'Almudaina, antic alcàsser dels sarraïns, guarda la mar al costat de La Seu. Hi resideix el lloctinent del rei. Dos guardes vigilen el portal amb llances i cara de pocs amics.'; },
      x: { n: 'barri', e: 'seu' },
      det: {
        torre: { mir: 6, t: 'Damunt una torre hi ha la figura d\'un àngel que gira amb el vent. Els mariners el miren per saber d\'on bufa.', xp: 10 },
        guardes: { t: 'Porten els escuts del rei. Un d\'ells té un rosari enrotllat al canell.' }
      }
    },
    barri: {
      name: 'Barri Mercantil', zone: 'ciutat', npcs: ['guillem'],
      d: function () { return 'Carrers de cases altes amb portals de pedra i escuts, magatzems i botigues de mercaders. A la porta d\'una notaria, un al·lot de la teva edat amb els dits tacats de tinta fa veure que no et veu: és en Guillem, l\'aprenent del notari.'; },
      x: { e: 'mercat', o: 'llotja', s: 'almudaina' },
      det: {
        notaria: { t: 'Dins la notaria, un home vell dicta i un altre escriu. La ploma grinyola damunt el paper.', word: 'escriva' },
        magatzem: { t: 'Sacs de blat de Sicília, bales de llana, gerres d\'oli. Una etiqueta diu «Alexandria».' }
      }
    },
    llotja: {
      name: 'La Llotja', zone: 'ciutat', npcs: ['sureda'],
      d: function () { return 'La llotja dels mercaders, acabada fa mig segle per mestre Guillem Sagrera. Dins, les columnes es retorcen com troncs de palmera i obren voltes altíssimes. Mercaders i corredors hi tanquen tractes en veu baixa. En Bernat Sureda, mercader, té una taula prop d\'un finestral.'; },
      x: { e: 'barri', s: 'port', o: 'porta_sc' },
      det: {
        columnes: { t: 'Columnes helicoidals, com cordes de pedra. Fa la impressió que l\'edifici respira.' },
        angel: { mir: 6, t: 'Sobre el portal, un àngel de pedra amb una filactèria guarda els mercaders. Hi ha lletres llatines que encara no saps llegir.', xp: 15 }
      }
    },
    port: {
      name: 'El Moll', zone: 'ciutat', npcs: ['joana'],
      d: function () { return 'Fusta mullada, quitrà, peix i crits. Galeres i naus carreguen llana i oli; els llaüts dels pescadors s\'amunteguen a la vora. Asseguda damunt un rotlle de cordes, una dona gran, vestida de negre, mira la mar: Madò Joana.'; },
      x: { n: 'llotja' },
      det: {
        llauts: { t: 'Embarcacions de vela llatina, pintades de colors.', word: 'llaut' },
        galera: { t: 'Una galera amb rems llarguíssims. Diuen que va a Nàpols.' },
        torre: { mir: 6, t: 'Lluny, a la boca del port de Portopí, hi ha la torre de senyals. Quan ve una nau, hi fan foc o fum.', xp: 10 }
      }
    },
    porta_sc: {
      name: 'Porta de Santa Caterina', zone: 'porta',
      d: function () { return 'La porta de ponent de la muralla. Defora, el camí va cap a Portopí, on la torre de senyals vigila la mar, i cap al turó de Bellver, cobert de pins.'; },
      x: { e: 'llotja', o: 'cami_bellver' }, gateOut: 'o',
      det: { muralla: { t: 'Pedra de marès menjada per la sal. Els guardes de la porta juguen als daus.' } }
    },
    cami_bellver: {
      name: 'Camí de Bellver', zone: 'fora',
      d: function () { return 'Un camí de terra que puja entre pins i romaní. Cada revolt deixa veure més mar. Allà dalt, rodó com una corona, hi ha el castell.'; },
      x: { e: 'porta_sc', amunt: 'bellver' },
      det: { pins: { t: 'Pins blancs torts pel vent. El terra fa olor de resina.' } }
    },
    bellver: {
      name: 'Castell de Bellver', zone: 'fora', npcs: ['guaita'],
      d: function () { return 'Un castell rodó, amb el pati circular i la torre de l\'homenatge separada per un pont. El va fer bastir el rei Jaume II de Mallorca ara fa gairebé dos segles. Des d\'aquí veus tota la badia, Ciutat emmurallada i les muntanyes.'; },
      x: { avall: 'cami_bellver' },
      det: {
        torre: { t: 'La torre de l\'homenatge, unida al castell per un pont de pedra. Diuen que s\'hi tanquen presos.' },
        badia: { mir: 5, t: 'El vent et pega a la cara des del sud-oest. El guaita et diu que aquest és el llebeig.', word: 'llebeig', xp: 10 }
      }
    },
    porta_pintada: {
      name: 'Porta Pintada', zone: 'porta',
      d: function () { return 'La porta de Santa Margalida, que tothom anomena Porta Pintada. Per aquí, diuen, entrà el rei en Jaume quan conquerí Ciutat. Defora hi ha horts i, més enllà, el camí de La Real.'; },
      x: { s: 'ca_nostra', n: 'horts' }, gateOut: 'n',
      det: { porta: { t: 'Les pintures de la porta, esvaïdes pel temps, encara deixen veure escuts i figures.' } }
    },
    horts: {
      name: 'Horts i possessions', zone: 'fora', npcs: ['margalida'],
      d: function () { return 'Horts regats amb sínies, garrovers, oliveres i ametlers nus que floriran pel gener. Una mula fa voltes a una sínia amb els ulls tapats; més enllà, un molí de vent mol el blat. Una pagesa jove cull cols i canta.'; },
      x: { s: 'porta_pintada', n: 'cami_real' },
      det: {
        sinia: { t: 'Els catúfols pugen plens d\'aigua i la buiden a una pica. La mula no s\'atura mai.', word: 'sinia' },
        possessio: { mir: 5, t: 'Més enllà, les cases d\'una possessió amb torre de defensa. Hi veus missatges que tornen del camp.', word: 'possessio', xp: 10 }
      }
    },
    cami_real: {
      name: 'Camí de La Real', zone: 'fora',
      d: function () { return 'Un camí entre parets seques i garrovers. A un encreuament hi ha una creu de terme de pedra amb sants esculpits.'; },
      x: { s: 'horts', n: 'la_real' },
      det: { creu: { t: 'La creu de terme, gastada pel vent. Hi ha una Mare de Déu a una cara i un Crist a l\'altra.', word: 'creu' } }
    },
    la_real: {
      name: 'Monestir de La Real', zone: 'fora',
      d: function () { return 'El monestir cistercenc de Santa Maria de La Real, fundat pels monjos de Poblet poc després de la Conquesta. Murs nus, silenci i un claustre amb un pou. Una porta duu a l\'scriptorium.'; },
      x: { s: 'cami_real', dins: 'scriptori' },
      det: { claustre: { mir: 6, t: 'Un monjo jove escombra el claustre. Et diu, baixet, que segons es conta Ramon Llull hi va venir a estudiar després de convertir-se, fa més de dos-cents anys.', xp: 15 } }
    },
    scriptori: {
      name: 'Scriptorium de La Real', zone: 'fora', npcs: ['antoni'],
      d: function () { return 'Pupitres inclinats, pergamins, olor de cera i de tinta. La llum entra d\'esbiaix per finestres estretes. Fra Antoni, amb la tonsura i les mans tacades, copia un llibre lletra a lletra.'; },
      x: { fora: 'la_real' },
      det: {
        pergamins: { t: 'Fulls de pergamí ratllats amb punta seca. Les majúscules són vermelles i blaves.' },
        faristol: { mir: 5, t: 'Al faristol hi ha un llibre obert en català, no en llatí. Hi llegeixes, amb esforç, el nom de «Ramon».', xp: 10 }
      }
    }
  };

  /* ---------- personatges ---------- */
  var NPCS = {
    mare: { name: 'Sa mare', al: ['mare', 'mama'], room: 'ca_nostra', d: 'Ta mare: mans aspres, ulls vius i una cançó sempre a mitges.' },
    llorenc: { name: 'En Tomeu', al: ['tomeu', 'fuster'], room: 'taller', por: 'fuster', d: 'Un fuster jove, amb gorra de llana i una post sempre davall el braç. Les rondalles les va aprendre del seu padrí, que era fuster de bigues.' },
    miquel: { name: 'En Miquel', al: ['miquel', 'aprenent de ferrer', 'ferrer'], room: 'farga', por: 'ferrer', d: 'Aprenent de ferrer, un any més gran que tu. Té els cabells socarrats i el riure fàcil.' },
    francina: { name: 'N\'Aina', al: ['aina', 'sastressa'], room: 'mercat', por: 'sastressa', d: 'La sastressa del mercat. Cus amb una agulla que sembla viva i ho sap tot de tothom.' },
    fornera: { name: 'La fornera', al: ['fornera'], room: 'mercat', d: 'Una dona grossa i rialler amb farina fins als colzes. Ven coques a un diner.' },
    sureda: { name: 'En Bernat Sureda', al: ['sureda', 'mercader', 'bernat'], room: 'llotja', por: 'mercader', d: 'Mercader de llana i paper, amb capell vermell i barba negra. Compta mentalment més aviat que tu respires.' },
    joana: { name: 'Madò Joana', al: ['joana', 'vidua', 'mado'], room: 'port', por: 'vidua', d: 'Una vídua de mariner, petita i ferma. Sap cançons que ja ningú no canta.' },
    margalida: { name: 'Na Margalida', al: ['margalida', 'pagesa'], room: 'horts', por: 'pagesa', d: 'Una pagesa jove, filla d\'una possessió del pla. Glosa mentre cull cols i no perd mai una rima.' },
    antoni: { name: 'Fra Antoni', al: ['antoni', 'monjo', 'fra'], room: 'scriptori', por: 'monjo', d: 'Monjo copista de La Real. Té la paciència d\'una pedra i la mirada d\'un falcó.' },
    caterina: { name: 'Sor Caterina', al: ['caterina', 'monja', 'sor'], room: 'santa_clara', por: 'monja', d: 'Monja clarissa, mestra de novícies. Parla a poc a poc, i quan corregeix una lletra no aixeca mai la veu.' },
    guillem: { name: 'En Guillem', al: ['guillem', 'aprenent'], room: 'barri', por: 'aprenent', d: 'Aprenent del notari: sap de lletra i ho fa saber. Té els dits negres de tinta i un somriure de desafiament.' },
    guarda: { name: 'El guarda', al: ['guarda', 'guardes'], room: 'almudaina', d: 'Un soldat amb gorra de ferro i llança.' },
    guaita: { name: 'El guaita', al: ['guaita', 'soldat'], room: 'bellver', d: 'Un soldat vell que vigila la mar des de la murada del castell.' },
    canonge: { name: 'Un canonge', al: ['canonge', 'escola', 'capella'], room: 'seu_int', d: 'Un canonge de La Seu, amb sobrepellís blanc i cara de cansament.' }
  };

  /* ---------- missions ---------- */
  var QUESTS = {
    q1: { n: 'Un encàrrec de ca nostra', s: ['', 'Du el fardell de llana a N\'Aina, al mercat (dona fardell a aina).', 'Fet.'] },
    q2: { n: 'La rondalla del fuster', s: ['', 'Torna a contar a en Tomeu la rondalla dels fameliars, al seu taller (escriu rondalla).', 'Fet.'] },
    q3: { n: 'La glosadora dels horts', s: ['', 'Respon el desafiament de Na Margalida amb una glosa, als horts (escriu glosa).', 'Fet.'] },
    q4: { n: 'Lletres de Santa Clara', s: ['', 'Copia el fragment que et dicta Sor Caterina, al locutori de Santa Clara (copia).', 'Fet.'] },
    q5: { n: 'Carta per a la mar', s: ['', 'Escriu una carta de Madò Joana per al seu fill Pere (escriu carta) i dona-li-la, al moll.', 'Fet.'] },
    q6: { n: 'La nit de la Sibil·la', s: ['', 'Ves a La Seu i entra-hi: és la nit de Nadal.', 'Fet.'] },
    qj: { n: 'Una glosa per a la farga', s: ['', 'Fes una glosa per a en Miquel que parli del ferro o del foc, a la farga (escriu glosa).', 'Fet.'] },
    qt: { n: 'L\'endevinalla d\'en Guillem', s: ['', 'Respon l\'endevinalla d\'en Guillem al Barri Mercantil (respon <paraula>).', 'Fet.'] }
  };
  function qs(k) { return S.q[k] || 0; }
  function setQ(k, v) {
    S.q[k] = v;
    if (v === 1) say('¶ Missió nova: <b>' + esc(QUESTS[k].n) + '</b>. ' + esc(QUESTS[k].s[1]), 'quest');
    if (v === 2) say('¶ Missió completada: <b>' + esc(QUESTS[k].n) + '</b>.', 'quest');
    if (k === 'q2' && v === 2 && !S.branch.prosa) { S.branch.prosa = true; say('❧ S\'obre la branca de talents de la <b>Prosa</b>.', 'lvl'); }
    if (k === 'q3' && v === 2 && !S.branch.vers) { S.branch.vers = true; say('❧ S\'obre la branca de talents del <b>Vers</b>.', 'lvl'); }
    if (['q2', 'q3', 'q4', 'q5'].every(function (x) { return qs(x) === 2; }) && qs('q6') === 0) {
      say('Han passat uns dies. Sa mare t\'avisa: «Aquest vespre és sa nit de Nadal. Anirem a matines a La Seu; diuen que enguany canta la Sibil·la un infant de veu d\'àngel.»', 'npc');
      S.day = Math.max(S.day, 24); S.min = 1290; S.room = 'ca_nostra'; S.seen.ca_nostra = 1;
      say('(Ets a ca vostra. La Seu és al sud: farga, mercat i La Seu.)', 'hint');
      setQ('q6', 1);
    }
  }

  /* ---------- diàlegs ---------- */
  function talk(id) {
    var n = NPCS[id]; IO.portrait(n.por || null, n.name);
    var buf = [], o = IO.out; IO.out = function (h, c) { buf.push([h, c]); };
    var line; try { line = DLG[id] ? DLG[id]() : null; } finally { IO.out = o; }
    say('<b class="np">' + esc(n.name) + '</b>: ' + (line || '«...»'), 'npc');
    buf.forEach(function (b) { say(b[0], b[1]); });
    var t = TOPICS[id];
    if (t) say('Pots preguntar-li sobre: ' + Object.keys(t).filter(function (k) { return !t[k].hide || t[k].hide(); }).map(function (k) { return cmdl('pregunta ' + n.al[0] + ' sobre ' + k, k); }).join(', ') + '.', 'hint');
    tick(5);
  }
  var DLG = {
    mare: function () {
      if (qs('q1') === 0) { give('fardell'); setQ('q1', 1); return '«' + g('Fill meu', 'Filla meva') + ', ' + 'vés a dur aquest fardell de llana a N\'Aina, la sastressa del mercat. Ho tenia encomanat d\'ahir. I no t\'aturis a badar amb es mariners, eh?» El mercat és cap al sud, passada la farga.'; }
      if (qs('q1') === 1) return '«Encara aquí? N\'Aina t\'espera, al mercat. Ves cap a ' + cmdl('s', 'sud') + '.»';
      if (qs('q2') === 0) return '«En Tomeu, es fuster jove d\'aquí devora, avui conta ses rondalles des seu padrí. Ves-hi, que d\'escoltar també se n\'aprèn.»';
      if (qs('q3') === 0) return '«Diuen que als horts, fora sa Porta Pintada, hi ha una pagesa que glosa com un àngel. Tu que tens tanta llengua...»';
      if (qs('q4') === 0) return '«Si vols aprendre de lletra de veres, ses monges de Santa Clara ensenyen infants per sa reixa des locutori. És devora La Seu, cap a llevant.»';
      if (qs('q5') < 2) return '«Madò Joana, la del moll, no sap escriure i té es fill embarcat. Tu, que ara saps de lletra...»';
      return pick(['«Si estàs ' + g('cansat', 'cansada') + ', ' + cmdl('dorm') + ' una mica. Ses paraules no fugen.»', '«Ton padrí deia que qui no sap contar no sap viure.»', '«Menja qualque cosa, que estàs més prim que un fil.»']);
    },
    francina: function () {
      if (qs('q1') === 1) return '«Ai, ' + g('al·lot', 'al·lota') + ', que me duus sa llana? Dona-me-la, dona.» (' + cmdl('dona fardell a aina') + ')';
      return pick(['«Sa roba diu qui ets abans que obris sa boca. Sa paraula, en canvi, diu qui vols ser.»', '«Si vols paper, en Sureda en ven a La Llotja. De Xàtiva, diu, que és es millor.»', '«En Tomeu, es fuster, sap rondalles de fameliars que fan posar sa pell de gallina.»']);
    },
    fornera: function () { return '«Coca calenta, un diner! Que no t\'agafi sa fam pel camí!» (' + cmdl('compra coca') + ')'; },
    llorenc: function () {
      if (qs('q2') === 0) {
        setQ('q2', 1); learn('rondalla'); learn('fameliar');
        return '«Seu, seu, que te\'n contaré una.» Deixa la garlopa i comença:<div class="tale">Això era i no era, bon viatge faci la cadernera... Hi havia un fuster de Ciutat que mai no tenia prou mans per a la feina. Una nit de Sant Joan, un vell li vengué una botelleta amb fameliars dedins. «Destapa-la i faran tota sa feina que vulguis», li digué. El fuster la destapà i en sortiren dotzenes de dimonions vermells cridant: «Feina o menjar! Feina o menjar!» En una hora li feren les portes, les caixes i les bigues de tot un any. Però no s\'aturaven mai: «Feina o menjar!» El fuster, desesperat, ja no sabia què manar-los. Aleshores sa dona, que era més llesta que ell, s\'arrabassà un cabell arrissat i els digué: «Posau-me aquest cabell ben dret.» Els fameliars s\'hi posaren, l\'estiraren, el banyaren, el planxaren... i encara hi són. I conte contat, ja és acabat.</div>«Ara tu. Torna-me-la a contar, amb ses teves paraules, i no te deixis es fameliars. Comença amb una fórmula d\'obertura i acaba amb una de tancament.» (' + cmdl('escriu rondalla') + ')';
      }
      if (qs('q2') === 1) return '«Va, conta-me-la. Que ses rondalles, si no les contes, se moren.» (' + cmdl('escriu rondalla') + ')';
      return pick(['«Una rondalla és com una cadira: si li falta una cama, coixeja.»', '«Ets ' + g('un bon rondaller', 'una bona rondallera') + '. Ja te\'n contaré més, que en sé de gegants i d\'encantades.»']);
    },
    miquel: function () {
      if (qs('q3') === 2 && qs('qj') === 0) { setQ('qj', 1); return '«Ei! Me diuen que ara gloses. Me fas una glosa per sa farga? Que parli des ferro o des foc, i la cantaré a sa Festa de l\'Estendard.» (' + cmdl('escriu glosa') + ')'; }
      if (qs('qj') === 1) return '«Encara no tens sa glosa? Que hi surti es ferro o es foc!»';
      return pick(['«Sa ' + 'fornal vol carbó i paciència. Com tu amb ses lletres, no?»', '«Mestre Jordi diu que es ferro calent parla. Jo només el sent dir \'ai\'.»', '«Quan sigui mestre, faré es reixats de La Seu. Ja ho veuràs.»']);
    },
    margalida: function () {
      if (qs('q3') === 0) {
        setQ('q3', 1); learn('glosa');
        return 'Deixa la panera i et mira amb els ulls rient. Llavors gloseja:<div class="verse">Infant que véns de Ciutat<br>i encara no saps glosar,<br>escolta bé sa pagesa<br>que t\'ensenyarà a rimar.</div>«Ara tu. Quatre versos de set síl·labes, comptant fins a s\'última síl·laba forta, i que rimin es segon i es quart. Tu respon-me i ja veurem.» (' + cmdl('escriu glosa') + ')';
      }
      if (qs('q3') === 1) return '«Esper sa teva glosa! Set síl·labes, i rima es segon amb es quart.» (' + cmdl('escriu glosa') + ')';
      return pick(['«Sa glosa és com s\'aigua de sa sínia: si l\'aturas, s\'estanca.»', '«Torna quan vulguis, que glosarem tu i jo.»']);
    },
    caterina: function () {
      if (qs('q4') === 0) {
        setQ('q4', 1);
        return '«Vols aprendre de lletra? Bé. Primer s\'aprèn a mirar, després a copiar, i a la fi a escriure.» Per la reixa, t\'allarga una tauleta de cera i et dicta, a poc a poc, el començament d\'un llibre de mestre Ramon Llull:<div class="tale">' + esc(COPY_TEXT) + '</div>«Copia-ho tal com és, lletra per lletra. Qui copia no corregeix l\'autor.» (' + cmdl('copia') + ')';
      }
      if (qs('q4') === 1) return '«La cera no espera. Copia.» (' + cmdl('copia') + ')';
      return pick(['«Mestre Ramon escrivia en la llengua del poble perquè tothom l\'entengués. No ho oblidis.»', '«Un llibre copiat és una vida salvada del foc.»', '«Aquí dins també copiam llibres. Les mans de dona escriuen tan bé com les d\'home, encara que ningú no ho digui.»']);
    },
    antoni: function () {
      if (qs('q4') < 2) return '«Vols aprendre de lletra? Aquí només entren novicis. Ves a Santa Clara, a Ciutat: Sor Caterina ensenya infants per la reixa del locutori, i té més paciència que jo.»';
      return pick(['«Mestre Ramon escrivia en la llengua del poble perquè tothom l\'entengués. No ho oblidis.»', '«A Miramar, fa uns anys, hi van fer llibres amb lletres de plom. Llibres sense mans. No sé si me n\'he d\'alegrar.»', '«Ja saps de lletra? Doncs ara aprèn a callar quan escrius: es pensament necessita silenci.»']);
    },
    joana: function () {
      if (qs('q5') === 0) {
        if (qs('q4') < 2) return '«Mon fill Pere és a una galera que va a Nàpols i jo no sé de lletra... Tu tampoc, ' + g('al·lot', 'al·lota') + '? Diuen que ses monges de Santa Clara n\'ensenyen, per sa reixa.»';
        setQ('q5', 1);
        return '«Ai, que me diuen que ja saps escriure! Me faries una carta per mon fill Pere? Digues-li que sa mare està bé, que enyor, i que torni per Sant Joan. Comença com cal, \'Molt amat fill\', i acaba amb es lloc i sa data, que així ho fan es notaris.» (' + cmdl('escriu carta') + ' — necessites ploma, tinter i paper)';
      }
      if (qs('q5') === 1) return has('carta') ? '«Ja la tens? Dona-me-la!» (' + cmdl('dona carta a joana') + ')' : '«Sa carta, ' + g('fill', 'filla') + ', sa carta...» (' + cmdl('escriu carta') + ')';
      return pick(['«Sa nit de Nadal, a La Seu, canta sa Sibil·la. Jo la sé de memòria: Al jorn del Judici, parrà qui haurà fet servici...»', '«Sa mar dona i sa mar pren. Per això li cantam.»']);
    },
    sureda: function () { return pick(['«Paper de Xàtiva, el millor de la Corona: dos diners es full.» (' + cmdl('compra paper') + ')', '«Una lletra mal escrita pot costar una nau. Recorda-ho.»', '«Saps què és una comanda? Jo pos es diners, tu poses es viatge, i ens partim es guany. Així s\'ha fet gran Ciutat.»']); },
    guillem: function () {
      if (qs('qt') === 0) { setQ('qt', 1); learn('endevinalla'); return '«Tu? Aprendre de lletra? A veure si endevines això, llavors:<div class="verse">Som blanca i som negra,<br>parl i no tenc boca;<br>qui no me sap llegir<br>de jo no en treu cosa.</div>Què som?» (' + cmdl('respon ...', 'respon <paraula>') + ')'; }
      if (qs('qt') === 1) return '«Què, ja ho tens? Som blanca i som negra...»' + (S.st.eng >= 6 ? ' (El teu Enginy et diu: pensa en el que fa un notari tot el dia.)' : '');
      return pick(['«Bé, bé. Potser no ets tan ' + g('beneit', 'beneita') + ' com pareixies.»', '«Es notari diu que a l\'Estudi General de Ciutat s\'hi ensenya lul·lisme. Jo hi aniré, un dia.»']);
    },
    guarda: function () { return S.st.cor >= 6 ? '«Bon dia tengueu. Sí, aquí hi viu es lloctinent general. Avui ha rebut un correu del rei, diuen.»' : '«Fora d\'aquí, ' + g('al·lot', 'al·lota') + '. Això és casa del rei.»' + ' (Potser amb més Cortesia et parlaria d\'una altra manera.)'; },
    guaita: function () { learn('llebeig'); return '«Des d\'aquí veig venir es vaixells abans que ningú. I es vents: tramuntana del nord, gregal, llevant, xaloc, migjorn, llebeig, ponent i mestral. Qui sap es vents sap sa mar.»'; },
    canonge: function () { return qs('q6') === 1 ? null : '«Silenci, infant, que és casa de Déu. Torna per matines de Nadal.»'; }
  };
  var TOPICS = {
    llorenc: { fameliars: { t: '«Es fameliars se diu que es compren sa nit de Sant Joan. Són dimonions: et fan sa feina, però s\'han de tenir sempre ocupats, o te fan mal.»', word: 'fameliar' }, rondalles: { t: '«Ses rondalles no són de ningú: passen de boca en boca. Qui les conta les fa seves una estona, i les torna.»' }, bellver: { t: '«Es castell de Bellver? Es meu padrí hi va dur bigues. Diu que és rodó perquè es vent no hi trobi cantonades.»' } },
    francina: { paper: { t: '«En Sureda, a La Llotja. Però no te deixis enganyar: dos diners es full, no tres.»' }, llana: { t: '«Sense paraires no hi hauria draps, i sense draps no hi hauria Ciutat. Sa llana és s\'or d\'aquesta illa.»', word: 'paraire' } },
    margalida: { glosa: { t: '«Sa glosa mallorquina té quatre versos de set. Compta fins a s\'última síl·laba forta: \'Ciu-tat\' és aguda, \'pa-ge-sa\' és plana, i de plana no compta s\'última. Quan dues vocals se toquen entre paraules, se poden ajuntar: això és sa sinalefa.»' }, 'possessió': { t: '«Jo som de sa possessió de Son... bé, de per aquí. Mon pare hi és missatge major.»', word: 'missatge' }, horabaixa: { t: '«Ses horabaixes d\'hivern són curtes: sa llum se\'n va abans que sa feina.»', word: 'horabaixa' } },
    antoni: { llull: { t: '«Mestre Ramon Llull, ciutadà d\'aquesta illa. Escriví en llatí, en àrab i en la nostra llengua, perquè volia convèncer tothom. Va fer novel·les, poesia, filosofia... i un Art per trobar la veritat.»' }, lletres: { t: '«Vint-i-tantes lletres, i amb elles pots escriure tot el que existeix i tot el que no. És un miracle petit.»' }, impremta: { t: '«A Miramar, devers Valldemossa, uns homes muntaren una premsa fa tretze anys i hi imprimiren llibres. Ara ja no hi és. Però vendran més premses, i el món canviarà.»' } },
    caterina: { clara: { t: '«Aquesta casa la fundaren clarisses vengudes de Tarragona, fa més de dos-cents quaranta anys, amb l\'ajuda del rei en Jaume. De llavors ençà, no ha parat de pregar ni de copiar.»' }, lletres: { t: '«Vint-i-tantes lletres, i amb elles pots escriure tot el que existeix i tot el que no. És un miracle petit.»' }, llull: { t: '«Mestre Ramon Llull, ciutadà d\'aquesta illa. Escriví en llatí, en àrab i en la nostra llengua, perquè volia convèncer tothom.»' } },
    joana: { 'sibil·la': { t: '«Sa nit de Nadal, un infant vestit de sibil·la, amb una espasa a ses mans, canta es senyals del Judici. Al jorn del Judici, parrà qui haurà fet servici... Es sap des de temps de mon besavi i de molt abans.»', word: 'sibilla' }, pere: { t: '«Mon Pere és remer a una galera. Té vint anys, i és es meu darrer fill. Son pare també era de sa mar.»' }, 'madò': { t: '«Madò, me diuen, perquè som vella i som de poble. Ses senyores són \'sa senyora\', jo som \'madò\'.»', word: 'mado' } },
    sureda: { llotja: { t: '«La va bastir mestre Guillem Sagrera. Va costar més del que deien, com totes ses obres. Però mira-la: pareix un bosc de pedra.»' }, comanda: { t: '«Comanda: un posa es capital, s\'altre fa es viatge. Si sa nau arriba, tots rics. Si no...»', word: 'comanda' }, 'nòlit': { t: '«Es nòlit és es preu de dur sa mercaderia per mar. Aquest any ha pujat, per culpa des corsaris.»', word: 'nolit' } },
    guillem: { estudi: { t: '«L\'Estudi General de Ciutat: el rei Ferran li va donar privilegi fa quinze anys. Hi ensenyen arts, teologia i sa doctrina de Llull.»' }, notari: { t: '«Es notari escriu ses vendes, es testaments, es casaments... Sense notari, no hi ha res que sigui ver.»', word: 'escriva' } },
    miquel: { ferro: { t: '«Es ferro s\'ha de batre calent. Si s\'enfreda, s\'esquerda. Com ses paraules, diu mestre Jordi.»' }, festa: { t: '«Sa Festa de l\'Estendard, es darrer dia de l\'any: es recorda s\'entrada del rei en Jaume. Tota Ciutat surt al carrer!»' } },
    guaita: { vents: { t: '«Tramuntana, gregal, llevant, xaloc, migjorn, llebeig, ponent, mestral. Aprèn-te-los, que són sa rosa des vents.»', word: 'llebeig' } },
    canonge: { 'sibil·la': { t: '«Es Cant de la Sibil·la el cantam a matines de Nadal des de fa segles. Profetitza sa fi del món i s\'arribada del Senyor.»', word: 'sibilla' } }
  };

  var COPY_TEXT = 'En tristícia e en llanguiment estava un home en estranya terra.';

  /* ---------- escriptura ---------- */
  var MOTIUS = ['dimoni', 'dimonis', 'dimonions', 'fameliar', 'fameliars', 'follet', 'gegant', 'gegants', 'rei', 'reina', 'princesa', 'fada', 'fades', 'drac', 'bruixa', 'encantada', 'encantades', 'bubota', 'tresor', 'sant', 'mare de deu', 'botelleta', 'cabell'];
  var LLOCS = ['ciutat', 'mallorca', 'bellver', 'seu', 'llotja', 'real', 'almudaina', 'soller', 'lluc', 'inca', 'manacor', 'pollenca', 'alcudia', 'valldemossa', 'randa', 'possessio', 'portopi', 'moll', 'mar'];
  var GENRES = {
    glosa: { kind: 'vers', oral: true, n: 4, syl: 7, pairs: [[1, 3]], st: 'oid', label: 'glosa', rule: 'Quarteta: 4 versos de 7 síl·labes (fins a l\'última tònica). Rimen el 2n i el 4t.' },
    cobla: { kind: 'vers', oral: true, n: 8, syl: 8, pairs: [[0, 2], [1, 3], [4, 6], [5, 7]], st: 'oid', label: 'cobla', need: 'tro1', rule: '8 versos de 8 síl·labes amb rimes encreuades (1-3, 2-4, 5-7, 6-8).' },
    goig: { kind: 'vers', oral: false, n: 4, syl: 7, pairs: [[1, 3]], st: 'oid', label: 'goig', need: 'dev1', rule: 'Quarteta devota de 7 síl·labes que rima el 2n i el 4t, i que esmenta la Mare de Déu, un sant o el Senyor.' },
    rondalla: { kind: 'prosa', oral: true, st: 'mem', label: 'rondalla', rule: 'Obre amb una fórmula («Això era i no era», «Una vegada», «Diuen que»), conta amb un motiu de meravella, situa-la a l\'illa i tanca-la («I conte contat, ja és acabat»). Mínim 60 paraules.' },
    carta: { kind: 'prosa', oral: false, st: 'cor', label: 'carta', rule: 'Salutació («Molt amat fill»), cos de més de 40 paraules, comiat («Vostra mare», «Déu vos guard») i datació («Escrita a Ciutat de Mallorca, a ... de desembre»).' },
    exemple: { kind: 'prosa', oral: false, st: 'eng', label: 'exemple', need: 'lul1', rule: 'Narració breu («Un home...»), amb una moralitat explícita («E per açò...», «Així...») sobre la veritat, la virtut o Déu. Mínim 50 paraules.' },
    cronica: { kind: 'prosa', label: 'crònica', need: 'can3', locked: true }
  };
  function startWrite(gname) {
    var G = GENRES[gname];
    if (!G) { say('Quin gènere? Ara pots escriure: ' + Object.keys(GENRES).filter(function (k) { return !GENRES[k].need || tal(GENRES[k].need); }).filter(function (k) { return !GENRES[k].locked; }).map(function (k) { return cmdl('escriu ' + k, k); }).join(', ') + '.', 'err'); return; }
    if (G.need && !tal(G.need)) { say('Encara no domines la ' + esc(G.label) + '. Necessites el talent «' + esc(TALENTS[G.need].name) + '».', 'err'); return; }
    if (G.locked) { say('La crònica arribarà amb el Capítol I.', 'err'); return; }
    if (!G.oral) {
      if (qs('q4') < 2) { say('Encara no saps de lletra. Abans has d\'aprendre a escriure (potser al convent de Santa Clara).', 'err'); return; }
      if (!has('ploma') || !has('tinter')) { say('Necessites ploma i tinter.', 'err'); return; }
      if (S.paper < 1) { say('No tens paper. En Sureda en ven a La Llotja.', 'err'); return; }
    }
    var cost = (G.kind === 'vers' && tal('dev2')) ? 2 : 3;
    if (S.anim < cost) { say('Estàs massa ' + g('cansat', 'cansada') + ' per compondre (Ànim ' + S.anim + '/' + maxAnim() + '). Menja o dorm.', 'err'); return; }
    S.mode = { t: 'write', g: gname, lines: [], cost: cost }; IO.scene('escriptori');
    say('<b>Compons una ' + esc(G.label) + '.</b> ' + esc(G.rule), 'sys');
    if (G.kind === 'vers') say('Escriu un vers per línia. ' + G.n + ' versos. (' + cmdl('cancel·la') + ' per deixar-ho)', 'hint');
    else say('Escriu el text (pots fer-ho en una o diverses línies). Escriu ' + cmdl('fi') + ' quan acabis, o ' + cmdl('cancel·la') + '.', 'hint');
  }
  function writeLine(txt) {
    var M = S.mode, G = GENRES[M.g];
    if (/^cancel/.test(fold(txt))) { S.mode = null; IO.scene(roomImg(S.room)); say('Deixes la composició per a un altre moment.', 'sys'); return; }
    if (G.kind === 'vers') {
      M.lines.push(txt); say('<span class="vl">' + M.lines.length + '. ' + esc(txt) + '</span>', 'echo');
      if (M.lines.length >= G.n) finishWrite();
    } else {
      if (fold(txt) === 'fi') { finishWrite(); return; }
      M.lines.push(txt); say('<span class="vl">' + esc(txt) + '</span>', 'echo');
    }
  }
  function statMult(st) { return 0.8 + S.st[st] * 0.04; }
  function talMult(gname) { var m = 1; for (var k in S.talents) { var T = TALENTS[k]; if (T.mult && T.mult[gname]) m *= T.mult[gname]; } return m; }
  function xpMult(gname) { var m = 1; for (var k in S.talents) { var T = TALENTS[k]; if (T.xp && T.xp[gname]) m *= T.xp[gname]; } return m; }
  function grade(sc) { return sc < 40 ? 'Esborrany' : sc < 60 ? 'Fluix' : sc < 75 ? 'Correcte' : sc < 90 ? 'Bo' : 'Excel·lent'; }
  function vocabUsed(text) {
    var f = ' ' + fold(text) + ' ', used = [];
    Object.keys(S.words).forEach(function (id) {
      WORDS[id].t.split('/').map(function (x) { return fold(x); }).forEach(function (form) {
        if (form && f.indexOf(' ' + form) >= 0 && used.indexOf(id) < 0) used.push(id);
      });
    });
    return used;
  }
  function evalVerse(G, lines) {
    var rep = [], okL = 0, A = lines.map(Metrica.line);
    A.forEach(function (a, i) {
      var ok = Metrica.fits(a, G.syl);
      if (ok) okL++;
      var cnt = a.min === a.max ? a.max : a.min + '–' + a.max;
      rep.push((ok ? '✓' : '✗') + ' v.' + (i + 1) + ': ' + cnt + ' síl·labes' + (ok ? '' : ' (en volies ' + G.syl + ')') + ' · final «-' + esc(a.rhyme) + '»');
    });
    var rs = 0;
    G.pairs.forEach(function (p) {
      var r = Metrica.rhymes(A[p[0]], A[p[1]]);
      if (r === 0.6 && tal('glo1') && G.label === 'glosa') r = 1;
      rs += r;
      rep.push((r >= 1 ? '✓' : r > 0 ? '≈' : '✗') + ' rima v.' + (p[0] + 1) + '–v.' + (p[1] + 1) + ': ' + (r >= 1 ? 'consonant' : r === 0.6 ? 'assonant' : r === 0.4 ? 'paraula repetida' : 'no rimen'));
    });
    var score = 45 * okL / G.n + 45 * rs / G.pairs.length + 10;
    return { score: score, rep: rep };
  }
  function has1(f, arr) { return arr.some(function (x) { return (' ' + f + ' ').indexOf(' ' + x + ' ') >= 0 || (x.indexOf(' ') > 0 && f.indexOf(x) >= 0); }); }
  function evalProse(gname, text) {
    var f = fold(text), nw = f.split(' ').filter(Boolean).length, checks = [];
    if (gname === 'rondalla') {
      checks.push(['Fórmula d\'obertura', /^(aixo era i no era|una vegada|hi havia una vegada|diuen que|temps era temps|era una vegada)/.test(f), 20]);
      checks.push(['Fórmula de tancament', /(conte contat|ja es acabat|ja s'es acabat|si no es ver|i aqui s'acaba)/.test(f), 20]);
      checks.push(['Motiu de meravella', has1(f, MOTIUS), 20]);
      checks.push(['Situada a l\'illa', has1(f, LLOCS), 15]);
      checks.push(['Llargària (' + nw + '/60 paraules)', nw >= 60, 25, nw >= 30 ? 12 : 0]);
    } else if (gname === 'carta') {
      checks.push(['Salutació', /^(molt |mon |mos |car |estimat|amat|honrat|benvolgut)/.test(f) || /^.{0,30}(amat|estimat|car) fill/.test(f), 20]);
      checks.push(['Destinatari (Pere)', /\bpere\b/.test(f) || qs('q5') !== 1, 10]);
      checks.push(['Cos (' + nw + '/40 paraules)', nw >= 40, 25, nw >= 20 ? 12 : 0]);
      checks.push(['Comiat', /(vostra mare|vostre|vostra|deu vos guard|deu vos tenga|que deu|a deu siau)/.test(f), 20]);
      checks.push(['Lloc i data', /(ciutat de mallorca|de desembre|1498|any de la nativitat|a mallorca)/.test(f), 25]);
    } else if (gname === 'exemple') {
      checks.push(['Inici narratiu', /^(un home|una dona|un ermita|un rei|una vegada|un cavaller|un pages|un mercader)/.test(f), 20]);
      checks.push(['Moralitat', /(e per aco|per aco|per co|aixi|significa)/.test(f), 30]);
      checks.push(['Matèria doctrinal', /(deu|veritat|virtut|caritat|saviesa|humilitat|ciencia)/.test(f), 20]);
      checks.push(['Llargària (' + nw + '/50 paraules)', nw >= 50, 30, nw >= 25 ? 15 : 0]);
    }
    var score = 0, rep = [];
    checks.forEach(function (c) { var pts = c[1] ? c[2] : (c[3] || 0); score += pts; rep.push((c[1] ? '✓ ' : pts ? '≈ ' : '✗ ') + esc(c[0])); });
    var lenC = checks.filter(function (c) { return /Llarg|Cos/.test(c[0]); })[0];
    if (lenC && !lenC[1] && !(lenC[3] && /≈/.test(rep[checks.indexOf(lenC)]))) { score *= 0.6; rep.push('✗ Massa curta: la resta de la valoració queda reduïda'); }
    return { score: score, rep: rep };
  }
  function finishWrite() {
    var M = S.mode, G = GENRES[M.g], text = M.lines.join(G.kind === 'vers' ? '\n' : ' ');
    S.mode = null; IO.scene(roomImg(S.room));
    if (!text.trim()) { say('No has escrit res.', 'sys'); return; }
    var R = G.kind === 'vers' ? evalVerse(G, M.lines) : evalProse(M.g, text);
    if (M.g === 'goig') { var dv = /(mare de deu|verge|maria|sant|santa|senyor|jesus|deu)/.test(fold(text)); R.rep.push((dv ? '✓' : '✗') + ' Matèria devota'); if (!dv) R.score *= 0.6; }
    var voc = vocabUsed(text); var vb = Math.min(15, voc.length * 5);
    var base = R.score;
    var score = Math.round(Math.min(100, (base + vb) * statMult(G.st) * talMult(M.g)));
    S.anim -= M.cost; tick(G.kind === 'vers' ? 30 : 60);
    if (!G.oral) { S.paper--; }
    say('<div class="report"><b>Valoració de la ' + esc(G.label) + '</b><br>' + R.rep.join('<br>') + (voc.length ? '<br>❧ Paraules del quadern: ' + voc.map(w).join(', ') + ' (+' + vb + ')' : '') + '<br>' + esc(STATN[G.st]) + ' ×' + statMult(G.st).toFixed(2) + (talMult(M.g) > 1 ? ' · talents ×' + talMult(M.g).toFixed(2) : '') + '<br><b>Qualitat: ' + score + '/100 — ' + grade(score) + '</b></div>', 'report');
    S.works.push({ g: M.g, text: text, score: score, day: S.day });
    var pass = score >= 55, room = S.room, xpm = xpMult(M.g);
    // missions
    if (M.g === 'rondalla' && qs('q2') === 1 && room === 'taller') {
      if (pass && /fameliar/.test(fold(text))) { say('<b class="np">En Tomeu</b>: «' + (score >= 75 ? 'Mira! Me l\'has tornada més bona que no te l\'he contada.' : 'Bé, bé. Coixeja un poc, però camina.') + ' Ara ja és teva també.»', 'npc'); setQ('q2', 2); gainXP(Math.round((80 + score / 2) * xpm)); return; }
      say('<b class="np">En Tomeu</b>: «' + (/fameliar/.test(fold(text)) ? 'Li falta qualque cosa. Mira què t\'ha dit sa valoració i torna-hi.' : 'I es fameliars? Sense fameliars no és sa meva rondalla!') + '»', 'npc'); gainXP(10); return;
    }
    if (M.g === 'glosa' && qs('q3') === 1 && room === 'horts') {
      if (pass) { say('<b class="np">Na Margalida</b> riu i respon:<div class="verse">Ja veig que tens bona oïda<br>i lligues bé sa cançó;<br>torna quan vulguis, infant,<br>que glosarem tu i jo.</div>', 'npc'); setQ('q3', 2); gainXP(Math.round((80 + score / 2) * xpm)); return; }
      say('<b class="np">Na Margalida</b>: «Hi ha versos que fan tentines. Compta-los amb es dits i torna-hi.»', 'npc'); gainXP(10); return;
    }
    if (M.g === 'glosa' && qs('qj') === 1 && room === 'farga') {
      if (pass && /(ferro|foc|enclusa|fornal|martell|farga)/.test(fold(text))) { say('<b class="np">En Miquel</b>: «Ha! Aquesta la cantaré a sa Festa! Té, un diner, que no tenc res més.»', 'npc'); S.diners++; setQ('qj', 2); gainXP(Math.round((60 + score / 2) * xpm)); return; }
      say('<b class="np">En Miquel</b>: «Ha de sonar bé, i que hi surti es ferro o es foc!»', 'npc'); return;
    }
    if (M.g === 'carta' && qs('q5') === 1) {
      if (pass) { give('carta'); say('Plegues la carta i la segelles amb una gota de cera. Ara l\'has de ' + cmdl('dona carta a joana', 'donar a Madò Joana') + '.', 'sys'); gainXP(Math.round(score / 2)); return; }
      say('Rellegeixes la carta i no t\'agrada: no és prou digna per a un fill que és a la mar. Hauràs de tornar-hi (has gastat un full).', 'sys'); return;
    }
    if (pass) gainXP(Math.round(score / 10 * xpm)); else say('Encara no és prou bona per donar-te saber, però escriure sempre ensenya.', 'hint');
  }

  /* ---------- còpia ---------- */
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function doCopy(txt) {
    S.mode = null;
    var a = COPY_TEXT.toLowerCase(), b = txt.trim().toLowerCase();
    var sim = 1 - lev(a, b) / Math.max(a.length, b.length);
    var need = Math.max(0.7, 0.92 - (S.st.mir - 4) * 0.03);
    var pct = Math.round(sim * 100);
    tick(30); S.anim = Math.max(0, S.anim - 2);
    say('<div class="report"><b>Còpia</b><br>Original: ' + esc(COPY_TEXT) + '<br>La teva: ' + esc(txt) + '<br>Fidelitat: <b>' + pct + '%</b> (necessària: ' + Math.round(need * 100) + '%, segons la teva Mirada)</div>', 'report');
    if (sim >= need) {
      say('<b class="np">Sor Caterina</b> ho mira molt de prop a través de la reixa i assenteix. «' + (pct >= 98 ? 'Ni una lletra fora de lloc. Tens mans de copista.' : 'Hi ha qualque errada, però l\'ull ja hi és.') + ' Té: una ploma, un tinter i dos fulls. A partir d\'ara, ja saps de lletra. Fes-ne bon ús.»', 'npc');
      give('ploma'); give('tinter'); S.paper += 2; say('Reps 2 fulls de paper.', 'gain');
      setQ('q4', 2); gainXP(100 + Math.max(0, pct - 80) * 2);
    } else say('<b class="np">Sor Caterina</b>: «Massa errades. Mira-ho bé: cada lletra és un món.» (' + cmdl('copia') + ' per tornar-hi)', 'npc');
  }

  /* ---------- mapa ascii ---------- */
  var MAPA = [
    '                          [la_real]··(dins)··[scriptori]',
    '                              │',
    '                          [cami_real]',
    '                              │',
    '                          [horts]',
    '                              │',
    '                          [porta_pintada]',
    '                              │',
    '                          [ca_nostra]────[taller]',
    '                              │',
    '                          [farga]',
    '                              │',
    '         [llotja]──[barri]──[mercat]',
    '            │         │         │',
    '            │    [almudaina]──[seu]──[santa_clara]',
    '            │              (dins: [seu_int])',
    '            │',
    '[porta_sc]──┘   [port] (al sud de la Llotja)',
    '   │',
    '[cami_bellver]··(amunt)··[bellver]'
  ];
  var SHORT = { la_real: 'La Real', scriptori: 'Scriptorium', cami_real: 'Camí de La Real', horts: 'Horts', porta_pintada: 'Porta Pintada', ca_nostra: 'Ca vostra', taller: 'Fuster', farga: 'Farga', llotja: 'Llotja', barri: 'Barri Merc.', mercat: 'Mercat', almudaina: 'Almudaina', seu: 'La Seu', seu_int: 'Interior de La Seu', santa_clara: 'Santa Clara', porta_sc: 'Pta. Sta. Caterina', port: 'Moll', cami_bellver: 'Camí de Bellver', bellver: 'Bellver' };
  function asciiMap() {
    if (IO.openMap) IO.openMap();
    var seen = Object.keys(S.seen).length;
    say('Desplegues el mapa de Ciutat. Ets a <b>' + esc(ROOMS[S.room].name) + '</b> (' + seen + '/' + Object.keys(ROOMS).length + ' llocs visitats). Clica un lloc del mapa o escriu ' + cmdl('vés a la llotja', 'vés a <lloc>') + '.', 'sys');
  }

  /* ---------- sala ---------- */
  function roomImg(id) { return IMGS[id] || null; }
  function look() {
    var R = ROOMS[S.room];
    S.seen[S.room] = 1;
    IO.scene(roomImg(S.room));
    var h = '<div class="rname">' + esc(R.name) + '</div><div class="rdesc">' + esc(R.d()) + (night() && R.zone !== 'fora' ? ' <i>És de nit; els carrers s\'il·luminen amb llànties d\'oli.</i>' : '') + '</div>';
    var npcs = present();
    if (npcs.length) h += '<div class="rnpc">Hi ha: ' + npcs.map(function (id) { return cmdl('parla ' + NPCS[id].al[0], NPCS[id].name); }).join(', ') + '.</div>';
    var dets = Object.keys(R.det || {});
    if (dets.length) h += '<div class="rdet">Pots examinar: ' + dets.map(function (k) { return cmdl('examina ' + k, k); }).join(', ') + '.</div>';
    h += '<div class="rexit">Sortides: ' + Object.keys(R.x).map(function (d) { return cmdl(d, DIRN[d]) + ' <span class="dim">(' + esc(ROOMS[R.x[d]].name) + ')</span>'; }).join(' · ') + '</div>';
    say(h, 'room');
  }
  function move(d, quiet) {
    var R = ROOMS[S.room], to = R.x[d];
    if (!to) { say('No pots anar cap a ' + esc(DIRN[d] || d) + ' des d\'aquí.', 'err'); return; }
    if (R.gateOut === d && night()) { if (quiet) return false; say('La porta de la muralla és tancada fins a Prima. Un guarda et diu: «A jeure, ' + g('al·lot', 'al·lota') + '!»', 'err'); return; }
    if (ROOMS[to].gateOut && R.zone === 'fora' && night()) { if (quiet) return false; say('Arribes a la porta, però és tancada. Hauràs d\'esperar l\'alba.', 'err'); return; }
    if (to === 'seu_int' && qs('q6') === 1) { S.room = to; tick(5); finale(); return 'fi'; }
    S.room = to; S.seen[to] = 1; tick(R.zone === 'fora' || ROOMS[to].zone === 'fora' ? 20 : 10);
    IO.portrait(null);
    if (!quiet) look();
    return true;
  }
  function findRoom(q) {
    var f = fold(q).replace(/^(a|al|a la|a les|cap a|fins a) /, '').replace(/^(el|la|les|els|es|sa|l') ?/, '');
    if (!f) return null;
    var ids = Object.keys(ROOMS);
    return ids.filter(function (id) { return id === f.replace(/ /g, '_'); })[0] || ids.filter(function (id) { return fold(ROOMS[id].name) === f; })[0] || ids.filter(function (id) { return fold(ROOMS[id].name).indexOf(f) >= 0; })[0] || null;
  }
  function travel(q) {
    var target = findRoom(q);
    if (!target) { say('No sé on és això. Prova amb el nom d\'un lloc del ' + cmdl('mapa') + '.', 'err'); return; }
    if (target === S.room) { say('Ja hi ets.', 'err'); return; }
    var prev = {}, queue = [S.room]; prev[S.room] = null;
    while (queue.length) { var c = queue.shift(); if (c === target) break; Object.keys(ROOMS[c].x).forEach(function (d) { var n = ROOMS[c].x[d]; if (!(n in prev)) { prev[n] = [c, d]; queue.push(n); } }); }
    if (!(target in prev)) { say('No hi trobes camí.', 'err'); return; }
    var steps = [], n2 = target; while (prev[n2]) { steps.unshift(prev[n2][1]); n2 = prev[n2][0]; }
    var names = [];
    for (var i = 0; i < steps.length; i++) {
      var r = move(steps[i], true);
      if (r === 'fi') return;
      if (!r) { say('Has d\'aturar-te: les portes de la muralla són tancades fins a Prima.', 'err'); break; }
      names.push(ROOMS[S.room].name);
    }
    if (names.length) say('Camines: ' + esc(names.join(' → ')) + '.', 'sys');
    look();
  }
  function finale() {
    IO.scene(null); IO.portrait(null);
    say('<div class="rname">Dins La Seu — Matines de Nadal</div><div class="rdesc">La nau és plena de gent i de fred. Hi ha la teva família, en Tomeu el fuster, N\'Aina, en Miquel amb la cara neta per una vegada, Madò Joana amb un mocador nou. Fins i tot en Guillem, que fa veure que no et veu. Sor Caterina no hi és, perquè les clarisses viuen en clausura, però t\'ha promès que resaria per tu. Els ciris fan tremolar les ombres a les columnes.</div>', 'room');
    say('Llavors, de la foscor, surt un infant vestit amb una túnica i amb una espasa nua a les mans. Puja a la trona. Silenci. I canta, amb una veu que sembla venir de molt lluny:<div class="verse">Al jorn del Judici<br>parrà qui haurà fet servici.</div>', 'npc');
    say('Escoltes cada síl·laba. Comptes, sense voler, els accents. Entens que aquelles paraules han passat de boca en boca durant segles, com les rondalles d\'en Tomeu, com les gloses de Na Margalida. I que ara també passen per tu.', 'sys');
    S.room = 'seu_int'; S.seen.seu_int = 1;
    setQ('q6', 2); learn('sibilla'); gainXP(150);
    say('<div class="end"><b>FI DEL PRÒLEG</b><br>Has fet ' + S.works.length + ' obres. Ets ' + esc(title(S.lvl)) + ', nivell ' + roman(S.lvl) + '.<br>Capítol I (en disseny): <i>L\'Estudi General</i> — la Festa de l\'Estendard, el lul·lisme i la primera crònica.<br>Pots continuar explorant Ciutat.</div>', 'lvl');
  }

  /* ---------- fitxes ---------- */
  function sheet() {
    var nx = S.lvl < 10 ? LV[S.lvl] : S.xp;
    var h = '<div class="sheet"><b>' + esc(S.name) + '</b> — ' + esc(title(S.lvl)) + ' (nivell ' + roman(S.lvl) + ')<br>' + esc(ORIG[S.origin].lab.replace('/a', g('', 'a'))) + '<br>Saber: ' + S.xp + ' / ' + nx + ' · Ànim: ' + S.anim + '/' + maxAnim() + ' · Diners: ' + S.diners + ' · Paper: ' + S.paper + '<br><br>';
    Object.keys(STATN).forEach(function (k) { h += '<b>' + STATN[k] + '</b> ' + S.st[k] + ' <span class="bar">' + '■'.repeat(S.st[k]) + '<span class="dim">' + '□'.repeat(Math.max(0, 10 - S.st[k])) + '</span></span> <span class="dim">' + STATD[k] + '</span><br>'; });
    if (S.statPts) h += '<br>Tens ' + S.statPts + ' punt(s) per ' + cmdl('millora oïda', 'millorar') + ' una estadística (millora memòria | enginy | oïda | mirada | cortesia).';
    say(h + '</div>', 'sys');
  }
  function talents() {
    var h = '<div class="sheet"><b>Talents</b> — punts disponibles: ' + S.talPts + '<br>';
    ['prosa', 'vers'].forEach(function (b) {
      h += '<br><b>' + (b === 'prosa' ? 'PROSA' : 'VERS') + '</b>' + (S.branch[b] ? '' : ' <span class="dim">(tancada: ' + (b === 'prosa' ? 'completa «La rondalla del fuster»' : 'completa «La glosadora dels horts»') + ')</span>') + '<br>';
      var paths = {};
      Object.keys(TALENTS).forEach(function (k) { var T = TALENTS[k]; if (T.b === b) (paths[T.path] = paths[T.path] || []).push(k); });
      Object.keys(paths).forEach(function (p) {
        h += '&nbsp;&nbsp;<i>' + esc(p) + '</i>: ' + paths[p].map(function (k) {
          var T = TALENTS[k], st = tal(k) ? '●' : '○';
          return st + ' ' + (tal(k) ? '<b>' + esc(T.name) + '</b>' : cmdl('aprèn ' + k, T.name)) + ' <span class="dim">[' + k + ', niv. ' + roman(T.lv) + '] ' + esc(T.d) + '</span>';
        }).join('<br>&nbsp;&nbsp;&nbsp;&nbsp;') + '<br>';
      });
    });
    say(h + '</div>', 'sys');
  }
  function learnTalent(k) {
    k = fold(k).replace(/ /g, '');
    var key = Object.keys(TALENTS).filter(function (x) { return x === k || fold(TALENTS[x].name).replace(/ /g, '') === k; })[0];
    if (!key) { say('No conec aquest talent. Mira ' + cmdl('talents') + '.', 'err'); return; }
    var T = TALENTS[key];
    if (tal(key)) { say('Ja el tens.', 'err'); return; }
    if (!S.branch[T.b]) { say('La branca de ' + T.b + ' encara és tancada.', 'err'); return; }
    if (S.talPts < 1) { say('No tens punts de talent.', 'err'); return; }
    if (S.lvl < T.lv) { say('Necessites nivell ' + T.lv + '.', 'err'); return; }
    if (T.req && !tal(T.req)) { say('Primer necessites «' + esc(TALENTS[T.req].name) + '».', 'err'); return; }
    S.talents[key] = 1; S.talPts--;
    if (T.stat) S.st[T.stat[0]] += T.stat[1];
    say('❧ Aprens <b>' + esc(T.name) + '</b> (' + esc(T.path) + '): ' + esc(T.d), 'lvl');
  }
  function improve(s) {
    var f = fold(s), key = Object.keys(STATN).filter(function (k) { return fold(STATN[k]) === f || k === f; })[0];
    if (!key) { say('Quina? memòria, enginy, oïda, mirada o cortesia.', 'err'); return; }
    if (S.statPts < 1) { say('No tens punts d\'estadística.', 'err'); return; }
    if (S.st[key] >= 10) { say('Ja és al màxim.', 'err'); return; }
    S.st[key]++; S.statPts--; say(esc(STATN[key]) + ' puja a ' + S.st[key] + '.', 'gain');
  }

  /* ---------- parser ---------- */
  var DIRS = { n: 'n', nord: 'n', s: 's', sud: 's', e: 'e', est: 'e', o: 'o', oest: 'o', ponent: 'o', llevant: 'e', amunt: 'amunt', puja: 'amunt', avall: 'avall', baixa: 'avall', dins: 'dins', entra: 'dins', fora: 'fora', surt: 'fora' };
  function findNpc(q) {
    var here = present(); q = fold(q).replace(/^(amb|a|en|na|sa|el|la|es) /, '').replace(/^n'/, '');
    return here.filter(function (id) { return NPCS[id].al.some(function (a) { return fold(a) === q || fold(a).indexOf(q) === 0; }) || fold(NPCS[id].name).indexOf(q) >= 0; })[0];
  }
  function present() { return (ROOMS[S.room].npcs || []).filter(function (id) { return !(id === 'francina' || id === 'fornera') || !night(); }); }
  function findItem(q, list) { q = fold(q); return list.filter(function (id) { return ITEMS[id].al.some(function (a) { return q.indexOf(a) >= 0; }); })[0]; }

  function help() {
    say('<div class="sheet"><b>Comandaments</b><br>' + [
      ['mira (m)', 'descriu on ets'], ['n / s / e / o / amunt / avall / dins / fora', 'moure\'s (també «vés nord»)'], ['vés a &lt;lloc&gt;', 'camina fins a un lloc pel camí més curt'], ['examina &lt;cosa&gt; (x)', 'mirar un detall; la Mirada en revela més'],
      ['parla &lt;persona&gt;', 'conversar'], ['pregunta &lt;persona&gt; sobre &lt;tema&gt;', 'aprofundir'], ['dona &lt;objecte&gt; a &lt;persona&gt;', ''],
      ['inventari (i)', ''], ['fitxa', 'estadístiques'], ['talents · aprèn &lt;talent&gt;', 'branques de Prosa i Vers'], ['millora &lt;estadística&gt;', 'en pujar de nivell'],
      ['paraules', 'el teu quadern de vocabulari'], ['escriu &lt;gènere&gt;', 'glosa, rondalla, carta… '], ['copia', 'exercici de copista'], ['obres · llegeix &lt;núm&gt;', 'el que has escrit'],
      ['respon &lt;paraula&gt;', 'endevinalles'], ['compra &lt;cosa&gt; · menja coca', ''], ['dorm · espera', 'a ca vostra recuperes l\'Ànim; esperar passa una hora'], ['missions (diari)', ''], ['mapa', 'esquema de Ciutat'], ['hora', ''], ['desa · carrega · reinicia', '']
    ].map(function (r) { return '<b>' + r[0] + '</b> <span class="dim">' + r[1] + '</span>'; }).join('<br>') + '</div>', 'sys');
  }

  function cmd(raw) {
    var txt = String(raw || '').trim();
    if (!S) return;
    if (S.mode && S.mode.t === 'create') { create(txt); IO.update(); return; }
    if (!txt) return;
    if (S.mode && S.mode.t === 'write') { writeLine(txt); IO.update(); autosave(); return; }
    if (S.mode && S.mode.t === 'copy') { if (/^cancel/.test(fold(txt))) { S.mode = null; say('Deixes la còpia.', 'sys'); } else doCopy(txt); IO.update(); autosave(); return; }
    say('<span class="you">› ' + esc(txt) + '</span>', 'echo');
    var f = fold(txt), parts = f.split(' '), v = parts[0], rest = parts.slice(1).join(' ');
    if ((v === 'ves' || v === 'anar' || v === 'camina' || v === 'vas') && /^(a|al|cap|fins)$/.test(parts[1] || '') && parts.length > 2) { travel(parts.slice(1).join(' ')); IO.update(); autosave(); return; }
    if (v === 'ves' || v === 'anar' || v === 'vas' || v === 'camina') { v = parts[1] || ''; rest = ''; }
    if (DIRS[v] && !rest) move(DIRS[v]);
    else if (['mira', 'm', 'l', 'mirar', 'look'].indexOf(v) >= 0 && !rest) look();
    else if (['examina', 'x', 'ex', 'mira', 'examinar', 'observa', 'llegeix'].indexOf(v) >= 0 && rest && !(v === 'llegeix' && /^(obra )?\d+$/.test(rest))) examine(rest);
    else if (['parla', 'parlar', 'saluda', 'xerra'].indexOf(v) >= 0) { var id = findNpc(rest || ''); if (!rest) { var here = present(); id = here.length === 1 ? here[0] : null; } if (id) talk(id); else say('No hi ha ningú així aquí.', 'err'); }
    else if (v === 'pregunta' || v === 'demana') ask(rest);
    else if (v === 'dona' || v === 'dona-li' || v === 'dona li') giveTo(rest);
    else if (['inventari', 'i', 'inv'].indexOf(v) >= 0) say('Dus: ' + (S.inv.length ? S.inv.map(it).join(', ') : 'res') + '. Diners: ' + S.diners + '. Fulls de paper: ' + S.paper + '.', 'sys');
    else if (['fitxa', 'estat', 'stats', 'estadistiques', 'personatge'].indexOf(v) >= 0) sheet();
    else if (v === 'talents' || v === 'talent') talents();
    else if (v === 'apren' || v === 'aprendre') learnTalent(rest);
    else if (v === 'millora') improve(rest);
    else if (['paraules', 'vocabulari', 'quadern'].indexOf(v) >= 0) say('<div class="sheet"><b>Quadern de paraules</b> (' + Object.keys(S.words).length + '/' + Object.keys(WORDS).length + ')<br>' + (Object.keys(S.words).map(function (k) { return w(k) + ' — <span class="dim">' + esc(WORDS[k].d) + '</span>'; }).join('<br>') || 'Encara és buit. Escolta, examina i pregunta.') + '<br><span class="dim">Si fas servir aquestes paraules quan escrius, la qualitat puja.</span></div>', 'sys');
    else if (v === 'escriu' || v === 'escriure' || v === 'compon') startWrite(rest);
    else if (v === 'copia' || v === 'copiar') { if (S.room === 'santa_clara' && qs('q4') >= 1) { S.mode = { t: 'copy' }; say('Copia exactament (accents inclosos):<div class="tale">' + esc(COPY_TEXT) + '</div>', 'sys'); } else say('Aquí no tens res a copiar.', 'err'); }
    else if (v === 'obres' || v === 'escrits') say(S.works.length ? S.works.map(function (o, i) { return cmdl('llegeix ' + (i + 1), (i + 1) + '. ' + GENRES[o.g].label) + ' — ' + o.score + '/100 (' + grade(o.score) + '), ' + o.day + ' de desembre'; }).join('<br>') : 'Encara no has escrit res.', 'sys');
    else if (v === 'llegeix') { var o = S.works[parseInt(rest.replace(/\D/g, ''), 10) - 1]; if (o) say('<div class="' + (GENRES[o.g].kind === 'vers' ? 'verse' : 'tale') + '">' + esc(o.text).replace(/\n/g, '<br>') + '</div>', 'sys'); else say('No existeix aquesta obra.', 'err'); }
    else if (v === 'respon' || v === 'resposta') answer(rest);
    else if (v === 'compra') buy(rest);
    else if (v === 'menja') { if (has('coca')) { take('coca'); S.anim = Math.min(maxAnim(), S.anim + 4); say('Menges la coca. Ànim +4.', 'gain'); } else say('No tens res per menjar.', 'err'); }
    else if (v === 'espera' || v === 'esperar') { tick(60); say('Esperes una hora. Són les ' + clock() + ' (' + hora() + ').', 'sys'); }
    else if (v === 'dorm' || v === 'dormir' || v === 'descansa') sleep();
    else if (['missions', 'diari', 'quests', 'mision'].indexOf(v) >= 0) quests();
    else if (v === 'mapa') asciiMap();
    else if (v === 'hora' || v === 'temps') say('Són les ' + clock() + ' (' + hora() + '), ' + dateStr() + '.', 'sys');
    else if (v === 'ajuda' || v === '?' || v === 'help') help();
    else if (v === 'agafa') say('Aquí no hi ha res que puguis agafar. (Les coses importants te les donaran.)', 'err');
    else if (v === 'desa') { save(); say('Partida desada en aquest navegador.', 'sys'); }
    else if (v === 'carrega') { if (load()) { say('Partida carregada.', 'sys'); look(); } else say('No hi ha cap partida desada.', 'err'); }
    else if (v === 'reinicia') { clearSave(); newGame(); }
    else say('No t\'entenc. Escriu ' + cmdl('ajuda') + ' per veure els comandaments.', 'err');
    IO.update(); autosave();
  }
  function examine(q) {
    var R = ROOMS[S.room], f = fold(q).replace(/^(el|la|les|els|es|sa|ses|l') ?/, '');
    var nid = findNpc(f); if (nid) { say(esc(NPCS[nid].d), 'sys'); IO.portrait(NPCS[nid].por || null, NPCS[nid].name); return; }
    var iid = findItem(f, S.inv); if (iid) { say(esc(ITEMS[iid].d), 'sys'); return; }
    var key = Object.keys(R.det || {}).filter(function (k) { return fold(k) === f || f.indexOf(fold(k)) >= 0 || fold(k).indexOf(f) === 0; })[0];
    if (!key) { say('No hi veus res d\'especial.', 'err'); return; }
    var D = R.det[key];
    if (D.mir && S.st.mir < D.mir) { say('Ho mires, però no hi veus res que et cridi l\'atenció. <span class="dim">(Amb més Mirada potser hi descobriries qualque cosa: necessites ' + D.mir + '.)</span>', 'sys'); return; }
    say(esc(D.t), 'sys'); tick(2);
    var tag = S.room + ':' + key;
    if (!S.found[tag]) { S.found[tag] = 1; if (D.word) learn(D.word); if (D.xp) gainXP(D.xp); }
  }
  function ask(rest) {
    var m = rest.match(/^(.*?)\s*(sobre|de|per)\s+(.+)$/), who, topic;
    if (m) { who = m[1]; topic = m[3]; } else { topic = rest; who = ''; }
    var id = who ? findNpc(who) : (ROOMS[S.room].npcs || []).filter(function (x) { return TOPICS[x]; })[0];
    if (!id) { say('A qui? «pregunta &lt;persona&gt; sobre &lt;tema&gt;».', 'err'); return; }
    var T = TOPICS[id] || {}, k = Object.keys(T).filter(function (x) { return fold(topic).indexOf(fold(x)) >= 0 || fold(x).indexOf(fold(topic)) === 0; })[0];
    IO.portrait(NPCS[id].por || null, NPCS[id].name);
    if (!k) { say('<b class="np">' + esc(NPCS[id].name) + '</b>: «D\'això no en sé res.»', 'npc'); return; }
    say('<b class="np">' + esc(NPCS[id].name) + '</b>: ' + esc(T[k].t), 'npc'); tick(5);
    if (T[k].word) learn(T[k].word);
  }
  function giveTo(rest) {
    var m = rest.match(/^(.+?)\s+a\s+(.+)$/);
    if (!m) { say('«dona &lt;objecte&gt; a &lt;persona&gt;»', 'err'); return; }
    var iid = findItem(m[1], S.inv), id = findNpc(m[2]);
    if (!iid) { say('No dus això.', 'err'); return; }
    if (!id) { say('No hi ha ningú així aquí.', 'err'); return; }
    IO.portrait(NPCS[id].por || null, NPCS[id].name);
    if (iid === 'fardell' && id === 'francina') { take('fardell'); say('<b class="np">N\'Aina</b>: «Llana bona, sí senyor. Té, dos diners per tu, i digues a ta mare que la setmana que ve n\'hi vull més.» Et mira de cap a peus: «Tu que tens ulls tan curiosos... En Tomeu, es fuster, conta rondalles ses horabaixes.»', 'npc'); S.diners += 2; learn('paraire'); setQ('q1', 2); gainXP(50); return; }
    if (iid === 'carta' && id === 'joana') { take('carta'); say('<b class="np">Madò Joana</b> agafa la carta amb les dues mans, com si fos pa beneit. No la sap llegir, però te la fa llegir dues vegades en veu alta, i plora una mica. «Déu t\'ho pac. Ara te\'n diré una que no se pot escriure: sa de sa Sibil·la. Sa nit de Nadal, ves a La Seu.»', 'npc'); learn('sibilla'); setQ('q5', 2); gainXP(120); return; }
    say(esc(NPCS[id].name) + ' no ho vol.', 'err');
  }
  function answer(a) {
    if (S.room !== 'barri' || qs('qt') !== 1) { say('Ningú no t\'ha demanat res.', 'err'); return; }
    var f = fold(a);
    if (/(carta|lletra|escriptura|escrit|paper|llibre|full)/.test(f)) { say('<b class="np">En Guillem</b> arruga el nas. «Hm. Sí, sa lletra escrita. Qualcú t\'ho ha dit.» Però et dona una tauleta de cera vella: «Per practicar. No la perdis.»', 'npc'); give('tauleta'); setQ('qt', 2); gainXP(40); }
    else { say('<b class="np">En Guillem</b> riu: «No! Pensa-hi més.»', 'npc'); }
  }
  function buy(q) {
    var f = fold(q);
    if (/coca/.test(f)) { if (S.room !== 'mercat' || night()) { say('Aquí no ven ningú coques.', 'err'); return; } if (S.diners < 1) { say('No tens diners.', 'err'); return; } S.diners--; give('coca'); return; }
    if (/paper|full/.test(f)) { if (S.room !== 'llotja') { say('El paper es ven a La Llotja.', 'err'); return; } var p = S.st.cor >= 6 ? 1 : 2; if (S.diners < p) { say('No tens prou diners (' + p + ').', 'err'); return; } S.diners -= p; S.paper++; say('Compres un full de paper de Xàtiva per ' + p + ' diner' + (p > 1 ? 's' : '') + '.' + (p === 1 ? ' (En Sureda t\'ha fet bon preu per la teva cortesia.)' : ''), 'gain'); return; }
    say('Què vols comprar? (coca al mercat, paper a La Llotja)', 'err');
  }
  function sleep() {
    if (S.room !== 'ca_nostra') { say('Només pots dormir a ca vostra.', 'err'); return; }
    if (S.min >= 360 && S.min < 1080) say('Fas una becada a la cambra.', 'sys'); else { S.day++; say('Dorms fins a l\'alba.', 'sys'); }
    S.min = S.min >= 360 && S.min < 1080 ? S.min + 120 : 390; S.anim = maxAnim();
    say('Ànim recuperat (' + S.anim + '). Són les ' + clock() + ', ' + dateStr() + '.', 'gain');
  }
  function quests() {
    var act = Object.keys(QUESTS).filter(function (k) { return qs(k) > 0; });
    say('<div class="sheet"><b>Diari</b><br>' + (act.length ? act.map(function (k) { return (qs(k) === 2 ? '✓ ' : '• ') + '<b>' + esc(QUESTS[k].n) + '</b>' + (qs(k) === 1 ? ': ' + esc(QUESTS[k].s[1]) : ''); }).join('<br>') : 'Res encara. Parla amb ' + cmdl('parla mare', 'sa mare') + '.') + '</div>', 'sys');
  }

  /* ---------- creació ---------- */
  function create(txt) {
    var M = S.mode;
    if (M.step === 0) {
      var nm = txt.trim().replace(/[<>]/g, '').slice(0, 24);
      if (!nm) { say('Com et dius?', 'sys'); return; }
      S.name = nm.charAt(0).toUpperCase() + nm.slice(1); M.step = 1;
      say('<span class="you">› ' + esc(S.name) + '</span>', 'echo');
      say('Ets ' + cmdl('al·lot') + ' o ' + cmdl('al·lota') + '?', 'sys'); return;
    }
    if (M.step === 1) {
      var f = fold(txt);
      if (/lota|nina|noia|f$|^a$/.test(f)) S.gen = 'f'; else if (/lot|nin|noi|m$|^o$/.test(f)) S.gen = 'm'; else { say('Escriu «al·lot» o «al·lota».', 'sys'); return; }
      M.step = 2; say('<span class="you">› ' + esc(txt) + '</span>', 'echo');
      say('D\'on ve la teva família?<br>' + Object.keys(ORIG).map(function (k, i) { var O = ORIG[k]; return cmdl(String(i + 1), (i + 1) + '. ' + O.lab.replace('Fill/a', g('Fill', 'Filla'))) + ' <span class="dim">(' + Object.keys(O.st).map(function (s) { return '+' + O.st[s] + ' ' + STATN[s]; }).join(', ') + ')</span>'; }).join('<br>'), 'sys'); return;
    }
    if (M.step === 2) {
      var keys = Object.keys(ORIG), n = parseInt(txt, 10), k = keys[n - 1] || keys.filter(function (x) { return fold(txt).indexOf(x.slice(0, 5)) >= 0; })[0];
      if (!k) { say('Tria 1, 2 o 3.', 'sys'); return; }
      S.origin = k; for (var s in ORIG[k].st) S.st[s] += ORIG[k].st[s];
      S.mode = null;
      say('<div class="intro"><span class="cap">C</span>iutat de Mallorca, ' + dateStr().replace(' de MCCCCXCVIII', '') + ' de l\'any de la Nativitat de Nostre Senyor MCCCCXCVIII. Fa dos-cents seixanta-nou anys que el rei en Jaume entrà per la Porta Pintada; fa quinze que el rei Ferran donà privilegi a l\'Estudi General. Les campanes de La Seu marquen les hores i la vida.<br><br>Tens onze anys. Et dius <b>' + esc(S.name) + '</b> i ets ' + g('fill', 'filla') + ' de ' + ORIG[k].n + '. No saps de lletra, però tens orelles per a totes les veus de Ciutat. Aquest hivern començarà la teva història.</div>', 'intro');
      say('Escriu ' + cmdl('ajuda') + ' per veure els comandaments. Comença parlant amb ' + cmdl('parla mare', 'sa mare') + '. Pots clicar les paraules subratllades.', 'hint');
      look(); IO.update(); autosave();
    }
  }

  /* ---------- partida ---------- */
  function fresh() {
    return { v: 1, name: '', gen: 'm', origin: 'paraires', room: 'ca_nostra', st: { mem: 4, eng: 4, oid: 4, mir: 4, cor: 4 }, xp: 0, lvl: 1, talPts: 0, statPts: 0, talents: {}, branch: { prosa: false, vers: false }, anim: 10, inv: [], diners: 1, paper: 0, words: {}, q: {}, day: 21, min: 420, seen: {}, found: {}, works: [], mode: { t: 'create', step: 0 } };
  }
  function newGame() {
    S = fresh(); IO.portrait(null); IO.scene(null);
    say('<div class="title">Ciutat de Paraules</div><div class="sub">Pròleg · Ciutat de Mallorca, desembre de MCCCCXCVIII · prototip</div>', 'intro');
    say('Com et dius?', 'sys'); IO.update();
  }
  function autosave() { if (S && !(S.mode && S.mode.t === 'create')) save(); }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
  function load() { try { var d = localStorage.getItem(SAVE_KEY); if (!d) return false; var o = JSON.parse(d); if (!o || o.v !== 1) return false; S = o; if (S.mode && S.mode.t !== 'create') S.mode = null; return true; } catch (e) { return false; } }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  function init(io) {
    for (var k in io) IO[k] = io[k];
    if (load() && S.name) { say('<div class="title">Ciutat de Paraules</div><div class="sub">Benvingut/da de nou, ' + esc(S.name) + '.</div>', 'intro'); look(); IO.update(); }
    else newGame();
  }
  function view() {
    if (!S) return null;
    var R = ROOMS[S.room];
    return { rooms: Object.keys(ROOMS).map(function (id) { return [id, ROOMS[id].name, !!S.seen[id]]; }), S: S, roman: roman(S.lvl || 1), rid: S.room, room: R.name, exits: Object.keys(R.x).map(function (d) { return [d, DIRN[d], ROOMS[R.x[d]].name]; }), hora: hora(), clock: clock(), date: dateStr(), title: S.lvl ? title(S.lvl) : '', maxAnim: maxAnim(), next: S.lvl < 10 ? LV[S.lvl] : S.xp, prev: LV[S.lvl - 1] || 0, statn: STATN, mode: S.mode ? S.mode.t : null, quest: Object.keys(QUESTS).filter(function (k) { return qs(k) === 1; }).map(function (k) { return QUESTS[k].n; })[0] || null, words: WORDS };
  }
  return { init: init, cmd: cmd, view: view, newGame: newGame, _S: function () { return S; } };
})();
if (typeof module !== 'undefined') module.exports = MUD;
