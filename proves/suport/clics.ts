/* Jugador automàtic NOMÉS AMB CLICS (mode assistit, D08). Cada «clic» ha de ser una ordre que la interfície
   ofereix en aquell moment; cada «text», un moment en què el jugador ha d'escriure (D09). Sense DOM. */
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import type { Contingut } from '../../src/contingut/carrega.ts';
import type { Accio, Motor } from '../../src/motor/motor.ts';
import { type Linia, type Node, textPla } from '../../src/motor/sortida.ts';
import { ordresFixes } from '../../src/ui/accions-fixes.ts';

/** «taula»: el que el jugador té escrit a l'escriptori (tots els versos o paràgrafs d'un cop). */
export type Pas = { clic: string | number } | { text: string | number } | { taula: string[] };
export interface GuioClics { capitol?: string; llavor: number; passos: Pas[]; final?: { missions?: Record<string, number>; sala?: string; talents?: string[] } }

export function llegeixGuioClics(cami: string): GuioClics {
  return parse(readFileSync(cami, 'utf8')) as GuioClics;
}

/** Ordres dels enllaços clicables d'unes línies del foli. */
export function enllacos(ll: Linia[]): string[] {
  const r: string[] = [];
  const recorre = (f: Node[]) => { for (const n of f) if (typeof n !== 'string') { if (n.k === 'enllac' && n.ordre) r.push(n.ordre); recorre(n.f ?? []); } };
  ll.forEach((l) => recorre(l.f));
  return r;
}

/** Tot el que es pot clicar ara: accions del motor, ordres fixes de la interfície i enllaços de la darrera resposta. */
export function clicables(C: Contingut, motor: Motor, darrera: Linia[]): { accions: Accio[]; ordres: Set<string> } {
  const accions = motor.accions();
  return { accions, ordres: new Set([...accions.filter((a) => !a.prepara).map((a) => a.ordre), ...ordresFixes(C, motor.vista()), ...enllacos(darrera)]) };
}

/** El jugador ha d'escriure: nom, composició o còpia. */
export function calEscriure(motor: Motor): boolean {
  const M = motor.estat()?.mode;
  return (M?.t === 'crea' && M.pas === 0) || M?.t === 'escriu' || M?.t === 'copia';
}

export interface ResultatClics { problemes: string[]; respostes: Linia[][]; ofertes: Accio[][] }

/** Jugador de clics pas a pas: guarda la darrera resposta (pels enllaços) i l'ordre preparada. */
export function jugador(C: Contingut, motor: Motor, inicials: Linia[]) {
  let darrera = inicials, preparada: string | null = null;
  return {
    darrera: () => darrera,
    preparada: () => preparada,
    /** Fa un pas. Torna els problemes i, si s'ha executat una ordre, la resposta. */
    pas(p: Pas, nom = ''): { problemes: string[]; resposta?: Linia[]; ofertes?: Accio[] } {
      let ordre: string, ofertes: Accio[] | undefined;
      if ('clic' in p) {
        const c = String(p.clic);
        const { accions, ordres } = clicables(C, motor, darrera);
        ofertes = accions;
        if (accions.some((a) => a.prepara && a.ordre === c)) { preparada = c; return { problemes: [], ofertes }; }
        if (!ordres.has(c)) return { problemes: [`${nom} «${c}»: la interfície no ofereix aquest clic`], ofertes };
        ordre = c;
      } else if ('taula' in p) {
        if (motor.estat()?.mode?.t !== 'escriu') return { problemes: [`${nom}: no hi ha cap obra a l'escriptori`] };
        motor.esborrany(p.taula.map(String));
        return { problemes: [] };
      } else {
        const t = String(p.text);
        if (preparada) { ordre = `${preparada} ${t}`; preparada = null; }
        else if (calEscriure(motor)) ordre = t;
        else return { problemes: [`${nom} «${t}»: ara no cal escriure; s'havia de fer amb un clic`] };
      }
      const resposta = motor.ordre(ordre);
      darrera = resposta;
      return { problemes: resposta.filter((l) => l.classe === 'err').map((l) => `${nom} «${ordre}» → ${textPla(l.f)}`), resposta, ofertes };
    }
  };
}

/** Juga un guió de clics sencer. Torna els problemes (clics no oferts, text fora de lloc, errors al foli). */
export function jugaClics(C: Contingut, motor: Motor, guio: GuioClics, inicials: Linia[]): ResultatClics {
  const J = jugador(C, motor, inicials);
  const r: ResultatClics = { problemes: [], respostes: [], ofertes: [] };
  guio.passos.forEach((p, i) => {
    const x = J.pas(p, `pas ${i + 1}`);
    r.problemes.push(...x.problemes);
    if (x.resposta) r.respostes.push(x.resposta);
    if (x.ofertes) r.ofertes.push(x.ofertes);
  });
  if (J.preparada()) r.problemes.push(`el guió acaba amb l'ordre «${J.preparada()}» preparada i sense completar`);
  return r;
}
