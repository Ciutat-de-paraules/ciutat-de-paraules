import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { analitzaVers, encaixa, nuclis, rimen, sillabes, treuAccents } from '../src/metrica/metrica.ts';
import { coherenciaVers } from '../src/metrica/valoracio.ts';
import { contingut } from './suport/partida.ts';

interface Poema { poema: string; font?: string; control?: boolean; versos: { vers: string; sillabes: number }[]; rimes?: { versos: [number, number]; tipus: string }[] }
const corpus: Poema[] = parse(readFileSync(new URL('./corpus-versos.yaml', import.meta.url), 'utf8'));
const TIPUS: Record<string, number> = { consonant: 1, assonant: 0.6, repetida: 0.4, cap: 0 };

/** Criteri d'acceptació de la fase F3 (docs/fases.md): el recompte esperat en el 95% dels versos o més.
    L'autor ha decidit (15-12-2026) mesurar-lo dins el marge de llicències, que és com el joc valora els versos;
    el marge ha de ser estret perquè la mesura tingui sentit. */
const CRITERI_F3 = 0.95;
/** Vigilància del recompte preferit (el que mostra l'escansió): no ha de recular. A la F3 fa el 92,7%. */
const LLINDAR_PREFERIT = 0.9;

const delJoc = corpus.filter((p) => !p.font?.startsWith('http'));
const canconer = corpus.filter((p) => p.font?.startsWith('http'));

