/* Originalitat: quanta part d'un text són paraules seguides que ja diu un altre text. Funcions pures, sense text de joc.
   Només compara seqüències de paraules: no sap si la idea és d'un altre, i no ho ha de fer creure. */
import { plega } from './valoracio.ts';

/** Llindars de l'originalitat (contingut/comu/regles.yaml, «originalitat»). */
export interface ReglesOriginalitat {
  /** Quantes paraules seguides han de coincidir perquè comptin com a preses d'un altre text. */
  seguides: number;
  /** Fins a aquesta proporció de paraules preses, cap penalització. */
  lliure: number;
  /** A partir d'aquesta proporció, l'obra és una còpia. */
  copia: number;
  /** Factor que multiplica la qualitat d'una còpia. */
  factor_copia: number;
  /** Fórmules de tothom, que no són de ningú («això era i no era»). */
  formules: string[];
}

/** Un text amb què es compara. «de»: qui el diu (id de personatge), «propia» si és una obra del jugador, o null. */
export interface Font { text: string; de: string | null }
export const PROPIA = 'propia';

export interface ResultatOriginalitat {
  /** Proporció de paraules preses (0–1), sense comptar les fórmules. */
  presa: number;
  factor: number;
  copia: boolean;
  /** La font amb més paraules coincidents, si se n'ha passat del marge. */
  de: string | null;
}

const mots = (s: string) => plega(s).split(/[ ']/).filter(Boolean);

/** Seqüències de n paraules de cada font: seqüència → de qui és (la primera font que la diu). */
export type Index = Map<string, Font['de']>;
export function indexa(fonts: Font[], n: number, ix: Index = new Map()): Index {
  for (const f of fonts) {
    const m = mots(f.text);
    for (let i = 0; i + n <= m.length; i++) { const k = m.slice(i, i + n).join(' '); if (!ix.has(k)) ix.set(k, f.de); }
  }
  return ix;
}

export function originalitat(text: string, indexos: Index[], R: ReglesOriginalitat): ResultatOriginalitat {
  const m = mots(text), n = R.seguides;
  const formula = new Array<boolean>(m.length).fill(false), presa = new Array<Font['de'] | undefined>(m.length).fill(undefined);
  for (const f of R.formules.map(mots)) {
    for (let i = 0; i + f.length <= m.length; i++) if (f.every((w, k) => m[i + k] === w)) formula.fill(true, i, i + f.length);
  }
  for (let i = 0; i + n <= m.length; i++) {
    const k = m.slice(i, i + n).join(' ');
    const ix = indexos.find((x) => x.has(k));
    if (ix) for (let j = i; j < i + n; j++) if (presa[j] === undefined) presa[j] = ix.get(k)!;
  }
  const compten = m.map((_, i) => i).filter((i) => !formula[i]);
  const preses = compten.filter((i) => presa[i] !== undefined);
  const p = compten.length ? preses.length / compten.length : 0;
  const factor = p <= R.lliure ? 1 : p >= R.copia ? R.factor_copia : 1 - (1 - R.factor_copia) * (p - R.lliure) / (R.copia - R.lliure);
  const quants = new Map<Font['de'], number>();
  for (const i of preses) quants.set(presa[i]!, (quants.get(presa[i]!) ?? 0) + 1);
  const de = factor < 1 ? [...quants].sort((a, b) => b[1] - a[1])[0][0] : null;
  return { presa: p, factor, copia: p >= R.copia, de };
}
