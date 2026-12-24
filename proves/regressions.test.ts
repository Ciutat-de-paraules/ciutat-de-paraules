/* Regressions de la F4.1: un cas (o més) per a cada error E1–E16 del pla. E4 es va resoldre a la F4.2 (vegeu també proves/originalitat.test.ts); E15 (desplaçament
   del foli) és de la interfície i es comprova amb les captures. */
import { describe, expect, it } from 'vitest';
import { validaReferencies } from '../src/contingut/validar.ts';
import type { Estat } from '../src/motor/estat.ts';
import { Motor } from '../src/motor/motor.ts';
import { textPla, type Linia } from '../src/motor/sortida.ts';
import { enllacos } from './suport/clics.ts';
import { contingut, partidaNova } from './suport/partida.ts';

const text = (ll: Linia[]) => ll.filter((l) => l.classe !== 'echo').map((l) => textPla(l.f)).join('\n');
const COPIA = 'En tristícia e en llanguiment estava un home en estranya terra.';
const GLOSA = ['Jo no sé glosar com tu', 'però tenc ganes de riure,', "i si tu m'ensenyes bé", 'faré gloses per a viure.'];
const CARTA = ['Molt amat fill Pere, vostra mare està bé, gràcies a Déu, i us enyora cada dia que passa.',
  'Al moll tothom demana per la galera i per vosaltres, i jo prec a la Mare de Déu que torneu sa i salvo per Sant Joan.',
  'Déu vos guard, fill meu. Vostra mare.', 'Escrita a Ciutat de Mallorca, a XXI de desembre.', 'fi'];

/** Partida amb el personatge fet i l'estat retocat per anar de dret al cas. */
function partida(canvis: Partial<Estat> = {}) {
  const p = partidaNova(7);
  for (const o of ['Aina', 'al·lota', '1']) p.motor.ordre(o);
  Object.assign(p.motor.estat()!, canvis);
  const S = () => p.motor.estat()!;
  return { ...p, S, diu: (o: string) => text(p.motor.ordre(o)), fes: (...oo: string[]) => oo.map((o) => p.motor.ordre(o)).flat(), T: p.motor.textPla.bind(p.motor) };
}

describe('E1 · la còpia no es pot repetir sense límit', () => {
  const alConvent = () => {
    const p = partida({ sala: 'santa_clara', missions: { q4: 1 } });
    p.fes('copia', COPIA);
    expect(p.S().missions.q4).toBe(2);
    return p;
  };
  it('la segona còpia dona un full i cap saber, ploma ni tinter', () => {
    const p = alConvent(), { saber, paper, inventari } = structuredClone(p.S());
    p.fes('copia', COPIA);
    expect([p.S().saber, p.S().paper, p.S().inventari]).toEqual([saber, paper + 1, inventari]);
  });
  it('només una al dia: ni ordre ni botó fins l\'endemà', () => {
    const p = alConvent();
    p.fes('copia', COPIA);
    expect(p.motor.accions().map((a) => a.ordre)).not.toContain('copia');
    p.fes('copia');
    expect(p.S().mode).toBeNull();
    p.S().minut = 1200; p.S().sala = 'ca_nostra'; p.fes('dorm'); p.S().sala = 'santa_clara';
    expect(p.motor.accions().map((a) => a.ordre)).toContain('copia');
  });
});

describe('E2 · una sola carta per a Madò Joana', () => {
  const alMoll = () => partida({ sala: 'port', missions: { q4: 2, q5: 1 }, inventari: ['ploma', 'tinter'], paper: 5, anim: 100 });
  it('amb la carta feta, una segona carta no en dona cap altra', () => {
    const p = alMoll();
    p.fes('escriu carta', ...CARTA, 'escriu carta', ...CARTA);
    expect(p.S().inventari.filter((i) => i === 'carta')).toHaveLength(1);
  });
  it('lliurar una carta de més (partides desades) no torna a completar la missió', () => {
    const p = alMoll();
    p.S().missions.q5 = 2; p.S().inventari.push('carta');
    const saber = p.S().saber, r = p.diu('dona carta a joana');
    expect(p.S().saber).toBe(saber);
    expect(r).not.toContain('Missió completada');
    expect(p.motor.accions().map((a) => a.ordre)).not.toContain('dona carta a joana');
  });
});

