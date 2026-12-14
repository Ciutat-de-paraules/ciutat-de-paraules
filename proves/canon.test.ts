/* El contingut coincideix amb docs/canon.md i docs/talents.md (criteri d'acceptació de F1).
   Llegeix les taules dels documents i les compara amb el YAML. Si falla, o el contingut o el cànon
   s'han de posar d'acord: el cànon mana (docs/decisions.md), i un canvi de contingut l'actualitza. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARREL } from '../scripts/llegeix-contingut.ts';
import { contingut } from './suport/partida.ts';

const C = contingut();
const canon = readFileSync(join(ARREL, 'docs/canon.md'), 'utf8');
const talentsMd = readFileSync(join(ARREL, 'docs/talents.md'), 'utf8');

/** Files d'una taula markdown la primera cel·la de la qual és un `id`. Amb `seccio`, només dins «## <seccio>». */
function taula(text: string, seccio?: string): string[][] {
  const bloc = seccio ? text.split('\n## ').find((s) => s.startsWith(seccio)) : text;
  if (!bloc) throw new Error(`no trobo la secció «${seccio}»`);
  return bloc.split('\n').filter((l) => /^\| `/.test(l))
    .map((l) => l.split('|').slice(1, -1).map((c) => c.trim().replace(/`/g, '')));
}
const ids = (files: string[][]) => files.map((f) => f[0]).sort();
const llista = (c: string) => (c === '—' ? [] : c.split(', '));

const DIR: Record<string, string> = { nord: 'n', sud: 's', est: 'e', oest: 'o', amunt: 'amunt', avall: 'avall', dins: 'dins', fora: 'fora' };

describe('cànon §2 · sales', () => {
  const files = taula(canon, '2.');
  it('les mateixes sales', () => expect(Object.keys(C.sales).sort()).toEqual(ids(files)));
  for (const [id, nom, natura, zona, sortides, pnj, escena, mapa] of files) {
    it(id, () => {
      const S = C.sales[id];
      expect({ nom: S.nom, natura: S.natura, zona: S.zona }).toEqual({ nom, natura, zona });
      const esperades = Object.fromEntries(sortides.split(', ').map((x) => x.split(' → ')).map(([d, a]) => [DIR[d], a]));
      expect(S.sortides).toEqual(esperades);
      expect(S.pnj ?? []).toEqual(llista(pnj));
      expect(S.mapa?.join(', ')).toBe(mapa);
      // Els noms d'imatge del cànon són els del prototip: «v_…» vol dir retall del mapa; la resta, escena il·lustrada.
      expect(S.escena ? 'escena' : 'retall', `escena ${escena}`).toBe(escena.startsWith('v_') ? 'retall' : 'escena');
    });
  }
});

describe('cànon §3 · personatges', () => {
  const files = taula(canon, '3.');
  it('els mateixos personatges', () => expect(Object.keys(C.pnj).sort()).toEqual(ids(files)));
  for (const [id, nom, lloc, , descripcio, temes] of files) {
    it(id, () => {
      const P = C.pnj[id];
      expect(P.nom).toBe(nom);
      expect(P.natura).toBe('versemblant');
      expect(P.descripcio.trim()).toBe(descripcio);
      expect(Object.keys(P.temes ?? {})).toEqual(llista(temes));
      expect(Object.values(C.sales).filter((s) => s.pnj?.includes(id)).map((s) => s.id)).toEqual([lloc]);
      // La columna «Retrat» diu el tipus de personatge; els retrats en píxel art encara no hi són.
    });
  }
});

describe('cànon §4 · missions', () => {
  const files = taula(canon, '4.');
  it('les mateixes missions', () => expect(Object.keys(C.missions).sort()).toEqual(ids(files)));
  for (const [id, nom, objectiu] of files) it(id, () => expect([C.missions[id].nom, C.missions[id].objectiu.trim()]).toEqual([nom, objectiu]));
});

describe('cànon §5 · gèneres', () => {
  const files = taula(canon, '5.');
  it('els mateixos gèneres', () => expect(Object.keys(C.generes).sort()).toEqual(ids(files)));
  for (const [id, tipus, oral, requereix, estadistica, norma] of files) {
    it(id, () => {
      const G = C.generes[id];
      expect(G.tipus).toBe(tipus);
      expect(G.oral ? 'sí' : 'no').toBe(oral);
      expect(G.requereix_talent ?? '—').toBe(requereix);
      expect(G.estadistica ?? '—').toBe(estadistica);
      if (norma.startsWith('pendent')) expect(G.bloquejat, 'ha d\'estar bloquejat').toBeTruthy();
      else expect(G.norma?.trim()).toBe(norma);
    });
  }
});

describe('cànon §6 · orígens, estadístiques i nivells', () => {
  const files = taula(canon, '6.');
  it('els mateixos orígens', () => expect(Object.keys(C.origens).sort()).toEqual(ids(files)));
  for (const [id, , bonificacio] of files) {
    it(id, () => {
      const esperat = Object.fromEntries(bonificacio.split(', ').map((b) => { const [n, s] = b.split(' '); return [s, Number(n)]; }));
      expect(C.origens[id].estadistiques).toEqual(esperat);
    });
  }
  it('estadístiques: base 4', () => {
    expect(Object.keys(C.regles.estadistiques).sort()).toEqual(['cor', 'eng', 'mem', 'mir', 'oid']);
    expect(Object.values(C.capitol.estadistiques).every((v) => v === 4)).toBe(true);
  });
  it('llindars de nivell', () => {
    const m = canon.match(/Llindars de nivell \(saber acumulat\): ([\d, ]+)\./);
    expect(m).not.toBeNull();
    expect(C.regles.nivells.map((n) => n.saber)).toEqual(m![1].split(', ').map(Number));
  });
});

describe('cànon §8 · objectes', () => {
  const files = taula(canon, '8.');
  it('els mateixos objectes', () => expect(Object.keys(C.objectes).sort()).toEqual(ids(files)));
  for (const [id, nom] of files) it(id, () => expect(C.objectes[id].nom).toBe(nom));
});

describe('cànon §9 · vocabulari', () => {
  const files = taula(canon, '9.');
  it('les mateixes paraules', () => expect(Object.keys(C.vocabulari).sort()).toEqual(ids(files)));
  for (const [id, mot, definicio] of files) it(id, () => expect([C.vocabulari[id].text, C.vocabulari[id].definicio.trim()]).toEqual([mot, definicio]));
});

describe('docs/talents.md', () => {
  const files = taula(talentsMd);
  it('els mateixos talents', () => expect(Object.keys(C.talents).sort()).toEqual(ids(files)));
  for (const [id, branca, , rang, nom, nivell, requereix, efecte] of files) {
    it(id, () => {
      const T = C.talents[id] as unknown as Record<string, unknown>;
      expect(T.branca).toBe(branca);
      expect(T.nom).toBe(nom);
      expect(String(T.nivell)).toBe(nivell);
      expect(T.requereix ?? '—').toBe(requereix);
      expect(String(T.descripcio).trim()).toBe(efecte);
      expect(String(T.rang ?? rang)).toBe(rang);
    });
  }
});
