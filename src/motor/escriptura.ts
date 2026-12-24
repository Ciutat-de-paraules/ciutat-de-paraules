/* Compondre (línia a línia o a l'escriptori) i copiar. */
import type { Genere, Missio } from '../contingut/esquemes.ts';
import type { AnalisiVers } from '../metrica/metrica.ts';
import { PROPIA } from '../metrica/originalitat.ts';
import { plega, type ReglesProsa } from '../metrica/valoracio.ts';
import type { ModeEscriu } from './estat.ts';
import { el, enllac, type Node, textPla, uneix } from './sortida.ts';
import { type CtxCond, type Escriptori, levenshtein, type VersEscriptori, type Vista } from './tipus.ts';
import { APROVAT } from './valora.ts';
import { Obres } from './obres.ts';

/** Lletra de la rima de cada vers («abcb» → –a–a): els versos que han de rimar entre ells duen la mateixa. */
function esquemaRima(G: Genere): (string | null)[] {
  const r = new Array<string | null>(G.versos!).fill(null);
  let k = 0;
  for (const p of G.rimes ?? []) {
    const ja = p.map((v) => r[v - 1]).find((x) => x) ?? String.fromCharCode(97 + k++);
    for (const v of p) r[v - 1] = ja;
  }
  return r;
}

