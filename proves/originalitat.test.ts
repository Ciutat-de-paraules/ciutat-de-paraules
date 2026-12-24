/* Originalitat i ofici (F4.2): les còpies no passen, i cap text bo dels corpus no hi perd. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { recursos, type Recurs } from '../src/metrica/recursos.ts';
import { coherenciaVers } from '../src/metrica/valoracio.ts';
import type { Estat } from '../src/motor/estat.ts';
import { type Linia, textPla } from '../src/motor/sortida.ts';
import { contingut, partidaNova } from './suport/partida.ts';

const C = contingut();
const llegeix = (f: string) => parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const prosa: { bons: { genere: string; nom: string; text: string }[] } = llegeix('./corpus-prosa.yaml');
const versos: { poema: string; font?: string; control?: boolean; versos: { vers: string }[] }[] = llegeix('./corpus-versos.yaml');
const text = (ll: Linia[]) => ll.map((l) => textPla(l.f)).join('\n');

/** Partida amb tot el que cal per escriure de tot. */
function joc(canvis: Partial<Estat> = {}) {
  const p = partidaNova(7);
  for (const o of ['Aina', 'al·lota', '1']) p.motor.ordre(o);
  Object.assign(p.motor.estat()!, { anim: 200, paper: 20, inventari: ['ploma', 'tinter'], missions: { q4: 2 }, ...canvis });
  const S = () => p.motor.estat()!;
  /** Escriu una obra a l'escriptori, la lliura i torna l'informe. */
  const escriu = (genere: string, linies: string[]) => { p.motor.ordre(`escriu ${genere}`); p.motor.esborrany(linies); return text(p.motor.ordre('lliura')); };
  return { ...p, S, escriu, obra: () => S().obres.at(-1)! };
}

const GLOSA = ['Quan sa lluna surt de nit', 'jo te cant una cançó,', "i si no t'agrada gens", "me'n torn dins es meu racó."];

describe('cap text bo dels corpus no perd nota per originalitat ni coherència', () => {
  for (const t of prosa.bons) {
    it(`${t.genere} · ${t.nom}`, () => {
      const j = joc();
      const r = j.escriu(t.genere, [t.text]);
      expect(r).not.toContain('Originalitat ×');
      expect(r).not.toContain('Coherència ×');
      expect(j.obra().qualitat).toBeGreaterThanOrEqual(60);
    });
  }
  it('les gloses del Cançoner tampoc', () => {
    const j = joc();
    let n = 0;
    for (const p of versos.filter((x) => x.font && x.versos.length >= 4)) {
      const l = p.versos.slice(0, 4).map((v) => v.vers);
      const r = j.escriu('glosa', l);
      j.S().obres = [];
      expect(r, p.poema).not.toContain('Originalitat ×');
      expect(coherenciaVers(l, C.regles.vers!).motius, p.poema).toEqual([]);
      n++;
    }
    expect(n).toBeGreaterThan(100);
  });
});

