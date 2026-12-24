/* Tipus i utilitats que comparteixen les capes del motor i la interfície. */
import type { Expressio } from '../contingut/esquemes.ts';
import type { Valorador } from '../metrica/valoracio.ts';
import type { Estat, Mode } from './estat.ts';
import type { Node } from './sortida.ts';

export interface Magatzem { llegeix(): string | null; escriu(dades: string): void; esborra(): void }

/** El que el motor demana a l'entorn (interfície o proves). Tot és opcional. */
export interface Entorn {
  /** Il·lustració del lloc: id de sala, 'escriptori' quan es compon, o null. */
  escena?(id: string | null): void;
  /** Retrat del personatge amb qui es parla (id de PNJ) o null per tornar a l'escena. Sense expressió, la cara neutra. */
  retrat?(id: string | null, nom: string | null, expressio?: Expressio): void;
  obreMapa?(): void;
  /** L'ordre «talents» (sense res més) obre l'arbre de talents, si la interfície en té. */
  obreTalents?(): void;
  /** Desa un fitxer de text (ordre «exporta»). Sense això, l'ordre ho diu i no fa res. */
  exporta?(nom: string, text: string): void;
  magatzem?: Magatzem;
  aleatori?: () => number;
  /** Com es valoren les obres. Per defecte, el de la fase F3 (src/metrica/valoracio.ts). */
  valorador?: Valorador;
  /** Escriptura assistida: el vers coix s'explica i es pot reescriure. Per defecte, sí. */
  assistida?: boolean;
}

export interface Vista {
  estat: Estat;
  sales: { id: string; nom: string; vista: boolean; mapa?: [number, number]; destacada: boolean; interior_de?: string }[];
  sala: string;
  nit: boolean;
  /** Personatges que són a la sala ara mateix. */
  presents: string[];
  nomSala: string;
  sortides: { dir: string; nomDir: string; nomSala: string }[];
  hora: string;
  rellotge: string;
  data: string;
  titol: string;
  nivellRoma: string;
  maxAnim: number;
  seguent: number;
  anterior: number;
  estadistiques: Record<string, string>;
  mode: Mode['t'] | null;
  missio: string | null;
  totalParaules: number;
  /** Mentre es compon un vers: quin vers toca, de quants, i quantes síl·labes ha de fer. */
  escriptura: { tipus: 'vers' | 'prosa'; vers: number; de: number; objectiu: number; pendent: boolean } | null;
}

/** Un vers a l'escriptori, amb el que va al marge. */
export interface VersEscriptori {
  n: number; text: string; buit: boolean;
  ok: boolean; sillabes: number; objectiu: number;
  /** Síl·labes separades; les que no compten, entre parèntesis. */
  escansio: string;
  /** Terminació des de la vocal tònica. */
  final: string;
  /** Lletra de l'esquema de rima (null si el vers va lliure) i vers amb què ha de rimar. */
  lletra: string | null; parella: number | null;
  /** Com rima amb la parella; null si encara no es pot saber. */
  rima: 'consonant' | 'assonant' | 'repetida' | 'cap' | null;
  /** Rima donada per la missió (desafiament). */
  obligada: string | null;
  /** Explicació del mestre o del narrador, si el vers no compta bé. */
  glossa: Node[] | null;
}

/** L'obra que es compon, per a l'editor de diverses línies. */
export interface Escriptori {
  genere: string; tipus: 'vers' | 'prosa';
  titol: Node[]; norma: Node[];
  linies: string[];
  versos: VersEscriptori[];
  /** Prosa: què demana el gènere i què hi ha ja. */
  criteris: { nom: string; ok: boolean }[];
  /** Ja es pot lliurar. */
  pot: boolean;
}

/** Estat d'un talent per al jugador. */
export type EstatTalent = 'apres' | 'disponible' | 'bloquejat';

/** Arbre de talents per a la interfície: branques → camins → talents en ordre de rang (I a V). */
export interface ArbreTalents {
  punts: number;
  /** Verb de l'ordre «aprèn» (l'ordre és «<verb> <id>»). */
  ordreAprendre: string;
  branques: {
    id: string; titol: string; oberta: boolean; tancada: string;
    camins: { nom: string; talents: { id: string; nom: string; rang: string; estat: EstatTalent; motiu: string; fitxa: Node[] }[] }[];
  }[];
}

/** Grups d'accions del mode assistit (la interfície en posa la rúbrica). */
export const GRUPS_ACCIO = ['crea', 'composicio', 'camins', 'parla', 'examina', 'coses', 'escriptura', 'tu'] as const;
export type GrupAccio = (typeof GRUPS_ACCIO)[number];

/** Una acció possible ara mateix: l'ordre equivalent i el rètol del botó.
    Amb «prepara», l'ordre només s'escriu al camp perquè el jugador la completi (D09). */
export interface Accio { ordre: string; etiqueta: string; grup: GrupAccio; prepara?: boolean }

export type Vars = Record<string, Node[] | string | number>;
export interface CtxCond { qualitat?: number; fidelitat?: number; text?: string }

export function romana(n: number): string {
  let r = '';
  const t: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  t.forEach((p) => { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
  return r;
}

export const escapaRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length, d: number[][] = [];
  for (let i = 0; i <= m; i++) d[i] = [i];
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
