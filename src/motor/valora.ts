/* Valoració de les obres en quatre eixos: mesura, rima o forma, originalitat i ofici. */
import type { Genere } from '../contingut/esquemes.ts';
import type { AnalisiVers } from '../metrica/metrica.ts';
import { indexa, originalitat, PROPIA, type Font, type Index, type ResultatOriginalitat } from '../metrica/originalitat.ts';
import { recursos } from '../metrica/recursos.ts';
import { alternativa, coherenciaVers, desviacio, plega, type ReglesProsa } from '../metrica/valoracio.ts';
import type { ClauText } from './claus.ts';
import type { EixosObra, Obra } from './estat.ts';
import { el, type Node, uneix } from './sortida.ts';
import { Dialeg } from './dialeg.ts';

/** Nota mínima perquè una obra doni saber o completi una missió. */
export const APROVAT = 55;

/** Un eix de la valoració: valor de 0 a 100 i les línies que l'expliquen. */
export interface Eix { valor: number; rep: Node[][] }
interface Base { score: number; mesura: Eix; forma: Eix; avisos: Node[][]; coherent: boolean }
export interface Valoracio {
  score: number;
  mesura: Eix; forma: Eix; originalitat: Eix; ofici: Eix;
  avisos: Node[][];
  multiplicadors: Node[];
  /** De qui és el text copiat (id de personatge, «propia» o '' si és un altre text del joc); null si no és una còpia. */
  copia: string | null;
}

export abstract class Valora extends Dialeg {
  protected multEstad(st: string): number { return 0.8 + this.S!.estad[st] * 0.04; }

  protected multTalent(g: string): number {
    const tipus = this.C.generes[g].tipus;
    let m = 1;
    for (const E of this.efectes()) { if (E.qualitat?.[g]) m *= E.qualitat[g]; if (E.qualitat_tipus?.[tipus]) m *= E.qualitat_tipus[tipus]!; }
    return m;
  }

  protected multSaber(g: string): number { let m = 1; for (const E of this.efectes()) if (E.saber?.[g]) m *= E.saber[g]; return m; }

  protected multSaberLliure(g: string): number { let m = 1; for (const E of this.efectes()) if (E.saber_lliure?.[g]) m *= E.saber_lliure[g]; return m; }

  /** Estadística que multiplica l'obra: la del gènere, o una d'alternativa més alta que doni un talent. */
  protected estadisticaObra(G: Genere): string {
    let st = G.estadistica!;
    for (const E of this.efectes()) {
      const A = E.estadistica_alternativa;
      if (A && A.tipus === G.tipus && this.S!.estad[A.estadistica] > this.S!.estad[st]) st = A.estadistica;
    }
    return st;
  }

  /** Valor de la rima entre dos versos per a un gènere (amb «rima_assonant_plena», l'assonant compta com a plena). */
  protected rima(G: Genere, a: AnalisiVers, b: AnalisiVers): number {
    const r = this.V.rimen(a, b);
    return r === 0.6 && this.efectes().some((E) => E.rima_assonant_plena?.includes(G.id)) ? 1 : r;
  }

  protected grau(q: number): string { const G = this.C.regles.graus; return (G.find((x) => q < x.fins_a) ?? G[G.length - 1]).nom; }

  protected vocabulariUsat(text: string): string[] {
    const f = ' ' + plega(text) + ' ', usat: string[] = [];
    Object.keys(this.S!.paraules).forEach((id) => {
      this.C.vocabulari[id].text.split('/').map((x) => plega(x)).forEach((forma) => {
        if (forma && f.indexOf(' ' + forma) >= 0 && usat.indexOf(id) < 0) usat.push(id);
      });
    });
    return usat;
  }

