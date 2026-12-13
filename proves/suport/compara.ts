/* Compara el motor nou amb el prototip ordre a ordre: mateix text al foli, mateix estat i mateixes imatges. */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parse } from 'yaml';
import { partidaPrototip } from './prototip.ts';
import { contingut, partidaNova } from './partida.ts';

export interface Guio { llavor: number; abans?: string; ordres: (string | number)[]; final?: { missions?: Record<string, number>; sala?: string } }

/** Llegeix un guió de partida. Amb «abans: altre.yaml», les ordres d'aquell guió van primer. */
export function llegeixGuio(cami: string): Guio {
  const g: Guio = parse(readFileSync(cami, 'utf8'));
  if (g.abans) g.ordres = [...llegeixGuio(resolve(dirname(cami), g.abans)).ordres, ...g.ordres];
  return g;
}

/** Normalitza l'HTML: les dues versions escapen diferent ('/&#39;, &nbsp;/U+00A0), però el text ha de ser idèntic. */
export function normalitza(h: string): string {
  return h.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

const RENOM: Record<string, string> = { llorenc: 'tomeu', francina: 'aina' };

/** Estat del prototip traduït als noms de camp del motor nou. */
function estatPrototip(S: any) {
  return {
    nom: S.name, genere: S.gen, origen: S.origin, sala: S.room, estad: S.st, saber: S.xp, nivell: S.lvl,
    puntsTalent: S.talPts, puntsEstad: S.statPts, talents: S.talents, branques: S.branch, anim: S.anim, inventari: S.inv,
    diners: S.diners, paper: S.paper, paraules: S.words, missions: S.q, dia: S.day, minut: S.min, vistes: S.seen,
    trobats: S.found, obres: S.works.map((o: any) => ({ genere: o.g, text: o.text, qualitat: o.score, dia: o.day })),
    mode: S.mode ? S.mode.t : null
  };
}
function estatNou(S: any) {
  const { v: _v, ...r } = JSON.parse(JSON.stringify(S));
  return { ...r, mode: S.mode ? ({ crea: 'create', escriu: 'write', copia: 'copy' } as any)[S.mode.t] : null };
}

export interface Diferencia { pas: number; ordre: string; que: string; prototip: unknown; nou: unknown }

export function compara(guio: Guio): Diferencia[] {
  const P = partidaPrototip(guio.llavor, true), N = partidaNova(guio.llavor);
  const IMGS = P.intern.IMGS as Record<string, string>;
  const difs: Diferencia[] = [];
  const linies = (l: { html: string; classe: string }[]) => l.map((x) => `[${x.classe}] ${normalitza(x.html)}`);
  const comprova = (pas: number, ordre: string, a: { html: string; classe: string }[], b: { html: string; classe: string }[]) => {
    const la = linies(a), lb = linies(b);
    if (JSON.stringify(la) !== JSON.stringify(lb)) difs.push({ pas, ordre, que: 'sortida', prototip: la, nou: lb });
    const ea = estatPrototip(P.estat()), eb = estatNou(N.motor.estat());
    if (JSON.stringify(ea) !== JSON.stringify(eb)) difs.push({ pas, ordre, que: 'estat', prototip: ea, nou: eb });
    // Imatges: escena del prototip (nom d'imatge) contra sala del motor nou; retrats per nom de personatge.
    const ia = P.esdeveniments.map((e) => e.tipus === 'escena' ? `escena:${e.valor}` : `retrat:${e.nom ?? null}`);
    const ib = N.esdeveniments.map((e) => e.tipus === 'escena' ? `escena:${e.valor === null ? null : e.valor === 'escriptori' ? 'escriptori' : IMGS[e.valor]}` : `retrat:${e.nom ?? null}`);
    if (JSON.stringify(ia) !== JSON.stringify(ib)) difs.push({ pas, ordre, que: 'imatges', prototip: ia, nou: ib });
    P.esdeveniments.length = 0; N.esdeveniments.length = 0;
  };
  comprova(0, '(inici)', P.inicials, N.inicials);
  guio.ordres.forEach((o, i) => { const t = String(o); comprova(i + 1, t, P.ordre(t), N.ordre(t)); });
  void RENOM; void contingut;
  return difs;
}
