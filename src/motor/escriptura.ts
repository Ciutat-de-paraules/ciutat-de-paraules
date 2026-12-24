/* Compondre, copiar i contar obres. */
import type { Genere, Missio } from '../contingut/esquemes.ts';
import type { AnalisiVers } from '../metrica/metrica.ts';
import { alternativa, plega } from '../metrica/valoracio.ts';
import type { Mode } from './estat.ts';
import { el, enllac, type Node, uneix } from './sortida.ts';
import { type CtxCond, escapaRe, levenshtein, type Vista } from './tipus.ts';
import { Valora } from './valora.ts';

export abstract class Escriptura extends Valora {
  protected generesDisponibles(): string[] {
    return Object.values(this.C.generes).filter((G) => !G.requereix_talent || this.tal(G.requereix_talent)).filter((G) => !G.bloquejat).map((G) => G.id);
  }

  /** Gènere que anomena el jugador: l'id, el nom, un plural o el nom amb article («goigs», «una glosa»). */
  protected trobaGenere(q: string): Genere | undefined {
    const f = plega(q);
    return this.C.generes[f] ?? Object.values(this.C.generes).find((G) =>
      [G.nom, ...(G.alies ?? []), G.formes.un, G.formes.el].some((x) => plega(x) === f));
  }

  protected comencaEscriure(gnom: string): void {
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

  protected escriuLinia(txt: string): void {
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

  protected esDeixa(txt: string): boolean {
    // Els teclats dels mòbils posen sovint l'apòstrof corbat (deixa’l).
    const net = (x: string) => plega(x.replace(/[\u2018\u2019\u00b4\u0060]/g, "'")).replace(/['-]/g, '');
    return net(txt) === net(this.textPla('ordre_deixa'));
  }

  /** Missió en curs que valoraria ara una obra del gènere. Mana la que demana ser en aquesta sala;
      si no n'hi ha, la que es pot fer a qualsevol lloc. Si el jugador ja duu l'objecte que en surt (la carta feta),
      la missió no en vol una altra. */
  protected missioEscriptura(genere: string): Missio | undefined {
    const ms = Object.values(this.C.missions).filter((m) => {
      const E = m.escriptura;
      return E && E.genere === genere && this.qs(m.id) === 1 && (!E.sala || this.S!.sala === E.sala) && !(E.si_no_te && this.te(E.si_no_te));
    });
    return ms.find((m) => m.escriptura!.sala) ?? ms[0];
  }

  /** El mestre (o el narrador) explica per què el vers no compta bé i què s'hi pot fer. */
  protected explicaVers(a: AnalisiVers, objectiu: number, n: number): void {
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

  protected vistaEscriptura(): Vista['escriptura'] {
    const M = this.S?.mode;
    if (!M || M.t !== 'escriu') return null;
    const G = this.C.generes[M.genere];
    return { tipus: G.tipus, vers: M.linies.length + 1, de: G.versos ?? 0, objectiu: G.sillabes ?? 0, pendent: M.pendent !== undefined };
  }

  /** Un gènere escrit que un talent fa oral (es canta) ja no demana lletra, eines ni paper. */
  protected esOral(G: Genere): boolean { return G.oral || this.efectes().some((E) => E.oral?.includes(G.id)); }

  /** Ànim que costa escriure el gènere: 3, menys el que rebaixin els talents. */
  protected costEscriure(G: Genere): number {
    let cost = 3;
    if (G.tipus === 'vers') for (const E of this.efectes()) if (E.cost_vers !== undefined) cost = E.cost_vers;
    for (const E of this.efectes()) if (E.cost?.[G.id] !== undefined) cost = Math.min(cost, E.cost[G.id]);
    return cost;
  }

  protected acabaEscriure(): void {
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

  /** Missió amb un text per copiar en aquesta sala: la que és en curs o, si ja és feta, la que en deixa fer una al dia. */
  protected missioCopia(): Missio | undefined {
    return Object.values(this.C.missions).find((m) => m.copia && m.copia.sala === this.S!.sala &&
      (this.qs(m.id) === 1 || (this.qs(m.id) === 2 && m.copia.repeticio && !this.copiaFetaAvui(m.id))));
  }

  protected copiaFetaAvui(id: string): boolean { return this.S!.copies?.[id] === this.jornada(); }

  protected copia(txt: string): void {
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

  /** Obres que es poden tornar a contar (número d'obra, començant per 1). */
  protected obresContables(): number[] {
    const Q = this.efectes().map((E) => E.contar).filter((x) => !!x);
    return this.S!.obres.map((o, i) => (Q.some((q) => q!.generes.includes(o.genere) && o.qualitat >= q!.qualitat_minima) ? i + 1 : 0)).filter(Boolean);
  }

  /** Gent present que escolta i que avui encara no n'ha escoltada cap. */
  protected oients(): string[] {
    const C = this.S!.contades ?? {};
    return this.presents().filter((id) => this.C.pnj[id].escolta && C[id] !== this.jornada());
  }

  protected conta(rest: string): void {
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
}