  /** Valora una obra: quatre eixos per separat i la nota que en surt.
      La mesura i la rima (o la forma) fan la nota base; l'ofici i les paraules del quadern hi sumen; l'originalitat la multiplica.
      Cap eix no diu res del sentit. */
  protected valora(G: Genere, linies: string[], text: string): Valoracio {
    const K = this.C.regles;
    const B = G.tipus === 'vers' ? this.valoraVers(G, linies) : this.valoraProsa(G, text);
    if (G.materia) {
      const dv = new RegExp(alternativa(G.materia.conte)).test(plega(text));
      B.forma.rep.push(this.T(dv ? 'criteri_ok' : 'criteri_ko', { nom: G.materia.nom }));
      if (!dv) { B.score *= G.materia.penalitzacio; B.forma.valor *= G.materia.penalitzacio; }
    }

    const O = this.comparaOriginalitat(G, text), pct = Math.round(O.presa * 100);
    const original: Eix = { valor: 100 - pct, rep: [] };
    if (O.factor === 1) original.rep.push(this.T(pct ? 'originalitat_poc' : 'originalitat_ok', { percent: pct }));
    else {
      original.rep.push(this.T(O.de === PROPIA ? 'originalitat_propia' : O.de ? 'originalitat_pnj' : 'originalitat_text',
        { percent: pct, pnj: O.de && O.de !== PROPIA ? [this.np(O.de)] : '' }));
    }

    // Els recursos i les paraules del quadern només sumen dins un text que lliga (no en una llista de paraules) i que és del jugador.
    const ofici: Eix = { valor: 0, rep: [] };
    let punts = 0;
    if (B.coherent && O.factor === 1) {
      const R = K.ofici, trobats = R ? recursos(linies, G.tipus, this.funcionals(), R) : [];
      const voc = this.vocabulariUsat(text), vb = Math.min(15, voc.length * 5), ro = R ? Math.min(R.maxim, trobats.length * R.punts) : 0;
      for (const r of trobats) ofici.rep.push(this.T('recurs', { nom: this.T(`recurs_${r.recurs}`), mostra: r.mostra }));
      if (ro) ofici.rep.push(this.T('recursos_punts', { punts: ro }));
      if (voc.length) ofici.rep.push(this.T('valoracio_paraules', { paraules: uneix(voc.map((v) => [this.w(v)]), ', '), punts: vb }));
      if (R) ofici.valor = Math.min(100, trobats.length * R.eix.recurs + voc.length * R.eix.paraula);
      punts = vb + ro;
    }
    if (!ofici.rep.length) ofici.rep.push(this.T('ofici_cap'));

    const st = this.estadisticaObra(G), avisos = [...B.avisos];
    if (O.factor < 1) avisos.push(this.T('valoracio_originalitat', { factor: O.factor.toFixed(2) }));
    const multiplicadors = this.T('valoracio_estadistica', { estadistica: K.estadistiques[st].nom, factor: this.multEstad(st).toFixed(2) });
    if (this.multTalent(G.id) > 1) multiplicadors.push(...this.T('valoracio_talents', { factor: this.multTalent(G.id).toFixed(2) }));
    const score = Math.round(Math.min(100, (B.score + punts) * this.multEstad(st) * this.multTalent(G.id)) * O.factor);
    return { score, mesura: B.mesura, forma: B.forma, originalitat: original, ofici, avisos, multiplicadors, copia: O.copia ? O.de ?? '' : null };
  }

  /** L'informe del foli: un bloc per eix, amb el valor sobre 100 i el que s'hi ha mirat. */
  protected informe(G: Genere, V: Valoracio): Node[] {
    const bloc = (titol: ClauText, e: Eix): Node[][] => {
      const v = Math.round(e.valor), plens = Math.round(v / 20);
      return [[el('b', 'eix', ...this.T(titol)), ' ', el('span', 'bar', '■'.repeat(plens), el('span', 'dim', '□'.repeat(5 - plens))), ` ${v}`], ...e.rep];
    };
    const linies: Node[][] = [
      this.T('valoracio_titol', this.formes(G)),
      ...bloc('eix_mesura', V.mesura), ...bloc(G.tipus === 'vers' ? 'eix_rima' : 'eix_forma', V.forma),
      ...bloc('eix_originalitat', V.originalitat), ...bloc('eix_ofici', V.ofici),
      ...V.avisos, V.multiplicadors, this.T('valoracio_qualitat', { qualitat: V.score, grau: this.grau(V.score) }), this.T('valoracio_que_mira')
    ];
    return uneix(linies, [{ k: 'br' }]);
  }

