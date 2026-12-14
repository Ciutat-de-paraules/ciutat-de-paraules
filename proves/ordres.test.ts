/* Intèrpret d'ordres: direccions, «vés a <lloc>», preguntes, donar, articles i sinònims. */
import { describe, expect, it } from 'vitest';
import { levenshtein, plega, romana } from '../src/motor/motor.ts';
import { contingut, partidaNova } from './suport/partida.ts';
import { Motor } from '../src/motor/motor.ts';
import { html } from '../src/ui/html.ts';

/** Text pla d'una resposta (sense etiquetes ni entitats). */
const pla = (r: { html: string; classe: string }[]) => r.filter((l) => l.classe !== 'echo')
  .map((l) => l.html.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))
  .join('\n');

/** Partida amb personatge creat, a ca nostra. */
function partida(llavor = 1) {
  const p = partidaNova(llavor);
  p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
  const sala = () => p.motor.estat()!.sala;
  const T = (clau: Parameters<typeof p.motor.textPla>[0], vars = {}) => p.motor.textPla(clau, vars);
  return { ...p, sala, T, diu: (o: string) => pla(p.ordre(o)) };
}

describe('funcions auxiliars', () => {
  it('plega treu majúscules, accents i puntuació', () => {
    expect(plega('  Vés a la SEU! ')).toBe('ves a la seu');
    expect(plega('Cancel·la')).toBe('cancella');
  });
  it('romana', () => {
    expect([1, 4, 9, 14, 40].map(romana)).toEqual(['I', 'IV', 'IX', 'XIV', 'XL']);
  });
  it('levenshtein', () => {
    expect(levenshtein('glosa', 'glossa')).toBe(1);
    expect(levenshtein('', 'abc')).toBe(3);
    expect(levenshtein('mira', 'mira')).toBe(0);
  });
});

describe('creació del personatge', () => {
  it('demana nom, gènere i origen, i després situa a ca nostra', () => {
    const p = partida();
    const S = p.motor.estat()!;
    expect(S.nom).toBe('Aina');
    expect(S.genere).toBe('f');
    expect(S.sala).toBe('ca_nostra');
    expect(S.mode).toBeNull();
  });
  it("elideix la preposició davant vocal: «filla d'hortolans»", () => {
    const p = partidaNova(1);
    p.ordre('Aina'); p.ordre('al·lota');
    const r = pla(p.ordre('3'));
    expect(r).toContain("filla d'hortolans.");
    expect(r).not.toContain('de hortolans');
  });
  it('la benvinguda en tornar concorda amb el gènere', () => {
    for (const [genere, forma] of [['al·lota', 'Benvinguda de nou'], ['al·lot', 'Benvingut de nou']]) {
      let desat: string | null = null;
      const magatzem = { llegeix: () => desat, escriu: (d: string) => { desat = d; }, esborra: () => { desat = null; } };
      const m = new Motor(contingut(), { magatzem });
      m.inicia(); m.ordre('Pau'); m.ordre(genere); m.ordre('1'); m.ordre('mira');
      const torna = new Motor(contingut(), { magatzem }).inicia();
      expect(pla(torna.map((l) => ({ html: html(l.f), classe: l.classe })))).toContain(forma);
    }
  });
  it('accepta «al·lot» com a masculí', () => {
    const p = partidaNova(1);
    p.ordre('Tòfol'); p.ordre('al·lot'); p.ordre('2');
    expect(p.motor.estat()!.genere).toBe('m');
  });
});

describe('direccions', () => {
  it('lletra, paraula sencera i sinònims', () => {
    const p = partida();
    p.ordre('s'); expect(p.sala()).toBe('farga');
    p.ordre('nord'); expect(p.sala()).toBe('ca_nostra');
    p.ordre('llevant'); expect(p.sala()).toBe('taller');
    p.ordre('ponent'); expect(p.sala()).toBe('ca_nostra');
  });
  it('una direcció sense sortida no mou', () => {
    const p = partida();
    p.ordre('o');
    expect(p.sala()).toBe('ca_nostra');
  });
});

