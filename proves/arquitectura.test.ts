/* El motor, la mètrica i la càrrega de contingut no depenen de la interfície ni del navegador
   (també ho comprova «tsc -p tsconfig.motor.json», sense les biblioteques DOM). */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARREL } from '../scripts/llegeix-contingut.ts';

const recorre = (d: string): string[] =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? recorre(join(d, e.name)) : e.name.endsWith('.ts') ? [join(d, e.name)] : []));

const PROHIBIT = [
  [/from ['"][^'"]*\/ui\//, 'importa src/ui'],
  [/from ['"]node:/, 'importa mòduls de Node'],
  [/\b(document|window|localStorage|sessionStorage|navigator|HTMLElement)\b/, 'fa servir el DOM']
] as const;

describe('arquitectura', () => {
  for (const dir of ['src/motor', 'src/metrica', 'src/contingut']) {
    it(`${dir} no depèn de la interfície ni del DOM`, () => {
      const problemes: string[] = [];
      for (const f of recorre(join(ARREL, dir))) {
        const codi = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
        for (const [re, que] of PROHIBIT) if (re.test(codi)) problemes.push(`${f.slice(ARREL.length)}: ${que}`);
      }
      expect(problemes).toEqual([]);
    });
  }
  it('src/ no conté text de joc: tot surt de contingut/ (D03)', () => {
    // Indicador senzill: cap cadena llarga amb paraules catalanes dins src/.
    // No són text de joc: els missatges per a qui programa (new Error) ni els del validador (src/contingut),
    // ni les plantilles HTML de la interfície.
    const trobades: string[] = [];
    for (const f of ['src/motor', 'src/metrica', 'src/ui'].flatMap((d) => recorre(join(ARREL, d)))) {
      const codi = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')
        .replace(/new Error\([^;]*\)/g, '');
      const cadenes = [...codi.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)]
        .map((m) => m[1] ?? m[2] ?? m[3]).filter((s) => s.length >= 20 && !s.includes('<') && / [a-zàèéíòóú]{3,} /.test(s));
      trobades.push(...cadenes.map((c) => `${f.slice(ARREL.length)}: ${c}`));
    }
    expect(trobades).toEqual([]);
  });
});
