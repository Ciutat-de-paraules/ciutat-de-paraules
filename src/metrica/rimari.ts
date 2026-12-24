/* Rimari: agrupa per rima les paraules d'uns textos. Funció pura, sense text de joc. */
import { plega } from './valoracio.ts';

export interface Rima { rima: string; mots: string[] }

export const funcionalsDe = (l: string[]) => new Set(l.map(plega));

/** Mots de contingut de tres lletres o més, sense repetir, agrupats per la terminació des de la vocal tònica. */
export function rimari(textos: string[], funcionals: Set<string>, rimaDe: (mot: string) => string): Rima[] {
  const grups = new Map<string, Set<string>>();
  // Els apòstrofs i els guionets separen: «l'amor» és «amor», i «ensenyar-hi», «ensenyar».
  for (const m of textos.join('\n').toLowerCase().match(/[a-zàèéíòóúïüç·]+/g) ?? []) {
    if (plega(m).length < 3 || funcionals.has(plega(m)) || !/[aeiouàèéíòóúïü]/.test(m)) continue;
    const r = rimaDe(m);
    if (r) grups.set(r, (grups.get(r) ?? new Set()).add(m));
  }
  const ordena = (a: string, b: string) => a.localeCompare(b, 'ca');
  return [...grups].sort((a, b) => ordena(a[0], b[0])).map(([rima, mots]) => ({ rima, mots: [...mots].sort(ordena) }));
}