describe('E3 · un vers sense paraules de debò no aprova', () => {
  for (const [nom, vers] of [['una síl·laba repetida', 'la la la la la la la'], ['un mot repetit', 'pa pa pa pa pa pa pa']]) {
    it(nom, () => {
      const p = partida({ sala: 'horts', missions: { q3: 1 } });
      p.fes('escriu glosa', vers, vers, vers, vers);
      expect(p.S().missions.q3).toBe(1);
      expect(p.S().obres[0].qualitat).toBeLessThan(55);
    });
  }
  it('una glosa de debò, sí', () => {
    const p = partida({ sala: 'horts', missions: { q3: 1 } });
    p.fes('escriu glosa', ...GLOSA);
    expect(p.S().missions.q3).toBe(2);
  });
});

describe('E4 · originalitat', () => {
  it('copiar la rondalla d\'en Tomeu paraula per paraula no completa q2 ni dona saber', () => {
    const p = partida({ sala: 'taller' });
    const conte = p.motor.ordre('parla tomeu').map((l) => textPla(l.f)).join('\n').match(/Això era i no era[\s\S]*ja és acabat\./)![0];
    expect(conte.length).toBeGreaterThan(400);
    const saber = p.S().saber;
    const r = p.diu('escriu rondalla') + text(p.fes(conte, 'fi'));
    expect(p.S().obres[0].qualitat).toBeLessThan(40);
    expect(p.S().missions.q2).toBe(1);
    expect(p.S().saber).toBe(saber);
    expect(r).toContain('que ja ha dit En Tomeu');
    expect(r).toContain('Una rondalla no se copia: se torna a contar');
  });
});

describe('E5 · la mateixa obra no torna a donar saber', () => {
  it('repetir una glosa lliure', () => {
    const p = partida({ anim: 100 });
    p.fes('escriu glosa', ...GLOSA);
    const saber = p.S().saber;
    expect(saber).toBeGreaterThan(0);
    p.fes('escriu glosa', ...GLOSA.map((v) => v.toUpperCase()));
    expect(p.S().saber).toBe(saber);
    expect(p.S().obres).toHaveLength(1);
  });
  it('repetir un intent fallat d\'una missió', () => {
    const p = partida({ anim: 100, sala: 'horts', missions: { q3: 1 } });
    const dolenta = ['escriu glosa', 'res', "deixa'l", 'mar', "deixa'l", 'sol', "deixa'l", 'cel', "deixa'l"];
    p.fes(...dolenta);
    const saber = p.S().saber;
    p.fes(...dolenta);
    expect(p.S().saber).toBe(saber);
  });
});

describe('E6 · direccions després del verb', () => {
  for (const o of ['vés al sud', 'vés cap a sud', 'vés cap al sud', 'cap a sud', 'ves sud']) {
    it(`«${o}»`, () => { const p = partida(); p.fes(o); expect(p.S().sala).toBe('farga'); });
  }
  it('«vés als horts» va al lloc', () => { const p = partida(); p.fes('vés als horts'); expect(p.S().sala).toBe('horts'); });
});

describe('E7 · articles', () => {
  it('«examina sastressa» no perd la primera síl·laba', () => {
    const p = partida({ sala: 'mercat' });
    expect(p.diu('examina sastressa')).toContain('La sastressa del mercat');
    expect(p.diu('examina sa sastressa')).toContain('La sastressa del mercat');
  });
  it("«examina l'obrador» i «examina l’obrador»", () => {
    const p = partida(), r = p.T('res_especial');
    expect(p.diu("examina l'obrador")).not.toContain(r);
    expect(p.diu('examina l’obrador')).not.toContain(r);
  });
});

describe('E8 · «parla» amb més d\'una persona', () => {
  for (const o of ['parla', 'parla amb']) {
    it(`«${o}» demana amb qui i ofereix els noms`, () => {
      const p = partida({ sala: 'mercat' }), ll = p.motor.ordre(o);
      expect(text(ll)).not.toBe(p.T('ningu_aixi'));
      expect(enllacos(ll)).toEqual(['parla aina', 'parla fornera']);
    });
  }
  it('amb una sola persona, hi parla', () => {
    expect(partida().diu('parla amb')).toMatch(/^Sa mare: /);
  });
});

describe('E9 · qui no hi és no contesta', () => {
  it('de nit, al mercat, no respon ningú', () => {
    const p = partida({ sala: 'mercat', minut: 1300 });
    expect(p.diu('pregunta sobre paper')).toBe(p.T('pregunta_a_qui'));
  });
});

