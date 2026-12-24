/* Guions de partida (proves/partides, proves/partides-talents): només ordres, una rere l'altra. */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parse } from 'yaml';

/** Estat que ha de tenir la partida en acabar un guió (scripts/partida.ts). */
export interface Final { missions?: Record<string, number>; sala?: string; talents?: string[] }
export interface Guio { llavor: number; abans?: string; ordres: (string | number)[]; final?: Final }

/** Llegeix un guió de partida. Amb «abans: altre.yaml», les ordres d'aquell guió van primer. */
export function llegeixGuio(cami: string): Guio {
  const g: Guio = parse(readFileSync(cami, 'utf8'));
  if (g.abans) g.ordres = [...llegeixGuio(resolve(dirname(cami), g.abans)).ordres, ...g.ordres];
  return g;
}
