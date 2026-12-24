/* Analitzador d'ordres. */
import { plega } from '../metrica/valoracio.ts';
import { el, enllac, uneix } from './sortida.ts';
import { Partida } from './partida.ts';

export abstract class Ordres extends Partida {
  protected es(v: string, verb: string): boolean { return this.verbs[verb]?.includes(v) ?? false; }

  protected cmd(cru: string): void {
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
      this.llegeixObra(parseInt(rest.replace(/\D/g, ''), 10));
    }
    else if (this.es(v, 'rimes')) this.rimes(rest);
    else if (this.es(v, 'exportar')) this.exporta();
    else if (['lliurar', 'corregir', 'rellegir', 'esborrar'].some((k) => this.es(v, k))) this.diu(this.T('no_compons'), 'err');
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
  protected direccio(q: string): string | undefined {
    return this.dirs[plega(q).replace(this.re.llocPrep, '').replace(this.re.llocArt, '')];
  }
}
