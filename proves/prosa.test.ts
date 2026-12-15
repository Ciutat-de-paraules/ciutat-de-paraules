/* Valoració de prosa: els textos bons aproven i els paranys fets amb paraules clau no (proves/corpus-prosa.yaml). */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { coherencia, type ReglesProsa, valoradorF3 } from '../src/metrica/valoracio.ts';
import { contingut } from './suport/partida.ts';
import { valoradorPrototip } from './suport/valorador-prototip.ts';

interface Text { genere: string; nom: string; text: string }
const corpus: { bons: Text[]; paranys: Text[] } = parse(readFileSync(new URL('./corpus-prosa.yaml', import.meta.url), 'utf8'));
const C = contingut();
const R = C.regles.prosa as ReglesProsa;

function nota(t: Text, V = valoradorF3): number {
  const criteris = C.generes[t.genere].criteris!;
  // Els criteris amb «nomes_si» es donen per bons, com quan la condició no es compleix.
  return V.prosa(t.text, criteris, (i) => !criteris[i].nomes_si, R).score;
}

describe('prosa: textos bons', () => {
  for (const t of corpus.bons) it(`${t.genere} · ${t.nom} fa 60 o més`, () => expect(nota(t)).toBeGreaterThanOrEqual(60));
});

describe('prosa: paranys', () => {
  for (const t of corpus.paranys) {
    it(`${t.genere} · ${t.nom} fa menys de 40`, () => expect(nota(t)).toBeLessThan(40));
  }
  it('amb el valorador del prototip, la majoria de paranys aprovaven (55 o més)', () => {
    const aprovaven = corpus.paranys.filter((t) => nota(t, valoradorPrototip) >= 55).length;
    expect(aprovaven).toBeGreaterThanOrEqual(Math.ceil(corpus.paranys.length / 2));
  });
});

describe('prosa: coherència', () => {
  it('un text normal no té cap motiu de penalització', () => {
    for (const t of corpus.bons) expect(coherencia(t.text, R).motius, t.nom).toEqual([]);
  });
  it('detecta la llista, la repetició i l\'algaravia', () => {
    const motius = (nom: string) => coherencia(corpus.paranys.find((t) => t.nom === nom)!.text, R).motius;
    expect(motius('Llista de paraules clau')).toContain('llista');
    expect(motius('Fórmules i farciment repetit')).toContain('repeticio');
    expect(motius('Fórmules i algaravia')).toContain('algaravia');
  });
  it('la llargària no compta el farciment repetit', () => {
    const t = corpus.paranys.find((x) => x.nom === 'Fórmules i farciment repetit')!;
    expect(coherencia(t.text, R).paraules).toBeLessThan(20);
  });
  it('la fórmula de tancament ha de ser al final', () => {
    const criteris = C.generes.rondalla.criteris!;
    const i = criteris.findIndex((c) => c.acaba);
    const text = corpus.bons[0].text.replace('I conte contat, ja és acabat.', '');
    const altre = 'I conte contat, ja és acabat. ' + text;
    expect(valoradorF3.prosa(altre, criteris, () => true, R).criteris[i].ok).toBe(false);
    expect(valoradorF3.prosa(text + ' I conte contat, ja és acabat.', criteris, () => true, R).criteris[i].ok).toBe(true);
  });
});
