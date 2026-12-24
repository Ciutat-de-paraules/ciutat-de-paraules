/* Les obres ja fetes: quadern de rimes, llegir-les, contar-les i exportar-les per comentar-les a classe. */
import { funcionalsDe, rimari, type Rima } from '../metrica/rimari.ts';
import { el, enllac, type Node, textPla, uneix } from './sortida.ts';
import { escapaRe } from './tipus.ts';
import { Valora } from './valora.ts';

export abstract class Obres extends Valora {
  /* ---------- quadern de rimes ---------- */

  /** Paraules que el jugador ja té: les del quadern de paraules i les que ha escrit a les seves obres.
      No n'hi posa cap de nova: guia, però no escriu (D09). */
  quadernRimes(): Rima[] {
    const S = this.S;
    if (!S) return [];
    const textos = [...Object.keys(S.paraules).map((id) => this.C.vocabulari[id]?.text ?? ''), ...S.obres.map((o) => o.text)];
    return rimari(textos, funcionalsDe(this.C.regles.prosa?.mots_funcionals ?? []), (m) => this.V.vers(m).rhyme);
  }

  /** Paraules del quadern que rimen amb un mot (o amb el final d'un vers): consonants i assonants. */
  rimesAmb(text: string): { rima: string; consonants: string[]; assonants: string[] } {
    const a = this.V.vers(text), r = { rima: a.rhyme, consonants: [] as string[], assonants: [] as string[] };
    if (!a.max) return r;
    for (const m of this.quadernRimes().flatMap((x) => x.mots)) {
      const v = this.V.rimen(a, this.V.vers(m));
      if (v === 1) r.consonants.push(m); else if (v === 0.6) r.assonants.push(m);
    }
    return r;
  }

  protected rimes(mot: string): void {
    const verb = this.C.ordres.verbs.rimes[0], Q = this.quadernRimes();
    if (!Q.length) { this.diu(this.T('rimes_buit'), 'sys'); return; }
    if (mot) {
      const R = this.rimesAmb(mot), llista = (l: string[]) => (l.length ? l.join(', ') : this.T('rimes_cap'));
      this.diu([el('div', 'sheet', ...this.T('rimes_amb', { mot, rima: R.rima, consonants: llista(R.consonants), assonants: llista(R.assonants) }))], 'sys');
      return;
    }
    // Mentre es compon, el foli no ofereix cap clic que no sigui d'escriure.
    const cap = (r: Rima): Node[] => (this.S!.mode ? [`-${r.rima}`] : [enllac(`${verb} ${r.mots[0]}`, `-${r.rima}`)]);
    const files = Q.map((r) => this.T('rimes_item', { rima: cap(r), mots: r.mots.join(', ') }));
    this.diu([el('div', 'sheet', ...this.T('rimes', { llista: uneix(files, [{ k: 'br' }]) }))], 'sys');
  }

  /* ---------- llegir i exportar ---------- */

  protected llegeixObra(n: number): void {
    const o = this.S!.obres[n - 1];
    if (!o) { this.diu(this.T('obra_inexistent'), 'err'); return; }
    this.diu([el('div', this.C.generes[o.genere].tipus === 'vers' ? 'verse' : 'tale', ...uneix(o.text.split('\n').map((l) => [l]), [{ k: 'br' }]))], 'sys');
    if (o.eixos) this.diu(this.eixosText(o.genere, o.eixos), 'hint');
  }
  private eixosText(genere: string, e: { mesura: number; forma: number; originalitat: number; ofici: number }): Node[] {
    return this.T('obra_eixos', { ...e, nom_forma: this.T(this.C.generes[genere].tipus === 'vers' ? 'eix_rima' : 'eix_forma') });
  }

  /** Totes les obres en un fitxer de text, amb la valoració i una rúbrica del que el joc no pot valorar. */
  protected exporta(): void {
    const S = this.S!;
    if (!S.obres.length) { this.diu(this.T('obres_cap'), 'sys'); return; }
    if (!this.E.exporta) { this.diu(this.T('exporta_no'), 'err'); return; }
    this.E.exporta(this.textPla('exporta_fitxer', { nom: S.nom }), this.textObres());
    this.diu(this.T('exporta_fet', { n: S.obres.length }), 'sys');
  }
  private textObres(): string {
    const S = this.S!;
    const parts = S.obres.map((o, i) => [
      this.textPla('exporta_obra', { n: i + 1, genere: this.C.generes[o.genere].nom, data: this.T('data', this.dataVars(o.dia)) }),
      o.text,
      ...(o.eixos ? [textPla(this.eixosText(o.genere, o.eixos))] : []),
      this.textPla('exporta_nota', { qualitat: o.qualitat, grau: this.grau(o.qualitat) }),
      this.textPla('exporta_rubrica')
    ].join('\n\n'));
    return [this.textPla('exporta_cap', { titol: this.C.capitol.titol, nom: S.nom, nivell: this.titolNivell(S.nivell) }), ...parts].join('\n\n\n') + '\n';
  }

  /* ---------- contar (talent amb «contar») ---------- */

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
