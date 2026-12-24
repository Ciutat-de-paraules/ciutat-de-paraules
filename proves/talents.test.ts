/* Talents (F3b): una prova per a cada talent de contingut/capitol-0/talents.yaml (l'efecte hi és amb el talent
   i no hi és sense), l'arbre de talents, la fitxa d'un talent i els criteris de valoració nous. */
import { describe, expect, it } from 'vitest';
import type { Estat } from '../src/motor/estat.ts';
import { Motor } from '../src/motor/motor.ts';
import { textPla } from '../src/motor/sortida.ts';
import { analitzaVers, encaixa } from '../src/metrica/metrica.ts';
import { generadorAleatori } from './suport/aleatori.ts';
import { contingut, partidaNova } from './suport/partida.ts';

const C = contingut();

interface Opcions { talents?: string[]; sala?: string; nivell?: number; estad?: Partial<Record<string, number>>; paper?: number; lletra?: boolean; punts?: number }

/** Partida amb el personatge creat i l'estat preparat: branques obertes, Ànim de sobres i, si cal, lletra i eines. */
function joc(o: Opcions = {}) {
  const p = partidaNova(3);
  p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
  const S = p.motor.estat()!;
  S.branques = { prosa: true, vers: true };
  S.nivell = o.nivell ?? 10;
  S.anim = 40;
  S.puntsTalent = o.punts ?? 0;
  S.estad = { mem: 4, eng: 4, oid: 4, mir: 4, cor: 4, ...o.estad } as Record<string, number>;
  for (const k of o.talents ?? []) S.talents[k] = 1;
  if (o.sala) S.sala = o.sala;
  if (o.lletra ?? true) { S.missions.q4 = 2; S.inventari.push('ploma', 'tinter'); }
  S.paper = o.paper ?? 5;
  const m = p.motor;
  const diu = (...ordres: string[]) => ordres.map((x) => m.ordre(x).map((l) => textPla(l.f)).join('\n')).join('\n');
  /** Escriu una obra sencera (la prosa, amb «fi») i torna el que s'ha escrit al foli. */
  const escriu = (genere: string, linies: string[]) => {
    const r = [diu(`escriu ${genere}`)];
    for (const l of linies) r.push(diu(l));
    if (C.generes[genere].tipus === 'prosa') r.push(diu('fi'));
    return r.join('\n');
  };
  return { m, S, diu, escriu, obra: () => S.obres[S.obres.length - 1] };
}

/* ---------- textos de prova ---------- */

const RONDALLA = ['Això era i no era, hi havia un fuster de Ciutat de Mallorca que mai no tenia prou mans per a la feina.',
  'Una nit de Sant Joan un vell li vengué una botelleta plena de fameliars, uns dimonions vermells que cridaven feina o menjar.',
  'El fuster els manà fer portes, caixes i bigues, però no s\'aturaven mai i ja no sabia què manar-los.',
  'Llavors sa dona els donà un cabell arrissat perquè el posassin ben dret, i encara hi són. I conte contat, ja és acabat.'];
const GLOSA = ['Ja veig que tens bona oïda', 'i lligues bé sa cançó;', 'torna quan vulguis, infant,', 'que glosarem tu i jo.'];
/** Glosa amb rima assonant entre el 2n i el 4t vers (cançó / sol). */
const GLOSA_ASSONANT = ['Ja veig que tens bona oïda', 'i lligues bé sa cançó;', 'torna quan vulguis, infant,', 'que glosarem tot el sol.'];
const GOIG = ['Mare de Déu de la Seu,', 'guardau-nos de tot el mal,', 'que sou la llum de Ciutat', 'i sou la flor de Nadal.'];
const ESTRAMPS = ['el sol s\'amaga darrere Bellver', 'i els mariners s\'aixequen vora el moll', 'la fornera ja ha encès el forn de pa',
  'un vent de mestral baixa de la serra', 'i jo escolt les paraules de la gent', 'que passen per Ciutat com una font'];