export abstract class Escriptura extends Obres {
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
    const deixat = S.esborranys?.[G.id];
    S.mode = { t: 'escriu', genere: G.id, linies: deixat ? [...deixat] : [], cost, ...(deixat && G.tipus === 'prosa' ? { paragrafs: true } : {}) };
    this.presentaEscriptura();
  }

  /** Obre la composició al foli: norma, instruccions i, si n'hi havia, l'esborrany deixat. */
  protected presentaEscriptura(): void {
    const M = this.mode(), G = this.C.generes[M.genere];
    this.E.escena?.('escriptori');
    this.diu(this.T('compons', { ...this.formes(G), norma: this.R(G.norma!) }), 'sys');
    if (this.missioEscriptura(G.id)?.escriptura!.paper_del_client && !this.esOral(G)) this.diu(this.T('paper_del_client'), 'hint');
    if (G.tipus === 'vers') this.diu(this.T('vers_instruccions', { n: G.versos! }), 'hint');
    else this.diu(this.T('prosa_instruccions'), 'hint');
    if (M.linies.length) { this.diu(this.T('esborrany_represa'), 'hint'); this.relleg(); }
  }

  protected mode(): ModeEscriu { return this.S!.mode as ModeEscriu; }

  /** Posició (des de 0) de la línia que toca escriure: la que es corregeix, el primer vers en blanc o la següent. */
  private posicio(M: ModeEscriu): number {
    if (M.corregeix) return M.corregeix - 1;
    const buit = M.linies.findIndex((l) => !l.trim());
    return buit < 0 || this.C.generes[M.genere].tipus === 'prosa' ? M.linies.length : buit;
  }
  private complet(M: ModeEscriu): boolean {
    const G = this.C.generes[M.genere], plenes = M.linies.filter((l) => l.trim()).length;
    return G.tipus === 'vers' ? plenes >= G.versos! : plenes > 0;
  }

  protected escriuLinia(txt: string): void {
    const M = this.mode(), G = this.C.generes[M.genere], f = plega(txt);
    if (this.re.cancel.test(f)) { this.deixaEscriptura(); return; }
    if (G.tipus === 'prosa' && f === plega(this.C.ordres.fi_prosa)) { this.acabaEscriure(); return; }
    if (this.ordreEscriptura(f, txt)) return;
    const i = this.posicio(M);
    if (G.tipus === 'prosa') {
      M.linies[i] = txt; delete M.corregeix;
      this.diu([el('span', 'vl', txt)], 'echo');
      return;
    }
    if (i >= G.versos!) { this.diu(this.T('versos_complets', { n: G.versos! }), 'hint'); return; }
    const corregia = M.corregeix !== undefined;
    if (M.pendent !== undefined && this.esDeixa(txt)) {
      // El jugador deixa el vers coix tal com és.
      this.eco(txt);
      M.linies[i] = M.pendent;
    } else {
      this.diu([el('span', 'vl', i + 1 + '. ' + txt)], 'echo');
      delete M.pendent;
      const a = this.V.vers(txt);
      if (this.assistida && !this.V.encaixa(a, G.sillabes!)) {
        M.pendent = txt;
        this.diu(this.glossaVers(a, G.sillabes!), 'npc');
        this.diu(this.T('coix_tria', { n: i + 1 }), 'hint');
        return;
      }
      M.linies[i] = txt;
    }
    delete M.pendent; delete M.corregeix;
    if (!this.complet(M)) return;
    // El darrer vers acaba l'obra. Qui corregeix encara la pot repassar: la lliura quan vol.
    if (corregia) this.diu(this.T('versos_complets', { n: G.versos! }), 'hint'); else this.acabaEscriure();
  }

  private eco(txt: string): void { this.diu([el('span', 'you', ...this.T('eco', { ordre: txt }))], 'echo'); }

  /** Ordres que valen mentre es compon. Han de ser la línia sencera, perquè un vers no s'hi confongui. */
  private ordreEscriptura(f: string, txt: string): boolean {
    const M = this.mode(), [v, arg, ...mes] = f.split(' ');
    if (mes.length) return false;
    const es = (k: string) => this.verbs[k].includes(v);
    if (es('corregir') && /^\d+$/.test(arg ?? '')) {
      this.eco(txt);
      const n = Number(arg), l = M.linies[n - 1];
      if (l === undefined || !l.trim()) { this.diu(this.T('corregeix_quina'), 'err'); return true; }
      delete M.pendent; M.corregeix = n;
      this.diu(this.T('corregeix', { n, text: l }), 'hint');
      return true;
    }
    if (es('rimes')) { this.eco(txt); this.rimes(arg ? txt.trim().split(/\s+/)[1] : ''); return true; }
    if (arg) return false;
    if (es('rellegir')) { this.eco(txt); this.relleg(); return true; }
    if (es('esborrar')) {
      this.eco(txt);
      M.linies = []; delete M.pendent; delete M.corregeix; delete this.S!.esborranys?.[M.genere];
      this.diu(this.T('esborrany_net'), 'sys');
      return true;
    }
    if (es('lliurar')) {
      this.eco(txt);
      const G = this.C.generes[M.genere];
      if (G.tipus === 'vers' && !this.complet(M)) { this.diu(this.T('lliura_falten', { n: G.versos! - M.linies.filter((l) => l.trim()).length }), 'err'); return true; }
      const text = M.linies.filter((l) => l.trim());
      if (text.length) this.diu([el('div', G.tipus === 'vers' ? 'verse' : 'tale', ...uneix(text.map((l) => [l]), [{ k: 'br' }]))], 'echo');
      this.acabaEscriure();
      return true;
    }
    return false;
  }

  /** L'esborrany al foli, amb les síl·labes i la rima de cada vers. Clicar el número el corregeix. */
  private relleg(): void {
    const M = this.mode(), verb = this.C.ordres.verbs.corregir[0], E = this.escriptori()!;
    if (!M.linies.some((l) => l.trim())) { this.diu(this.T('esborrany_buit'), 'sys'); return; }
    const files = E.tipus === 'vers'
      ? E.versos.filter((x) => !x.buit).map((x) => this.T('relleg_vers', {
        n: [enllac(`${verb} ${x.n}`, `${x.n}.`)], text: x.text, sillabes: x.sillabes, objectiu: x.objectiu, senyal: x.ok ? '✓' : '✗', rima: x.lletra ?? '–'
      }))
      : M.linies.map((l, i) => this.T('relleg_linia', { n: [enllac(`${verb} ${i + 1}`, `${i + 1}.`)], text: l }));
    this.diu([el('div', 'sheet', ...uneix(files, [{ k: 'br' }]))], 'sys');
  }

  /** Deixa la composició. El que ja hi havia escrit queda desat per a un altre moment. */
  private deixaEscriptura(): void {
    const S = this.S!, M = this.mode(), n = M.linies.some((l) => l.trim());
    if (n) (S.esborranys ??= {})[M.genere] = M.linies; else delete S.esborranys?.[M.genere];
    S.mode = null; this.E.escena?.(S.sala);
    this.diu(this.T(n ? 'composicio_desada' : 'composicio_cancel'), 'sys');
  }

  /* ---------- escriptori (editor de diverses línies) ---------- */

  /** El que el jugador té escrit a l'editor. No diu res al foli ni valora l'obra: això ho fa l'ordre «lliura». */
  esborrany(linies: string[]): void {
    const M = this.S?.mode;
    if (M?.t !== 'escriu') return;
    const G = this.C.generes[M.genere];
    M.linies = linies.map((l) => l.replace(/\s+/g, ' ').slice(0, G.tipus === 'vers' ? 200 : 6000));
    if (G.tipus === 'vers') M.linies.length = Math.min(M.linies.length, G.versos!);
    else { M.paragrafs = true; M.linies = M.linies.filter((l) => l.trim()); }
    while (M.linies.length && !M.linies[M.linies.length - 1].trim()) M.linies.pop();
    delete M.pendent; delete M.corregeix;
    this.desaAuto();
  }

  /** L'obra que es compon, amb el que va al marge de cada vers. Null si no se'n compon cap. */
  escriptori(): Escriptori | null {
    const M = this.S?.mode;
    if (M?.t !== 'escriu') return null;
    const G = this.C.generes[M.genere], E = this.missioEscriptura(G.id)?.escriptura;
    const base = { genere: G.id, titol: this.T('escriptori_titol', this.formes(G)), norma: this.R(G.norma!), linies: [...M.linies], pot: this.complet(M) };
    if (G.tipus === 'prosa') {
      const text = M.linies.join('\n'), C = G.criteris!;
      const R = this.V.prosa(text, C, (i) => !C[i].nomes_si || this.compleix(C[i].nomes_si!), this.C.regles.prosa as ReglesProsa | undefined);
      return { ...base, tipus: 'prosa', versos: [], criteris: C.map((c, i) => ({ nom: textPla(this.R(c.nom, { paraules: R.paraules })), ok: !!text.trim() && R.criteris[i].ok })) };
    }
    const A = Array.from({ length: G.versos! }, (_, i) => (M.linies[i]?.trim() ? this.V.vers(M.linies[i]) : null));
    const lletres = esquemaRima(G), obligada = E?.rima_obligada;
    const versos: VersEscriptori[] = A.map((a, i) => {
      const ok = !!a && this.V.encaixa(a, G.sillabes!);
      const parella = G.rimes?.find((p) => p.includes(i + 1))?.find((v) => v !== i + 1) ?? null;
      const b = parella ? A[parella - 1] : null, r = a && b ? this.rima(G, a, b) : null;
      return {
        n: i + 1, text: M.linies[i] ?? '', buit: !a, ok, sillabes: a ? (ok ? G.sillabes! : a.metric) : 0, objectiu: G.sillabes!,
        escansio: a?.escansio.text ?? '', final: a?.rhyme ?? '', lletra: lletres[i], parella,
        rima: r === null ? null : r >= 1 ? 'consonant' : r === 0.6 ? 'assonant' : r === 0.4 ? 'repetida' : 'cap',
        obligada: obligada?.versos.includes(i + 1) ? this.V.vers(this.textDe(obligada.amb)).rhyme : null,
        glossa: a && !ok ? this.glossaVers(a, G.sillabes!) : null
      };
    });
    return { ...base, tipus: 'vers', versos, criteris: [] };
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
  private glossaVers(a: AnalisiVers, objectiu: number): Node[] {
    const quantes = (k: number, que: 'sobra' | 'falta') => (k === 1 ? this.textPla(`${que}_u`) : this.textPla(`${que}_n`, { n: k }));
    const mestre = this.missioEscriptura(this.mode().genere)?.escriptura?.mestre;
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
    return mestre ? this.T('coix_mestre', { ...vars, pnj: [this.np(mestre)] }) : this.T('coix_narrador', vars);
  }

  protected vistaEscriptura(): Vista['escriptura'] {
    const M = this.S?.mode;
    if (!M || M.t !== 'escriu') return null;
    const G = this.C.generes[M.genere];
    return { tipus: G.tipus, vers: this.posicio(M) + 1, de: G.versos ?? 0, objectiu: G.sillabes ?? 0, pendent: M.pendent !== undefined };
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
    const S = this.S!, M = this.mode(), G = this.C.generes[M.genere];
    const text = M.linies.join(G.tipus === 'vers' || M.paragrafs ? '\n' : ' ');
    S.mode = null; delete S.esborranys?.[G.id]; this.E.escena?.(S.sala);
    if (!text.trim()) { this.diu(this.T('no_has_escrit'), 'sys'); return; }
    // La missió que la valorarà es mira abans de canviar res (la sala i els estats encara són els de quan s'ha escrit).
    const E = this.missioEscriptura(G.id)?.escriptura;
    const R = this.valora(G, M.linies, text);
    // Condicions pròpies de la missió: rima obligada (desafiament) i cap vers deixat coix.
    let compleixMissio = true;
    if (E?.rima_obligada) {
      const amb = this.V.vers(this.textDe(E.rima_obligada.amb));
      const ok = E.rima_obligada.versos.every((v) => M.linies[v - 1] !== undefined && this.rima(G, this.V.vers(M.linies[v - 1]), amb) >= 1);
      R.forma.rep.push(this.T(ok ? 'rima_obligada_ok' : 'rima_obligada_ko', { versos: E.rima_obligada.versos.join(' i '), rima: amb.rhyme }));
      compleixMissio &&= ok;
    }
    if (E?.sense_deixar && this.assistida && M.linies.some((l) => !this.V.encaixa(this.V.vers(l), G.sillabes!))) {
      R.mesura.rep.push(this.T('vers_deixat_missio')); compleixMissio = false;
    }
    S.anim -= M.cost; this.passa(G.tipus === 'vers' ? 30 : 60);
    if (!this.esOral(G) && !E?.paper_del_client) S.paper--;
    this.diu([el('div', 'report', ...this.informe(G, R))], 'report');

    const score = R.score, pl = plega(text);
    // La mateixa obra escrita dues vegades és una sola obra: es queda la millor nota i no torna a donar saber.
    const igual = S.obres.find((o) => o.genere === G.id && plega(o.text) === pl);
    const obra = igual ?? { genere: G.id, text, qualitat: score, dia: S.dia, premiada: false };
    // Les d'abans de la F4.2 no duien «premiada»: s'apunta abans de tocar-ne la nota.
    if (igual) { igual.premiada = this.premiada(igual); if (score >= igual.qualitat) { igual.qualitat = score; igual.eixos = this.eixosObra(R); } }
    else { obra.eixos = this.eixosObra(R); S.obres.push(obra); }

    if (R.copia !== null) {
      // Una còpia no dona saber ni completa cap missió, sigui d'un altre o d'una obra pròpia ja premiada.
      if (E?.copiada && R.copia !== PROPIA) this.executa(E.copiada);
      this.diu(this.T(R.copia === PROPIA ? 'obra_repetida' : 'obra_copiada'), 'hint');
      return;
    }
    const aprova = score >= APROVAT, xpm = this.multSaber(G.id);
    if (E) {
      const x: CtxCond = { qualitat: score, text: pl };
      const requisit = !E.requisit || E.requisit.some((r) => pl.indexOf(plega(r)) >= 0);
      const exit = aprova && requisit && compleixMissio;
      if (exit) obra.premiada = true;
      this.executa(exit ? E.exit : igual ? E.fracas.filter((e) => e.saber === undefined) : E.fracas, x, xpm);
      return;
    }
    if (igual) this.diu(this.T('obra_repetida'), 'hint');
    else if (aprova) { obra.premiada = true; this.guanyaSaber(Math.round(score / 10 * xpm * this.multSaberLliure(G.id))); }
    else this.diu(this.T('escriptura_insuficient'), 'hint');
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
}
