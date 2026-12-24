/* Motor de regles. Port de referencia/prototip/game.js amb el text tret a contingut/.
   No depèn del DOM: rep ordres en text i torna línies de sortida (src/motor/sortida.ts). */
import type { Contingut } from '../contingut/carrega.ts';
import type { Condicio, CondicioSimple, Efecte, Genere, Missio, ReglaDialeg, Sala, Talent, TextRic } from '../contingut/esquemes.ts';
import type { AnalisiVers } from '../metrica/metrica.ts';
import { alternativa, coherenciaVers, desviacio, plega, type ReglesProsa, valoradorF3, type Valorador } from '../metrica/valoracio.ts';
import type { ClauText } from './claus.ts';
import type { Estat, Mode } from './estat.ts';
import { el, enllac, type Linia, type Node, textPla, uneix } from './sortida.ts';
import { renderRic, type Context } from './text.ts';

export interface Magatzem { llegeix(): string | null; escriu(dades: string): void; esborra(): void }

/** El que el motor demana a l'entorn (interfície o proves). Tot és opcional. */
export interface Entorn {
  /** Il·lustració del lloc: id de sala, 'escriptori' quan es compon, o null. */
  escena?(id: string | null): void;
  /** Retrat del personatge amb qui es parla (id de PNJ) o null per tornar a l'escena. */
  retrat?(id: string | null, nom: string | null): void;
  obreMapa?(): void;
  /** L'ordre «talents» (sense res més) obre l'arbre de talents, si la interfície en té. */
  obreTalents?(): void;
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

type Vars = Record<string, Node[] | string | number>;
interface CtxCond { qualitat?: number; fidelitat?: number; text?: string }

export { plega };

export function romana(n: number): string {
  let r = '';
  const t: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  t.forEach((p) => { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
  return r;
}

const escapaRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class Motor {
  private S: Estat | null = null;
  private sortida: Linia[] = [];
  private readonly C: Contingut;
  private readonly E: Entorn;
  private readonly rnd: () => number;
  /** Sinònims de les ordres, ja plegats. */
  private readonly verbs: Record<string, string[]>;
  private readonly dirs: Record<string, string>;
  private readonly re: Record<string, RegExp>;
  private readonly V: Valorador;
  private readonly assistida: boolean;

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

  /* ---------- API ---------- */

  /** Comença: carrega la partida desada o en crea una de nova. Torna les línies inicials. */
  inicia(): Linia[] {
    this.sortida = [];
    if (this.carrega() && this.S!.nom) {
      this.titol(this.R(this.C.capitol.benvinguda, { nom: this.S!.nom }));
      this.mira();
    } else this.partidaNova();
    return this.buida();
  }

  /** Executa una ordre del jugador i torna el que s'escriu al foli. */
  ordre(cru: string): Linia[] {
    this.sortida = [];
    this.cmd(cru);
    return this.buida();
  }

  estat(): Estat | null { return this.S; }

  vista(): Vista | null {
    const S = this.S;
    if (!S) return null;
    const R = this.sala();
    return {
      estat: S,
      sales: Object.values(this.C.sales).map((r) => ({ id: r.id, nom: r.nom, vista: !!S.vistes[r.id], mapa: r.mapa, destacada: !!r.destacada, interior_de: r.interior_de })),
      sala: S.sala,
      nomSala: R.nom,
      sortides: Object.entries(R.sortides).map(([d, to]) => ({ dir: d, nomDir: this.C.ordres.direccions[d as keyof typeof R.sortides]!.nom, nomSala: this.C.sales[to!].nom })),
      hora: this.hora(),
      rellotge: this.rellotge(),
      data: this.textPla('data', this.dataVars(S.dia)),
      titol: S.nivell ? this.titolNivell(S.nivell) : '',
      nivellRoma: romana(S.nivell || 1),
      maxAnim: this.maxAnim(),
      seguent: S.nivell < this.C.regles.nivells.length ? this.C.regles.nivells[S.nivell].saber : S.saber,
      anterior: this.C.regles.nivells[S.nivell - 1]?.saber ?? 0,
      estadistiques: Object.fromEntries(Object.entries(this.C.regles.estadistiques).map(([k, v]) => [k, v.nom])),
      mode: S.mode ? S.mode.t : null,
      missio: Object.values(this.C.missions).find((m) => this.qs(m.id) === 1)?.nom ?? null,
      totalParaules: Object.keys(this.C.vocabulari).length,
      escriptura: this.vistaEscriptura()
    };
  }

  /** Accions possibles en l'estat actual (mode assistit, D08). No canvia l'estat.
      Cada ordre és la que el jugador podria escriure; el text lliure (nom, versos, còpia, resposta) no hi és. */
  accions(): Accio[] {
    const S = this.S;
    if (!S) return [];
    const O = this.C.ordres, V = (k: string) => O.verbs[k][0];
    const a: Accio[] = [];
    const posa = (grup: GrupAccio, ordre: string, etiqueta: string, prepara = false) =>
      a.push(prepara ? { ordre, etiqueta, grup, prepara } : { ordre, etiqueta, grup });

    if (S.mode && S.mode.t === 'crea') {
      if (S.mode.pas === 1) {
        posa('crea', this.textPla('ordre_allot'), this.textPla('accio_allot'));
        posa('crea', this.textPla('ordre_allota'), this.textPla('accio_allota'));
      } else if (S.mode.pas === 2) {
        Object.values(this.C.origens).forEach((Or, i) => posa('crea', String(i + 1), textPla(this.R(Or.etiqueta))));
      }
      return a;
    }
    if (S.mode && S.mode.t === 'escriu') {
      if (this.C.generes[S.mode.genere].tipus !== 'vers') posa('composicio', O.fi_prosa, this.textPla('accio_fi'));
      if (S.mode.pendent !== undefined) posa('composicio', this.textPla('ordre_deixa'), this.textPla('accio_deixa'));
      posa('composicio', this.textPla('ordre_cancel'), this.textPla('accio_cancel'));
      return a;
    }
    if (S.mode && S.mode.t === 'copia') { posa('composicio', this.textPla('ordre_cancel'), this.textPla('accio_cancel')); return a; }

    const R = this.sala(), presents = this.presents();
    for (const [d, to] of Object.entries(R.sortides)) {
      const nom = O.direccions[d as keyof typeof R.sortides]!.nom;
      posa('camins', nom, this.textPla('accio_sortida', { direccio: nom, sala: this.C.sales[to!].nom }));
    }
    for (const id of presents) posa('parla', this.textPla('ordre_parla', { pnj: this.C.pnj[id].alies[0] }), this.C.pnj[id].nom);
    for (const k of Object.keys(R.detalls ?? {})) posa('examina', this.textPla('ordre_examina', { cosa: k }), k);
    for (const A of R.ven ?? []) {
      if (A.nomes_de_dia && this.nit()) continue;
      posa('coses', `${V('comprar')} ${A.mots[0]}`, this.textPla('accio_compra', { cosa: A.mots[0] }));
    }
    for (const iid of [...new Set(S.inventari)]) {
      const Ob = this.C.objectes[iid];
      for (const id of presents) {
        if (!this.repPnj(id, iid)) continue;
        posa('coses', `${V('donar')} ${Ob.alies[0]} ${O.dona_preposicio} ${this.C.pnj[id].alies[0]}`, this.textPla('accio_dona', { objecte: Ob.nom, pnj: this.C.pnj[id].nom }));
      }
      if (Ob.menjar) posa('coses', `${V('menjar')} ${Ob.alies[0]}`, this.textPla('accio_menja', { objecte: Ob.nom }));
    }
    const lletra = this.compleix(this.C.capitol.lletra);
    for (const g of this.generesDisponibles()) {
      const G = this.C.generes[g];
      if (this.esOral(G) || lletra) posa('escriptura', this.textPla('ordre_escriu', { genere: g }), this.textPla('accio_escriu', { genere: G.nom }));
    }
    if (this.missioCopia()) posa('escriptura', V('copiar'), this.textPla('accio_copia'));
    if (this.efectes().some((E) => E.contar)) {
      const C = S.contades ?? {}, oients = this.oients();
      for (const n of this.obresContables()) {
        const id = oients.find((p) => !C[`${p}:${n}`]);
        if (id) posa('escriptura', `${V('contar')} ${n} ${O.dona_preposicio} ${this.C.pnj[id].alies[0]}`,
          this.textPla('accio_conta', { obra: `${n}. ${this.C.generes[S.obres[n - 1].genere].nom}`, pnj: this.C.pnj[id].nom }));
      }
    }
    if (Object.values(this.C.missions).some((m) => m.endevinalla && m.endevinalla.sala === S.sala && this.qs(m.id) === 1)) {
      posa('escriptura', V('respondre'), this.textPla('accio_respon'), true);
    }
    if (S.sala === this.C.capitol.sala_descans) posa('tu', V('dormir'), this.textPla('accio_dorm'));
    posa('tu', V('esperar'), this.textPla('accio_espera'));
    if (S.puntsTalent > 0) {
      for (const T of Object.values(this.C.talents)) {
        if (this.tal(T.id) || !S.branques[T.branca] || S.nivell < T.nivell || (T.requereix && !this.tal(T.requereix))) continue;
        posa('tu', `${V('aprendre')} ${T.id}`, this.textPla('accio_apren', { talent: T.nom }));
      }
    }
    if (S.puntsEstad > 0) {
      for (const [k, E] of Object.entries(this.C.regles.estadistiques)) {
        if (S.estad[k] < 10) posa('tu', `${V('millorar')} ${E.nom.toLowerCase()}`, this.textPla('accio_millora', { estadistica: E.nom }));
      }
    }
    return a;
  }

  /** Text pla d'una clau de textos.yaml (per a la interfície). */
  textPla(clau: ClauText, vars: Vars = {}): string {
    return textPla(this.T(clau, vars));
  }

  /* ---------- sortida i text ---------- */

  private buida(): Linia[] { const r = this.sortida; this.sortida = []; return r; }
  private diu(f: Node[], classe = ''): void { this.sortida.push({ classe, f }); }
  private titol(sub: Node[]): void {
    this.diu([el('div', 'title', this.C.capitol.titol), el('div', 'sub', ...sub)], 'intro');
  }

  private g(m: string, f: string): string { return this.S && this.S.genere === 'f' ? f : m; }

  private ctx(vars: Vars = {}): Context {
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
  private T(clau: ClauText, vars: Vars = {}): Node[] {
    const t = this.C.textos[clau];
    if (t === undefined) throw new Error(`falta el text «${clau}» a contingut/comu/textos.yaml`);
    return renderRic(t, this.ctx(vars));
  }
  /** Text del contingut (sales, PNJ, missions…). */
  private R(t: TextRic, vars: Vars = {}): Node[] { return renderRic(t, this.ctx(vars)); }

  private w(id: string): Node {
    const P = this.C.vocabulari[id];
    return { k: 'paraula', titol: P ? P.definicio : '', f: [P ? P.text : id] };
  }
  private it(id: string): Node { return el('span', 'it', this.C.objectes[id].nom); }
  private np(id: string): Node { return el('b', 'np', this.C.pnj[id].nom); }
  private pick<T>(a: T[]): T { return a[Math.floor(this.rnd() * a.length)]; }

  /* ---------- vocabulari i objectes ---------- */

  private apren(id: string): void {
    const S = this.S!;
    if (!this.C.vocabulari[id] || S.paraules[id]) return;
    S.paraules[id] = 1;
    this.diu(this.T('paraula_nova', { paraula: [this.w(id)], definicio: this.C.vocabulari[id].definicio }), 'gain');
    this.guanyaSaber(5, true);
  }
  private te(id: string): boolean { return this.S!.inventari.indexOf(id) >= 0; }
  private dona(id: string): void { this.S!.inventari.push(id); this.diu(this.T('reps', { objecte: [this.it(id)] }), 'gain'); }
  private treu(id: string): void { const i = this.S!.inventari.indexOf(id); if (i >= 0) this.S!.inventari.splice(i, 1); }

  /* ---------- talents i nivells ---------- */

  private tal(k: string): boolean { return !!this.S!.talents[k]; }
  /** Efectes dels talents que té el jugador. */
  private efectes(): Talent['efectes'][] { return Object.keys(this.S!.talents).map((k) => this.C.talents[k].efectes); }
  /** Rang d'un talent dins el seu camí (1 + els talents que requereix, en cadena). */
  private rang(k: string): number { let n = 1, T = this.C.talents[k]; while (T.requereix) { n++; T = this.C.talents[T.requereix]; } return n; }
  private titolNivell(l: number): string {
    return this.textDe(this.C.regles.nivells[l - 1].titol);
  }
  private textDe(t: string): string { return this.R(t).map((n) => (typeof n === 'string' ? n : '')).join(''); }
  private maxAnim(): number { return 10 + 2 * (this.S!.nivell - 1); }
  private guanyaSaber(n: number, silenci = false): void {
    const S = this.S!, LV = this.C.regles.nivells;
    S.saber += n;
    if (!silenci) this.diu(this.T('saber_guany', { n }), 'gain');
    while (S.nivell < LV.length && S.saber >= LV[S.nivell].saber) {
      S.nivell++; S.puntsTalent++; S.puntsEstad++; S.anim = this.maxAnim();
      this.diu(this.T('nivell_nou', { nivell: romana(S.nivell), titol: this.titolNivell(S.nivell) }), 'lvl');
    }
  }

  /* ---------- temps ---------- */

  private hora(): string {
    let h = this.C.regles.hores[0].nom;
    this.C.regles.hores.forEach((x) => { if (this.S!.minut >= x.minut) h = x.nom; });
    return h;
  }
  private nit(): boolean { const n = this.C.regles.nit; return this.S!.minut >= n.des_de || this.S!.minut < n.fins_a; }
  private rellotge(): string {
    const h = Math.floor(this.S!.minut / 60), m = this.S!.minut % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }
  private data(): Node[] { return this.T('data', this.dataVars(this.S!.dia)); }
  /** Data d'un dia de la partida. «dia» es compta des del primer dia del mes inicial i pot passar de final de mes. */
  private dataVars(dia: number): Vars {
    const K = this.C.regles.calendari, A = K.any_comenca;
    let mes = K.mes_inicial, any = 0, d = dia;
    while (d > K.mesos[mes - 1].dies) {
      d -= K.mesos[mes - 1].dies;
      if (mes === A.mes && A.dia > 1) any++;
      mes = mes === K.mesos.length ? 1 : mes + 1;
      if (mes === A.mes && A.dia === 1) any++;
    }
    if (mes === A.mes && A.dia > 1 && d >= A.dia) any++;
    return { dia: romana(d), xifra: d, de_mes: K.mesos[mes - 1].de, any: K.anys[Math.min(any, K.anys.length - 1)] };
  }
  /** Comença un dia nou. Fins que arriba el moment que espera el capítol, la data no passa del límit;
      la jornada sí que avança (la fan servir les coses que només es poden fer un cop al dia). */
  private nouDia(): void {
    const S = this.S!, L = this.C.capitol.limit_dia;
    S.jornada = this.jornada() + 1;
    if (!(L && this.qs(L.fins_missio) < 1 && S.dia >= L.dia)) S.dia++;
  }
  private jornada(): number { return this.S!.jornada ?? this.S!.dia; }
  private passa(m: number): void {
    const S = this.S!, abans = this.hora();
    S.minut += m;
    if (S.minut >= 1440) { S.minut -= 1440; this.nouDia(); }
    const despres = this.hora();
    if (despres !== abans) {
      const h = this.C.regles.hores.find((x) => x.nom === despres);
      if (h) this.diu(this.T('campana', { text: h.campana }), 'bell');
    }
  }

  /* ---------- condicions i efectes ---------- */

  private qs(k: string): number { return this.S!.missions[k] || 0; }

  private compleix(c: Condicio | undefined, x: CtxCond = {}): boolean {
    if (!c) return true;
    const llista = Array.isArray(c) ? c : [c];
    return llista.every((s) => this.compleixSimple(s, x));
  }
  private compleixSimple(c: CondicioSimple, x: CtxCond): boolean {
    const S = this.S!;
    if (c.missio !== undefined) {
      const q = this.qs(c.missio);
      if (c.estat !== undefined && q !== c.estat) return false;
      if (c.estat_menor !== undefined && !(q < c.estat_menor)) return false;
      if (c.estat_minim !== undefined && !(q >= c.estat_minim)) return false;
    }
    if (c.te !== undefined && !this.te(c.te)) return false;
    if (c.estadistica !== undefined && !(S.estad[c.estadistica] >= c.minim!)) return false;
    if (c.nit !== undefined && this.nit() !== c.nit) return false;
    if (c.sala !== undefined && S.sala !== c.sala) return false;
    if (c.missions_completes && !c.missions_completes.every((m) => this.qs(m) === 2)) return false;
    if (c.qualitat_minima !== undefined && !((x.qualitat ?? 0) >= c.qualitat_minima)) return false;
    if (c.fidelitat_minima !== undefined && !((x.fidelitat ?? 0) >= c.fidelitat_minima)) return false;
    if (c.text_conte && !c.text_conte.some((m) => (x.text ?? '').indexOf(plega(m)) >= 0)) return false;
    if (c.talent !== undefined && !this.tal(c.talent)) return false;
    return true;
  }

  /** Executa uns efectes. Les missions d'inici automàtic comencen quan han acabat tots, no a mitja escena. */
  private executa(efs: Efecte[], x: CtxCond = {}, multSaber = 1): void {
    this.niuEfectes++;
    try { this.aplicaEfectes(efs, x, multSaber); } finally { this.niuEfectes--; }
    if (this.niuEfectes === 0) this.iniciaAutomatiques();
  }
  private niuEfectes = 0;

  private iniciaAutomatiques(): void {
    for (const m of Object.values(this.C.missions)) {
      if (m.inici_automatic && this.qs(m.id) === 0 && this.compleix(m.inici_automatic.si)) this.executa(m.inici_automatic.fa);
    }
  }

  private aplicaEfectes(efs: Efecte[], x: CtxCond, multSaber: number): void {
    const S = this.S!;
    for (const e of efs) {
      if (e.si !== undefined) { this.executa(this.compleix(e.si, x) ? e.fa! : e.altrament ?? [], x, multSaber); continue; }
      // Una missió ja acabada no es torna a acabar, ni es tornen a cobrar els efectes que la segueixen.
      if (e.completa !== undefined && this.qs(e.completa) === 2) return;
      if (e.dona !== undefined) this.dona(e.dona);
      else if (e.treu !== undefined) this.treu(e.treu);
      else if (e.inicia !== undefined) this.posaMissio(e.inicia, 1);
      else if (e.completa !== undefined) this.posaMissio(e.completa, 2);
      else if (e.apren !== undefined) this.apren(e.apren);
      else if (e.saber !== undefined) {
        const s = e.saber;
        if (typeof s === 'number') this.guanyaSaber(s);
        else {
          let n = s.base + (s.qualitat ?? 0) * (x.qualitat ?? 0);
          if (s.fidelitat) n += Math.max(0, (x.fidelitat ?? 0) - s.fidelitat.sobre) * s.fidelitat.factor;
          this.guanyaSaber(Math.round(n * (s.talents ? multSaber : 1)));
        }
      }
      else if (e.diners !== undefined) S.diners += e.diners;
      else if (e.paper !== undefined) S.paper += e.paper;
      else if (e.diu !== undefined) this.diu(this.R(e.diu), 'npc');
      else if (e.narra !== undefined) this.diu(this.R(e.narra), 'sys');
      else if (e.pista !== undefined) this.diu(this.R(e.pista), 'hint');
      else if (e.guany !== undefined) this.diu(this.R(e.guany), 'gain');
      else if (e.dia_minim !== undefined) { if (S.dia < e.dia_minim) { S.jornada = this.jornada() + e.dia_minim - S.dia; S.dia = e.dia_minim; } }
      else if (e.minut !== undefined) S.minut = e.minut;
      else if (e.situa !== undefined) { S.sala = e.situa; S.vistes[e.situa] = 1; this.E.retrat?.(null, null); this.E.escena?.(e.situa); }
      else if (e.bloc_sala !== undefined) this.diu([el('div', 'rname', ...this.R(e.bloc_sala.nom)), el('div', 'rdesc', ...this.R(e.bloc_sala.descripcio))], 'room');
      else if (e.neteja_imatges) { this.E.escena?.(null); this.E.retrat?.(null, null); }
      else if (e.fi_capitol !== undefined) {
        this.diu([el('div', 'end', ...this.R(e.fi_capitol, { obres: S.obres.length, titol: this.titolNivell(S.nivell), nivell: romana(S.nivell) }))], 'lvl');
        this.citaFinal();
      }
    }
  }

  /** Talent amb «cita_final»: en acabar el capítol es llegeix la millor obra d'aquell gènere. */
  private citaFinal(): void {
    for (const E of this.efectes()) {
      const Q = E.cita_final;
      if (!Q) continue;
      const millor = this.S!.obres.filter((o) => o.genere === Q.genere && o.qualitat >= Q.qualitat_minima).sort((a, b) => b.qualitat - a.qualitat)[0];
      if (!millor) continue;
      this.diu(this.T('cita_final', this.formes(this.C.generes[Q.genere])), 'sys');
      this.diu([el('div', 'tale', ...uneix(millor.text.split('\n').map((l) => [l]), [{ k: 'br' }]))], 'sys');
    }
  }

  /* ---------- contar (talent amb «contar») ---------- */

  /** Obres que es poden tornar a contar (número d'obra, començant per 1). */
  private obresContables(): number[] {
    const Q = this.efectes().map((E) => E.contar).filter((x) => !!x);
    return this.S!.obres.map((o, i) => (Q.some((q) => q!.generes.includes(o.genere) && o.qualitat >= q!.qualitat_minima) ? i + 1 : 0)).filter(Boolean);
  }
  /** Gent present que escolta i que avui encara no n'ha escoltada cap. */
  private oients(): string[] {
    const C = this.S!.contades ?? {};
    return this.presents().filter((id) => this.C.pnj[id].escolta && C[id] !== this.jornada());
  }

  private conta(rest: string): void {
    const S = this.S!;
    if (!this.efectes().some((E) => E.contar)) { this.diu(this.T('conta_sense_talent'), 'err'); return; }
    const m = rest.match(new RegExp('^(\\d+)(?:\\s+' + escapaRe(this.C.ordres.dona_preposicio) + '\\s+(.+))?$'));
    const contables = this.obresContables();
    if (!m) {
      const ll = contables.map((n) => [enllac(`${this.C.ordres.verbs.contar[0]} ${n}`, `${n}. ${this.C.generes[S.obres[n - 1].genere].nom}`)]);
      this.diu(ll.length ? this.T('conta_quina', { obres: uneix(ll, ', ') }) : this.T('conta_cap_obra'), 'err'); return;
    }
    const n = parseInt(m[1], 10);
    if (!S.obres[n - 1]) { this.diu(this.T('obra_inexistent'), 'err'); return; }
    if (!contables.includes(n)) { this.diu(this.T('conta_no_val'), 'err'); return; }
    const C = (S.contades ??= {});
    let id: string | undefined;
    if (m[2]) {
      id = this.trobaPnj(m[2]);
      if (!id) { this.diu(this.T('ningu_aixi'), 'err'); return; }
      if (!this.C.pnj[id].escolta) { this.diu(this.T('conta_no_escolta', { pnj: [this.np(id)] }), 'err'); return; }
      if (C[id] === this.jornada()) { this.diu(this.T('conta_avui', { pnj: [this.np(id)] }), 'err'); return; }
      if (C[`${id}:${n}`]) { this.diu(this.T('conta_ja', { pnj: [this.np(id)] }), 'err'); return; }
    } else {
      id = this.oients().find((p) => !C[`${p}:${n}`]);
      if (!id) { this.diu(this.T('conta_ningu'), 'err'); return; }
    }
    const O = S.obres[n - 1];
    C[id] = this.jornada(); C[`${id}:${n}`] = 1;
    this.E.retrat?.(id, this.C.pnj[id].nom);
    this.passa(30);
    this.diu(this.T('conta_escolta', { pnj: [this.np(id)], genere: this.C.generes[O.genere].nom }), 'npc');
    this.guanyaSaber(Math.round(O.qualitat / 5 * this.multSaber(O.genere)));
  }

  private posaMissio(k: string, v: number): void {
    const S = this.S!, M = this.C.missions[k];
    S.missions[k] = v;
    if (v === 1) this.diu(this.T('missio_nova', { nom: M.nom, objectiu: this.R(M.objectiu) }), 'quest');
    if (v === 2) this.diu(this.T('missio_completada', { nom: M.nom }), 'quest');
    for (const b of Object.values(this.C.branques)) {
      if (b.s_obre_amb === k && v === 2 && !S.branques[b.id]) { S.branques[b.id] = true; this.diu(this.R(b.avis), 'lvl'); }
    }
  }

  /* ---------- diàlegs ---------- */

  private parla(id: string): void {
    const n = this.C.pnj[id];
    this.E.retrat?.(id, n.nom);
    const fora = this.sortida;
    this.sortida = [];
    let linia: Node[] | null;
    try { linia = this.liniaDialeg(id); } finally { const dins = this.sortida; this.sortida = fora; this.pendents = dins; }
    this.diu([this.np(id), ': ', ...(linia ?? this.T('pnj_silenci'))], 'npc');
    this.sortida.push(...this.pendents); this.pendents = [];
    if (n.temes) {
      const temes = Object.keys(n.temes).map((k) => [enllac(this.textPla('ordre_pregunta', { pnj: n.alies[0], tema: k }), k)]);
      this.diu(this.T('temes_pista', { temes: uneix(temes, ', ') }), 'hint');
    }
    this.passa(5);
  }
  private pendents: Linia[] = [];

  private liniaDialeg(id: string): Node[] | null {
    const regles: ReglaDialeg[] = this.C.pnj[id].dialeg ?? [];
    for (const r of regles) {
      if ('altrament' in r) return this.R(this.pick(r.altrament));
      if (!this.compleix(r.si)) continue;
      if (r.fa) this.executa(r.fa);
      return r.diu === undefined ? null : this.R(r.diu);
    }
    return null;
  }

  /* ---------- escriptura ---------- */

  private generesDisponibles(): string[] {
    return Object.values(this.C.generes).filter((G) => !G.requereix_talent || this.tal(G.requereix_talent)).filter((G) => !G.bloquejat).map((G) => G.id);
  }

  /** Gènere que anomena el jugador: l'id, el nom, un plural o el nom amb article («goigs», «una glosa»). */
  private trobaGenere(q: string): Genere | undefined {
    const f = plega(q);
    return this.C.generes[f] ?? Object.values(this.C.generes).find((G) =>
      [G.nom, ...(G.alies ?? []), G.formes.un, G.formes.el].some((x) => plega(x) === f));
  }
  /** Formes del gènere amb article, per als textos: {un_genere}, {el_genere}, {del_genere}. */
  private formes(G: Genere): Vars { return { un_genere: G.formes.un, el_genere: G.formes.el, del_genere: G.formes.del }; }

  private comencaEscriure(gnom: string): void {
    const S = this.S!, G = this.trobaGenere(gnom);
    if (!G) {
      const ll = this.generesDisponibles().map((k) => [enllac(this.textPla('ordre_escriu', { genere: k }), k)]);
      this.diu(this.T('genere_quin', { generes: uneix(ll, ', ') }), 'err'); return;
    }
    if (G.requereix_talent && !this.tal(G.requereix_talent)) { this.diu(this.T('genere_sense_talent', { ...this.formes(G), talent: this.C.talents[G.requereix_talent].nom }), 'err'); return; }
    if (G.bloquejat) { this.diu(this.R(G.bloquejat), 'err'); return; }
    const client = !!this.missioEscriptura(G.id)?.escriptura!.paper_del_client;
    if (!this.esOral(G)) {
      if (!this.compleix(this.C.capitol.lletra)) { this.diu(this.T('sense_lletra'), 'err'); return; }
      if (!this.C.capitol.eines_escriptura.every((e) => this.te(e))) { this.diu(this.T('sense_eines'), 'err'); return; }
      if (S.paper < 1 && !client) { this.diu(this.T('sense_paper'), 'err'); return; }
    }
    const cost = this.costEscriure(G);
    if (S.anim < cost) { this.diu(this.T('massa_cansat', { anim: S.anim, max: this.maxAnim() }), 'err'); return; }
    S.mode = { t: 'escriu', genere: G.id, linies: [], cost };
    this.E.escena?.('escriptori');
    this.diu(this.T('compons', { ...this.formes(G), norma: this.R(G.norma!) }), 'sys');
    if (client && !this.esOral(G)) this.diu(this.T('paper_del_client'), 'hint');
    if (G.tipus === 'vers') this.diu(this.T('vers_instruccions', { n: G.versos! }), 'hint');
    else this.diu(this.T('prosa_instruccions'), 'hint');
  }

  private escriuLinia(txt: string): void {
    const M = this.S!.mode as Extract<Mode, { t: 'escriu' }>, G = this.C.generes[M.genere];
    if (this.re.cancel.test(plega(txt))) { this.S!.mode = null; this.E.escena?.(this.S!.sala); this.diu(this.T('composicio_cancel'), 'sys'); return; }
    if (G.tipus === 'vers') {
      const n = M.linies.length + 1;
      if (M.pendent !== undefined && this.esDeixa(txt)) {
        // El jugador deixa el vers coix tal com és.
        this.diu([el('span', 'you', ...this.T('eco', { ordre: txt }))], 'echo');
        M.linies.push(M.pendent); delete M.pendent;
        M.deixats = (M.deixats ?? 0) + 1;
      } else {
        this.diu([el('span', 'vl', n + '. ' + txt)], 'echo');
        delete M.pendent;
        const a = this.V.vers(txt);
        if (this.assistida && !this.V.encaixa(a, G.sillabes!)) { M.pendent = txt; this.explicaVers(a, G.sillabes!, n); return; }
        M.linies.push(txt);
      }
      if (M.linies.length >= G.versos!) this.acabaEscriure();
    } else {
      if (plega(txt) === plega(this.C.ordres.fi_prosa)) { this.acabaEscriure(); return; }
      M.linies.push(txt);
      this.diu([el('span', 'vl', txt)], 'echo');
    }
  }

  private esDeixa(txt: string): boolean {
    // Els teclats dels mòbils posen sovint l'apòstrof corbat (deixa’l).
    const net = (x: string) => plega(x.replace(/[\u2018\u2019\u00b4\u0060]/g, "'")).replace(/['-]/g, '');
    return net(txt) === net(this.textPla('ordre_deixa'));
  }

  /** Missió en curs que valoraria ara una obra del gènere. Mana la que demana ser en aquesta sala;
      si no n'hi ha, la que es pot fer a qualsevol lloc. Si el jugador ja duu l'objecte que en surt (la carta feta),
      la missió no en vol una altra. */
  private missioEscriptura(genere: string): Missio | undefined {
    const ms = Object.values(this.C.missions).filter((m) => {
      const E = m.escriptura;
      return E && E.genere === genere && this.qs(m.id) === 1 && (!E.sala || this.S!.sala === E.sala) && !(E.si_no_te && this.te(E.si_no_te));
    });
    return ms.find((m) => m.escriptura!.sala) ?? ms[0];
  }

  /** El mestre (o el narrador) explica per què el vers no compta bé i què s'hi pot fer. */
  private explicaVers(a: AnalisiVers, objectiu: number, n: number): void {
    const quantes = (k: number, que: 'sobra' | 'falta') => (k === 1 ? this.textPla(`${que}_u`) : this.textPla(`${que}_n`, { n: k }));
    const mestre = this.missioEscriptura((this.S!.mode as Extract<Mode, { t: 'escriu' }>).genere)?.escriptura?.mestre;
    const sobren = a.escansio.sobren.join('·'), post = a.escansio.sobren.length;
    let consell: Node[];
    if (a.max < objectiu && post && objectiu >= a.min + post && objectiu <= a.max + post) {
      // Hi cabria si comptàs també les síl·labes de després de la tònica: és l'error més comú.
      consell = this.T(mestre ? 'consell_final_mestre' : 'consell_final', { sobren });
    } else if (a.min > objectiu) {
      // Ni amb totes les sinalefes possibles no hi cap: cal llevar-hi paraules.
      consell = this.T('consell_sobra', { quantes: quantes(a.min - objectiu, 'sobra') });
    } else consell = this.T('consell_falta', { quantes: quantes(objectiu - a.max, 'falta') });
    const vars = { escansio: a.escansio.text, sillabes: a.metric, objectiu, consell };
    this.diu(mestre ? this.T('coix_mestre', { ...vars, pnj: [this.np(mestre)] }) : this.T('coix_narrador', vars), 'npc');
    this.diu(this.T('coix_tria', { n }), 'hint');
  }

  private vistaEscriptura(): Vista['escriptura'] {
    const M = this.S?.mode;
    if (!M || M.t !== 'escriu') return null;
    const G = this.C.generes[M.genere];
    return { tipus: G.tipus, vers: M.linies.length + 1, de: G.versos ?? 0, objectiu: G.sillabes ?? 0, pendent: M.pendent !== undefined };
  }

  private multEstad(st: string): number { return 0.8 + this.S!.estad[st] * 0.04; }
  private multTalent(g: string): number {
    const tipus = this.C.generes[g].tipus;
    let m = 1;
    for (const E of this.efectes()) { if (E.qualitat?.[g]) m *= E.qualitat[g]; if (E.qualitat_tipus?.[tipus]) m *= E.qualitat_tipus[tipus]!; }
    return m;
  }
  private multSaber(g: string): number { let m = 1; for (const E of this.efectes()) if (E.saber?.[g]) m *= E.saber[g]; return m; }
  private multSaberLliure(g: string): number { let m = 1; for (const E of this.efectes()) if (E.saber_lliure?.[g]) m *= E.saber_lliure[g]; return m; }
  /** Un gènere escrit que un talent fa oral (es canta) ja no demana lletra, eines ni paper. */
  private esOral(G: Genere): boolean { return G.oral || this.efectes().some((E) => E.oral?.includes(G.id)); }
  /** Ànim que costa escriure el gènere: 3, menys el que rebaixin els talents. */
  private costEscriure(G: Genere): number {
    let cost = 3;
    if (G.tipus === 'vers') for (const E of this.efectes()) if (E.cost_vers !== undefined) cost = E.cost_vers;
    for (const E of this.efectes()) if (E.cost?.[G.id] !== undefined) cost = Math.min(cost, E.cost[G.id]);
    return cost;
  }
  /** Estadística que multiplica l'obra: la del gènere, o una d'alternativa més alta que doni un talent. */
  private estadisticaObra(G: Genere): string {
    let st = G.estadistica!;
    for (const E of this.efectes()) {
      const A = E.estadistica_alternativa;
      if (A && A.tipus === G.tipus && this.S!.estad[A.estadistica] > this.S!.estad[st]) st = A.estadistica;
    }
    return st;
  }
  /** Valor de la rima entre dos versos per a un gènere (amb «rima_assonant_plena», l'assonant compta com a plena). */
  private rima(G: Genere, a: AnalisiVers, b: AnalisiVers): number {
    const r = this.V.rimen(a, b);
    return r === 0.6 && this.efectes().some((E) => E.rima_assonant_plena?.includes(G.id)) ? 1 : r;
  }
  private grau(q: number): string { const G = this.C.regles.graus; return (G.find((x) => q < x.fins_a) ?? G[G.length - 1]).nom; }

  private vocabulariUsat(text: string): string[] {
    const f = ' ' + plega(text) + ' ', usat: string[] = [];
    Object.keys(this.S!.paraules).forEach((id) => {
      this.C.vocabulari[id].text.split('/').map((x) => plega(x)).forEach((forma) => {
        if (forma && f.indexOf(' ' + forma) >= 0 && usat.indexOf(id) < 0) usat.push(id);
      });
    });
    return usat;
  }

  private valoraVers(G: Genere, linies: string[]): { score: number; rep: Node[][]; coherent: boolean } {
    const R = this.mesuraVers(G, linies), K = this.C.regles.vers;
    if (!K) return { ...R, coherent: true };
    // La mesura i la rima no basten: «la la la» també fa set síl·labes.
    const H = coherenciaVers(linies, K);
    for (const m of H.motius) R.rep.push(this.T(`coherencia_${m}`));
    if (H.factor < 1) R.rep.push(this.T('valoracio_coherencia', { factor: H.factor.toFixed(2) }));
    return { score: R.score * H.factor, rep: R.rep, coherent: H.motius.length === 0 };
  }

  /** Mesura i rima d'uns versos segons el gènere. */
  private mesuraVers(G: Genere, linies: string[]): { score: number; rep: Node[][] } {
    const V = this.V, rep: Node[][] = [], A = linies.map((l) => V.vers(l));
    let okL = 0;
    A.forEach((a, i) => {
      const ok = V.encaixa(a, G.sillabes!);
      // En escriptura assistida, un vers que el jugador ha deixat amb una síl·laba de més o de menys compta la meitat.
      const quasi = !ok && this.assistida && desviacio(a, G.sillabes!) === 1;
      okL += ok ? 1 : quasi ? 0.5 : 0;
      const cnt = !this.assistida ? (a.min === a.max ? String(a.max) : a.min + '–' + a.max) : String(ok ? G.sillabes! : a.metric);
      rep.push(this.T(ok ? 'vers_ok' : quasi ? 'vers_quasi' : 'vers_ko', { n: i + 1, sillabes: cnt, objectiu: G.sillabes!, rima: a.rhyme }));
    });
    if (G.sense_rima) {
      // Estramps: es valora que cap parella de versos seguits rimi (ni assonant, ni amb la mateixa paraula).
      let lliures = 0;
      for (let i = 1; i < A.length; i++) {
        if (V.rimen(A[i - 1], A[i]) > 0) rep.push(this.T('rima_sobra', { a: i, b: i + 1 })); else lliures++;
      }
      if (lliures === A.length - 1) rep.push(this.T('sense_rima_ok'));
      return { score: 45 * okL / G.versos! + 45 * lliures / Math.max(1, G.versos! - 1) + 10, rep };
    }
    let rs = 0;
    for (const [p0, p1] of G.rimes!) {
      const r = this.rima(G, A[p0 - 1], A[p1 - 1]);
      rs += r;
      rep.push(this.T(r >= 1 ? 'rima_consonant' : r === 0.6 ? 'rima_assonant' : r === 0.4 ? 'rima_repetida' : 'rima_cap', { a: p0, b: p1 }));
    }
    return { score: 45 * okL / G.versos! + 45 * rs / G.rimes!.length + 10, rep };
  }

  private valoraProsa(G: Genere, text: string): { score: number; rep: Node[][]; coherent: boolean } {
    const C = G.criteris!;
    const R = this.V.prosa(text, C, (i) => !C[i].nomes_si || this.compleix(C[i].nomes_si!), this.C.regles.prosa as ReglesProsa | undefined);
    const rep: Node[][] = C.map((c, i) => {
      const k = R.criteris[i];
      return this.T(k.ok ? 'criteri_ok' : k.punts ? 'criteri_parcial' : 'criteri_ko', { nom: this.R(c.nom, { paraules: R.paraules }) });
    });
    if (R.massaCurta) rep.push(this.T('massa_curta'));
    for (const m of R.coherencia.motius) rep.push(this.T(`coherencia_${m}`));
    if (R.coherencia.factor < 1) rep.push(this.T('valoracio_coherencia', { factor: R.coherencia.factor.toFixed(2) }));
    // Un text sense pauses es llegeix pitjor, però no és un engany: les paraules del quadern hi sumen.
    return { score: R.score, rep, coherent: R.coherencia.motius.every((m) => m === 'sense_frases') };
  }

  private acabaEscriure(): void {
    const S = this.S!, M = S.mode as Extract<Mode, { t: 'escriu' }>, G = this.C.generes[M.genere];
    const text = M.linies.join(G.tipus === 'vers' ? '\n' : ' ');
    S.mode = null; this.E.escena?.(S.sala);
    if (!text.trim()) { this.diu(this.T('no_has_escrit'), 'sys'); return; }
    // La missió que la valorarà es mira abans de canviar res (la sala i els estats encara són els de quan s'ha escrit).
    const Mi = this.missioEscriptura(G.id), E = Mi?.escriptura;
    const R = G.tipus === 'vers' ? this.valoraVers(G, M.linies) : this.valoraProsa(G, text);
    if (G.materia) {
      const dv = new RegExp(alternativa(G.materia.conte)).test(plega(text));
      R.rep.push(this.T(dv ? 'criteri_ok' : 'criteri_ko', { nom: G.materia.nom }));
      if (!dv) R.score *= G.materia.penalitzacio;
    }
    // Condicions pròpies de la missió: rima obligada (desafiament) i cap vers deixat coix.
    let compleixMissio = true;
    if (E?.rima_obligada) {
      const amb = this.V.vers(this.textDe(E.rima_obligada.amb));
      const ok = E.rima_obligada.versos.every((v) => M.linies[v - 1] !== undefined && this.rima(G, this.V.vers(M.linies[v - 1]), amb) >= 1);
      R.rep.push(this.T(ok ? 'rima_obligada_ok' : 'rima_obligada_ko', { versos: E.rima_obligada.versos.join(' i '), rima: amb.rhyme }));
      compleixMissio &&= ok;
    }
    if (E?.sense_deixar && M.deixats) { R.rep.push(this.T('vers_deixat_missio')); compleixMissio = false; }
    // Les paraules del quadern només sumen dins un text que lliga (no en una llista de paraules).
    const voc = R.coherent ? this.vocabulariUsat(text) : [], vb = Math.min(15, voc.length * 5);
    const st = this.estadisticaObra(G);
    const score = Math.round(Math.min(100, (R.score + vb) * this.multEstad(st) * this.multTalent(G.id)));
    S.anim -= M.cost; this.passa(G.tipus === 'vers' ? 30 : 60);
    if (!this.esOral(G) && !E?.paper_del_client) S.paper--;
    const informe: Node[] = [...this.T('valoracio_titol', this.formes(G)), { k: 'br' }, ...uneix(R.rep, [{ k: 'br' }])];
    if (voc.length) informe.push({ k: 'br' }, ...this.T('valoracio_paraules', { paraules: uneix(voc.map((v) => [this.w(v)]), ', '), punts: vb }));
    informe.push({ k: 'br' }, ...this.T('valoracio_estadistica', { estadistica: this.C.regles.estadistiques[st].nom, factor: this.multEstad(st).toFixed(2) }));
    if (this.multTalent(G.id) > 1) informe.push(...this.T('valoracio_talents', { factor: this.multTalent(G.id).toFixed(2) }));
    informe.push({ k: 'br' }, ...this.T('valoracio_qualitat', { qualitat: score, grau: this.grau(score) }));
    this.diu([el('div', 'report', ...informe)], 'report');
    const pl = plega(text);
    // La mateixa obra escrita dues vegades és una sola obra: es queda la millor nota i no torna a donar saber.
    const igual = S.obres.find((o) => o.genere === G.id && plega(o.text) === pl);
    if (igual) igual.qualitat = Math.max(igual.qualitat, score);
    else S.obres.push({ genere: G.id, text, qualitat: score, dia: S.dia });
    const aprova = score >= 55, xpm = this.multSaber(G.id);
    if (E) {
      const x: CtxCond = { qualitat: score, text: pl };
      const requisit = !E.requisit || E.requisit.some((r) => pl.indexOf(plega(r)) >= 0);
      const exit = aprova && requisit && compleixMissio;
      this.executa(exit ? E.exit : igual ? E.fracas.filter((e) => e.saber === undefined) : E.fracas, x, xpm);
      return;
    }
    if (igual) this.diu(this.T('obra_repetida'), 'hint');
    else if (aprova) this.guanyaSaber(Math.round(score / 10 * xpm * this.multSaberLliure(G.id))); else this.diu(this.T('escriptura_insuficient'), 'hint');
  }

  /* ---------- còpia ---------- */

  /** Missió amb un text per copiar en aquesta sala: la que és en curs o, si ja és feta, la que en deixa fer una al dia. */
  private missioCopia(): Missio | undefined {
    return Object.values(this.C.missions).find((m) => m.copia && m.copia.sala === this.S!.sala &&
      (this.qs(m.id) === 1 || (this.qs(m.id) === 2 && m.copia.repeticio && !this.copiaFetaAvui(m.id))));
  }
  private copiaFetaAvui(id: string): boolean { return this.S!.copies?.[id] === this.jornada(); }

  private copia(txt: string): void {
    const S = this.S!;
    S.mode = null;
    const M = this.missioCopia();
    if (!M) { this.diu(this.T('copia_res'), 'err'); return; }
    const K = M.copia!, avui = this.jornada();
    const a = K.text.toLowerCase(), b = txt.trim().toLowerCase();
    const sim = 1 - levenshtein(a, b) / Math.max(a.length, b.length);
    const need = Math.max(K.exigencia.minima, K.exigencia.base - (S.estad.mir - K.exigencia.mirada_ref) * K.exigencia.per_mirada);
    const pct = Math.round(sim * 100);
    this.passa(30); S.anim = Math.max(0, S.anim - 2);
    this.diu([el('div', 'report', ...this.T('copia_informe', { original: K.text, teva: txt, fidelitat: pct, necessaria: Math.round(need * 100) }))], 'report');
    if (sim < need) { this.executa(K.fracas, { fidelitat: pct }); return; }
    const repetida = this.qs(M.id) === 2;
    if (repetida) (S.copies ??= {})[M.id] = avui;
    this.executa(repetida ? K.repeticio!.exit : K.exit, { fidelitat: pct });
  }

  /* ---------- mapa i sales ---------- */

  private sala(id = this.S!.sala): Sala { return this.C.sales[id]; }

  private mapa(): void {
    this.E.obreMapa?.();
    const vistes = Object.keys(this.S!.vistes).length;
    this.diu(this.T('mapa_obert', { sala: this.sala().nom, vistes, total: Object.keys(this.C.sales).length }), 'sys');
  }

  private presents(): string[] {
    return (this.sala().pnj ?? []).filter((id) => !this.C.pnj[id].nomes_de_dia || !this.nit());
  }

  private enllacosPnj(ids: string[]): Node[] {
    return uneix(ids.map((id) => [enllac(this.textPla('ordre_parla', { pnj: this.C.pnj[id].alies[0] }), this.C.pnj[id].nom)]), ', ');
  }

  private mira(): void {
    const S = this.S!, R = this.sala();
    S.vistes[S.sala] = 1;
    this.E.escena?.(S.sala);
    const desc = this.R(this.nit() && R.descripcio_nit ? R.descripcio_nit : R.descripcio);
    if (this.nit() && R.zona !== 'fora' && !R.interior) desc.push(' ', el('i', undefined, ...this.T('nit_carrers')));
    const h: Node[] = [el('div', 'rname', R.nom), el('div', 'rdesc', ...desc)];
    const pnj = this.presents();
    if (pnj.length) h.push(el('div', 'rnpc', ...this.T('sala_pnj', { llista: this.enllacosPnj(pnj) })));
    const dets = Object.keys(R.detalls ?? {});
    if (dets.length) h.push(el('div', 'rdet', ...this.T('sala_detalls', { llista: uneix(dets.map((k) => [enllac(this.textPla('ordre_examina', { cosa: k }), k)]), ', ') })));
    const sort = Object.entries(R.sortides).map(([d, to]) => this.T('sortida_item', { dir: d, nom_dir: this.C.ordres.direccions[d as keyof typeof R.sortides]!.nom, sala: this.C.sales[to!].nom }));
    h.push(el('div', 'rexit', ...this.T('sala_sortides', { llista: uneix(sort, ' · ') })));
    this.diu(h, 'room');
  }

  /** Torna false si una porta tancada atura el camí, 'fi' si l'entrada dispara un esdeveniment. */
  private mou(d: string, silenci = false): boolean | 'fi' | undefined {
    const S = this.S!, R = this.sala(), to = R.sortides[d as keyof typeof R.sortides];
    if (!to) { this.diu(this.T('no_pots_anar', { direccio: this.C.ordres.direccions[d as keyof typeof R.sortides]?.nom ?? d }), 'err'); return undefined; }
    if (R.porta_muralla === d && this.nit()) { if (silenci) return false; this.diu(this.T('porta_tancada'), 'err'); return undefined; }
    if (this.C.sales[to].porta_muralla && R.zona === 'fora' && this.nit()) { if (silenci) return false; this.diu(this.T('porta_tancada_fora'), 'err'); return undefined; }
    const ent = this.C.sales[to].entrada;
    if (ent && this.compleix(ent.si)) { S.sala = to; this.passa(5); this.executa(ent.fa); return 'fi'; }
    S.sala = to; S.vistes[to] = 1; this.passa(R.zona === 'fora' || this.C.sales[to].zona === 'fora' ? 20 : 10);
    this.E.retrat?.(null, null);
    if (!silenci) this.mira();
    return true;
  }

  private trobaSala(q: string): string | null {
    const f = plega(q).replace(this.re.llocPrep, '').replace(this.re.llocArt, '');
    if (!f) return null;
    const ids = Object.keys(this.C.sales);
    return ids.filter((id) => id === f.replace(/ /g, '_'))[0]
      || ids.filter((id) => plega(this.C.sales[id].nom) === f)[0]
      || ids.filter((id) => plega(this.C.sales[id].nom).indexOf(f) >= 0)[0] || null;
  }

  private viatja(q: string): void {
    const S = this.S!, desti = this.trobaSala(q);
    if (!desti) { this.diu(this.T('lloc_desconegut'), 'err'); return; }
    if (desti === S.sala) { this.diu(this.T('ja_hi_ets'), 'err'); return; }
    const prev: Record<string, [string, string] | null> = { [S.sala]: null };
    const cua = [S.sala];
    while (cua.length) {
      const c = cua.shift()!;
      if (c === desti) break;
      for (const [d, n] of Object.entries(this.C.sales[c].sortides)) if (!(n! in prev)) { prev[n!] = [c, d]; cua.push(n!); }
    }
    if (!(desti in prev)) { this.diu(this.T('sense_cami'), 'err'); return; }
    const passos: string[] = [];
    let n2 = desti;
    while (prev[n2]) { passos.unshift(prev[n2]![1]); n2 = prev[n2]![0]; }
    const noms: string[] = [];
    for (const p of passos) {
      const r = this.mou(p, true);
      if (r === 'fi') return;
      if (!r) { this.diu(this.T('cami_tallat'), 'err'); break; }
      noms.push(this.sala().nom);
    }
    if (noms.length) this.diu(this.T('camines', { cami: noms.join(' → ') }), 'sys');
    this.mira();
  }

  /* ---------- fitxes ---------- */

  private origenEtiqueta(): Node[] { return this.R(this.C.origens[this.S!.origen].etiqueta); }

  private fitxa(): void {
    const S = this.S!, LV = this.C.regles.nivells;
    const nx = S.nivell < LV.length ? LV[S.nivell].saber : S.saber;
    const h: Node[] = this.T('fitxa_cap', { nom: S.nom, titol: this.titolNivell(S.nivell), nivell: romana(S.nivell), origen: this.origenEtiqueta(), saber: S.saber, seguent: nx, anim: S.anim, max_anim: this.maxAnim(), diners: S.diners, paper: S.paper });
    for (const [k, E] of Object.entries(this.C.regles.estadistiques)) {
      const v = S.estad[k];
      h.push(el('b', undefined, E.nom), ' ' + v + ' ', el('span', 'bar', '■'.repeat(v), el('span', 'dim', '□'.repeat(Math.max(0, 10 - v)))), ' ', el('span', 'dim', E.descripcio), { k: 'br' });
    }
    if (S.puntsEstad) h.push(...this.T('fitxa_punts', { punts: S.puntsEstad }));
    this.diu([el('div', 'sheet', ...h)], 'sys');
  }

  /** Estat d'un talent per al jugador: après, disponible ara mateix o bloquejat (amb el motiu). */
  private estatTalent(k: string): { estat: EstatTalent; motiu: Node[] } {
    const S = this.S!, T = this.C.talents[k];
    if (this.tal(k)) return { estat: 'apres', motiu: [] };
    const B = this.C.branques[T.branca];
    if (!S.branques[T.branca]) return { estat: 'bloquejat', motiu: this.T('talent_motiu_branca', { condicio: B.tancada }) };
    if (T.requereix && !this.tal(T.requereix)) return { estat: 'bloquejat', motiu: this.T('talent_motiu_requereix', { talent: this.C.talents[T.requereix].nom }) };
    if (S.nivell < T.nivell) return { estat: 'bloquejat', motiu: this.T('talent_motiu_nivell', { nivell: romana(T.nivell) }) };
    if (S.puntsTalent < 1) return { estat: 'bloquejat', motiu: this.T('talent_motiu_punts') };
    return { estat: 'disponible', motiu: [] };
  }

  /** Camins de cada branca, amb els talents en ordre de rang. */
  private camins(branca: string): [string, string[]][] {
    const camins: Record<string, string[]> = {};
    Object.values(this.C.talents).forEach((T) => { if (T.branca === branca) (camins[T.cami] = camins[T.cami] || []).push(T.id); });
    return Object.entries(camins).map(([c, ks]) => [c, ks.sort((a, b) => this.rang(a) - this.rang(b))]);
  }

  /** Fitxa d'un talent: què fa, què cal per aprendre'l i, si obre un gènere, la seva norma.
      Amb «enllac», hi posa l'ordre per aprendre'l si es pot. */
  private fitxaDe(k: string, enllac = true): Node[] {
    const T = this.C.talents[k], E = this.estatTalent(k);
    const h: Node[] = [...this.T('talent_fitxa', {
      nom: T.nom, cami: T.cami, rang: romana(this.rang(k)), branca: this.C.branques[T.branca].titol, descripcio: T.descripcio,
      nivell: romana(T.nivell), requisit: T.requereix ? this.T('talent_requisit', { talent: this.C.talents[T.requereix].nom }) : ''
    })];
    const G = T.efectes.desbloqueja ? this.C.generes[T.efectes.desbloqueja] : undefined;
    if (G?.norma) h.push({ k: 'br' }, ...this.T('talent_fitxa_genere', { genere: G.nom, norma: this.R(G.norma) }));
    h.push({ k: 'br' });
    if (E.estat === 'apres') h.push(...this.T('talent_estat_apres'));
    else if (E.estat === 'disponible') h.push(...(enllac ? this.T('talent_estat_disponible', { id: k, punts: this.S!.puntsTalent }) : this.T('talent_estat_pots', { punts: this.S!.puntsTalent })));
    else h.push(...this.T('talent_estat_bloquejat', { motiu: E.motiu }));
    return h;
  }

  /** Talent per id o per nom (plegat, sense espais). */
  private trobaTalent(q: string): string | undefined {
    const k = plega(q).replace(/ /g, '');
    return Object.keys(this.C.talents).find((x) => x === k || plega(this.C.talents[x].nom).replace(/ /g, '') === k);
  }

  private fitxaTalent(q: string): void {
    const k = this.trobaTalent(q);
    if (!k) { this.diu(this.T('talent_desconegut'), 'err'); return; }
    this.diu([el('div', 'sheet', ...this.fitxaDe(k))], 'sys');
  }

  /** «talents»: l'arbre al foli, una línia per camí, de rang I a V. */
  private llistaTalents(): void {
    const S = this.S!;
    const h: Node[] = this.T('talents_cap', { punts: S.puntsTalent });
    for (const B of Object.values(this.C.branques)) {
      h.push({ k: 'br' }, el('b', undefined, B.titol));
      if (!S.branques[B.id]) h.push(' ', el('span', 'dim', ...this.T('branca_tancada', { condicio: B.tancada })));
      h.push({ k: 'br' });
      for (const [cami, ks] of this.camins(B.id)) {
        h.push('\u00a0\u00a0', el('i', undefined, cami), ': ');
        h.push(...uneix(ks.map((k) => {
          const vars = { id: k, nom: this.C.talents[k].nom, rang: romana(this.rang(k)) };
          const e = this.estatTalent(k).estat;
          return this.T(e === 'apres' ? 'talent_apres' : e === 'disponible' ? 'talent_disponible' : 'talent_tancat', vars);
        }), ' · '), { k: 'br' });
      }
    }
    h.push(...this.T('talents_peu'));
    this.diu([el('div', 'sheet', ...h)], 'sys');
  }

  /** Arbre de talents per a la interfície (mode assistit): el mateix que «talents», en dades. */
  arbreTalents(): ArbreTalents | null {
    const S = this.S;
    if (!S) return null;
    return {
      punts: S.puntsTalent,
      ordreAprendre: this.C.ordres.verbs.aprendre[0],
      branques: Object.values(this.C.branques).map((B) => ({
        id: B.id, titol: B.titol, oberta: !!S.branques[B.id], tancada: textPla(this.T('branca_tancada', { condicio: B.tancada })),
        camins: this.camins(B.id).map(([nom, ks]) => ({
          nom,
          talents: ks.map((k) => {
            const E = this.estatTalent(k);
            return { id: k, nom: this.C.talents[k].nom, rang: romana(this.rang(k)), estat: E.estat, motiu: textPla(E.motiu), fitxa: this.fitxaDe(k, false) };
          })
        }))
      }))
    };
  }

  private aprenTalent(k0: string): void {
    const S = this.S!;
    const clau = this.trobaTalent(k0);
    if (!clau) { this.diu(this.T('talent_desconegut'), 'err'); return; }
    const T = this.C.talents[clau];
    if (this.tal(clau)) { this.diu(this.T('talent_ja'), 'err'); return; }
    if (!S.branques[T.branca]) { this.diu(this.T('talent_branca_tancada', { branca: T.branca }), 'err'); return; }
    if (S.puntsTalent < 1) { this.diu(this.T('sense_punts_talent'), 'err'); return; }
    if (S.nivell < T.nivell) { this.diu(this.T('talent_nivell', { nivell: T.nivell }), 'err'); return; }
    if (T.requereix && !this.tal(T.requereix)) { this.diu(this.T('talent_requereix', { talent: this.C.talents[T.requereix].nom }), 'err'); return; }
    S.talents[clau] = 1; S.puntsTalent--;
    for (const [st, n] of Object.entries(T.efectes.estadistica ?? {})) S.estad[st] += n;
    this.diu(this.T('talent_apres_avis', { nom: T.nom, cami: T.cami, descripcio: T.descripcio }), 'lvl');
  }

  private millora(s: string): void {
    const S = this.S!, f = plega(s);
    const clau = Object.keys(this.C.regles.estadistiques).filter((k) => plega(this.C.regles.estadistiques[k].nom) === f || k === f)[0];
    if (!clau) { this.diu(this.T('estadistica_quina'), 'err'); return; }
    if (S.puntsEstad < 1) { this.diu(this.T('sense_punts_estadistica'), 'err'); return; }
    if (S.estad[clau] >= 10) { this.diu(this.T('estadistica_maxim'), 'err'); return; }
    S.estad[clau]++; S.puntsEstad--;
    this.diu(this.T('estadistica_puja', { estadistica: this.C.regles.estadistiques[clau].nom, valor: S.estad[clau] }), 'gain');
  }

  /* ---------- analitzador d'ordres ---------- */

  private es(v: string, verb: string): boolean { return this.verbs[verb]?.includes(v) ?? false; }

  private cmd(cru: string): void {
    const txt = String(cru || '').trim();
    const S = this.S;
    if (!S) return;
    if (S.mode && S.mode.t === 'crea') { this.crea(txt); return; }
    if (!txt) return;
    if (S.mode && S.mode.t === 'escriu') { this.escriuLinia(txt); this.desaAuto(); return; }
    if (S.mode && S.mode.t === 'copia') {
      if (this.re.cancel.test(plega(txt))) { S.mode = null; this.diu(this.T('copia_deixes'), 'sys'); } else this.copia(txt);
      this.desaAuto(); return;
    }
    this.diu([el('span', 'you', ...this.T('eco', { ordre: txt }))], 'echo');
    const f = plega(txt), parts = f.split(' ');
    let v = parts[0], rest = parts.slice(1).join(' ');
    const cap = this.es(v, 'anar') && parts.length > 2 ? this.direccio(rest) : undefined;
    if (cap) { this.mou(cap); this.desaAuto(); return; }
    if (this.es(v, 'anar') && this.re.anarPrep.test(parts[1] || '') && parts.length > 2) { this.viatja(parts.slice(1).join(' ')); this.desaAuto(); return; }
    if (this.es(v, 'anar')) { v = parts[1] || ''; rest = ''; }
    if (this.dirs[v] && !rest) this.mou(this.dirs[v]);
    else if (this.es(v, 'mirar') && !rest) this.mira();
    else if (this.es(v, 'examinar') && rest && !(this.es(v, 'llegir') && this.re.llegeixObra.test(rest))) this.examina(rest);
    else if (this.es(v, 'parlar')) {
      const qui = this.C.ordres.pnj_articles.includes(rest) ? '' : rest, aqui = this.presents();
      const id = qui ? this.trobaPnj(qui) : aqui.length === 1 ? aqui[0] : undefined;
      if (id) this.parla(id);
      else if (qui) this.diu(this.T('ningu_aixi'), 'err');
      else if (aqui.length) this.diu(this.T('parla_amb_qui', { llista: this.enllacosPnj(aqui) }), 'err');
      else this.diu(this.T('parla_ningu'), 'err');
    }
    else if (this.es(v, 'preguntar')) this.pregunta(rest);
    else if (this.es(v, 'donar')) this.donaA(rest);
    else if (this.es(v, 'inventari')) this.diu(this.T('inventari', { objectes: S.inventari.length ? uneix(S.inventari.map((i) => [this.it(i)]), ', ') : this.T('inventari_res'), diners: S.diners, paper: S.paper }), 'sys');
    else if (this.es(v, 'fitxa')) this.fitxa();
    else if (this.es(v, 'talents')) { if (rest) this.fitxaTalent(rest); else { this.llistaTalents(); this.E.obreTalents?.(); } }
    else if (this.es(v, 'aprendre')) this.aprenTalent(rest);
    else if (this.es(v, 'millorar')) this.millora(rest);
    else if (this.es(v, 'paraules')) {
      const ll = Object.keys(S.paraules).map((k) => this.T('quadern_item', { paraula: [this.w(k)], definicio: this.C.vocabulari[k].definicio }));
      this.diu([el('div', 'sheet', ...this.T('quadern', { n: Object.keys(S.paraules).length, total: Object.keys(this.C.vocabulari).length, llista: ll.length ? uneix(ll, [{ k: 'br' }]) : this.T('quadern_buit') }))], 'sys');
    }
    else if (this.es(v, 'escriure')) this.comencaEscriure(rest);
    else if (this.es(v, 'copiar')) {
      const M = this.missioCopia();
      if (M) { S.mode = { t: 'copia' }; this.diu(this.T('copia_inici', { text: M.copia!.text }), 'sys'); }
      else {
        const feta = Object.values(this.C.missions).find((m) => m.copia?.repeticio && m.copia.sala === S.sala && this.copiaFetaAvui(m.id));
        this.diu(feta ? this.R(feta.copia!.repeticio!.feta_avui) : this.T('copia_res'), feta ? 'npc' : 'err');
      }
    }
    else if (this.es(v, 'obres')) {
      this.diu(S.obres.length
        ? uneix(S.obres.map((o, i) => this.T('obra_item', { n: i + 1, genere: this.C.generes[o.genere].nom, qualitat: o.qualitat, grau: this.grau(o.qualitat), ...this.dataVars(o.dia) })), [{ k: 'br' }])
        : this.T('obres_cap'), 'sys');
    }
    else if (this.es(v, 'llegir')) {
      const o = S.obres[parseInt(rest.replace(/\D/g, ''), 10) - 1];
      if (o) this.diu([el('div', this.C.generes[o.genere].tipus === 'vers' ? 'verse' : 'tale', ...uneix(o.text.split('\n').map((l) => [l]), [{ k: 'br' }]))], 'sys');
      else this.diu(this.T('obra_inexistent'), 'err');
    }
    else if (this.es(v, 'respondre')) this.respon(rest);
    else if (this.es(v, 'contar')) this.conta(rest);
    else if (this.es(v, 'comprar')) this.compra(rest);
    else if (this.es(v, 'menjar')) {
      const id = Object.keys(this.C.objectes).find((k) => this.C.objectes[k].menjar && this.te(k));
      if (id) { const M = this.C.objectes[id].menjar!; this.treu(id); S.anim = Math.min(this.maxAnim(), S.anim + M.anim); this.diu(this.R(M.missatge), 'gain'); }
      else this.diu(this.T('no_menjar'), 'err');
    }
    else if (this.es(v, 'esperar')) { this.passa(60); this.diu(this.T('espera', { rellotge: this.rellotge(), hora: this.hora() }), 'sys'); }
    else if (this.es(v, 'dormir')) this.dorm();
    else if (this.es(v, 'missions')) this.diari();
    else if (this.es(v, 'mapa')) this.mapa();
    else if (this.es(v, 'hora')) this.diu(this.T('hora', { rellotge: this.rellotge(), hora: this.hora(), data: this.data() }), 'sys');
    else if (this.es(v, 'ajuda')) this.diu([el('div', 'sheet', ...this.T('ajuda'))], 'sys');
    else if (this.es(v, 'agafar')) this.diu(this.T('agafa'), 'err');
    else if (this.es(v, 'desar')) { this.desa(); this.diu(this.T('desat'), 'sys'); }
    else if (this.es(v, 'carregar')) { if (this.carrega()) { this.diu(this.T('carregada'), 'sys'); this.mira(); } else this.diu(this.T('sense_desat'), 'err'); }
    else if (this.es(v, 'reiniciar')) {
      if (rest === plega(this.C.ordres.confirma)) { this.esborraDesat(); this.partidaNova(); }
      else this.diu(this.T('reinicia_avis', { ordre: [enllac(`${v} ${this.C.ordres.confirma}`, `${v} ${this.C.ordres.confirma}`)] }), 'hint');
    }
    else {
      // «cap a sud», sense verb.
      const d = this.direccio(f);
      if (d) this.mou(d); else this.diu(this.T('no_entenc'), 'err');
    }
    this.desaAuto();
  }

  /** Direcció que diu un text amb preposició o article: «al sud», «cap a sud», «cap amunt». */
  private direccio(q: string): string | undefined {
    return this.dirs[plega(q).replace(this.re.llocPrep, '').replace(this.re.llocArt, '')];
  }

  private examina(q: string): void {
    const S = this.S!, R = this.sala(), f = plega(q).replace(this.re.detallArt, '');
    const nid = this.trobaPnj(f);
    if (nid) { this.diu(this.R(this.C.pnj[nid].descripcio), 'sys'); this.E.retrat?.(nid, this.C.pnj[nid].nom); return; }
    const iid = this.trobaObjecte(f, S.inventari);
    if (iid) { this.diu(this.R(this.C.objectes[iid].descripcio), 'sys'); return; }
    const clau = Object.keys(R.detalls ?? {}).filter((k) => plega(k) === f || f.indexOf(plega(k)) >= 0 || plega(k).indexOf(f) === 0)[0];
    if (!clau) { this.diu(this.T('res_especial'), 'err'); return; }
    const D = R.detalls![clau];
    if (D.mirada && S.estad.mir < D.mirada) { this.diu(this.T('manca_mirada', { mirada: D.mirada }), 'sys'); return; }
    this.diu(this.R(D.llegit && this.compleix(this.C.capitol.lletra) ? D.llegit : D.text), 'sys'); this.passa(2);
    const tag = S.sala + ':' + clau;
    if (!S.trobats[tag]) { S.trobats[tag] = 1; if (D.paraula) this.apren(D.paraula); if (D.saber) this.guanyaSaber(D.saber); }
  }

  private trobaPnj(q: string): string | undefined {
    const aqui = this.presents();
    q = plega(q).replace(this.re.pnjArt, '').replace(this.re.pnjApos, '');
    if (!q) return undefined;
    return aqui.filter((id) => this.C.pnj[id].alies.some((a) => plega(a) === q || plega(a).indexOf(q) === 0) || plega(this.C.pnj[id].nom).indexOf(q) >= 0)[0];
  }

  private trobaObjecte(q: string, llista: string[]): string | undefined {
    q = plega(q);
    return llista.filter((id) => this.C.objectes[id].alies.some((a) => q.indexOf(a) >= 0))[0];
  }

  private pregunta(rest: string): void {
    const m = rest.match(this.re.pregunta);
    let qui: string, tema: string;
    if (m) { qui = m[1]; tema = m[3]; } else { tema = rest; qui = ''; }
    const id = qui ? this.trobaPnj(qui) : this.presents().filter((x) => this.C.pnj[x].temes)[0];
    if (!id) { this.diu(this.T('pregunta_a_qui'), 'err'); return; }
    const P = this.C.pnj[id], T = P.temes ?? {};
    const k = Object.keys(T).filter((x) => plega(tema).indexOf(plega(x)) >= 0 || plega(x).indexOf(plega(tema)) === 0)[0];
    this.E.retrat?.(id, P.nom);
    if (!k) { this.diu(this.T('no_en_se_res', { pnj: [this.np(id)] }), 'npc'); return; }
    this.diu([this.np(id), ': ', ...this.R(T[k].text)], 'npc'); this.passa(5);
    if (T[k].paraula) this.apren(T[k].paraula!);
  }

  /** Què fa un personatge quan li donen un objecte. Res, si és per a una missió que ja és acabada. */
  private repPnj(id: string, iid: string): Efecte[] | undefined {
    const efs = this.C.pnj[id].rep?.[iid];
    return efs?.some((e) => e.completa !== undefined && this.qs(e.completa) === 2) ? undefined : efs;
  }

  private donaA(rest: string): void {
    const m = rest.match(this.re.dona);
    if (!m) { this.diu(this.T('dona_us'), 'err'); return; }
    const iid = this.trobaObjecte(m[1], this.S!.inventari), id = this.trobaPnj(m[2]);
    if (!iid) { this.diu(this.T('no_dus'), 'err'); return; }
    if (!id) { this.diu(this.T('ningu_aixi'), 'err'); return; }
    const P = this.C.pnj[id];
    this.E.retrat?.(id, P.nom);
    const efs = this.repPnj(id, iid);
    if (efs) { this.executa(efs); return; }
    this.diu(this.T('no_ho_vol', { nom: P.nom }), 'err');
  }

  private respon(a: string): void {
    const M = Object.values(this.C.missions).find((m) => m.endevinalla && m.endevinalla.sala === this.S!.sala && this.qs(m.id) === 1);
    if (!M) { this.diu(this.T('ningu_demana'), 'err'); return; }
    const E = M.endevinalla!, f = plega(a);
    this.executa(new RegExp(alternativa(E.respostes.map(plega))).test(f) ? E.encert : E.error);
  }

  private compra(q: string): void {
    const S = this.S!, f = plega(q);
    for (const R of Object.values(this.C.sales)) for (const A of R.ven ?? []) {
      if (!new RegExp(alternativa(A.mots.map(plega))).test(f)) continue;
      if (S.sala !== R.id || (A.nomes_de_dia && this.nit())) { this.diu(this.R(A.fora_de_lloc), 'err'); return; }
      const reb = A.rebaixa && this.compleix(A.rebaixa.si) ? A.rebaixa : null;
      const preu = reb ? reb.preu : A.preu;
      if (S.diners < preu) { this.diu(this.R(A.sense_diners, { preu }), 'err'); return; }
      S.diners -= preu;
      this.executa(reb ? reb.fa : A.fa);
      return;
    }
    this.diu(this.T('compra_que'), 'err');
  }

  private dorm(): void {
    const S = this.S!;
    if (S.sala !== this.C.capitol.sala_descans) { this.diu(this.T('dormir_lloc'), 'err'); return; }
    const dia = S.minut >= 360 && S.minut < 1080;
    if (dia) this.diu(this.T('becada'), 'sys');
    else {
      // Passada mitjanit, el dia ja ha canviat (passa()): no se'n suma cap més.
      if (S.minut >= 1080) this.nouDia();
      this.diu(this.T('dorms'), 'sys');
    }
    S.minut = dia ? S.minut + 120 : 390; S.anim = this.maxAnim();
    this.diu(this.T('anim_recuperat', { anim: S.anim, rellotge: this.rellotge(), data: this.data() }), 'gain');
  }

  private diari(): void {
    const act = Object.values(this.C.missions).filter((m) => this.qs(m.id) > 0);
    const ll = act.map((m) => this.T(this.qs(m.id) === 2 ? 'diari_feta' : 'diari_activa', { nom: m.nom, objectiu: this.R(m.objectiu) }));
    this.diu([el('div', 'sheet', ...this.T('diari', { llista: ll.length ? uneix(ll, [{ k: 'br' }]) : this.T('diari_buit') }))], 'sys');
  }

  /* ---------- creació del personatge ---------- */

  private crea(txt: string): void {
    const S = this.S!, M = S.mode as Extract<Mode, { t: 'crea' }>;
    if (M.pas === 0) {
      const nm = txt.trim().replace(/[<>]/g, '').slice(0, 24);
      if (!nm) { this.diu(this.T('com_et_dius'), 'sys'); return; }
      S.nom = nm.charAt(0).toUpperCase() + nm.slice(1); M.pas = 1;
      this.diu([el('span', 'you', ...this.T('eco', { ordre: S.nom }))], 'echo');
      this.diu(this.T('ets_allot'), 'sys'); return;
    }
    if (M.pas === 1) {
      const f = plega(txt);
      if (this.re.femeni.test(f)) S.genere = 'f'; else if (this.re.masculi.test(f)) S.genere = 'm'; else { this.diu(this.T('escriu_allot'), 'sys'); return; }
      M.pas = 2;
      this.diu([el('span', 'you', ...this.T('eco', { ordre: txt }))], 'echo');
      const ll = Object.values(this.C.origens).map((O, i) => this.T('origen_item', {
        n: i + 1, etiqueta: this.R(O.etiqueta),
        estadistiques: uneix(Object.entries(O.estadistiques).map(([s, n]) => this.T('origen_estadistica', { n, estadistica: this.C.regles.estadistiques[s].nom })), ', ')
      }));
      this.diu(this.T('origen_pregunta', { llista: uneix(ll, [{ k: 'br' }]) }), 'sys'); return;
    }
    const claus = Object.keys(this.C.origens), n = parseInt(txt, 10);
    const k = claus[n - 1] || claus.filter((x) => plega(txt).indexOf(x.slice(0, 5)) >= 0)[0];
    if (!k) { this.diu(this.T('tria_origen'), 'sys'); return; }
    S.origen = k;
    for (const [s, v] of Object.entries(this.C.origens[k].estadistiques)) S.estad[s] += v;
    S.mode = null;
    this.diu([el('div', 'intro', ...this.R(this.C.capitol.intro, { data_curta: this.T('data_curta', this.dataVars(S.dia)), nom: S.nom, origen: this.C.origens[k].nom }))], 'intro');
    this.diu(this.R(this.C.capitol.pista_inicial), 'hint');
    this.mira(); this.desaAuto();
  }

  /* ---------- partida i desat ---------- */

  private estatNou(): Estat {
    const K = this.C.capitol;
    return {
      v: 1, nom: '', genere: 'm', origen: Object.keys(this.C.origens)[0], sala: K.sala_inicial, estad: { ...K.estadistiques },
      saber: 0, nivell: 1, puntsTalent: 0, puntsEstad: 0, talents: {}, branques: Object.fromEntries(Object.keys(this.C.branques).map((b) => [b, false])),
      anim: K.anim, inventari: [], diners: K.diners, paper: 0, paraules: {}, missions: {}, dia: K.dia, jornada: K.dia, minut: K.minut,
      vistes: {}, trobats: {}, obres: [], mode: { t: 'crea', pas: 0 }
    };
  }

  private partidaNova(): void {
    this.S = this.estatNou(); this.E.retrat?.(null, null); this.E.escena?.(null);
    this.titol(this.R(this.C.capitol.subtitol));
    this.diu(this.T('com_et_dius'), 'sys');
  }

  private desaAuto(): void { if (this.S && !(this.S.mode && this.S.mode.t === 'crea')) this.desa(); }
  private desa(): void { try { this.E.magatzem?.escriu(JSON.stringify(this.S)); } catch { /* sense desat */ } }
  private carrega(): boolean {
    try {
      const d = this.E.magatzem?.llegeix();
      if (!d) return false;
      const o = JSON.parse(d) as Estat;
      if (!o || o.v !== 1) return false;
      this.S = o;
      // Partides d'abans de la F4.1: sense jornada, i amb la data que podia passar de la nit de Nadal.
      o.jornada ??= o.dia;
      const L = this.C.capitol.limit_dia;
      if (L && this.qs(L.fins_missio) < 1) o.dia = Math.min(o.dia, L.dia);
      if (this.S.mode && this.S.mode.t !== 'crea') this.S.mode = null;
      return true;
    } catch { return false; }
  }
  private esborraDesat(): void { try { this.E.magatzem?.esborra(); } catch { /* res */ } }
}

export function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length, d: number[][] = [];
  for (let i = 0; i <= m; i++) d[i] = [i];
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