/** Vuit versos que compten 8 síl·labes; la qualitat no importa (es prova el desbloqueig i la matèria). */
const PLANY = ['el seu fill és mort i és molt jove', 'i la ciutat sencera ho prova', 'damunt la pedra freda i bruta', 'i tota la nit ella plora',
  'fins que ve el sol i ve l\'aurora', 'el seu fill és mort i és molt jove', 'i la ciutat sencera ho prova', 'damunt la creu, i tota sola'];
const CARTA = ['Molt amat fill Pere, vostra mare està bé, gràcies a Déu, i us enyora cada dia que passa.',
  'Al moll tothom demana per la galera i per vosaltres, i jo prec a la Mare de Déu que torneu sa i salvo per Sant Joan.',
  'Déu vos guard, fill meu. Vostra mare.', 'Escrita a Ciutat de Mallorca, a XXI de desembre.'];
const CARTA_LLANA = ['Honrat paraire, N\'Aina, sastressa del mercat de Ciutat, vos prega que li dugueu més llana abans de Nadal,',
  'que la gent li demana roba d\'hivern i ja no en té gens. Vos pagarà com sempre, a bon preu i en diners comptants.',
  'Déu vos guard. Escrita a Ciutat de Mallorca, a XXII de desembre.'];
const CRONICA = ['En l\'any de la Nativitat de Nostre Senyor MCCCCXCVIII, a XXI de desembre, jo era a la plaça del mercat de Ciutat.',
  'Primer vaig veure arribar els pagesos amb les mules carregades de cols i de llenya, i la fornera cridava que les coques eren calentes.',
  'Després va passar un mercader de la Llotja amb capell vermell, i tothom li feia lloc.',
  'Llavors van tocar les campanes de La Seu, perquè era hora de Tèrcia.',
  'Aquell dia vaig sentir dir que una galera tornava de Nàpols, i a la fi la gent se n\'anà al moll a veure-la. Jo hi era i ho vaig veure tot.'];
const LLEGENDA = ['Diuen que fa molts d\'anys, en temps del rei, un pastor de Randa va trobar una imatge de la Mare de Déu dins una cova,',
  'i que cada vegada que la duien a l\'església del poble, l\'endemà tornava a ser dins la cova.',
  'Per això hi feren una capella, i encara avui la gent hi puja a pregar quan no plou.',
  'Es conta que qui hi puja amb el cor net en torna més content que no hi havia anat.'];
const VERSET = ['Demanaren a l\'amic on era el seu amat, i respòs que el duia dins el cor, on l\'amor no s\'acaba mai, i que per ell plorava de dia i de nit.'];

const informe = (genere: string, linies: string[], o: Opcions) => joc(o).escriu(genere, linies);

/* ---------- una prova per talent ---------- */

/** Aprendre el talent amb l'ordre (amb el rang anterior i un punt) i tornar l'estat. */
function apren(k: string) {
  const T = C.talents[k];
  const j = joc({ talents: T.requereix ? [T.requereix] : [], punts: 1, nivell: T.nivell });
  const r = j.diu(`aprèn ${k}`);
  return { ...j, r };
}
const estadisticaPuja = (k: string, st: string) => () => {
  const j = apren(k);
  expect(j.S.talents[k]).toBe(1);
  expect(j.S.estad[st]).toBe(5);
};
const desbloqueja = (k: string, genere: string, o: Opcions = {}) => () => {
  expect(joc(o).diu(`escriu ${genere}`)).toContain('Necessites el talent');
  const j = joc({ ...o, talents: [k] });
  expect(j.diu(`escriu ${genere}`)).toContain('Compons');
  expect(j.S.mode).toMatchObject({ t: 'escriu', genere });
};
const qualitat = (k: string, genere: string, linies: string[], factor = '1.15', o: Opcions = {}) => () => {
  expect(informe(genere, linies, { ...o, talents: [...(o.talents ?? []), k] })).toContain(`talents ×${factor}`);
  expect(informe(genere, linies, o)).not.toContain('talents ×');
};
/** Una obra lliure aprovada dona qualitat ÷ 10 de saber; amb el talent, multiplicat pel factor. */
const saberLliure = (k: string, genere: string, linies: string[], factor: number, o: Opcions = {}) => () => {
  for (const [talents, f] of [[o.talents ?? [], 1], [[...(o.talents ?? []), k], factor]] as const) {
    const j = joc({ ...o, talents: [...talents] });
    const abans = j.S.saber;
    j.escriu(genere, linies);
    expect(j.obra().qualitat).toBeGreaterThanOrEqual(55);
    expect(j.S.saber - abans, talents.join(',')).toBe(Math.round(j.obra().qualitat / 10 * f));
  }
};

