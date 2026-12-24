/* Partida del motor nou per a proves: atzar fixat, desat en memòria i registre d'imatges. */
import { carregaContingut, type Contingut } from '../../src/contingut/carrega.ts';
import { Motor } from '../../src/motor/motor.ts';
import type { Linia } from '../../src/motor/sortida.ts';
import { html } from '../../src/ui/html.ts';
import { llegeixFitxersContingut } from '../../scripts/llegeix-contingut.ts';
import { generadorAleatori } from './aleatori.ts';
import type { Valorador } from '../../src/metrica/valoracio.ts';

let cache: Contingut | undefined;
export function contingut(): Contingut {
  if (!cache) {
    const r = carregaContingut(llegeixFitxersContingut());
    if (!r.contingut) throw new Error('el contingut no carrega:\n' + r.errors.map((e) => `${e.fitxer} ${e.on}: ${e.missatge}`).join('\n'));
    cache = r.contingut;
  }
  return cache;
}

export interface Esdeveniment { tipus: 'escena' | 'retrat'; valor: string | null; nom?: string | null; cara?: string }

/** Opcions per provar parts del motor per separat: un altre valorador, o sense escriptura assistida. */
export interface OpcionsPartida { valorador?: Valorador; assistida?: boolean }

export function partidaNova(llavor: number, C: Contingut = contingut(), opcions: OpcionsPartida = {}) {
  const memoria = new Map<string, string>();
  const esdeveniments: Esdeveniment[] = [];
  const motor = new Motor(C, {
    ...opcions,
    aleatori: generadorAleatori(llavor),
    magatzem: { llegeix: () => memoria.get('p') ?? null, escriu: (d) => { memoria.set('p', d); }, esborra: () => { memoria.delete('p'); } },
    escena: (id) => { esdeveniments.push({ tipus: 'escena', valor: id }); },
    retrat: (id, nom, cara) => { esdeveniments.push(cara ? { tipus: 'retrat', valor: id, nom, cara } : { tipus: 'retrat', valor: id, nom }); }
  });
  const aHtml = (ll: Linia[]) => ll.map((l) => ({ html: html(l.f), classe: l.classe }));
  const inicials = aHtml(motor.inicia());
  return { motor, esdeveniments, inicials, ordre: (t: string) => aHtml(motor.ordre(t)) };
}
