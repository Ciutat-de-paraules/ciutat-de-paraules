/* Recursos d'ofici («flors de retòrica») que es poden trobar amb regles, sense entendre el text.
   Funcions pures, sense text de joc: el motor en posa els noms (contingut/comu/textos.yaml, «recurs_*»). */
import { plega } from './valoracio.ts';

export const RECURSOS = ['anafora', 'alliteracio', 'parallelisme', 'comparacio', 'leixa_pren'] as const;
export type Recurs = (typeof RECURSOS)[number];

/** Punts dels recursos (contingut/comu/regles.yaml, «ofici»). */
export interface ReglesOfici {
  punts: number;
  maxim: number;
  /** Mots iguals (plegats) que no fan comparació encara que segueixin «com» («com es diu»). */
  no_comparacio: string[];
}

export interface RecursTrobat { recurs: Recurs; /** On és: els mots del text (plegats) que el fan. */ mostra: string }

/** So inicial d'un mot plegat, si comença per consonant («ciutat» i «sol» comencen igual; «casa» i «quan», també).
    La b i la v es distingeixen, com a Mallorca. */
function soInicial(w: string): string | null {
  if (/^(qu|k|c(?![eiç]))/.test(w)) return 'k';
  if (/^(c[ei]|ç|s)/.test(w)) return 's';
  if (/^(g[ei]|j)/.test(w)) return 'j';
  return /^[aeiouh]/.test(w) || !w ? null : w[0];
}

/** Troba els recursos d'uns versos, o d'una prosa (que es parteix per les pauses). */
export function recursos(linies: string[], tipus: 'vers' | 'prosa', funcionals: Set<string>, R: ReglesOfici): RecursTrobat[] {
  const trossos = (tipus === 'vers' ? linies : linies.join(' ').split(/[.;:!?,]+/)).map((l) => plega(l)).filter(Boolean);
  const M = trossos.map((t) => t.split(/[ ']/).filter(Boolean));
  const troba: Partial<Record<Recurs, string>> = {};
  const posa = (r: Recurs, mostra: string) => { troba[r] ??= mostra; };
  const contingut = (w: string) => w.length > 2 && !funcionals.has(w);

  for (let i = 0; i < M.length; i++) {
    const a = M[i], b = M[i + 1];
    // Al·literació: tres mots de contingut diferents, d'un mateix vers o tros, que comencen amb el mateix so.
    if (a.length <= 14) {
      const sons = new Map<string, Set<string>>();
      for (const w of a.filter(contingut)) { const s = soInicial(w); if (s) sons.set(s, (sons.get(s) ?? new Set()).add(w)); }
      for (const ws of sons.values()) if (ws.size >= 3) posa('alliteracio', [...ws].join(', '));
    }
    if (!b || trossos[i] === trossos[i + 1]) continue;
    // Anàfora: dos versos o trossos seguits, diferents, que comencen igual (dos mots, o un de contingut).
    if (a.length > 2 && b.length > 2) {
      if (a[0] === b[0] && a[1] === b[1]) posa('anafora', `${a[0]} ${a[1]}`);
      else if (a[0] === b[0] && contingut(a[0])) posa('anafora', a[0]);
    }
    // Paral·lelisme: el mateix motlle, amb els mateixos mots de lligar i altres mots de contingut.
    const motlle = (m: string[]) => m.map((w) => (funcionals.has(w) ? w : '*')).join(' ');
    const ma = motlle(a), lliga = a.filter((w) => funcionals.has(w)).length;
    if (lliga >= 2 && a.length - lliga >= 2 && ma === motlle(b)) posa('parallelisme', `${trossos[i]} / ${trossos[i + 1]}`);
    // Leixa-pren: el darrer mot d'un vers torna al començament del següent.
    const darrer = a[a.length - 1];
    if (tipus === 'vers' && contingut(darrer) && b.slice(0, 3).includes(darrer)) posa('leixa_pren', darrer);
  }
  // Comparació: «com un…», «com el…», «com tu», «més … que», «semblant a…».
  for (const t of trossos) {
    const m = t.match(/\b(?:com|igual que|talment|mes \w+ que|tan \w+ com) (?:l'\S+|(?:un|una|uns|unes|el|la|els|les|es|sa|ses|en|na) \S+|(?:tu|jo|ell|ella|si)\b)|\bsemblant a \S+/);
    if (m && !R.no_comparacio.some((x) => m[0].startsWith(x))) posa('comparacio', m[0]);
  }
  return RECURSOS.filter((r) => troba[r]).map((r) => ({ recurs: r, mostra: troba[r]! }));
}