const PROVES: Record<string, () => void> = {
  ron1: qualitat('ron1', 'rondalla', RONDALLA),
  ron2: estadisticaPuja('ron2', 'mem'),
  ron3: saberLliure('ron3', 'rondalla', RONDALLA, 1.5),
  ron4: () => {
    desbloqueja('ron4', 'llegenda')();
    const r = informe('llegenda', LLEGENDA, { talents: ['ron4'] });
    for (const c of ['Testimoni de la tradició', 'Lloc de l\'illa', 'Temps passat', 'Meravella o miracle']) expect(r).toContain(`✓ ${c}`);
    expect(r).toContain('Memòria ×');
  },
  ron5: () => {
    // Sense el talent, «conta» no fa res.
    expect(joc({ sala: 'taller' }).diu('conta 1')).toContain('Encara no tens cap talent');
    const j = joc({ sala: 'taller', talents: ['ron5'] });
    j.S.obres.push({ genere: 'rondalla', text: RONDALLA.join(' '), qualitat: 90, dia: j.S.dia },
      { genere: 'rondalla', text: 'Això era i no era.', qualitat: 60, dia: j.S.dia },
      { genere: 'glosa', text: GLOSA.join('\n'), qualitat: 95, dia: j.S.dia });
    // Només les rondalles i llegendes de grau Bo o més; l'acció hi és, amb la persona que escolta.
    expect(j.m.accions().map((a) => a.ordre)).toEqual(expect.arrayContaining(['conta 1 a tomeu']));
    expect(j.m.accions().map((a) => a.ordre)).not.toContain('conta 2 a tomeu');
    expect(j.diu('conta 2')).toContain('no es pot contar');
    expect(j.diu('conta 3')).toContain('no es pot contar');
    const abans = j.S.saber;
    expect(j.diu('conta 1')).toContain('t\'escolta fins al final');
    expect(j.S.saber - abans).toBe(18);
    expect(j.diu('conta 1 a tomeu')).toContain('ja te n\'ha escoltada una avui');
    j.S.dia++; j.S.jornada!++;
    expect(j.diu('conta 1 a tomeu')).toContain('ja la coneix');
    expect(j.m.accions().some((a) => a.ordre.startsWith('conta'))).toBe(false);
    // Amb «Veu del poble» (ron3), també compta el multiplicador de saber de les rondalles.
    const k = joc({ sala: 'taller', talents: ['ron3', 'ron5'] });
    k.S.obres.push({ genere: 'rondalla', text: 'x', qualitat: 90, dia: k.S.dia });
    const a2 = k.S.saber; k.diu('conta 1'); expect(k.S.saber - a2).toBe(27);
  },
  lul1: desbloqueja('lul1', 'exemple'),
  lul2: estadisticaPuja('lul2', 'eng'),
  lul3: () => {
    // «Tota la prosa»: també els gèneres nous, i cap gènere de vers.
    qualitat('lul3', 'cronica', CRONICA, '1.15', { talents: ['can3'] })();
    expect(informe('llegenda', LLEGENDA, { talents: ['ron4', 'lul3'] })).toContain('talents ×1.15');
    expect(informe('glosa', GLOSA, { talents: ['lul3'] })).not.toContain('talents ×');
  },
  lul4: () => {
    desbloqueja('lul4', 'verset')();
    const r = informe('verset', VERSET, { talents: ['lul4'] });
    for (const c of ['L\'amic i l\'amat', 'Pregunta i resposta', 'Matèria', 'Brevetat']) expect(r).toContain(`✓ ${c}`);
    // Massa llarg: la brevetat falla, però no és «massa curt».
    const llarg = informe('verset', [...VERSET, ...VERSET, ...VERSET], { talents: ['lul4'] });
    expect(llarg).toContain('✗ Brevetat');
    expect(llarg).not.toContain(joc().m.textPla('massa_curta'));
  },
  lul5: () => {
    const o = { estad: { eng: 9, mem: 4 } };
    expect(informe('rondalla', RONDALLA, o)).toContain('Memòria ×0.96');
    expect(informe('rondalla', RONDALLA, { ...o, talents: ['lul5'] })).toContain('Enginy ×1.16');
    // Si l'Enginy no és més alt, no canvia res; i al vers no hi compta.
    expect(informe('rondalla', RONDALLA, { estad: { eng: 4, mem: 6 }, talents: ['lul5'] })).toContain('Memòria ×1.04');
    expect(informe('glosa', GLOSA, { ...o, talents: ['lul5'] })).toContain('Oïda ×');
  },
  can1: qualitat('can1', 'carta', CARTA),
  can2: estadisticaPuja('can2', 'cor'),
  can3: () => {
    desbloqueja('can3', 'cronica')();
    const r = informe('cronica', CRONICA, { talents: ['can3'] });
    for (const c of ['Datació', 'Lloc', 'Fets en ordre (dos connectors de temps)', 'Persones', 'Testimoni', 'Llargària (106/80 paraules)']) expect(r).toContain(`✓ ${c}`);
    expect(r).toContain('Mirada ×');
    // Un sol connector de temps no basta.
    const un = CRONICA.map((l) => l.replace(/^Primer /, '').replace(/^Després /, 'I ').replace(/^Llavors /, 'I ').replace(/^Aquell dia /, 'I ').replace('a la fi ', ''));
    expect(informe('cronica', un, { talents: ['can3'] })).toContain('✗ Fets en ordre');
  },
  can4: () => {
    // Sense el talent, N'Aina no demana res.
    const sense = joc({ sala: 'mercat' }); sense.S.missions.q1 = 2;
    sense.diu('parla aina');
    expect(sense.S.missions.qe1).toBeUndefined();
    const j = joc({ sala: 'mercat', talents: ['can4'], paper: 0 }); j.S.missions.q1 = 2;
    expect(j.diu('parla aina')).toContain('Missió nova: Una carta per a la llana');
    expect(j.S.missions.qe1).toBe(1);
    // Sense paper: el posa el client, i no se'n gasta.
    const r = j.escriu('carta', CARTA_LLANA);
    expect(r).toContain('El paper el posa qui t\'ho encarrega');
    expect(r).toContain('Missió completada: Una carta per a la llana');
    expect(j.S.paper).toBe(0);
    expect(j.S.diners).toBe(1 + 2);
    // Fora del mercat, la mateixa carta no és l'encàrrec i sí que demana paper.
    const k = joc({ sala: 'farga', talents: ['can4'], paper: 0 }); k.S.missions.qe1 = 1;
    expect(k.diu('escriu carta')).toContain('No tens paper');
  },
  can5: () => {
    // El doble de saber a la crònica...
    saberLliure('can5', 'cronica', CRONICA, 2, { talents: ['can3'] })();
    // ... i, en acabar el capítol, es llegeix la millor crònica (Bo o més).
    const final = (talents: string[]) => {
      const j = joc({ sala: 'seu', talents });
      j.S.missions.q6 = 1; j.S.minut = 1290;
      j.S.obres.push({ genere: 'cronica', text: 'Primera crònica, fluixa.', qualitat: 60, dia: 21 },
        { genere: 'cronica', text: 'La millor crònica de Ciutat.', qualitat: 92, dia: 22 });
      return j.diu('entra');
    };
    const amb = final(['can5']);
    expect(amb).toContain('FI DEL PRÒLEG');
    expect(amb).toContain('Al llibre del capítol hi queda una crònica de la teva mà:');
    expect(amb).toContain('La millor crònica de Ciutat.');
    expect(amb).not.toContain('Primera crònica');
    expect(final([])).not.toContain('Al llibre del capítol');
  },
  glo1: () => {
    expect(informe('glosa', GLOSA_ASSONANT, {})).toContain('≈ rima v.2–v.4: assonant');
    expect(informe('glosa', GLOSA_ASSONANT, { talents: ['glo1'] })).toContain('✓ rima v.2–v.4: consonant');
  },
  glo2: estadisticaPuja('glo2', 'oid'),
  glo3: saberLliure('glo3', 'glosa', GLOSA, 1.5),
  glo4: () => {
    const sense = joc({ sala: 'horts' }); sense.S.missions.q3 = 2;
    sense.diu('parla margalida');
    expect(sense.S.missions.qd1).toBeUndefined();
    const j = joc({ sala: 'horts', talents: ['glo4'] }); j.S.missions.q3 = 2;
    expect(j.diu('parla margalida')).toContain('ara respon-me sa resta.');
    expect(j.S.missions.qd1).toBe(1);
    // Una glosa bona però que no agafa la rima: no guanya.
    const r1 = j.escriu('glosa', GLOSA);
    expect(r1).toContain('havien de rimar amb «-esta»');
    expect(j.S.missions.qd1).toBe(1);
    // Un vers coix deixat: tampoc.
    j.diu('escriu glosa', 'Som un infant de Ciutat', 'que ja té sa rima molt llesta', 'deixa\'l', 'i tu, Margalida, saps', 'que avui ja és dia de festa.');
    expect(j.S.missions.qd1).toBe(1);
    expect(j.S.obres[j.S.obres.length - 1].genere).toBe('glosa');
    // Agafant la rima (llesta, festa amb resta) i sense deixar cap vers: guanya.
    const r3 = j.escriu('glosa', ['Som un infant de Ciutat', 'que ja té sa rima llesta;', 'i tu, Margalida, saps', 'que avui ja és dia de festa.']);
    expect(r3).toContain('rimen amb «-esta», la rima que t\'han donada');
    expect(r3).toContain('Missió completada: El desafiament de Na Margalida');
    expect(j.S.missions.qd1).toBe(2);
  },
  glo5: () => {
    saberLliure('glo5', 'glosa', GLOSA, 2)();
    const j = joc({ talents: ['glo5'] });
    const anim = j.S.anim;
    j.escriu('glosa', GLOSA);
    expect(j.S.anim).toBe(anim);
    // El cost zero és només de la glosa.
    const k = joc({ talents: ['glo5'] });
    k.escriu('rondalla', RONDALLA);
    expect(k.S.anim).toBe(40 - 3);
  },
  tro1: desbloqueja('tro1', 'cobla'),
  tro2: estadisticaPuja('tro2', 'mir'),
  tro3: () => {
    qualitat('tro3', 'estramps', ESTRAMPS, '1.15', { talents: ['tro4'] })();
    expect(informe('rondalla', RONDALLA, { talents: ['tro3'] })).not.toContain('talents ×');
  },
  tro4: () => {
    desbloqueja('tro4', 'estramps')();
    for (const v of ESTRAMPS) expect(encaixa(analitzaVers(v), 10), v).toBe(true);
    expect(informe('estramps', ESTRAMPS, { talents: ['tro4'] })).toContain('✓ Cap vers no rima amb el següent');
    // Dos versos seguits que rimen (moll / moll) es descompten.
    const rimats = [...ESTRAMPS]; rimats[2] = 'i els mariners s\'aixequen vora el moll';
    const r = informe('estramps', rimats, { talents: ['tro4'] });
    expect(r).toContain('✗ v.2–v.3: rimen, i aquí no han de rimar');
    expect(r).not.toContain('Cap vers no rima');
  },
  tro5: () => {
    const o = { estad: { mir: 9, oid: 4 } };
    expect(informe('glosa', GLOSA, o)).toContain('Oïda ×0.96');
    expect(informe('glosa', GLOSA, { ...o, talents: ['tro5'] })).toContain('Mirada ×1.16');
    expect(informe('rondalla', RONDALLA, { ...o, talents: ['tro5'] })).toContain('Memòria ×');
  },
  dev1: desbloqueja('dev1', 'goig'),
  dev2: () => {
    const j = joc({ talents: ['dev2'] });
    j.escriu('glosa', GLOSA);
    expect(j.S.anim).toBe(40 - 2);
    const k = joc({ talents: ['dev2'] });
    k.escriu('rondalla', RONDALLA);
    expect(k.S.anim).toBe(40 - 3);
  },
  dev3: saberLliure('dev3', 'goig', GOIG, 2, { talents: ['dev1'] }),
  dev4: () => {
    desbloqueja('dev4', 'plany')();
    for (const v of PLANY) expect(encaixa(analitzaVers(v), 8), v).toBe(true);
    const r = informe('plany', PLANY, { talents: ['dev4'] });
    expect(r).toContain('✓ Matèria de dol');
    expect(r).toContain('rima v.1–v.2');
    // És escrit: sense lletra, no.
    expect(joc({ talents: ['dev4'], lletra: false }).diu('escriu plany')).toContain('Encara no saps de lletra');
  },
  dev5: () => {
    // Sense «Goigs cantats», el goig demana lletra; amb el talent, es canta: ni lletra, ni eines, ni paper.
    expect(joc({ talents: ['dev1'], lletra: false, paper: 0 }).diu('escriu goig')).toContain('Encara no saps de lletra');
    const j = joc({ talents: ['dev1', 'dev4', 'dev5'], lletra: false, paper: 0 });
    expect(j.m.accions().map((a) => a.ordre)).toEqual(expect.arrayContaining(['escriu goig', 'escriu plany']));
    j.escriu('goig', GOIG);
    expect(j.obra().genere).toBe('goig');
    expect(j.S.paper).toBe(0);
    // Els altres gèneres escrits continuen demanant lletra.
    expect(j.diu('escriu carta')).toContain('Encara no saps de lletra');
  }
};