describe('E10 i E11 · el calendari', () => {
  it('dormir passada mitjanit no es menja un dia', () => {
    const p = partida({ dia: 22, minut: 45 });
    p.fes('dorm');
    expect([p.S().dia, p.S().minut]).toEqual([22, 390]);
  });
  it('dormir abans de mitjanit fa l\'endemà', () => {
    const p = partida({ dia: 21, minut: 1300 });
    p.fes('dorm');
    expect(p.S().dia).toBe(22);
  });
  it('el dia no passa del 23 fins que comença la nit de Nadal', () => {
    const p = partida();
    for (let i = 0; i < 14; i++) { p.S().minut = 1200; p.fes('dorm'); }
    expect(p.S().dia).toBe(23);
    expect(p.diu('hora')).toContain('dia XXIII de desembre de MCCCCXCVIII');
  });
  it('l\'any canvia el dia de Nadal (estil de la Nativitat)', () => {
    const p = partida({ dia: 24, minut: 1200, missions: { q6: 1 } });
    expect(p.diu('hora')).toContain('dia XXIV de desembre de MCCCCXCVIII');
    p.fes('dorm');
    expect(p.diu('hora')).toContain('dia XXV de desembre de MCCCCXCIX');
  });
  it('després, el calendari canvia de mes i l\'any no torna a canviar', () => {
    const p = partida({ dia: 31, minut: 1200, missions: { q6: 2 } });
    expect(p.diu('hora')).toContain('dia XXXI de desembre de MCCCCXCIX');
    p.fes('dorm');
    expect(p.diu('hora')).toContain('dia I de gener de MCCCCXCIX');
    expect(p.motor.vista()!.data).toContain('dia I de gener');
  });
  it('una partida desada d\'abans amb un dia impossible es corregeix en carregar-la', () => {
    const vella = structuredClone(partida({ dia: 35 }).S());
    delete vella.jornada;
    const m = new Motor(contingut(), { magatzem: { llegeix: () => JSON.stringify(vella), escriu: () => {}, esborra: () => {} } });
    m.inicia();
    expect(m.estat()!.dia).toBe(23);
  });
});

describe('E12 · concordança i plurals dels gèneres', () => {
  const amb = (talent: string) => partida({ talents: { [talent]: 1 }, missions: { q4: 2 }, inventari: ['ploma', 'tinter'], paper: 3 });
  it('«Compons un goig», i «goigs» es reconeix', () => {
    expect(amb('dev1').diu('escriu goig')).toContain('Compons un goig.');
    expect(amb('dev1').diu('escriu goigs')).toContain('Compons un goig.');
  });
  it('«Encara no domines l\'exemple»', () => {
    expect(partida().diu('escriu exemple')).toContain("Encara no domines l'exemple.");
    expect(partida().diu('escriu estramps')).toContain('Encara no domines els estramps.');
  });
  it('l\'informe diu «Valoració de la glosa»', () => {
    expect(text(partida().fes('escriu una glosa', ...GLOSA))).toContain('Valoració de la glosa');
  });
  it('cada gènere té les tres formes', () => {
    for (const G of Object.values(contingut().generes)) for (const f of Object.values(G.formes)) expect(f).toContain(G.nom);
  });
});

describe('E13 · «reinicia» demana confirmació', () => {
  it('la primera vegada no esborra res i ofereix confirmar-ho amb un clic', () => {
    const p = partida(), ll = p.motor.ordre('reinicia');
    expect(p.S().nom).toBe('Aina');
    expect(enllacos(ll)).toEqual(['reinicia sí']);
    p.fes('reinicia sí');
    expect(p.S().nom).toBe('');
  });
});

describe('E14 · la nit de Nadal comença quan q5 ha acabat del tot', () => {
  it('primer el saber de la carta, després «Han passat uns dies»; i l\'escena canvia', () => {
    const p = partida({ sala: 'port', missions: { q2: 2, q3: 2, q4: 2, q5: 1 }, inventari: ['carta'] });
    p.esdeveniments.length = 0;
    const r = p.diu('dona carta a joana');
    expect(r.indexOf('+120 de saber')).toBeGreaterThan(0);
    expect(r.indexOf('+120 de saber')).toBeLessThan(r.indexOf('Han passat uns dies'));
    expect(p.S().sala).toBe('ca_nostra');
    expect(p.esdeveniments.filter((e) => e.tipus === 'escena').at(-1)?.valor).toBe('ca_nostra');
    expect(p.esdeveniments.filter((e) => e.tipus === 'retrat').at(-1)?.valor).toBeNull();
  });
});