describe('còpies', () => {
  const conte = () => { const j = joc({ sala: 'taller' }); return text(j.motor.ordre('parla tomeu')).match(/Això era i no era[\s\S]*ja és acabat\./)![0]; };
  it('la rondalla d\'en Tomeu amb una paraula canviada de cada cinc també ho és', () => {
    const j = joc();
    j.escriu('rondalla', [conte().split(/\s+/).map((w, i) => (i % 5 === 4 ? 'altre' : w)).join(' ')]);
    expect(j.obra().qualitat).toBeLessThan(40);
  });
  it('la glosa de Na Margalida no completa q3', () => {
    const j = joc({ sala: 'horts', missions: { q3: 1 } });
    const r = j.escriu('glosa', ['Infant que véns de Ciutat', 'i encara no saps glosar,', 'escolta bé sa pagesa', "que t'ensenyarà a rimar."]);
    expect(j.S().missions.q3).toBe(1);
    expect(r).toContain('Aquesta glosa ja la sabia!');
  });
  it('una obra pròpia ja premiada no completa després una missió, ni amb un vers canviat', () => {
    const j = joc({ sala: 'horts' });
    j.escriu('glosa', GLOSA);
    expect(j.obra().premiada).toBe(true);
    j.S().missions.q3 = 1;
    const saber = j.S().saber;
    expect(j.escriu('glosa', GLOSA)).toContain('Aquesta obra ja la tenies escrita');
    expect(j.escriu('glosa', ['Avui fa un dia de sol', ...GLOSA.slice(1)])).toContain("d'una altra obra teva");
    expect(j.S().missions.q3).toBe(1);
    expect(j.S().saber).toBe(saber);
  });
  it('un esborrany que no va aprovar es pot refer sense càstig', () => {
    const j = joc();
    j.escriu('glosa', [...GLOSA.slice(0, 3), "me'n vaig"]);
    expect(j.obra().premiada).toBe(false);
    expect(j.escriu('glosa', GLOSA)).not.toContain('Originalitat ×');
    expect(j.obra().premiada).toBe(true);
  });
  it('una obra desada abans de la F4.2 (sense «premiada») compta com a premiada si aprovava', () => {
    const j = joc();
    j.S().obres.push({ genere: 'glosa', text: GLOSA.join('\n'), qualitat: 90, dia: 21 });
    expect(j.escriu('glosa', GLOSA)).toContain('Aquesta obra ja la tenies escrita');
    expect(j.S().obres).toHaveLength(1);
    expect(j.S().obres[0].qualitat).toBe(90);
  });
  it('les fórmules de carta no fan còpia dues cartes diferents', () => {
    const j = joc();
    j.escriu('carta', ['Molt amat fill Pere, us escric perquè la casa és molt buida sense vós. El vent ha tombat la figuera del corral i la gata ha tengut cinc moixets. Vostra mare. Déu vos guard. Escrita a Ciutat de Mallorca, a XX de desembre.']);
    expect(j.escriu('carta', ['Molt amat fill Pere, avui han arribat dues naus de Sicília carregades de blat i el preu del pa ha baixat un poc. Vostre oncle demana quan tornareu a la botiga. Vostra mare. Déu vos guard. Escrita a Ciutat de Mallorca, a XXI de desembre.'])).not.toContain('Originalitat ×');
  });
});

describe('síl·labes soltes', () => {
  it('«la le li lo lu…» fa set síl·labes i rima, però no aprova', () => {
    const j = joc();
    const r = j.escriu('glosa', ['la le li lo lu ba be', 'bi bo bu ca ce ci co', 'da de di do du fa fe', 'fi fo fu ga ge gi go']);
    expect(j.obra().qualitat).toBeLessThan(55);
    expect(r).toContain('síl·labes soltes');
  });
});

describe('recursos d\'ofici', () => {
  const F = new Set(C.regles.prosa!.mots_funcionals), R = C.regles.ofici!;
  const troba = (l: string[], tipus: 'vers' | 'prosa' = 'vers') => recursos(l, tipus, F, R).map((r) => r.recurs);
  const casos: [string, string[], Recurs[]][] = [
    ['anàfora', ['Canta el gall de matinada', 'canta el ferrer al matí'], ['anafora']],
    ['paral·lelisme', ['la mar de plata i de sal', 'la nit de vidre i de neu'], ['parallelisme']],
    ['al·literació', ['corren cans per la carrera'], ['alliteracio']],
    ['comparació', ['tens els ulls com una estrella'], ['comparacio']],
    ['leixa-pren', ['Jo he vist passar la galera', 'galera de vela blanca'], ['leixa_pren']],
    ['cap', ['Avui fa bon sol a plaça', 'i tothom surt a comprar'], []],
    ['«com es diu» no compara', ['no sé com es diu la nau'], []],
    ['la b i la v no fan el mateix so', ['bona vela i vent de barca'], []],
    ['un vers repetit no és anàfora', ['canta el gall de matinada', 'canta el gall de matinada'], []]
  ];
  for (const [nom, l, esperat] of casos) it(nom, () => expect(troba(l)).toEqual(esperat));
  it('sumen, però una còpia o un text sense coherència no en treu res', () => {
    const j = joc();
    const amb = ['Canta el gall de matinada,', 'canta es ferrer dins sa nit;', 'canta sa mar enfadada', 'com una mare sense llit.'];
    expect(j.escriu('glosa', amb)).toContain('Recursos: +8');
    expect(j.escriu('glosa', amb)).not.toContain('Recursos: +');
    const buit = 'cama casa cosa cala casa cama cosa';
    expect(joc().escriu('glosa', [buit, buit, buit, buit])).not.toContain('Recursos: +');
  });
});
