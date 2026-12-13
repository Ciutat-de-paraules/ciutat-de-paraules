/* Executa el prototip original (referencia/prototip/game.js) dins Node, sense navegador.
   Serveix de referència de comportament: el motor nou ha de produir la mateixa sortida. */
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { generadorAleatori } from './aleatori.ts';

const ARREL = fileURLToPath(new URL('../../referencia/prototip/', import.meta.url));
const CODI_METRICA = readFileSync(ARREL + 'metrica.js', 'utf8');
const CODI_JOC = readFileSync(ARREL + 'game.js', 'utf8');

export interface LiniaSortida { html: string; classe: string }
export interface Esdeveniment { tipus: 'escena' | 'retrat'; valor: string | null; nom?: string | null }

export interface PartidaPrototip {
  ordre(text: string): LiniaSortida[];
  inicials: LiniaSortida[];
  vista(): any;
  estat(): any;
  esdeveniments: Esdeveniment[];
}

/** Crea una partida nova del prototip amb l'atzar fixat per una llavor. */
export function partidaPrototip(llavor: number, exposa = false): PartidaPrototip & { intern?: any } {
  const memoria = new Map<string, string>();
  const ctx: any = {
    module: undefined,
    localStorage: {
      getItem: (k: string) => memoria.get(k) ?? null,
      setItem: (k: string, v: string) => { memoria.set(k, v); },
      removeItem: (k: string) => { memoria.delete(k); }
    }
  };
  createContext(ctx);
  ctx.__aleatori = generadorAleatori(llavor);
  runInContext('Math.random = __aleatori;', ctx);
  runInContext(CODI_METRICA, ctx, { filename: 'metrica.js' });
  let codi = CODI_JOC;
  if (exposa) {
    codi = codi.replace('return { init: init,', 'return { _intern: { WORDS: WORDS, ITEMS: ITEMS, TALENTS: TALENTS, ORIG: ORIG, ROOMS: ROOMS, NPCS: NPCS, QUESTS: QUESTS, TOPICS: TOPICS, GENRES: GENRES, MOTIUS: MOTIUS, LLOCS: LLOCS, COPY_TEXT: COPY_TEXT, STATN: STATN, STATD: STATD, IMGS: IMGS, DIRN: DIRN, DIRS: DIRS, HORES: HORES }, init: init,');
  }
  runInContext(codi, ctx, { filename: 'game.js' });
  const MUD = ctx.MUD;
  let buf: LiniaSortida[] = [];
  const esdeveniments: Esdeveniment[] = [];
  MUD.init({
    out: (h: string, c: string) => { buf.push({ html: h, classe: c || '' }); },
    update: () => {},
    portrait: (id: string | null, nom?: string) => { esdeveniments.push({ tipus: 'retrat', valor: id ?? null, nom: nom ?? null }); },
    scene: (id: string | null) => { esdeveniments.push({ tipus: 'escena', valor: id ?? null }); },
    openMap: () => {}
  });
  const inicials = buf; buf = [];
  return {
    inicials,
    esdeveniments,
    ordre(text: string) { buf = []; MUD.cmd(text); const r = buf; buf = []; return r; },
    vista: () => JSON.parse(JSON.stringify(MUD.view())),
    estat: () => JSON.parse(JSON.stringify(MUD._S())),
    intern: exposa ? MUD._intern : undefined
  };
}