describe('cada talent fa el que diu', () => {
  it('hi ha una prova per a cada talent del contingut', () => expect(Object.keys(PROVES).sort()).toEqual(Object.keys(C.talents).sort()));
  for (const [k, prova] of Object.entries(PROVES)) it(`${k} · ${C.talents[k]?.nom}`, prova);
});

describe('rangs i requisits', () => {
  it('cinc rangs per camí: I–III a nivell II–IV, IV a nivell V, V a nivell VII', () => {
    const per = new Map<string, string[]>();
    for (const T of Object.values(C.talents)) per.set(T.cami, [...(per.get(T.cami) ?? []), T.id]);
    expect(per.size).toBe(6);
    for (const ks of per.values()) {
      expect(ks).toHaveLength(5);
      expect(ks.map((k) => C.talents[k].nivell)).toEqual([2, 3, 4, 5, 7]);
      ks.forEach((k, i) => expect(C.talents[k].requereix).toBe(i ? ks[i - 1] : undefined));
    }
  });
  it('el rang IV demana nivell V i el rang III; el V, nivell VII', () => {
    const j = joc({ nivell: 4, punts: 2, talents: ['ron1', 'ron2'] });
    expect(j.diu('aprèn ron4')).toContain('Necessites nivell 5');
    j.S.nivell = 5;
    expect(j.diu('aprèn ron4')).toContain('Primer necessites «Veu del poble»');
    j.S.talents.ron3 = 1;
    expect(j.diu('aprèn es conta que')).toContain('Aprens Es conta que');
    expect(j.diu('aprèn ron5')).toContain('Necessites nivell 7');
  });
  it('el rang IV de cada camí obre contingut: un gènere o una missió', () => {
    for (const k of ['ron4', 'lul4', 'can4', 'glo4', 'tro4', 'dev4']) {
      const gen = C.talents[k].efectes.desbloqueja;
      const missio = Object.values(C.pnj).some((P) => (P.dialeg ?? []).some((r) => 'si' in r && JSON.stringify(r.si ?? null).includes(`"talent":"${k}"`)));
      expect(!!gen || missio, k).toBe(true);
    }
  });
});

