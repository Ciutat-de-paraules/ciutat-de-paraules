/* Escriptori (F4.2): corregir, rellegir, lliurar i deixar per a més tard; marge de cada vers; quadern de rimes; exportar. */
import { describe, expect, it } from 'vitest';
import type { Estat } from '../src/motor/estat.ts';
import { Motor } from '../src/motor/motor.ts';
import { type Linia, textPla } from '../src/motor/sortida.ts';
import { generadorAleatori } from './suport/aleatori.ts';
import { contingut, partidaNova } from './suport/partida.ts';

const C = contingut();
const text = (ll: Linia[]) => ll.map((l) => textPla(l.f)).join('\n');
const GLOSA = ['Quan sa lluna surt de nit', 'jo te cant una cançó,', "i si no t'agrada gens", "me'n torn dins es meu racó."];

function joc(canvis: Partial<Estat> = {}) {
  const p = partidaNova(7);
  for (const o of ['Aina', 'al·lota', '1']) p.motor.ordre(o);
  Object.assign(p.motor.estat()!, canvis);
  const S = () => p.motor.estat()!;
  return { ...p, S, M: () => S().mode as { linies: string[]; pendent?: string; corregeix?: number }, diu: (...oo: string[]) => text(oo.flatMap((o) => p.motor.ordre(o))) };
}
/** La mateixa partida, tornada a obrir. */
function reobre(S: Estat) {
  const dades = JSON.stringify(S);
  const m = new Motor(C, { aleatori: generadorAleatori(1), magatzem: { llegeix: () => dades, escriu: () => {}, esborra: () => {} } });
  return { m, inici: text(m.inicia()) };
}

describe('compondre amb ordres', () => {
  it('«corregeix 1» substitueix el primer vers i es continua on s\'era', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0], GLOSA[1]);
    expect(j.diu('corregeix 1')).toContain(GLOSA[0]);
    expect(j.motor.vista()!.escriptura!.vers).toBe(1);
    j.diu('Quan sa lluna surt de dia');
    expect(j.M().linies).toEqual(['Quan sa lluna surt de dia', GLOSA[1]]);
    expect(j.motor.vista()!.escriptura!.vers).toBe(3);
  });
  it('un vers coix en corregir també s\'explica, i «deixa\'l» el posa al seu lloc', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0], GLOSA[1], 'corregeix 1');
    expect(j.diu('Quan sa lluna surt')).toContain('Comptes les síl·labes amb els dits');
    j.diu("deixa'l");
    expect(j.M().linies).toEqual(['Quan sa lluna surt', GLOSA[1]]);
  });
  it('en prosa, «corregeix 2» refà la segona línia', () => {
    const j = joc();
    j.diu('escriu rondalla', 'Una vegada un rei.', 'Vivia tot sol.', 'corregeix 2', 'Vivia amb un drac.');
    expect(j.M().linies).toEqual(['Una vegada un rei.', 'Vivia amb un drac.']);
  });
  it('«corregeix» d\'una línia que no hi és ho diu', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0]);
    expect(j.diu('corregeix 3')).toContain('Quina línia?');
    expect(j.M().corregeix).toBeUndefined();
  });
  it('«relleg» mostra síl·labes i rima de cada vers', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0], GLOSA[1]);
    const r = j.diu('relleg');
    expect(r).toContain(`1. ${GLOSA[0]} (7/7 ✓ · rima –)`);
    expect(r).toContain(`2. ${GLOSA[1]} (7/7 ✓ · rima a)`);
  });
  it('no es pot lliurar una glosa a mitges', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0]);
    expect(j.diu('lliura')).toContain('hi falten versos (3)');
    expect(j.S().mode).not.toBeNull();
  });
  it('un vers que comença amb una d\'aquestes paraules és un vers', () => {
    const j = joc();
    j.diu('escriu glosa', 'Rimes noves duc de fora');
    expect(j.M().linies.length + (j.M().pendent ? 1 : 0)).toBe(1);
  });
  it('fora d\'una composició, ho diu', () => {
    for (const o of ['lliura', 'relleg', 'corregeix 2', 'esborra']) expect(joc().diu(o)).toContain('Ara no compons res');
  });
});

describe('esborranys', () => {
  it('deixar una obra a mitges la guarda, i es reprèn', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0], GLOSA[1]);
    expect(j.diu('cancel·la')).toContain("Deixes l'esborrany");
    expect(j.diu('escriu glosa')).toContain('esborrany començat');
    expect(j.M().linies).toEqual(GLOSA.slice(0, 2));
    j.diu(GLOSA[2], GLOSA[3]);
    expect(j.S().obres[0].text).toBe(GLOSA.join('\n'));
    expect(j.S().esborranys?.glosa).toBeUndefined();
  });
  it('«esborra» torna a començar', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0], 'esborra');
    expect(j.M().linies).toEqual([]);
    expect(j.diu('cancel·la')).toContain('Deixes la composició');
  });
  it('tancar el navegador a mitja composició no perd res', () => {
    const j = joc();
    j.diu('escriu glosa', GLOSA[0], GLOSA[1]);
    const { m, inici } = reobre(j.S());
    expect(inici).toContain(GLOSA[1]);
    m.ordre(GLOSA[2]); m.ordre(GLOSA[3]);
    expect(m.estat()!.obres).toHaveLength(1);
  });
  it('una partida desada d\'abans de la F4.2 es carrega i juga', () => {
    const j = joc();
    const vell = JSON.parse(JSON.stringify(j.S())) as Estat;
    vell.obres = [{ genere: 'glosa', text: 'x', qualitat: 60, dia: 21 }];
    vell.mode = { t: 'escriu', genere: 'inexistent', linies: [], cost: 3 };
    const { m } = reobre(vell);
    expect(m.estat()!.mode).toBeNull();
    expect(text(m.ordre('llegeix 1'))).toContain('x');
    expect(m.quadernRimes()).toEqual(expect.any(Array));
  });
});

