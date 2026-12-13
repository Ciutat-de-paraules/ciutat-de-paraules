/* Llegeix tots els YAML de contingut/ del disc (només Node: scripts, proves i Vite). */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { FitxersContingut } from '../src/contingut/carrega.ts';

export const ARREL = fileURLToPath(new URL('..', import.meta.url));
export const DIR_CONTINGUT = join(ARREL, 'contingut');

export function llegeixFitxersContingut(dir = DIR_CONTINGUT): FitxersContingut {
  const r: FitxersContingut = {};
  const recorre = (d: string) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) recorre(p);
      else if (f.endsWith('.yaml')) r[relative(dir, p).split(sep).join('/')] = readFileSync(p, 'utf8');
    }
  };
  recorre(dir);
  return r;
}
