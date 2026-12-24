/* Saber, nivells, estadístiques, vocabulari après i arbre de talents. */
import type { Talent } from '../contingut/esquemes.ts';
import { plega } from '../metrica/valoracio.ts';
import { el, type Node, textPla, uneix } from './sortida.ts';
import { type ArbreTalents, type EstatTalent, romana } from './tipus.ts';
import { Calendari } from './calendari.ts';

export abstract class Talents extends Calendari {
  protected tal(k: string): boolean { return !!this.S!.talents[k]; }

  /** Efectes dels talents que té el jugador. */
  protected efectes(): Talent['efectes'][] { return Object.keys(this.S!.talents).map((k) => this.C.talents[k].efectes); }

  /** Rang d'un talent dins el seu camí (1 + els talents que requereix, en cadena). */
  protected rang(k: string): number { let n = 1, T = this.C.talents[k]; while (T.requereix) { n++; T = this.C.talents[T.requereix]; } return n; }

  protected titolNivell(l: number): string {
    return this.textDe(this.C.regles.nivells[l - 1].titol);
  }

  protected maxAnim(): number { return 10 + 2 * (this.S!.nivell - 1); }

  protected guanyaSaber(n: number, silenci = false): void {
    const S = this.S!, LV = this.C.regles.nivells;
    S.saber += n;
    if (!silenci) this.diu(this.T('saber_guany', { n }), 'gain');
    while (S.nivell < LV.length && S.saber >= LV[S.nivell].saber) {
      S.nivell++; S.puntsTalent++; S.puntsEstad++; S.anim = this.maxAnim();
      this.diu(this.T('nivell_nou', { nivell: romana(S.nivell), titol: this.titolNivell(S.nivell) }), 'lvl');
    }
  }

  protected apren(id: string): void {
    const S = this.S!;
    if (!this.C.vocabulari[id] || S.paraules[id]) return;
    S.paraules[id] = 1;
    this.diu(this.T('paraula_nova', { paraula: [this.w(id)], definicio: this.C.vocabulari[id].definicio }), 'gain');
    this.guanyaSaber(5, true);
  }

  /** Estat d'un talent per al jugador: après, disponible ara mateix o bloquejat (amb el motiu). */
  protected estatTalent(k: string): { estat: EstatTalent; motiu: Node[] } {
    const S = this.S!, T = this.C.talents[k];
    if (this.tal(k)) return { estat: 'apres', motiu: [] };
    const B = this.C.branques[T.branca];
    if (!S.branques[T.branca]) return { estat: 'bloquejat', motiu: this.T('talent_motiu_branca', { condicio: B.tancada }) };
    if (T.requereix && !this.tal(T.requereix)) return { estat: 'bloquejat', motiu: this.T('talent_motiu_requereix', { talent: this.C.talents[T.requereix].nom }) };
    if (S.nivell < T.nivell) return { estat: 'bloquejat', motiu: this.T('talent_motiu_nivell', { nivell: romana(T.nivell) }) };
    if (S.puntsTalent < 1) return { estat: 'bloquejat', motiu: this.T('talent_motiu_punts') };
    return { estat: 'disponible', motiu: [] };
  }

  /** Camins de cada branca, amb els talents en ordre de rang. */
  protected camins(branca: string): [string, string[]][] {
    const camins: Record<string, string[]> = {};
    Object.values(this.C.talents).forEach((T) => { if (T.branca === branca) (camins[T.cami] = camins[T.cami] || []).push(T.id); });
    return Object.entries(camins).map(([c, ks]) => [c, ks.sort((a, b) => this.rang(a) - this.rang(b))]);
  }

  /** Fitxa d'un talent: què fa, què cal per aprendre'l i, si obre un gènere, la seva norma.
      Amb «enllac», hi posa l'ordre per aprendre'l si es pot. */
  protected fitxaDe(k: string, enllac = true): Node[] {
    const T = this.C.talents[k], E = this.estatTalent(k);
    const h: Node[] = [...this.T('talent_fitxa', {
      nom: T.nom, cami: T.cami, rang: romana(this.rang(k)), branca: this.C.branques[T.branca].titol, descripcio: T.descripcio,
      nivell: romana(T.nivell), requisit: T.requereix ? this.T('talent_requisit', { talent: this.C.talents[T.requereix].nom }) : ''
    })];
    const G = T.efectes.desbloqueja ? this.C.generes[T.efectes.desbloqueja] : undefined;
    if (G?.norma) h.push({ k: 'br' }, ...this.T('talent_fitxa_genere', { genere: G.nom, norma: this.R(G.norma) }));
    h.push({ k: 'br' });
    if (E.estat === 'apres') h.push(...this.T('talent_estat_apres'));
    else if (E.estat === 'disponible') h.push(...(enllac ? this.T('talent_estat_disponible', { id: k, punts: this.S!.puntsTalent }) : this.T('talent_estat_pots', { punts: this.S!.puntsTalent })));
    else h.push(...this.T('talent_estat_bloquejat', { motiu: E.motiu }));
    return h;
  }