describe('editor de diverses línies', () => {
  it('els versos es poden escriure en qualsevol ordre, i el marge en diu les síl·labes, l\'escansió i la rima', () => {
    const j = joc();
    j.diu('escriu glosa');
    j.motor.esborrany(['', GLOSA[1], '', 'a la font hi va un lleó']);
    const E = j.motor.escriptori()!;
    expect(E.pot).toBe(false);
    expect(E.versos.map((v) => v.lletra)).toEqual([null, 'a', null, 'a']);
    expect(E.versos[1]).toMatchObject({ ok: true, sillabes: 7, objectiu: 7, parella: 4, rima: 'consonant', glossa: null });
    expect(E.versos[1].escansio).toContain('can·çó');
    expect(E.versos[0]).toMatchObject({ buit: true, rima: null });
    // Qui passa al mode d'ordres continua pel primer vers en blanc.
    expect(j.motor.vista()!.escriptura!.vers).toBe(1);
  });
  it('la glossa del vers coix és del mestre de la missió', () => {
    const j = joc({ sala: 'horts', missions: { q3: 1 } });
    j.diu('escriu glosa');
    j.motor.esborrany(['Infant de Ciutat']);
    expect(textPla(j.motor.escriptori()!.versos[0].glossa!)).toMatch(/^Na Margalida: «Compta ses síl·labes/);
  });
  it('en el desafiament, diu la rima donada', () => {
    const j = joc({ sala: 'horts', missions: { qd1: 1 } });
    j.diu('escriu glosa');
    expect(j.motor.escriptori()!.versos.map((v) => v.obligada)).toEqual([null, 'esta', null, 'esta']);
  });
  it('les rimes de la cobla fan abab cdcd', () => {
    const j = joc({ talents: { tro1: 1 } });
    j.diu('escriu cobla');
    expect(j.motor.escriptori()!.versos.map((v) => v.lletra).join('')).toBe('ababcdcd');
  });
  it('lliurar des de l\'editor val igual que escriure vers a vers', () => {
    const a = joc(), b = joc();
    a.diu('escriu glosa', ...GLOSA);
    b.diu('escriu glosa'); b.motor.esborrany(GLOSA); b.diu('lliura');
    expect(b.S()).toEqual(a.S());
  });
  it('la prosa conserva els paràgrafs i diu què hi ha', () => {
    const j = joc();
    j.diu('escriu rondalla');
    j.motor.esborrany(['Això era i no era un gegant de Mallorca.', '', 'I conte contat, ja és acabat.']);
    const E = j.motor.escriptori()!;
    expect(E.criteris.map((c) => c.ok)).toEqual([true, true, true, true, false]);
    j.diu('lliura');
    expect(j.S().obres[0].text.split('\n')).toHaveLength(2);
  });
});

describe('quadern de rimes', () => {
  it('només té paraules que el jugador ha après o ha escrit', () => {
    const j = joc();
    expect(j.diu('rimes')).toContain('encara és en blanc');
    j.diu('escriu glosa', ...GLOSA);
    j.S().paraules.rondalla = 1;
    const mots = j.motor.quadernRimes().flatMap((r) => r.mots);
    expect(mots).toContain('cançó'); expect(mots).toContain('rondalla');
    const seus = (GLOSA.join(' ') + ' rondalla').toLowerCase();
    for (const m of mots) expect(seus).toContain(m);
  });
  it('«rimes <paraula>» separa consonants i assonants, també mentre es compon', () => {
    const j = joc();
    j.diu('escriu glosa', ...GLOSA, 'escriu glosa');
    const r = j.diu('rimes lleó');
    expect(r).toMatch(/Consonants: .*cançó.*racó/);
    expect(j.S().mode).not.toBeNull();
    expect(j.motor.rimesAmb('sol').assonants).toContain('racó');
  });
});

describe('exportar les obres', () => {
  it('fa un fitxer amb els textos, els eixos i la rúbrica', () => {
    let fitxer: [string, string] | null = null;
    const p = joc();
    p.diu('escriu glosa', ...GLOSA);
    const dades = JSON.stringify(p.S());
    const m = new Motor(C, { magatzem: { llegeix: () => dades, escriu: () => {}, esborra: () => {} }, exporta: (nom, t) => { fitxer = [nom, t]; } });
    m.inicia(); m.ordre('exporta');
    const [nom, t] = fitxer!;
    expect(nom).toBe('obres-Aina.txt');
    for (const x of [GLOSA.join('\n'), 'Mesura 100 · Rima 100 · Originalitat 100', '[ ] Sentit']) expect(t).toContain(x);
    expect(t).not.toMatch(/\*\*|\[\[|\{/);
  });
  it('sense obres, o si no es pot desar cap fitxer, ho diu', () => {
    const j = joc();
    expect(j.diu('exporta')).toContain('Encara no has escrit res');
    j.diu('escriu glosa', ...GLOSA);
    expect(j.diu('exporta')).toContain('no es poden treure');
  });
});