describe('E16 · totes les paraules del quadern es poden aprendre', () => {
  it('N\'Aina ensenya «al·lot»', () => {
    const p = partida({ sala: 'mercat', missions: { q1: 1 } });
    p.fes('parla aina');
    expect(p.S().paraules.allot).toBe(1);
  });
  it('el validador avisa d\'una paraula que no surt enlloc', () => {
    expect(validaReferencies(contingut()).filter((e) => e.missatge.includes('no es pot aprendre'))).toEqual([]);
    const C = structuredClone(contingut());
    C.vocabulari.orfe = { ...C.vocabulari.allot, id: 'orfe' };
    expect(validaReferencies(C).some((e) => e.on === 'orfe' && !e.greu)).toBe(true);
  });
});

describe('text · personatges i llocs que recorden el que ha passat', () => {
  it('Sa mare no diu «ara que saps de lletra» mentre n\'aprens', () => {
    const m = { q1: 2, q2: 2, q3: 2 };
    expect(partida({ missions: { ...m, q4: 1 } }).diu('parla mare')).toContain('Sor Caterina');
    expect(partida({ missions: { ...m, q4: 2 } }).diu('parla mare')).toContain('Madò Joana');
  });
  it('En Guillem sap si ja copies lletres, i l\'endevinalla comença igual', () => {
    for (const [q4, frase] of [[0, 'Aprendre de lletra?'], [2, 'ja copies lletres']] as const) {
      const p = partida({ sala: 'barri', missions: { q4 } });
      expect(p.diu('parla guillem')).toContain(frase);
      expect(p.S().missions.qt).toBe(1);
    }
  });
  it('dels carrers foscos només se\'n parla a l\'aire lliure', () => {
    const t = partida().T('nit_carrers');
    expect(partida({ minut: 1300 }).diu('mira')).not.toContain(t);
    expect(partida({ minut: 1300, sala: 'seu' }).diu('mira')).toContain(t);
  });
});

describe('F4.1b · el temps i la lletra', () => {
  it('la nit de la Sibil·la acaba el dia de Nadal, ja dins l\'any nou', () => {
    const p = partida({ sala: 'seu', dia: 24, minut: 1330, missions: { q1: 2, q2: 2, q3: 2, q4: 2, q5: 2, q6: 1 } });
    const text = p.diu('dins');
    expect(text).toContain('parrà qui haurà fet servici');
    expect(text).toContain('escriuran MCCCCXCIX');
    expect(p.S().missions.q6).toBe(2);
    expect(p.S().dia).toBe(25);
    expect(p.diu('hora')).toContain('dia XXV de desembre de MCCCCXCIX');
  });
  it('un rètol només es pot llegir quan se sap de lletra, i el saber es guanya un sol cop', () => {
    const p = partida({ sala: 'llotja', estad: { mem: 4, eng: 4, oid: 4, mir: 6, cor: 4 } });
    expect(p.diu('examina angel')).toContain('encara no les saps llegir');
    const saber = p.S().saber;
    p.S().missions.q4 = 2;
    expect(p.diu('examina angel')).toContain('Defenedor de la mercaderia');
    expect(p.S().saber).toBe(saber);
  });
});

describe('F4.3 · cares i gent a l\'escena', () => {
  it('Na Margalida canvia de cara segons com surt la glosa', () => {
    for (const [versos, cara] of [[GLOSA, 'content'], [['la la la la la la la', 'la la la la la la la', 'la la la la la la la', 'la la la la la la la'], 'contrariat']] as const) {
      const p = partida({ sala: 'horts', missions: { q1: 2, q2: 2, q3: 1 } });
      p.diu('escriu glosa');
      for (const v of versos) p.diu(v);
      if (p.S().mode) p.diu('lliura');
      expect(p.esdeveniments.filter((e) => e.tipus === 'retrat').at(-1)).toMatchObject({ valor: 'margalida', cara });
    }
  });
  it('de nit no hi ha ningú a l\'escena del mercat', () => {
    const p = partida({ sala: 'mercat', minut: 700 });
    expect(p.motor.vista()).toMatchObject({ nit: false, presents: ['francina', 'fornera'] });
    p.S().minut = 1300;
    expect(p.motor.vista()).toMatchObject({ nit: true, presents: [] });
  });
});