  protected eixosObra(V: Valoracio): EixosObra {
    return { mesura: Math.round(V.mesura.valor), forma: Math.round(V.forma.valor), originalitat: Math.round(V.originalitat.valor), ofici: Math.round(V.ofici.valor) };
  }

  /* ---------- originalitat ---------- */

  /** Compara l'obra amb tot el que es diu al joc i amb les obres pròpies que ja han donat saber.
      Un esborrany que no va aprovar es pot refer tantes vegades com calgui. */
  private comparaOriginalitat(G: Genere, text: string): ResultatOriginalitat {
    const R = this.C.regles.originalitat;
    if (!R) return { presa: 0, factor: 1, copia: false, de: null };
    const propies = indexa(this.S!.obres.filter((o) => this.premiada(o)).map((o) => ({ text: o.text, de: PROPIA })), R.seguides);
    const delJoc = originalitat(text, [this.indexJoc(R.seguides)], { ...R, ...R.marge_generes?.[G.id] });
    const deTu = originalitat(text, [propies], R);
    return deTu.factor < delJoc.factor || (deTu.factor === delJoc.factor && deTu.presa > delJoc.presa) ? deTu : delJoc;
  }
  /** L'obra ja ha donat saber o ha completat una missió. Les d'abans de la F4.2 no ho tenen apuntat: es mira la nota. */
  protected premiada(o: Obra): boolean { return o.premiada ?? o.qualitat >= APROVAT; }