describe('arbre de talents', () => {
  it('«talents» escriu una línia per camí, amb els rangs en xifres romanes', () => {
    const j = joc({ talents: ['ron1', 'ron2'], nivell: 4, punts: 1 });
    const r = j.diu('talents');
    expect(r).toContain('Rondaller: ● I Això era i no era · ● II Vetlada vora el foc · ○ III Veu del poble · · IV · · V');
    expect(r).toContain('Cancelleria: ○ I Lletra clara · · II · · III · · IV · · V');
  });
  it('«talents <nom>» escriu la fitxa d\'un talent, amb la norma del gènere que obre', () => {
    const j = joc({ talents: ['ron1', 'ron2', 'ron3'], nivell: 5, punts: 1 });
    const r = j.diu('talents es conta que');
    expect(r).toContain('Es conta que · Rondaller, rang IV (PROSA)');
    expect(r).toContain('Cal: nivell V i «Veu del poble».');
    expect(r).toContain('Norma (llegenda):');
    expect(r).toContain('Aprèn-lo');
    expect(j.diu('talents ron5')).toContain('Encara no: cal «Es conta que»');
    expect(j.diu('talents res de res')).toContain('No conec aquest talent');
  });
  it('en mode assistit, «talents» obre l\'arbre (si la interfície en té)', () => {
    let obert = 0;
    const m = new Motor(C, { aleatori: generadorAleatori(1), obreTalents: () => { obert++; } });
    m.inicia(); m.ordre('Aina'); m.ordre('al·lota'); m.ordre('1');
    m.ordre('talents');
    expect(obert).toBe(1);
    m.ordre('talents ron1');
    expect(obert).toBe(1);
  });
  it('l\'arbre per a la interfície: branques, camins, cinc rangs i l\'estat de cada talent', () => {
    const j = joc({ talents: ['glo1'], nivell: 3, punts: 1 });
    j.S.branques = { prosa: false, vers: true };
    const abans = JSON.stringify(j.S);
    const A = j.m.arbreTalents()!;
    // Demanar l'arbre no canvia l'estat.
    expect(JSON.stringify(j.S)).toBe(abans);
    expect(A.punts).toBe(1);
    expect(A.branques.map((b) => [b.id, b.oberta, b.camins.length])).toEqual([['prosa', false, 3], ['vers', true, 3]]);
    const glosador = A.branques[1].camins.find((c) => c.nom === 'Glosador')!;
    expect(glosador.talents.map((t) => [t.id, t.rang, t.estat])).toEqual([
      ['glo1', 'I', 'apres'], ['glo2', 'II', 'disponible'], ['glo3', 'III', 'bloquejat'], ['glo4', 'IV', 'bloquejat'], ['glo5', 'V', 'bloquejat']]);
    expect(glosador.talents[2].motiu).toBe('cal «Resposta prompta»');
    expect(A.branques[0].camins[0].talents[0].motiu).toContain('la branca és tancada');
    // La fitxa de l'arbre no porta l'enllaç «aprèn»: el botó el posa la interfície.
    expect(textPla(glosador.talents[1].fitxa)).toContain('El pots aprendre');
  });
});

describe('partides desades', () => {
  it('una partida desada d\'abans de la F3b (sense «contades») es carrega i es pot contar', () => {
    const j = joc({ sala: 'taller', talents: ['ron5'] });
    j.S.obres.push({ genere: 'rondalla', text: 'x', qualitat: 90, dia: j.S.dia });
    const vell: Partial<Estat> = JSON.parse(JSON.stringify(j.S));
    delete vell.contades;
    const dades = JSON.stringify(vell);
    const m = new Motor(C, { aleatori: generadorAleatori(1), magatzem: { llegeix: () => dades, escriu: () => {}, esborra: () => {} } });
    m.inicia();
    expect(m.ordre('conta 1').map((l) => textPla(l.f)).join('\n')).toContain('t\'escolta');
    expect(m.estat()!.contades).toEqual({ llorenc: j.S.dia, 'llorenc:1': 1 });
  });
});