  /** Talent per id o per nom (plegat, sense espais). */
  protected trobaTalent(q: string): string | undefined {
    const k = plega(q).replace(/ /g, '');
    return Object.keys(this.C.talents).find((x) => x === k || plega(this.C.talents[x].nom).replace(/ /g, '') === k);
  }

  protected fitxaTalent(q: string): void {
    const k = this.trobaTalent(q);
    if (!k) { this.diu(this.T('talent_desconegut'), 'err'); return; }
    this.diu([el('div', 'sheet', ...this.fitxaDe(k))], 'sys');
  }

  /** «talents»: l'arbre al foli, una línia per camí, de rang I a V. */
  protected llistaTalents(): void {
    const S = this.S!;
    const h: Node[] = this.T('talents_cap', { punts: S.puntsTalent });
    for (const B of Object.values(this.C.branques)) {
      h.push({ k: 'br' }, el('b', undefined, B.titol));
      if (!S.branques[B.id]) h.push(' ', el('span', 'dim', ...this.T('branca_tancada', { condicio: B.tancada })));
      h.push({ k: 'br' });
      for (const [cami, ks] of this.camins(B.id)) {
        h.push('\u00a0\u00a0', el('i', undefined, cami), ': ');
        h.push(...uneix(ks.map((k) => {
          const vars = { id: k, nom: this.C.talents[k].nom, rang: romana(this.rang(k)) };
          const e = this.estatTalent(k).estat;
          return this.T(e === 'apres' ? 'talent_apres' : e === 'disponible' ? 'talent_disponible' : 'talent_tancat', vars);
        }), ' · '), { k: 'br' });
      }
    }
    h.push(...this.T('talents_peu'));
    this.diu([el('div', 'sheet', ...h)], 'sys');
  }

  /** Arbre de talents per a la interfície (mode assistit): el mateix que «talents», en dades. */
  arbreTalents(): ArbreTalents | null {
    const S = this.S;
    if (!S) return null;
    return {
      punts: S.puntsTalent,
      ordreAprendre: this.C.ordres.verbs.aprendre[0],
      branques: Object.values(this.C.branques).map((B) => ({
        id: B.id, titol: B.titol, oberta: !!S.branques[B.id], tancada: textPla(this.T('branca_tancada', { condicio: B.tancada })),
        camins: this.camins(B.id).map(([nom, ks]) => ({
          nom,
          talents: ks.map((k) => {
            const E = this.estatTalent(k);
            return { id: k, nom: this.C.talents[k].nom, rang: romana(this.rang(k)), estat: E.estat, motiu: textPla(E.motiu), fitxa: this.fitxaDe(k, false) };
          })
        }))
      }))
    };
  }

  protected aprenTalent(k0: string): void {
    const S = this.S!;
    const clau = this.trobaTalent(k0);
    if (!clau) { this.diu(this.T('talent_desconegut'), 'err'); return; }
    const T = this.C.talents[clau];
    if (this.tal(clau)) { this.diu(this.T('talent_ja'), 'err'); return; }
    if (!S.branques[T.branca]) { this.diu(this.T('talent_branca_tancada', { branca: T.branca }), 'err'); return; }
    if (S.puntsTalent < 1) { this.diu(this.T('sense_punts_talent'), 'err'); return; }
    if (S.nivell < T.nivell) { this.diu(this.T('talent_nivell', { nivell: T.nivell }), 'err'); return; }
    if (T.requereix && !this.tal(T.requereix)) { this.diu(this.T('talent_requereix', { talent: this.C.talents[T.requereix].nom }), 'err'); return; }
    S.talents[clau] = 1; S.puntsTalent--;
    for (const [st, n] of Object.entries(T.efectes.estadistica ?? {})) S.estad[st] += n;
    this.diu(this.T('talent_apres_avis', { nom: T.nom, cami: T.cami, descripcio: T.descripcio }), 'lvl');
  }

  protected millora(s: string): void {
    const S = this.S!, f = plega(s);
    const clau = Object.keys(this.C.regles.estadistiques).filter((k) => plega(this.C.regles.estadistiques[k].nom) === f || k === f)[0];
    if (!clau) { this.diu(this.T('estadistica_quina'), 'err'); return; }
    if (S.puntsEstad < 1) { this.diu(this.T('sense_punts_estadistica'), 'err'); return; }
    if (S.estad[clau] >= 10) { this.diu(this.T('estadistica_maxim'), 'err'); return; }
    S.estad[clau]++; S.puntsEstad--;
    this.diu(this.T('estadistica_puja', { estadistica: this.C.regles.estadistiques[clau].nom, valor: S.estad[clau] }), 'gain');
  }
}
