/* Sortida del motor: un arbre petit i semàntic, sense HTML ni DOM. La interfície el converteix
   en HTML (src/ui/html.ts); les proves el poden llegir com a text. */

export type Node = string | Element;

export interface Element {
  /** b, i, span, div i br són marques de presentació; enllac és una ordre clicable; paraula, una paraula del quadern. */
  k: 'b' | 'i' | 'span' | 'div' | 'br' | 'enllac' | 'paraula';
  /** Classe de presentació (rname, verse, dim…). */
  c?: string;
  /** Per a enllac: l'ordre que s'executa en clicar. */
  ordre?: string;
  /** Per a paraula: la definició. */
  titol?: string;
  f?: Node[];
}

/** Una entrada del foli: un paràgraf amb la seva classe (room, npc, sys, err, hint, gain…). */
export interface Linia { classe: string; f: Node[] }

export const br = (): Element => ({ k: 'br' });
export const el = (k: Element['k'], c: string | undefined, ...f: Node[]): Element => (c ? { k, c, f } : { k, f });
export const enllac = (ordre: string, ...f: Node[]): Element => ({ k: 'enllac', ordre, f: f.length ? f : [ordre] });

/** Uneix llistes de nodes amb un separador. */
export function uneix(parts: Node[][], sep: Node[] | string): Node[] {
  const s = typeof sep === 'string' ? [sep] : sep;
  const r: Node[] = [];
  parts.forEach((p, i) => { if (i) r.push(...s); r.push(...p); });
  return r;
}

/** Text pla d'uns nodes (per a proves, títols i atributs). */
export function textPla(f: Node[]): string {
  return f.map((n) => (typeof n === 'string' ? n : n.k === 'br' ? '\n' : textPla(n.f || []))).join('');
}