  private index: { genere: string; ix: Index } | null = null;
  /** Seqüències de paraules de tot el text del capítol. Es calcula un cop (i un altre si canvia el gènere del jugador). */
  private indexJoc(n: number): Index {
    const g = this.S!.genere;
    if (this.index?.genere !== g) {
      const fonts: Font[] = [];
      const net = (s: string) => s.replace(/\{g:([^|}]*)\|([^}]*)\}/g, g === 'f' ? '$2' : '$1').replace(/\{[^}]*\}/g, ' ')
        .replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g, '$1').replace(/\[\[|\]\]/g, '');
      const recull = (x: unknown, de: string | null): void => {
        if (typeof x === 'string') fonts.push({ text: net(x), de });
        else if (Array.isArray(x)) x.forEach((y) => recull(y, de));
        else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) if (k !== 'font' && k !== 'natura') recull(y, de);
      };
      for (const [id, P] of Object.entries(this.C.pnj)) recull(P, id);
      recull([Object.values(this.C.sales), Object.values(this.C.missions), Object.values(this.C.vocabulari), this.C.capitol], null);
      this.index = { genere: g, ix: indexa(fonts, n) };
    }
    return this.index.ix;
  }

  protected funcionals(): Set<string> { return new Set(this.C.regles.prosa?.mots_funcionals.map(plega)); }

  /* ---------- mesura i rima, o forma ---------- */

  private valoraVers(G: Genere, linies: string[]): Base {
    const R = this.mesuraVers(G, linies), K = this.C.regles.vers;
    if (!K) return { ...R, avisos: [], coherent: true };
    // La mesura i la rima no basten: «la la la» també fa set síl·labes.
    const H = coherenciaVers(linies, K);
    const avisos = H.motius.map((m) => this.T(`coherencia_${m}`));
    if (H.factor < 1) avisos.push(this.T('valoracio_coherencia', { factor: H.factor.toFixed(2) }));
    return { ...R, score: R.score * H.factor, avisos, coherent: H.motius.length === 0 };
  }

  /** Mesura i rima d'uns versos segons el gènere. */
  private mesuraVers(G: Genere, linies: string[]): Pick<Base, 'score' | 'mesura' | 'forma'> {
    const V = this.V, A = linies.map((l) => V.vers(l));
    const mesura: Eix = { valor: 0, rep: [] }, forma: Eix = { valor: 0, rep: [] };
    let okL = 0;
    A.forEach((a, i) => {
      const ok = V.encaixa(a, G.sillabes!);
      // En escriptura assistida, un vers que el jugador ha deixat amb una síl·laba de més o de menys compta la meitat.
      const quasi = !ok && this.assistida && desviacio(a, G.sillabes!) === 1;
      okL += ok ? 1 : quasi ? 0.5 : 0;
      const cnt = !this.assistida ? (a.min === a.max ? String(a.max) : a.min + '–' + a.max) : String(ok ? G.sillabes! : a.metric);
      mesura.rep.push(this.T(ok ? 'vers_ok' : quasi ? 'vers_quasi' : 'vers_ko', { n: i + 1, sillabes: cnt, objectiu: G.sillabes!, rima: a.rhyme }));
    });
    let rima: number;
    if (G.sense_rima) {
      // Estramps: es valora que cap parella de versos seguits rimi (ni assonant, ni amb la mateixa paraula).
      let lliures = 0;
      for (let i = 1; i < A.length; i++) {
        if (V.rimen(A[i - 1], A[i]) > 0) forma.rep.push(this.T('rima_sobra', { a: i, b: i + 1 })); else lliures++;
      }
      if (lliures === A.length - 1) forma.rep.push(this.T('sense_rima_ok'));
      rima = lliures / Math.max(1, G.versos! - 1);
    } else {
      let rs = 0;
      for (const [p0, p1] of G.rimes!) {
        const r = this.rima(G, A[p0 - 1], A[p1 - 1]);
        rs += r;
        forma.rep.push(this.T(r >= 1 ? 'rima_consonant' : r === 0.6 ? 'rima_assonant' : r === 0.4 ? 'rima_repetida' : 'rima_cap', { a: p0, b: p1 }));
      }
      rima = rs / G.rimes!.length;
    }
    mesura.valor = 100 * okL / G.versos!;
    forma.valor = 100 * rima;
    return { score: 45 * okL / G.versos! + 45 * rima + 10, mesura, forma };
  }

  /** Prosa: la «mesura» és la llargària, i la «forma», la resta de criteris del gènere. */
  private valoraProsa(G: Genere, text: string): Base {
    const C = G.criteris!;
    const R = this.V.prosa(text, C, (i) => !C[i].nomes_si || this.compleix(C[i].nomes_si!), this.C.regles.prosa as ReglesProsa | undefined);
    const mesura: Eix = { valor: 0, rep: [] }, forma: Eix = { valor: 0, rep: [] };
    const fets = { mesura: 0, forma: 0 }, totals = { mesura: 0, forma: 0 };
    C.forEach((c, i) => {
      const k = R.criteris[i], on = c.paraules_minimes !== undefined ? 'mesura' : 'forma';
      totals[on] += c.punts; fets[on] += k.punts;
      (on === 'mesura' ? mesura : forma).rep.push(this.T(k.ok ? 'criteri_ok' : k.punts ? 'criteri_parcial' : 'criteri_ko', { nom: this.R(c.nom, { paraules: R.paraules }) }));
    });
    if (R.massaCurta) mesura.rep.push(this.T('massa_curta'));
    mesura.valor = totals.mesura ? 100 * fets.mesura / totals.mesura : 100;
    forma.valor = totals.forma ? 100 * fets.forma / totals.forma : 100;
    const avisos = R.coherencia.motius.map((m) => this.T(`coherencia_${m}`));
    if (R.coherencia.factor < 1) avisos.push(this.T('valoracio_coherencia', { factor: R.coherencia.factor.toFixed(2) }));
    // Un text sense pauses es llegeix pitjor, però no és un engany: les paraules del quadern hi sumen.
    return { score: R.score, mesura, forma, avisos, coherent: R.coherencia.motius.every((m) => m === 'sense_frases') };
  }
}
