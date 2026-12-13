import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { analitzaVers, encaixa, nuclis, rimen, treuAccents } from '../src/metrica/metrica.ts';

interface Poema { poema: string; versos: { vers: string; sillabes: number }[]; rimes?: { versos: [number, number]; tipus: string }[] }
const corpus: Poema[] = parse(readFileSync(new URL('./corpus-versos.yaml', import.meta.url), 'utf8'));
const TIPUS: Record<string, number> = { consonant: 1, assonant: 0.6, repetida: 0.4, cap: 0 };

describe('corpus de versos', () => {
  for (const P of corpus) {
    describe(P.poema, () => {
      for (const v of P.versos) {
        it(`«${v.vers}» fa ${v.sillabes} síl·labes`, () => {
          const a = analitzaVers(v.vers);
          expect(encaixa(a, v.sillabes), `marge ${a.min}–${a.max}`).toBe(true);
        });
      }
      for (const r of P.rimes ?? []) {
        it(`rima ${r.versos.join('-')} ${r.tipus}`, () => {
          const [a, b] = r.versos.map((i) => analitzaVers(P.versos[i - 1].vers));
          expect(rimen(a, b)).toBe(TIPUS[r.tipus]);
        });
      }
    });
  }

  it('els versos de Na Margalida donen 7 síl·labes', () => {
    const versos = corpus.filter((p) => p.poema.includes('Margalida')).flatMap((p) => p.versos);
    expect(versos).toHaveLength(8);
    for (const v of versos) expect(encaixa(analitzaVers(v.vers), 7), v.vers).toBe(true);
  });
});

describe('mètrica: peces', () => {
  it('compta diftongs decreixents com una sola síl·laba', () => {
    expect(nuclis('veig')).toHaveLength(1);
    expect(nuclis('ciutat')).toHaveLength(2);
    expect(nuclis('aigua')).toHaveLength(2);
  });
  it('no compta la u de qu i gu davant vocal', () => {
    expect(nuclis('que')).toHaveLength(1);
    expect(nuclis('guerra')).toHaveLength(2);
    expect(nuclis('qüestio')).toHaveLength(3);
  });
  it('separa la dièresi', () => {
    expect(nuclis('oïda')).toHaveLength(3);
  });
  it('compta fins a l\'última tònica (aguda, plana i esdrúixola)', () => {
    expect(analitzaVers('Ciutat').max).toBe(2);
    expect(analitzaVers('pagesa').max).toBe(2);
    expect(analitzaVers('música').max).toBe(1);
  });
  it('dona el marge de les sinalefes possibles', () => {
    const a = analitzaVers('i encara no saps glosar');
    expect([a.min, a.max]).toEqual([7, 8]);
  });
  it('no fa sinalefa amb la tònica final monosíl·laba', () => {
    const a = analitzaVers('que glosarem tu i jo');
    expect([a.min, a.max]).toEqual([6, 7]);
  });
  it('classifica la rima', () => {
    const r = (x: string, y: string) => rimen(analitzaVers(x), analitzaVers(y));
    expect(r('glosar', 'rimar')).toBe(1);
    expect(r('boca', 'cosa')).toBe(0.6);
    expect(r('mar', 'mar')).toBe(0.4);
    expect(r('mar', 'cel')).toBe(0);
  });
  it('treu accents', () => {
    expect(treuAccents('àèéíïòóúü')).toBe('aeeiioouu');
  });
  it('un vers buit no fa res', () => {
    expect(analitzaVers('  ... ').max).toBe(0);
  });
});
