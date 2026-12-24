/* Sales, camins, detalls, objectes i qui hi ha a cada lloc. */
import { alternativa, plega } from '../metrica/valoracio.ts';
import { el, enllac, type Node, uneix } from './sortida.ts';
import { Missions } from './missions.ts';

export abstract class Mon extends Missions {
  protected mapa(): void {
    this.E.obreMapa?.();
    const vistes = Object.keys(this.S!.vistes).length;
    this.diu(this.T('mapa_obert', { sala: this.sala().nom, vistes, total: Object.keys(this.C.sales).length }), 'sys');
  }

  protected presents(): string[] {
    return (this.sala().pnj ?? []).filter((id) => !this.C.pnj[id].nomes_de_dia || !this.nit());
  }

  protected enllacosPnj(ids: string[]): Node[] {
    return uneix(ids.map((id) => [enllac(this.textPla('ordre_parla', { pnj: this.C.pnj[id].alies[0] }), this.C.pnj[id].nom)]), ', ');
  }

  protected mira(): void {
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
  protected mou(d: string, silenci = false): boolean | 'fi' | undefined {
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

  protected trobaSala(q: string): string | null {
    const f = plega(q).replace(this.re.llocPrep, '').replace(this.re.llocArt, '');
    if (!f) return null;
    const ids = Object.keys(this.C.sales);
    return ids.filter((id) => id === f.replace(/ /g, '_'))[0]
      || ids.filter((id) => plega(this.C.sales[id].nom) === f)[0]
      || ids.filter((id) => plega(this.C.sales[id].nom).indexOf(f) >= 0)[0] || null;
  }

  protected viatja(q: string): void {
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

  protected examina(q: string): void {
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

  protected trobaPnj(q: string): string | undefined {
    const aqui = this.presents();
    q = plega(q).replace(this.re.pnjArt, '').replace(this.re.pnjApos, '');
    if (!q) return undefined;
    return aqui.filter((id) => this.C.pnj[id].alies.some((a) => plega(a) === q || plega(a).indexOf(q) === 0) || plega(this.C.pnj[id].nom).indexOf(q) >= 0)[0];
  }

  protected trobaObjecte(q: string, llista: string[]): string | undefined {
    q = plega(q);
    return llista.filter((id) => this.C.objectes[id].alies.some((a) => q.indexOf(a) >= 0))[0];
  }

  protected compra(q: string): void {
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

  protected dorm(): void {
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
}
