/* Estat d'una partida. És JSON pur: es desa tal qual. */

export type Mode =
  | { t: 'crea'; pas: 0 | 1 | 2 }
  /** «pendent»: vers que no compta bé i espera que el jugador el reescrigui o el deixi (escriptura assistida). */
  | { t: 'escriu'; genere: string; linies: string[]; cost: number; pendent?: string }
  | { t: 'copia' };

export interface Obra { genere: string; text: string; qualitat: number; dia: number }

export interface Estat {
  v: 1;
  nom: string;
  genere: 'm' | 'f';
  origen: string;
  sala: string;
  estad: Record<string, number>;
  saber: number;
  nivell: number;
  puntsTalent: number;
  puntsEstad: number;
  talents: Record<string, 1>;
  branques: Record<string, boolean>;
  anim: number;
  inventari: string[];
  diners: number;
  paper: number;
  paraules: Record<string, 1>;
  missions: Record<string, number>;
  dia: number;
  /** Minuts des de mitjanit. */
  minut: number;
  vistes: Record<string, 1>;
  trobats: Record<string, 1>;
  obres: Obra[];
  mode: Mode | null;
}
