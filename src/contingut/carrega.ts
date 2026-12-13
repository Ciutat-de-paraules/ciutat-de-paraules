/* Càrrega del contingut: llegeix el text dels YAML (rebut ja llegit; aquest mòdul no toca el disc),
   el comprova amb els esquemes i en fa índexs per identificador. */
import { parse } from 'yaml';
import type { z } from 'zod';
import {
  Capitol, FITXERS_CAPITOL, Interficie, Ordres, Regles, Textos,
  type Branca, type Genere, type Missio, type Objecte, type Origen, type Paraula, type Pnj, type Sala, type Talent
} from './esquemes.ts';

export interface Contingut {
  capitol: Capitol;
  sales: Record<string, Sala>;
  pnj: Record<string, Pnj>;
  missions: Record<string, Missio>;
  objectes: Record<string, Objecte>;
  vocabulari: Record<string, Paraula>;
  talents: Record<string, Talent>;
  branques: Record<string, Branca>;
  generes: Record<string, Genere>;
  origens: Record<string, Origen>;
  regles: Regles;
  ordres: Ordres;
  textos: Record<string, z.infer<typeof Textos>[string]>;
  interficie: Record<string, string>;
}

export interface ErrorContingut { fitxer: string; on: string; missatge: string; greu: boolean }

/** Fitxers YAML: camí relatiu a contingut/ → text. */
export type FitxersContingut = Record<string, string>;

const CLAU: Record<keyof typeof FITXERS_CAPITOL, keyof Contingut> = {
  'sales.yaml': 'sales', 'pnj.yaml': 'pnj', 'missions.yaml': 'missions', 'objectes.yaml': 'objectes',
  'vocabulari.yaml': 'vocabulari', 'talents.yaml': 'talents', 'branques.yaml': 'branques',
  'generes.yaml': 'generes', 'origens.yaml': 'origens'
};

function camiZod(path: PropertyKey[]): string {
  return path.map((p) => (typeof p === 'number' ? `[${p}]` : '.' + String(p))).join('').replace(/^\./, '');
}

function llegeixYaml(fitxers: FitxersContingut, cami: string, errors: ErrorContingut[]): unknown {
  const text = fitxers[cami];
  if (text === undefined) { errors.push({ fitxer: cami, on: '', missatge: 'falta el fitxer', greu: true }); return undefined; }
  try { return parse(text); } catch (e) {
    errors.push({ fitxer: cami, on: '', missatge: 'YAML mal format: ' + (e as Error).message, greu: true });
    return undefined;
  }
}

function comprova<T>(esquema: z.ZodType<T>, dada: unknown, fitxer: string, on: string, errors: ErrorContingut[]): T | undefined {
  const r = esquema.safeParse(dada);
  if (r.success) return r.data;
  for (const iss of r.error.issues) errors.push({ fitxer, on: [on, camiZod(iss.path)].filter(Boolean).join(' → '), missatge: iss.message, greu: true });
  return undefined;
}

/** Carrega i comprova la forma del contingut d'un capítol. Les referències creuades les comprova `validaReferencies`. */
export function carregaContingut(fitxers: FitxersContingut, capitol = 'capitol-0'): { contingut?: Contingut; errors: ErrorContingut[] } {
  const errors: ErrorContingut[] = [];
  const parcial: Partial<Record<keyof Contingut, unknown>> = {};

  for (const [nom, esquema] of Object.entries(FITXERS_CAPITOL) as [keyof typeof FITXERS_CAPITOL, z.ZodType<{ id: string }>][]) {
    const cami = `${capitol}/${nom}`;
    const dada = llegeixYaml(fitxers, cami, errors);
    if (dada === undefined) continue;
    if (!Array.isArray(dada)) { errors.push({ fitxer: cami, on: '', missatge: 'ha de ser una llista d\'entrades', greu: true }); continue; }
    const index: Record<string, unknown> = {};
    dada.forEach((entrada, i) => {
      const id = entrada && typeof entrada === 'object' && 'id' in entrada ? String((entrada as { id: unknown }).id) : `[${i}]`;
      const ok = comprova(esquema, entrada, cami, id, errors);
      if (!ok) return;
      if (index[ok.id]) errors.push({ fitxer: cami, on: ok.id, missatge: 'identificador repetit', greu: true });
      index[ok.id] = ok;
    });
    parcial[CLAU[nom]] = index;
  }

  const unics: [string, keyof Contingut, z.ZodType<unknown>][] = [
    [`${capitol}/capitol.yaml`, 'capitol', Capitol],
    ['comu/regles.yaml', 'regles', Regles],
    ['comu/ordres.yaml', 'ordres', Ordres],
    ['comu/textos.yaml', 'textos', Textos],
    ['comu/interficie.yaml', 'interficie', Interficie]
  ];
  for (const [cami, clau, esquema] of unics) {
    const dada = llegeixYaml(fitxers, cami, errors);
    if (dada === undefined) continue;
    const ok = comprova(esquema, dada, cami, '', errors);
    if (ok) parcial[clau] = ok;
  }

  if (errors.some((e) => e.greu)) return { errors };
  return { contingut: parcial as Contingut, errors };
}
