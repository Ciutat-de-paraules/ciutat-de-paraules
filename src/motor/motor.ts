/* Motor de regles. No depèn del DOM: rep ordres en text i torna línies de sortida (src/motor/sortida.ts).
   Aquí hi ha el que en fan servir la interfície i les proves. La resta va per capes, i cada una només en crida de més avall:
   nucli → calendari → talents → missions → mon → dialeg → valora → obres → escriptura → partida → ordres → motor. */
import type { Estat } from './estat.ts';
import { type Linia, textPla } from './sortida.ts';
import { type Accio, type GrupAccio, romana, type Vista } from './tipus.ts';
import { Ordres } from './ordres.ts';

export { plega } from '../metrica/valoracio.ts';
export * from './tipus.ts';

export class Motor extends Ordres {
  /** Comença: carrega la partida desada o en crea una de nova. Torna les línies inicials. */
  inicia(): Linia[] {
    this.sortida = [];
    if (this.carrega() && this.S!.nom) {
      this.titol(this.R(this.C.capitol.benvinguda, { nom: this.S!.nom }));
      this.mira();
      if (this.S!.mode?.t === 'escriu') this.presentaEscriptura();
    } else this.partidaNova();
    return this.buida();
  }

  /** Executa una ordre del jugador i torna el que s'escriu al foli. */
  ordre(cru: string): Linia[] {
    this.sortida = [];
    this.cmd(cru);
    return this.buida();
  }

  estat(): Estat | null { return this.S; }

  vista(): Vista | null {
    const S = this.S;
    if (!S) return null;
    const R = this.sala();
    return {
      estat: S,
      sales: Object.values(this.C.sales).map((r) => ({ id: r.id, nom: r.nom, vista: !!S.vistes[r.id], mapa: r.mapa, destacada: !!r.destacada, interior_de: r.interior_de })),
      sala: S.sala,
      nit: this.nit(),
      presents: S.nivell ? this.presents() : [],
      nomSala: R.nom,
      sortides: Object.entries(R.sortides).map(([d, to]) => ({ dir: d, nomDir: this.C.ordres.direccions[d as keyof typeof R.sortides]!.nom, nomSala: this.C.sales[to!].nom })),
      hora: this.hora(),
      rellotge: this.rellotge(),
      data: this.textPla('data', this.dataVars(S.dia)),
      titol: S.nivell ? this.titolNivell(S.nivell) : '',
      nivellRoma: romana(S.nivell || 1),
      maxAnim: this.maxAnim(),
      seguent: S.nivell < this.C.regles.nivells.length ? this.C.regles.nivells[S.nivell].saber : S.saber,
      anterior: this.C.regles.nivells[S.nivell - 1]?.saber ?? 0,
      estadistiques: Object.fromEntries(Object.entries(this.C.regles.estadistiques).map(([k, v]) => [k, v.nom])),
      mode: S.mode ? S.mode.t : null,
      missio: Object.values(this.C.missions).find((m) => this.qs(m.id) === 1)?.nom ?? null,
      totalParaules: Object.keys(this.C.vocabulari).length,
      escriptura: this.vistaEscriptura()
    };
  }