describe('corpus de versos: versos del joc (un a un)', () => {
  for (const P of delJoc) {
    describe(P.poema, () => {
      for (const v of P.versos) {
        it(`«${v.vers}» fa ${v.sillabes} síl·labes`, () => {
          const a = analitzaVers(v.vers);
          expect(a.metric, a.escansio.text).toBe(v.sillabes);
          expect(encaixa(a, v.sillabes)).toBe(true);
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
});

describe('corpus de versos: Cançoner Popular de Mallorca (en conjunt)', () => {
  const versos = canconer.flatMap((p) => p.versos.map((v) => ({ ...v, control: !!p.control })));
  const mesura = (vv: typeof versos) => {
    const errors = vv.filter((v) => analitzaVers(v.vers).metric !== v.sillabes);
    return { encerts: (vv.length - errors.length) / vv.length, errors };
  };

  it('té 100 versos o més, heptasíl·labs i octosíl·labs', () => {
    expect(versos.length).toBeGreaterThanOrEqual(100);
    expect(versos.some((v) => v.sillabes === 7) && versos.some((v) => v.sillabes === 8)).toBe(true);
  });

  it(`criteri F3: el recompte esperat cau dins el marge de llicències en el ${CRITERI_F3 * 100}% dels versos o més`, () => {
    const fora = versos.filter((v) => !encaixa(analitzaVers(v.vers), v.sillabes));
    const llista = fora.map((v) => { const a = analitzaVers(v.vers); return `${v.sillabes} fora de ${a.min}–${a.max}  ${v.vers}`; });
    expect(1 - fora.length / versos.length, llista.join('\n')).toBeGreaterThanOrEqual(CRITERI_F3);
  });

  it(`el recompte preferit és l'esperat en el ${LLINDAR_PREFERIT * 100}% dels versos o més`, () => {
    const { encerts, errors } = mesura(versos);
    const llista = errors.map((v) => { const a = analitzaVers(v.vers); return `${v.sillabes} ≠ ${a.metric}  ${v.vers}  ⟶ ${a.escansio.text}`; });
    expect(encerts, `encerts ${(encerts * 100).toFixed(1)}%; errors:\n${llista.join('\n')}`).toBeGreaterThanOrEqual(LLINDAR_PREFERIT);
  });

  it('el marge és estret: de mitjana, menys de dues síl·labes d\'amplada', () => {
    const amplada = versos.reduce((s, v) => { const a = analitzaVers(v.vers); return s + a.max - a.min; }, 0) / versos.length;
    expect(amplada).toBeLessThan(2);
  });
});

describe('mètrica: peces', () => {
  const pref = (v: string) => analitzaVers(v).metric;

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
  it('separa la dièresi i les vocals iguals (apreciïs)', () => {
    expect(nuclis('oïda')).toHaveLength(3);
    expect(nuclis('apreciis')).toHaveLength(4);
    expect(nuclis('fii')).toHaveLength(1);
  });
  it('fa hiat a la i dels verbs en -ir (infinitiu, futur, condicional)', () => {
    expect(nuclis('lluir')).toHaveLength(2);
    expect(nuclis('coiré')).toHaveLength(3);
    expect(nuclis('coiries')).toHaveLength(4);
    expect(nuclis('aire')).toHaveLength(2);
  });
  it('compta fins a l\'última tònica (aguda, plana i esdrúixola)', () => {
    expect(analitzaVers('Ciutat').max).toBe(2);
    expect(analitzaVers('pagesa').max).toBe(2);
    expect(analitzaVers('música').max).toBe(1);
    expect(analitzaVers('pagesa').final).toBe('plana');
    expect(analitzaVers('música').final).toBe('esdruixola');
  });
  it('accepta la á de les grafies populars (podrá)', () => {
    expect(pref('ditxós qui podrá comprar')).toBe(7);
  });

  it('fa sinalefa per defecte, també després de tònica', () => {
    expect(pref('Som blanca i som negra')).toBe(5);
    expect(pref('que t\'ensenyarà a rimar')).toBe(7);
    expect(pref('Saps que és de mala beguda')).toBe(7);
  });
  it('no fa sinalefa amb «hi» proclític ni a «a un»', () => {
    expect(pref('Demà vespre n\'hi haurà')).toBe(7);
    expect(pref('jo la compar a un ca')).toBe(7);
  });
  it('no fa sinalefa amb la tònica final si és monosíl·lab o si l\'anterior també és tònica', () => {
    expect(pref('que glosarem tu i jo')).toBe(7);
    expect(pref('En es carrer n\'hi ha una')).toBe(7);
    expect(pref('que veure\'t rallar amb una altra')).toBe(8);
  });
  it('un monosíl·lab no fa dues sinalefes (ja‿hi | ha)', () => {
    expect(pref('Ja hi ha flor de cadernina')).toBe(7);
  });
  it('fa la sinèresi després de la tònica, no abans', () => {
    expect(pref('-Gràcies a Déu, com tenc coll')).toBe(7);
    expect(pref('Es fonoi més preciós')).toBe(7);
  });
  it('la -r final muda és una llicència: entra al marge, no al recompte preferit', () => {
    const a = analitzaVers('per davallar es jornalers');
    expect([a.min, a.metric, a.max]).toEqual([7, 8, 8]);
  });

  it('els enclítics són àtons: l\'accent és al verb', () => {
    expect(analitzaVers('dona-li').max).toBe(1);
    expect(analitzaVers('porta\'l').max).toBe(1);
    expect(analitzaVers('donar-li').max).toBe(2);
    expect(analitzaVers('veure\'t').final).toBe('plana');
    expect(analitzaVers('digues-m\'ho').final).toBe('esdruixola');
  });
  it('un guionet que no porta clític separa paraules', () => {
    expect(analitzaVers('El qui t\'haurà, Juana-Aina').max).toBe(8);
  });

  it('divideix en síl·labes', () => {
    expect(sillabes('pagesa')).toEqual(['pa', 'ge', 'sa']);
    expect(sillabes('aigua')).toEqual(['ai', 'gua']);
    expect(sillabes('noia')).toEqual(['no', 'ia']);
    expect(sillabes('al·lota')).toEqual(['al·', 'lo', 'ta']);
    expect(sillabes('sempre')).toEqual(['sem', 'pre']);
  });
  it('dona l\'escansió preferida, amb les sinalefes i les síl·labes que no compten', () => {
    const a = analitzaVers('escolta bé sa pagesa');
    expect(a.escansio.text).toBe('es·col·ta bé sa pa·ge·(sa)');
    expect(a.escansio.compten).toHaveLength(7);
    expect(a.escansio.sobren).toEqual(['sa']);
    const b = analitzaVers('i encara no saps glosar');
    expect(b.escansio.text).toBe('i‿en·ca·ra no saps glo·sar');
    expect(b.escansio.sinalefes).toEqual(['i‿en']);
    expect(analitzaVers('-Gràcies a Déu, com tenc coll').escansio.text).toBe('grà·cies a déu com tenc coll');
  });
  it('dona el marge de les llicències possibles', () => {
    const a = analitzaVers('i encara no saps glosar');
    expect([a.min, a.metric, a.max]).toEqual([7, 7, 8]);
  });

  it('classifica la rima', () => {
    const r = (x: string, y: string) => rimen(analitzaVers(x), analitzaVers(y));
    expect(r('glosar', 'rimar')).toBe(1);
    expect(r('boca', 'cosa')).toBe(0.6);
    expect(r('mar', 'mar')).toBe(0.4);
    expect(r('mar', 'cel')).toBe(0);
    expect(r('porta\'l', 'morta')).toBe(0.6);
  });
  it('treu accents', () => {
    expect(treuAccents('àèéíïòóúü')).toBe('aeeiioouu');
  });
  it('un vers buit no fa res', () => {
    expect(analitzaVers('  ... ').max).toBe(0);
  });
});

describe('vers: paraules de debò', () => {
  it('cap poema del corpus no queda penalitzat per repetició ni algaravia', () => {
    const K = contingut().regles.vers!;
    expect(corpus.filter((p) => coherenciaVers(p.versos.map((v) => v.vers), K).factor < 1).map((p) => p.poema)).toEqual([]);
  });
});
