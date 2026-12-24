/* Partida nova, creació del personatge, fitxa i desat. */
import { plega } from '../metrica/valoracio.ts';
import type { Estat, Mode } from './estat.ts';
import { el, type Node, uneix } from './sortida.ts';
import { romana } from './tipus.ts';
import { Escriptura } from './escriptura.ts';

export abstract class Partida extends Escriptura {
  protected titol(sub: Node[]): void {
    this.diu([el('div', 'title', this.C.capitol.titol), el('div', 'sub', ...sub)], 'intro');
  }

  protected origenEtiqueta(): Node[] { return this.R(this.C.origens[this.S!.origen].etiqueta); }

  protected fitxa(): void {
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

  protected crea(txt: string): void {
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

  protected estatNou(): Estat {
    const K = this.C.capitol;
    return {
      v: 1, nom: '', genere: 'm', origen: Object.keys(this.C.origens)[0], sala: K.sala_inicial, estad: { ...K.estadistiques },
      saber: 0, nivell: 1, puntsTalent: 0, puntsEstad: 0, talents: {}, branques: Object.fromEntries(Object.keys(this.C.branques).map((b) => [b, false])),
      anim: K.anim, inventari: [], diners: K.diners, paper: 0, paraules: {}, missions: {}, dia: K.dia, jornada: K.dia, minut: K.minut,
      vistes: {}, trobats: {}, obres: [], mode: { t: 'crea', pas: 0 }
    };
  }

  protected partidaNova(): void {
    this.S = this.estatNou(); this.E.retrat?.(null, null); this.E.escena?.(null);
    this.titol(this.R(this.C.capitol.subtitol));
    this.diu(this.T('com_et_dius'), 'sys');
  }

  protected desaAuto(): void { if (this.S && !(this.S.mode && this.S.mode.t === 'crea')) this.desa(); }

  protected desa(): void { try { this.E.magatzem?.escriu(JSON.stringify(this.S)); } catch { /* sense desat */ } }

  protected carrega(): boolean {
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

  protected esborraDesat(): void { try { this.E.magatzem?.esborra(); } catch { /* res */ } }
}