describe('«vés a <lloc>»', () => {
  it('camina pel camí més curt fins al lloc', () => {
    const p = partida();
    const r = p.diu('vés a la seu');
    expect(p.sala()).toBe('seu');
    expect(r).toContain('Farga');
  });
  it('accepta el nom amb o sense preposició i article', () => {
    for (const o of ['vés a horts', 'vés fins a horts', 'camina cap a horts', 'anar a Horts']) {
      const p = partida();
      p.ordre(o);
      expect(p.sala(), o).toBe('horts');
    }
  });
  it('un lloc desconegut o el mateix lloc donen error', () => {
    const p = partida();
    expect(p.diu('vés a Barcelona')).toBe(p.T('lloc_desconegut'));
    expect(p.sala()).toBe('ca_nostra');
    expect(p.diu('vés a ca nostra')).toBe(p.T('ja_hi_ets'));
  });
});

describe('personatges', () => {
  it('parla amb articles i apòstrof', () => {
    for (const o of ['parla mare', 'parla amb sa mare', 'saluda la mare']) {
      const p = partida();
      const r = p.diu(o);
      expect(r, o).not.toBe(p.T('ningu_aixi'));
      expect(p.esdeveniments.some((e) => e.tipus === 'retrat' && e.valor === 'mare'), o).toBe(true);
    }
  });
  it('ningú així', () => {
    const p = partida();
    expect(p.diu('parla amb en Pere')).toBe(p.T('ningu_aixi'));
  });
  it('pregunta <persona> sobre <tema>', () => {
    const p = partida();
    p.ordre('vés a horts');
    for (const o of ['pregunta margalida sobre glosa', 'pregunta na margalida sobre la glosa', 'demana margalida per glosa']) {
      const r = p.diu(o);
      expect(r, o).toMatch(/^Na Margalida: /);
      expect(r, o).not.toContain('no en sé res');
    }
  });
  it('pregunta sense persona: la de la sala; tema desconegut', () => {
    const p = partida();
    p.ordre('vés a horts');
    expect(p.diu('pregunta sobre glosa')).toMatch(/^Na Margalida: /);
    expect(p.diu('pregunta margalida sobre bastions')).toContain('no en sé res');
  });
  it('dona <objecte> a <persona>', () => {
    const p = partida();
    expect(p.diu('dona fardell')).toBe(p.T('dona_us'));
    p.ordre('parla mare');
    expect(p.motor.estat()!.inventari).toContain('fardell');
    p.ordre('vés al mercat');
    expect(p.diu('dona pa a aina')).toBe(p.T('no_dus'));
    expect(p.diu('dona fardell a en pere')).toBe(p.T('ningu_aixi'));
    p.ordre('dona el fardell a na aina');
    expect(p.motor.estat()!.inventari).not.toContain('fardell');
  });
});

describe('altres ordres', () => {
  it('examina amb article i sense', () => {
    const p = partida();
    const a = p.diu('examina foc'), b = p.diu('examina el foc'), c = p.diu('x foc');
    expect(a).toContain('El foc crema baix');
    expect(a).toContain('moix');              // la primera vegada, paraula nova
    expect(b).toBe(a.split('\n')[0]);         // la segona, només el detall
    expect(c).toContain('El foc crema baix');
  });
  it('una ordre desconeguda', () => {
    const p = partida();
    expect(p.diu('xyz')).toContain('No t\'entenc');
  });
  it('accents i majúscules no importen', () => {
    const p = partida();
    p.ordre('VÉS A LA SEU');
    expect(p.sala()).toBe('seu');
  });
});

/* Formes naturals que el prototip no entén. Es conserva el comportament (F0-F1 el porta tal com és);
   són a la llista de propostes per a F2. Quan s'arreglin, aquestes proves passen a les de dalt. */
describe('limitacions heretades del prototip', () => {
  it.todo('«vés al sud» / «vés cap al nord»: direcció després del verb d\'anar');
  it.todo('«vés als horts»: «als» no és a lloc_preposicions');
  it.todo('«parla amb la mare»: només es treu un article del nom del personatge');
  it.todo('«dona-li» i «?» no arriben mai al verb (plega en treu el guionet i l\'interrogant)');
  it.todo('«vés a la real» porta al Camí de La Real, no al monestir');
});
