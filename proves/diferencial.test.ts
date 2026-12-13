/* Prova diferencial: cada guió de proves/partides es juga alhora al prototip i al motor nou.
   Mateix text al foli, mateix estat i mateixes imatges, ordre a ordre. */
import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { compara, llegeixGuio } from './suport/compara.ts';

const DIR = new URL('./partides/', import.meta.url);
const guions = readdirSync(DIR).filter((f) => f.endsWith('.yaml')).sort();

describe('el motor nou es comporta com el prototip', () => {
  it('hi ha guions', () => expect(guions.length).toBeGreaterThan(0));
  for (const f of guions) {
    it(f, () => {
      const difs = compara(llegeixGuio(new URL(f, DIR).pathname));
      expect(difs.slice(0, 3)).toEqual([]);
    }, 60_000);
  }
});
