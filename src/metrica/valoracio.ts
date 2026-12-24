/* Valoració d'obres: funcions pures, sense text de joc. El motor en fa l'informe amb els textos de contingut/.
   El motor rep un Valorador; per defecte és aquest. proves/prosa.test.ts hi compara el del prototip. */
import { analitzaVers, encaixa, rimen, treuAccents, type AnalisiVers } from './metrica.ts';

/** Plega un text per comparar-lo: minúscules, sense accents ni puntuació. */
export function plega(s: string): string {
  return treuAccents(String(s).toLowerCase()).replace(/·/g, '').replace(/[^a-zç0-9 ']/g, ' ').replace(/\s+/g, ' ').trim();
}

const escapaRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const alternativa = (l: string[]) => '(' + l.map(escapaRe).join('|') + ')';

/** Un criteri de prosa tal com és a generes.yaml (només la part que valora). */
export interface CriteriProsa {
  punts: number;
  comenca?: string[];
  conte?: string[];
  acaba?: string[];
  mots?: string[];
  patrons?: string[];
  /** Amb «conte» o «mots»: quants elements diferents hi han de ser. */
  minim?: number;
  paraules_minimes?: number;
  paraules_maximes?: number;
  parcial?: { paraules: number; punts: number };
}

/** Llindars contra els textos fets per enganyar (contingut/comu/regles.yaml, «prosa»). */
export interface ReglesProsa {
  mots_funcionals: string[];
  proporcio_funcionals: number;
  diversitat_minima: number;
  repeticions_maximes: number;
  algaravia_maxima: number;
  paraules_per_frase: number;
  tancament_paraules: number;
  factor_minim: number;
  penalitzacions: { llista: number; repeticio: number; algaravia: number; sense_frases: number };
}

export type MotiuCoherencia = 'llista' | 'repeticio' | 'algaravia' | 'sense_frases';

export interface ResultatProsa {
  /** Per a cada criteri (en el mateix ordre): si es compleix i els punts que dona. */
  criteris: { ok: boolean; punts: number }[];
  /** Paraules que compten per a la llargària (sense farciment repetit ni algaravia). */
  paraules: number;
  /** Cap criteri de llargària arriba ni al parcial: la nota es multiplica per 0,6. */
  massaCurta: boolean;
  /** Factor de coherència (1 = text normal) i per què baixa. */
  coherencia: { factor: number; motius: MotiuCoherencia[] };
  score: number;
}

export interface Valorador {
  /** Analitza un vers (recompte i rima). */
  vers(text: string): AnalisiVers;
  encaixa(a: AnalisiVers, objectiu: number): boolean;
  rimen(a: AnalisiVers, b: AnalisiVers): number;
  /** Valora una prosa. `aplica(i)` diu si el criteri i compta (condició «nomes_si»); si no, es dona per bo. */
  prosa(text: string, criteris: CriteriProsa[], aplica: (i: number) => boolean, regles?: ReglesProsa): ResultatProsa;
}

const teMot = (f: string, x: string) => (' ' + f + ' ').indexOf(' ' + x + ' ') >= 0 || (x.indexOf(' ') > 0 && f.indexOf(x) >= 0);
/** Quants elements diferents de la llista hi ha al text. */
const quants = (l: string[], hiEs: (x: string) => boolean) => new Set(l.filter(hiEs)).size;

/** Un «mot» que no ho és: sense vocal, amb tres lletres iguals seguides o massa llarg. */
function esAlgaravia(w: string): boolean {
  if (/^\d+$/.test(w)) return false;
  return !/[aeiou]/.test(w) || /(.)\1\1/.test(w) || w.length > 18;
}

/** Mesura si el text és prosa de debò o un recull de paraules clau. */
export function coherencia(text: string, R: ReglesProsa): { factor: number; motius: MotiuCoherencia[]; paraules: number } {
  const mots = plega(text).split(/[ ']/).filter(Boolean);
  const n = mots.length;
  const funcionals = new Set(R.mots_funcionals.map(plega));
  const motius: MotiuCoherencia[] = [];
  // Llargària útil: sense algaravia ni les repeticions d'un mateix mot de contingut per damunt del màxim.
  const vist = new Map<string, number>();
  let utils = 0, brossa = 0;
  for (const w of mots) {
    if (esAlgaravia(w)) { brossa++; continue; }
    const k = (vist.get(w) ?? 0) + 1;
    vist.set(w, k);
    if (funcionals.has(w) || k <= R.repeticions_maximes) utils++;
  }
  if (n >= 8) {
    const f = mots.filter((w) => funcionals.has(w)).length / n;
    if (f < R.proporcio_funcionals) motius.push('llista');
    const contingut = mots.filter((w) => !funcionals.has(w));
    if (n >= 15 && contingut.length && new Set(contingut).size / contingut.length < R.diversitat_minima) motius.push('repeticio');
    if (brossa / n > R.algaravia_maxima) motius.push('algaravia');
    const frases = (text.match(/[.!?;:]+(\s|$)/g) ?? []).length + (text.match(/,/g) ?? []).length / 3;
    if (n >= 2 * R.paraules_per_frase && frases < n / (2 * R.paraules_per_frase)) motius.push('sense_frases');
  }
  let factor = 1;
  for (const m of motius) factor *= R.penalitzacions[m];
  return { factor: Math.max(R.factor_minim, factor), motius, paraules: utils };
}

/** Llindars contra els versos sense paraules de debò (contingut/comu/regles.yaml, «vers»). */
export interface ReglesVers {
  /** Mots diferents / mots, comptant tota l'obra. */
  diversitat_minima: number;
  algaravia_maxima: number;
  /** Mitjana de lletres per mot (sense comptar els d'una lletra). Per sota, són síl·labes soltes («la le li lo lu»). */
  lletres_per_mot: number;
  factor_minim: number;
  penalitzacions: { repeticio: number; algaravia: number; sillabes: number };
}

export type MotiuVers = 'repeticio' | 'algaravia' | 'sillabes';

/** Com «coherencia», per a vers. Els versos són curts i poden repetir-se sencers (tornades): només es mira
    si tota l'obra es fa amb quatre mots, o amb mots que no ho són. No diu res del sentit. */
export function coherenciaVers(linies: string[], R: ReglesVers): { factor: number; motius: MotiuVers[] } {
  const mots = linies.flatMap((l) => plega(l).split(/[ ']/)).filter(Boolean);
  const motius: MotiuVers[] = [], llargs = mots.filter((w) => w.length > 1);
  if (mots.length && new Set(mots).size / mots.length < R.diversitat_minima) motius.push('repeticio');
  // Un mot d'una sola consonant és una forma elidida («d'», «n'»), no algaravia.
  if (llargs.filter(esAlgaravia).length / Math.max(1, mots.length) > R.algaravia_maxima) motius.push('algaravia');
  if (llargs.length && llargs.join('').length / llargs.length < R.lletres_per_mot) motius.push('sillabes');
  return { factor: Math.max(R.factor_minim, motius.reduce((f, m) => f * R.penalitzacions[m], 1)), motius };
}

function valoraProsa(text: string, criteris: CriteriProsa[], aplica: (i: number) => boolean, R?: ReglesProsa): ResultatProsa {
  const f = plega(text);
  const coh = R ? coherencia(text, R) : { factor: 1, motius: [], paraules: f.split(' ').filter(Boolean).length };
  const nw = coh.paraules;
  const finals = R ? f.split(' ').slice(-R.tancament_paraules).join(' ') : f;
  const res = criteris.map((c, i) => {
    let ok = false, parcial = 0;
    if (c.comenca) ok = new RegExp('^' + alternativa(c.comenca)).test(f);
    else if (c.conte) ok = quants(c.conte, (x) => f.indexOf(x) >= 0) >= (c.minim ?? 1);
    else if (c.acaba) ok = new RegExp(alternativa(c.acaba)).test(finals);
    else if (c.mots) ok = quants(c.mots, (x) => teMot(f, x)) >= (c.minim ?? 1);
    else if (c.patrons) ok = c.patrons.some((p) => new RegExp(p).test(f));
    else if (c.paraules_minimes !== undefined) {
      ok = nw >= c.paraules_minimes && (c.paraules_maximes === undefined || nw <= c.paraules_maximes);
      parcial = c.parcial && nw >= c.parcial.paraules ? c.parcial.punts : 0;
    }
    if (!aplica(i)) ok = true;
    // Massa curt: no arriba al mínim ni al parcial (un text massa llarg per a la brevetat no ho és).
    const curt = c.paraules_minimes !== undefined && nw < c.paraules_minimes && !parcial;
    return { ok, punts: ok ? c.punts : parcial, llarg: c.paraules_minimes !== undefined, curt };
  });
  let score = res.reduce((s, r) => s + r.punts, 0);
  const llarg = res.find((r) => r.llarg);
  const massaCurta = !!llarg && !llarg.ok && llarg.curt;
  if (massaCurta) score *= 0.6;
  score *= coh.factor;
  return { criteris: res.map(({ ok, punts }) => ({ ok, punts })), paraules: nw, massaCurta, coherencia: { factor: coh.factor, motius: coh.motius }, score };
}

/** Valorador de la fase F3: mètrica amb escansió preferida i prosa amb factor de coherència. */
export const valoradorF3: Valorador = { vers: analitzaVers, encaixa, rimen, prosa: valoraProsa };

/** Diferència de síl·labes entre un vers i l'objectiu (0 si hi cap dins el marge). */
export function desviacio(a: AnalisiVers, objectiu: number): number {
  if (objectiu < a.min) return a.min - objectiu;
  if (objectiu > a.max) return objectiu - a.max;
  return 0;
}