  /** Accions possibles en l'estat actual (mode assistit, D08). No canvia l'estat.
      Cada ordre és la que el jugador podria escriure; el text lliure (nom, versos, còpia, resposta) no hi és. */
  accions(): Accio[] {
    const S = this.S;
    if (!S) return [];
    const O = this.C.ordres, V = (k: string) => O.verbs[k][0];
    const a: Accio[] = [];
    const posa = (grup: GrupAccio, ordre: string, etiqueta: string, prepara = false) =>
      a.push(prepara ? { ordre, etiqueta, grup, prepara } : { ordre, etiqueta, grup });

    if (S.mode && S.mode.t === 'crea') {
      if (S.mode.pas === 1) {
        posa('crea', this.textPla('ordre_allot'), this.textPla('accio_allot'));
        posa('crea', this.textPla('ordre_allota'), this.textPla('accio_allota'));
      } else if (S.mode.pas === 2) {
        Object.values(this.C.origens).forEach((Or, i) => posa('crea', String(i + 1), textPla(this.R(Or.etiqueta))));
      }
      return a;
    }
    if (S.mode && S.mode.t === 'escriu') {
      const D = this.escriptori()!, algun = D.linies.some((l) => l.trim());
      if (D.pot) posa('composicio', V('lliurar'), this.textPla('accio_lliura'));
      if (S.mode.pendent !== undefined) posa('composicio', this.textPla('ordre_deixa'), this.textPla('accio_deixa'));
      if (algun) {
        posa('composicio', V('rellegir'), this.textPla('accio_relleg'));
        D.linies.forEach((l, i) => { if (l.trim()) posa('composicio', `${V('corregir')} ${i + 1}`, this.textPla('accio_corregeix', { n: i + 1 })); });
        posa('composicio', V('esborrar'), this.textPla('accio_esborra'));
      }
      if (this.quadernRimes().length) posa('composicio', V('rimes'), this.textPla('accio_rimes'));
      posa('composicio', this.textPla('ordre_cancel'), this.textPla('accio_cancel'));
      return a;
    }
    if (S.mode && S.mode.t === 'copia') { posa('composicio', this.textPla('ordre_cancel'), this.textPla('accio_cancel')); return a; }

    const R = this.sala(), presents = this.presents();
    for (const [d, to] of Object.entries(R.sortides)) {
      const nom = O.direccions[d as keyof typeof R.sortides]!.nom;
      posa('camins', nom, this.textPla('accio_sortida', { direccio: nom, sala: this.C.sales[to!].nom }));
    }
    for (const id of presents) posa('parla', this.textPla('ordre_parla', { pnj: this.C.pnj[id].alies[0] }), this.C.pnj[id].nom);
    for (const k of Object.keys(R.detalls ?? {})) posa('examina', this.textPla('ordre_examina', { cosa: k }), k);
    for (const A of R.ven ?? []) {
      if (A.nomes_de_dia && this.nit()) continue;
      posa('coses', `${V('comprar')} ${A.mots[0]}`, this.textPla('accio_compra', { cosa: A.mots[0] }));
    }
    for (const iid of [...new Set(S.inventari)]) {
      const Ob = this.C.objectes[iid];
      for (const id of presents) {
        if (!this.repPnj(id, iid)) continue;
        posa('coses', `${V('donar')} ${Ob.alies[0]} ${O.dona_preposicio} ${this.C.pnj[id].alies[0]}`, this.textPla('accio_dona', { objecte: Ob.nom, pnj: this.C.pnj[id].nom }));
      }
      if (Ob.menjar) posa('coses', `${V('menjar')} ${Ob.alies[0]}`, this.textPla('accio_menja', { objecte: Ob.nom }));
    }
    const lletra = this.compleix(this.C.capitol.lletra);
    for (const g of this.generesDisponibles()) {
      const G = this.C.generes[g];
      if (this.esOral(G) || lletra) posa('escriptura', this.textPla('ordre_escriu', { genere: g }), this.textPla('accio_escriu', { genere: G.nom }));
    }
    if (this.missioCopia()) posa('escriptura', V('copiar'), this.textPla('accio_copia'));
    if (this.efectes().some((E) => E.contar)) {
      const C = S.contades ?? {}, oients = this.oients();
      for (const n of this.obresContables()) {
        const id = oients.find((p) => !C[`${p}:${n}`]);
        if (id) posa('escriptura', `${V('contar')} ${n} ${O.dona_preposicio} ${this.C.pnj[id].alies[0]}`,
          this.textPla('accio_conta', { obra: `${n}. ${this.C.generes[S.obres[n - 1].genere].nom}`, pnj: this.C.pnj[id].nom }));
      }
    }
    if (Object.values(this.C.missions).some((m) => m.endevinalla && m.endevinalla.sala === S.sala && this.qs(m.id) === 1)) {
      posa('escriptura', V('respondre'), this.textPla('accio_respon'), true);
    }
    if (S.sala === this.C.capitol.sala_descans) posa('tu', V('dormir'), this.textPla('accio_dorm'));
    posa('tu', V('esperar'), this.textPla('accio_espera'));
    if (S.puntsTalent > 0) {
      for (const T of Object.values(this.C.talents)) {
        if (this.tal(T.id) || !S.branques[T.branca] || S.nivell < T.nivell || (T.requereix && !this.tal(T.requereix))) continue;
        posa('tu', `${V('aprendre')} ${T.id}`, this.textPla('accio_apren', { talent: T.nom }));
      }
    }
    if (S.puntsEstad > 0) {
      for (const [k, E] of Object.entries(this.C.regles.estadistiques)) {
        if (S.estad[k] < 10) posa('tu', `${V('millorar')} ${E.nom.toLowerCase()}`, this.textPla('accio_millora', { estadistica: E.nom }));
      }
    }
    return a;
  }
}
