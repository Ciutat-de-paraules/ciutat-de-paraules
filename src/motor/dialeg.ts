/* Converses: parlar, preguntar, donar i respondre. */
import type { Efecte, ReglaDialeg } from '../contingut/esquemes.ts';
import { alternativa, plega } from '../metrica/valoracio.ts';
import { enllac, type Linia, type Node, uneix } from './sortida.ts';
import { Mon } from './mon.ts';

export abstract class Dialeg extends Mon {
  protected parla(id: string): void {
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

  protected pendents: Linia[] = [];

  protected liniaDialeg(id: string): Node[] | null {
    const regles: ReglaDialeg[] = this.C.pnj[id].dialeg ?? [];
    for (const r of regles) {
      if ('altrament' in r) return this.R(this.pick(r.altrament));
      if (!this.compleix(r.si)) continue;
      if (r.fa) this.executa(r.fa);
      return r.diu === undefined ? null : this.R(r.diu);
    }
    return null;
  }

  protected pregunta(rest: string): void {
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
  protected repPnj(id: string, iid: string): Efecte[] | undefined {
    const efs = this.C.pnj[id].rep?.[iid];
    return efs?.some((e) => e.completa !== undefined && this.qs(e.completa) === 2) ? undefined : efs;
  }

  protected donaA(rest: string): void {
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

  protected respon(a: string): void {
    const M = Object.values(this.C.missions).find((m) => m.endevinalla && m.endevinalla.sala === this.S!.sala && this.qs(m.id) === 1);
    if (!M) { this.diu(this.T('ningu_demana'), 'err'); return; }
    const E = M.endevinalla!, f = plega(a);
    this.executa(new RegExp(alternativa(E.respostes.map(plega))).test(f) ? E.encert : E.error);
  }
}
