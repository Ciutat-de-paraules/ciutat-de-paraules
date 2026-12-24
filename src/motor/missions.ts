/* Condicions i efectes del contingut, i estat de les missions. */
import type { Condicio, CondicioSimple, Efecte } from '../contingut/esquemes.ts';
import { plega } from '../metrica/valoracio.ts';
import { el, uneix } from './sortida.ts';
import { type CtxCond, romana } from './tipus.ts';
import { Talents } from './talents.ts';

export abstract class Missions extends Talents {
  protected compleix(c: Condicio | undefined, x: CtxCond = {}): boolean {
    if (!c) return true;
    const llista = Array.isArray(c) ? c : [c];
    return llista.every((s) => this.compleixSimple(s, x));
  }

  protected compleixSimple(c: CondicioSimple, x: CtxCond): boolean {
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
  protected executa(efs: Efecte[], x: CtxCond = {}, multSaber = 1): void {
    this.niuEfectes++;
    try { this.aplicaEfectes(efs, x, multSaber); } finally { this.niuEfectes--; }
    if (this.niuEfectes === 0) this.iniciaAutomatiques();
  }

  protected niuEfectes = 0;

  protected iniciaAutomatiques(): void {
    for (const m of Object.values(this.C.missions)) {
      if (m.inici_automatic && this.qs(m.id) === 0 && this.compleix(m.inici_automatic.si)) this.executa(m.inici_automatic.fa);
    }
  }

  protected aplicaEfectes(efs: Efecte[], x: CtxCond, multSaber: number): void {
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
      else if (e.cara) this.E.retrat?.(e.cara.pnj, this.C.pnj[e.cara.pnj].nom, e.cara.expressio);
      else if (e.fi_capitol !== undefined) {
        this.diu([el('div', 'end', ...this.R(e.fi_capitol, { obres: S.obres.length, titol: this.titolNivell(S.nivell), nivell: romana(S.nivell) }))], 'lvl');
        this.citaFinal();
      }
    }
  }

  /** Talent amb «cita_final»: en acabar el capítol es llegeix la millor obra d'aquell gènere. */
  protected citaFinal(): void {
    for (const E of this.efectes()) {
      const Q = E.cita_final;
      if (!Q) continue;
      const millor = this.S!.obres.filter((o) => o.genere === Q.genere && o.qualitat >= Q.qualitat_minima).sort((a, b) => b.qualitat - a.qualitat)[0];
      if (!millor) continue;
      this.diu(this.T('cita_final', this.formes(this.C.generes[Q.genere])), 'sys');
      this.diu([el('div', 'tale', ...uneix(millor.text.split('\n').map((l) => [l]), [{ k: 'br' }]))], 'sys');
    }
  }

  protected posaMissio(k: string, v: number): void {
    const S = this.S!, M = this.C.missions[k];
    S.missions[k] = v;
    if (v === 1) this.diu(this.T('missio_nova', { nom: M.nom, objectiu: this.R(M.objectiu) }), 'quest');
    if (v === 2) this.diu(this.T('missio_completada', { nom: M.nom }), 'quest');
    for (const b of Object.values(this.C.branques)) {
      if (b.s_obre_amb === k && v === 2 && !S.branques[b.id]) { S.branques[b.id] = true; this.diu(this.R(b.avis), 'lvl'); }
    }
  }

  protected diari(): void {
    const act = Object.values(this.C.missions).filter((m) => this.qs(m.id) > 0);
    const ll = act.map((m) => this.T(this.qs(m.id) === 2 ? 'diari_feta' : 'diari_activa', { nom: m.nom, objectiu: this.R(m.objectiu) }));
    this.diu([el('div', 'sheet', ...this.T('diari', { llista: ll.length ? uneix(ll, [{ k: 'br' }]) : this.T('diari_buit') }))], 'sys');
  }
}
