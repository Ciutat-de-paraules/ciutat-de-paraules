/* Ordres que la interfície ofereix sempre amb un clic (barra ràpida, menú Partida i mapa).
   Sense DOM: també les fa servir la partida automàtica de clics (scripts/partida.ts). */
import type { Contingut } from '../contingut/carrega.ts';
import type { Vista } from '../motor/motor.ts';

/** Ordres del menú Partida: desa, carrega, exporta, reinicia. */
export function ordresPartida(C: Contingut): string[] {
  return (['desar', 'carregar', 'exportar', 'reiniciar'] as const).map((k) => C.ordres.verbs[k][0]);
}

/** Ordre «vés a <lloc>» per a un lloc del mapa. */
export function ordreAnar(C: Contingut, nom: string): string {
  return (C.interficie.ordre_anar ?? '').replace('{lloc}', nom.toLowerCase());
}

/** Llocs que el mapa mostra (pins i llegenda): els interiors es marquen a la sala de fora. */
export function llocsMapa(v: Vista): Vista['sales'] {
  return v.sales.filter((s) => !s.interior_de);
}

/** Mentre el jugador escriu (nom, vers, prosa o còpia), el motor llegeix qualsevol text com a escriptura:
    un clic a «mapa» seria un vers. Aleshores només valen les ordres que el motor ofereix. */
export function clicable(ordre: string, v: Vista | null, accions: { ordre: string }[]): boolean {
  return !v?.mode || accions.some((a) => a.ordre === ordre);
}

/** Totes les ordres que la interfície ofereix sempre, fora de les accions del motor. */
export function ordresFixes(C: Contingut, v: Vista | null): string[] {
  return [...C.ordres.quick, ...ordresPartida(C), ...(v ? llocsMapa(v).map((s) => ordreAnar(C, s.nom)) : [])];
}
