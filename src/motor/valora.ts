/* Valoració de les obres: mesura, rima, criteris de la prosa i multiplicadors. */
import type { Genere } from '../contingut/esquemes.ts';
import type { AnalisiVers } from '../metrica/metrica.ts';
import { coherenciaVers, desviacio, plega, type ReglesProsa } from '../metrica/valoracio.ts';
import type { Node } from './sortida.ts';
import { Dialeg } from './dialeg.ts';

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

  protected valoraVers(G: Genere, linies: string[]): { score: number; rep: Node[][]; coherent: boolean } {
    const R = this.mesuraVers(G, linies), K = this.C.regles.vers;
    if (!K) return { ...R, coherent: true };
    // La mesura i la rima no basten: «la la la» també fa set síl·labes.
    const H = coherenciaVers(linies, K);
    for (const m of H.motius) R.rep.push(this.T(`coherencia_${m}`));
    if (H.factor < 1) R.rep.push(this.T('valoracio_coherencia', { factor: H.factor.toFixed(2) }));
    return { score: R.score * H.factor, rep: R.rep, coherent: H.motius.length === 0 };
  }

  /** Mesura i rima d'uns versos segons el gènere. */
  protected mesuraVers(G: Genere, linies: string[]): { score: number; rep: Node[][] } {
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

  protected valoraProsa(G: Genere, text: string): { score: number; rep: Node[][]; coherent: boolean } {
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
}
