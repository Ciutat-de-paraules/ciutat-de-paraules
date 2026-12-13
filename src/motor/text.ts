/* Marques del text de joc (contingut/*.yaml):
     [[ordre]] o [[ordre|etiqueta]]   ordre clicable
     {g:masculí|femení}               variant segons el gènere del jugador
     {pnj:id} {paraula:id} {objecte:id} {cap:C}   noms i caplletra
     {variable}                       valor que dona el motor (nom, preu, dia…)
     **negreta**  *cursiva*  ~tènue~  salt de línia = \n
   Un TextRic pot ser una llista de trossos: text, { conte: … } o { vers: … }. */
import type { TextRic } from '../contingut/esquemes.ts';
import { br, el, type Element, type Node, textPla } from './sortida.ts';

type Tros =
  | { t: 'text'; v: string }
  | { t: 'br' }
  | { t: 'enllac'; ordre: Tros[]; etiqueta: Tros[] | null }
  | { t: 'var'; nom: string; arg?: string; alt?: string[] }
  | { t: 'marca'; k: 'b' | 'i' | 'dim'; f: Tros[] };

export interface Context {
  /** Variant de gènere. */
  g(m: string, f: string): string;
  /** Resol {nom} o {nom:arg}. Retorna undefined si la variable no existeix. */
  variable(nom: string, arg?: string): Node[] | undefined;
}

const cache = new Map<string, Tros[]>();

export function analitza(s: string): Tros[] {
  let t = cache.get(s);
  if (!t) { t = analitzaTros(s); cache.set(s, t); }
  return t;
}

function analitzaTros(s: string): Tros[] {
  const sortida: Tros[] = [];
  const pila: { k: 'b' | 'i' | 'dim'; f: Tros[] }[] = [];
  const actual = () => (pila.length ? pila[pila.length - 1].f : sortida);
  let buf = '';
  const buida = () => { if (buf) { actual().push({ t: 'text', v: buf }); buf = ''; } };
  const tanca = (k: 'b' | 'i' | 'dim') => {
    buida();
    if (pila.length && pila[pila.length - 1].k === k) { const m = pila.pop()!; actual().push({ t: 'marca', k: m.k, f: m.f }); }
    else pila.push({ k, f: [] });
  };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '[' && s[i + 1] === '[') {
      const fi = s.indexOf(']]', i + 2);
      if (fi < 0) throw new Error(`enllaç sense tancar: ${s}`);
      buida();
      const dins = s.slice(i + 2, fi), barra = dins.indexOf('|');
      actual().push(barra < 0
        ? { t: 'enllac', ordre: analitzaTros(dins), etiqueta: null }
        : { t: 'enllac', ordre: analitzaTros(dins.slice(0, barra)), etiqueta: analitzaTros(dins.slice(barra + 1)) });
      i = fi + 1;
    } else if (c === '{') {
      const fi = s.indexOf('}', i + 1);
      if (fi < 0) throw new Error(`variable sense tancar: ${s}`);
      buida();
      const dins = s.slice(i + 1, fi), dp = dins.indexOf(':');
      if (dp < 0) actual().push({ t: 'var', nom: dins });
      else if (dins.slice(0, dp) === 'g') actual().push({ t: 'var', nom: 'g', alt: dins.slice(dp + 1).split('|') });
      else actual().push({ t: 'var', nom: dins.slice(0, dp), arg: dins.slice(dp + 1) });
      i = fi;
    } else if (c === '*' && s[i + 1] === '*') { tanca('b'); i++; }
    else if (c === '*') tanca('i');
    else if (c === '~') tanca('dim');
    else if (c === '\n') { buida(); actual().push({ t: 'br' }); }
    else buf += c;
  }
  buida();
  if (pila.length) throw new Error(`marca sense tancar (${pila[pila.length - 1].k}): ${s}`);
  return sortida;
}

function renderTros(tr: Tros[], ctx: Context): Node[] {
  const r: Node[] = [];
  for (const t of tr) {
    switch (t.t) {
      case 'text': r.push(t.v); break;
      case 'br': r.push(br()); break;
      case 'marca': r.push(t.k === 'dim' ? el('span', 'dim', ...renderTros(t.f, ctx)) : el(t.k, undefined, ...renderTros(t.f, ctx))); break;
      case 'enllac': {
        const ordre = textPla(renderTros(t.ordre, ctx));
        r.push({ k: 'enllac', ordre, f: t.etiqueta ? renderTros(t.etiqueta, ctx) : [ordre] });
        break;
      }
      case 'var': {
        if (t.alt) { r.push(ctx.g(t.alt[0] ?? '', t.alt[1] ?? '')); break; }
        const v = ctx.variable(t.nom, t.arg);
        if (v === undefined) throw new Error(`variable desconeguda: {${t.nom}${t.arg !== undefined ? ':' + t.arg : ''}}`);
        r.push(...v);
      }
    }
  }
  return r;
}

/** Converteix un text amb marques en nodes de sortida. */
export function renderText(s: string, ctx: Context): Node[] {
  return renderTros(analitza(s), ctx);
}

/** Converteix un TextRic (text o llista amb contes i versos) en nodes. */
export function renderRic(t: TextRic, ctx: Context): Node[] {
  if (typeof t === 'string') return renderText(t, ctx);
  const r: Node[] = [];
  for (const p of t) {
    if (typeof p === 'string') r.push(...renderText(p, ctx));
    else if ('conte' in p) r.push(el('div', 'tale', ...renderText(p.conte, ctx)));
    else r.push(el('div', 'verse', ...renderText(p.vers, ctx)));
  }
  return r;
}

/** Totes les variables que fa servir un text (per al validador). */
export function variablesDe(t: TextRic): { nom: string; arg?: string }[] {
  const r: { nom: string; arg?: string }[] = [];
  const recorre = (tr: Tros[]) => tr.forEach((x) => {
    if (x.t === 'var' && !x.alt) r.push({ nom: x.nom, arg: x.arg });
    if (x.t === 'enllac') { recorre(x.ordre); if (x.etiqueta) recorre(x.etiqueta); }
    if (x.t === 'marca') recorre(x.f);
  });
  const textos = typeof t === 'string' ? [t] : t.map((p) => (typeof p === 'string' ? p : 'conte' in p ? p.conte : p.vers));
  textos.forEach((s) => recorre(analitza(s)));
  return r;
}

export type { Element };
