/* Hora, data i pas del temps. */
import type { Node } from './sortida.ts';
import { romana, type Vars } from './tipus.ts';
import { Nucli } from './nucli.ts';

export abstract class Calendari extends Nucli {
  protected hora(): string {
    let h = this.C.regles.hores[0].nom;
    this.C.regles.hores.forEach((x) => { if (this.S!.minut >= x.minut) h = x.nom; });
    return h;
  }

  protected nit(): boolean { const n = this.C.regles.nit; return this.S!.minut >= n.des_de || this.S!.minut < n.fins_a; }

  protected rellotge(): string {
    const h = Math.floor(this.S!.minut / 60), m = this.S!.minut % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }

  protected data(): Node[] { return this.T('data', this.dataVars(this.S!.dia)); }

  /** Data d'un dia de la partida. «dia» es compta des del primer dia del mes inicial i pot passar de final de mes. */
  protected dataVars(dia: number): Vars {
    const K = this.C.regles.calendari, A = K.any_comenca;
    let mes = K.mes_inicial, any = 0, d = dia;
    while (d > K.mesos[mes - 1].dies) {
      d -= K.mesos[mes - 1].dies;
      if (mes === A.mes && A.dia > 1) any++;
      mes = mes === K.mesos.length ? 1 : mes + 1;
      if (mes === A.mes && A.dia === 1) any++;
    }
    if (mes === A.mes && A.dia > 1 && d >= A.dia) any++;
    return { dia: romana(d), xifra: d, de_mes: K.mesos[mes - 1].de, any: K.anys[Math.min(any, K.anys.length - 1)] };
  }

  /** Comença un dia nou. Fins que arriba el moment que espera el capítol, la data no passa del límit;
      la jornada sí que avança (la fan servir les coses que només es poden fer un cop al dia). */
  protected nouDia(): void {
    const S = this.S!, L = this.C.capitol.limit_dia;
    S.jornada = this.jornada() + 1;
    if (!(L && this.qs(L.fins_missio) < 1 && S.dia >= L.dia)) S.dia++;
  }

  protected jornada(): number { return this.S!.jornada ?? this.S!.dia; }

  protected passa(m: number): void {
    const S = this.S!, abans = this.hora();
    S.minut += m;
    if (S.minut >= 1440) { S.minut -= 1440; this.nouDia(); }
    const despres = this.hora();
    if (despres !== abans) {
      const h = this.C.regles.hores.find((x) => x.nom === despres);
      if (h) this.diu(this.T('campana', { text: h.campana }), 'bell');
    }
  }
}
