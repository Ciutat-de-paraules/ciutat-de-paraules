/* Estat de la partida, sortida al foli i text del contingut. És la capa de baix: no crida cap altra. */
import type { Contingut } from '../contingut/carrega.ts';
import type { Genere, Sala, TextRic } from '../contingut/esquemes.ts';
import { alternativa, plega, valoradorF3, type Valorador } from '../metrica/valoracio.ts';
import type { ClauText } from './claus.ts';
import type { Estat } from './estat.ts';
import { el, type Linia, type Node, textPla } from './sortida.ts';
import { renderRic, type Context } from './text.ts';
import { type Entorn, escapaRe, type Vars } from './tipus.ts';

export abstract class Nucli {
  protected S: Estat | null = null;

  protected sortida: Linia[] = [];

  protected readonly C: Contingut;

  protected readonly E: Entorn;

  protected readonly rnd: () => number;

  /** Sinònims de les ordres, ja plegats. */
  protected readonly verbs: Record<string, string[]>;

  protected readonly dirs: Record<string, string>;

  protected readonly re: Record<string, RegExp>;

  protected readonly V: Valorador;

  protected readonly assistida: boolean;

  constructor(contingut: Contingut, entorn: Entorn = {}) {
    this.C = contingut;
    this.E = entorn;
    this.rnd = entorn.aleatori ?? Math.random;
    this.V = entorn.valorador ?? valoradorF3;
    this.assistida = entorn.assistida ?? true;
    const O = contingut.ordres;
    this.verbs = {};
    for (const [k, l] of Object.entries(O.verbs)) this.verbs[k] = l.map((x) => (x.includes(' ') ? x : plega(x))).filter(Boolean);
    this.dirs = {};
    for (const [d, def] of Object.entries(O.direccions)) for (const s of def.sinonims) this.dirs[plega(s)] = d;
    // Els articles acabats en apòstrof van enganxats al mot; la resta, separats per un espai («sa sastressa» ≠ «sastressa»).
    const article = (l: string[]) => new RegExp('^(?:' + l.map((x) => escapaRe(x) + (x.endsWith("'") ? '' : ' ')).join('|') + ')');
    const llargues = (l: string[]) => [...l].sort((a, b) => b.length - a.length);
    this.re = {
      anarPrep: new RegExp('^' + alternativa(O.anar_preposicions) + '$'),
      llocPrep: new RegExp('^' + alternativa(llargues(O.lloc_preposicions)) + ' '),
      llocArt: article(O.lloc_articles),
      detallArt: article(O.detall_articles),
      pnjArt: new RegExp('^' + alternativa(O.pnj_articles) + ' '),
      pnjApos: new RegExp('^' + escapaRe(O.pnj_apostrof)),
      pregunta: new RegExp('^(.*?)\\s*' + alternativa(O.pregunta_preposicions) + '\\s+(.+)$'),
      dona: new RegExp('^(.+?)\\s+' + escapaRe(O.dona_preposicio) + '\\s+(.+)$'),
      llegeixObra: new RegExp(O.llegeix_obra),
      cancel: new RegExp('^' + escapaRe(plega(O.cancel_prefix))),
      femeni: new RegExp(O.genere_femeni),
      masculi: new RegExp(O.genere_masculi)
    };
  }

  /** Text pla d'una clau de textos.yaml (per a la interfície). */
  textPla(clau: ClauText, vars: Vars = {}): string {
    return textPla(this.T(clau, vars));
  }

  protected buida(): Linia[] { const r = this.sortida; this.sortida = []; return r; }

  protected diu(f: Node[], classe = ''): void { this.sortida.push({ classe, f }); }

  protected g(m: string, f: string): string { return this.S && this.S.genere === 'f' ? f : m; }

  protected ctx(vars: Vars = {}): Context {
    return {
      g: (m, f) => this.g(m, f),
      variable: (nom, arg) => {
        if (arg !== undefined) {
          if (nom === 'pnj') return this.C.pnj[arg] ? [el('b', 'np', this.C.pnj[arg].nom)] : undefined;
          if (nom === 'paraula') return this.C.vocabulari[arg] ? [this.w(arg)] : undefined;
          if (nom === 'objecte') return this.C.objectes[arg] ? [this.it(arg)] : undefined;
          if (nom === 'cap') return [el('span', 'cap', arg)];
          if (nom === 'copia') return this.C.missions[arg]?.copia ? [this.C.missions[arg].copia!.text] : undefined;
          return undefined;
        }
        if (nom in vars) { const v = vars[nom]; return Array.isArray(v) ? v : [String(v)]; }
        if (nom.startsWith('origen.') && this.S) {
          const o = this.C.origens[this.S.origen] as unknown as Record<string, string>;
          const v = o[nom.slice(7)];
          return v === undefined ? undefined : [v];
        }
        return undefined;
      }
    };
  }

  /** Text de textos.yaml amb les variables donades. */
  protected T(clau: ClauText, vars: Vars = {}): Node[] {
    const t = this.C.textos[clau];
    if (t === undefined) throw new Error(`falta el text «${clau}» a contingut/comu/textos.yaml`);
    return renderRic(t, this.ctx(vars));
  }

  /** Text del contingut (sales, PNJ, missions…). */
  protected R(t: TextRic, vars: Vars = {}): Node[] { return renderRic(t, this.ctx(vars)); }

  protected w(id: string): Node {
    const P = this.C.vocabulari[id];
    return { k: 'paraula', titol: P ? P.definicio : '', f: [P ? P.text : id] };
  }

  protected it(id: string): Node { return el('span', 'it', this.C.objectes[id].nom); }

  protected np(id: string): Node { return el('b', 'np', this.C.pnj[id].nom); }

  protected pick<T>(a: T[]): T { return a[Math.floor(this.rnd() * a.length)]; }

  protected textDe(t: string): string { return this.R(t).map((n) => (typeof n === 'string' ? n : '')).join(''); }

  protected qs(k: string): number { return this.S!.missions[k] || 0; }

  protected te(id: string): boolean { return this.S!.inventari.indexOf(id) >= 0; }

  protected treu(id: string): void { const i = this.S!.inventari.indexOf(id); if (i >= 0) this.S!.inventari.splice(i, 1); }

  protected dona(id: string): void { this.S!.inventari.push(id); this.diu(this.T('reps', { objecte: [this.it(id)] }), 'gain'); }

  /** Formes del gènere amb article, per als textos: {un_genere}, {el_genere}, {del_genere}. */
  protected formes(G: Genere): Vars { return { un_genere: G.formes.un, el_genere: G.formes.el, del_genere: G.formes.del }; }

  protected sala(id = this.S!.sala): Sala { return this.C.sales[id]; }

  /* ---------- desat ---------- */

  protected desaAuto(): void { if (this.S && !(this.S.mode && this.S.mode.t === 'crea')) this.desa(); }
  protected desa(): void { try { this.E.magatzem?.escriu(JSON.stringify(this.S)); } catch { /* sense desat */ } }
}
