/* Mode assistit (D08, D09): catàleg d'accions del motor, partida només amb clics i paritat ordres ↔ clics. */
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { Motor, plega } from '../src/motor/motor.ts';
import { type Linia, textPla } from '../src/motor/sortida.ts';
import { clicable, ordresFixes } from '../src/ui/accions-fixes.ts';
import { enllacos, jugaClics, jugador, llegeixGuioClics } from './suport/clics.ts';
import { generadorAleatori } from './suport/aleatori.ts';
import { contingut, partidaNova } from './suport/partida.ts';

const C = contingut();
const GUIO = llegeixGuioClics(fileURLToPath(new URL('./partides-clics/capitol-0.yaml', import.meta.url)));

/** Juga el guió de clics i, abans de cada pas i en acabar, crida «comprova» amb el motor en aquell moment. */
function recorre(comprova: (m: Motor, darrera: Linia[]) => void) {
  const motor = new Motor(C, { aleatori: generadorAleatori(GUIO.llavor) });
  const J = jugador(C, motor, motor.inicia());
  for (const pas of GUIO.passos) {
    comprova(motor, J.darrera());
    expect(J.pas(pas).problemes).toEqual([]);
  }
  comprova(motor, J.darrera());
}

/** Copia una partida en un motor nou. */
function clona(m: Motor): Motor {
  const dades = JSON.stringify(m.estat());
  const c = new Motor(C, { aleatori: generadorAleatori(1), magatzem: { llegeix: () => dades, escriu: () => {}, esborra: () => {} } });
  c.inicia();
  return c;
}

describe('accions del mode assistit', () => {
  it('la partida de clics acaba el pròleg sense cap clic que la interfície no ofereixi', () => {
    const motor = new Motor(C, { aleatori: generadorAleatori(GUIO.llavor) });
    const r = jugaClics(C, motor, GUIO, motor.inicia());
    expect(r.problemes).toEqual([]);
    const S = motor.estat()!;
    expect(Object.keys(C.missions).filter((m) => !C.missions[m].opcional && S.missions[m] !== 2)).toEqual([]);
    expect(S.sala).toBe(GUIO.final!.sala);
  });

  it('demanar les accions no canvia l\'estat', () => {
    const motor = new Motor(C, { aleatori: generadorAleatori(GUIO.llavor) });
    const J = jugador(C, motor, motor.inicia());
    for (const pas of GUIO.passos) {
      const abans = JSON.stringify(motor.estat());
      motor.accions();
      expect(JSON.stringify(motor.estat())).toBe(abans);
      J.pas(pas);
    }
  });

  it('cap acció oferta dona «no t\'entenc»', () => {
    const NO_ENTENC = new Motor(C).textPla('no_entenc');
    const noEntenc = (ll: Linia[]) => ll.some((l) => l.classe === 'err' && textPla(l.f) === NO_ENTENC);
    let provades = 0;
    // La comprovació detecta de veres una ordre que el motor no entén.
    const p = partidaNova(1); p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
    expect(noEntenc(p.motor.ordre('xyzzy'))).toBe(true);
    recorre((m) => {
      const S = m.estat()!;
      if (S.mode) return; // els modes de composició i creació es proven a part
      for (const a of m.accions()) {
        const ordre = a.prepara ? `${a.ordre} res` : a.ordre;
        const r = clona(m).ordre(ordre);
        expect(noEntenc(r), `«${ordre}» a ${S.sala}`).toBe(false);
        provades++;
      }
    });
    expect(provades).toBeGreaterThan(100);
  });

  it('creació: sense botons per al nom; gènere i orígens com a botons', () => {
    const p = partidaNova(1);
    expect(p.motor.accions()).toEqual([]);
    p.ordre('Aina');
    expect(p.motor.accions().map((a) => a.ordre)).toEqual([p.motor.textPla('ordre_allot'), p.motor.textPla('ordre_allota')]);
    p.ordre(p.motor.accions()[1].ordre);
    expect(p.motor.estat()!.genere).toBe('f');
    const origens = p.motor.accions();
    expect(origens.map((a) => a.ordre)).toEqual(Object.keys(C.origens).map((_, i) => String(i + 1)));
    expect(origens[0].etiqueta).toMatch(/^Filla /);
    p.ordre(origens[0].ordre);
    expect(p.motor.estat()!.mode).toBeNull();
  });

  it('mentre compons: «cancel·la» sempre, i la resta quan ja hi ha res escrit; res de moure\'s', () => {
    const p = partidaNova(1);
    p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
    p.ordre('escriu rondalla');
    const cancel = p.motor.textPla('ordre_cancel'), ordres = () => p.motor.accions().map((a) => a.ordre);
    expect(ordres()).toEqual([cancel]);
    p.ordre('Una vegada un gegant.');
    expect(ordres()).toEqual(['lliura', 'relleg', 'corregeix 1', 'esborra', cancel]);
    expect(p.motor.accions().every((a) => a.grup === 'composicio')).toBe(true);
    p.ordre(cancel);
    expect(p.motor.estat()!.mode).toBeNull();
    // Un vers només es pot lliurar quan hi són tots.
    p.ordre('escriu glosa');
    expect(ordres()).toEqual([cancel]);
    p.ordre('Quan sa lluna surt de nit');
    expect(ordres()).toEqual(['relleg', 'corregeix 1', 'esborra', cancel]);
  });

  it('mentre escrius, «mapa» o «fitxa» no es poden clicar (serien un vers), i el que ofereix el foli sí', () => {
    const p = partidaNova(1);
    const pot = (o: string) => clicable(o, p.motor.vista(), p.motor.accions());
    expect(pot('mapa')).toBe(false);                 // encara es demana el nom
    p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
    expect(pot('mapa')).toBe(true);
    p.ordre('escriu glosa');
    expect(pot('mapa')).toBe(false);
    expect(pot(p.motor.textPla('ordre_cancel'))).toBe(true);
    // Cap enllaç de la darrera resposta no queda desactivat mentre el motor demana text.
    recorre((m, darrera) => {
      if (m.vista()?.mode) for (const o of enllacos(darrera)) expect([o, clicable(o, m.vista(), m.accions())]).toEqual([o, true]);
    });
  });

  it('les sortides, la gent i els detalls de la sala hi són', () => {
    const p = partidaNova(1);
    p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
    const a = p.motor.accions();
    const R = C.sales[p.motor.estat()!.sala];
    expect(a.filter((x) => x.grup === 'camins')).toHaveLength(Object.keys(R.sortides).length);
    expect(a.filter((x) => x.grup === 'parla').map((x) => x.etiqueta)).toContain(C.pnj.mare.nom);
    expect(a.filter((x) => x.grup === 'examina')).toHaveLength(Object.keys(R.detalls ?? {}).length);
  });
});

/** Partida preparada al taller d'en Tomeu, a nivell VII, amb el camí del Rondaller sencer i una rondalla Excel·lent. */
function ambTalentsDeRangV(): Motor {
  const p = partidaNova(1);
  p.ordre('Aina'); p.ordre('al·lota'); p.ordre('1');
  const S = p.motor.estat()!;
  Object.assign(S, { sala: 'taller', nivell: 7, saber: 1800, branques: { prosa: true, vers: true } });
  for (const k of ['ron1', 'ron2', 'ron3', 'ron4', 'ron5']) S.talents[k] = 1;
  S.obres.push({ genere: 'rondalla', text: 'Això era i no era...', qualitat: 90, dia: S.dia });
  return clona(p.motor);
}

describe('paritat ordres ↔ clics (D08)', () => {
  /** Verbs als quals correspon una ordre (per la primera paraula; les direccions són «anar»). */
  const verbsDe = (ordre: string): string[] => {
    const f = plega(ordre), v = f.split(' ')[0];
    const ks = Object.entries(C.ordres.verbs).filter(([, l]) => l.some((x) => plega(x) === v || (x.includes(' ') && f.startsWith(plega(x))))).map(([k]) => k);
    if (Object.values(C.ordres.direccions).some((d) => d.sinonims.some((s) => plega(s) === f))) ks.push('anar');
    return ks;
  };

  it('cada verb de comu/ordres.yaml es pot fer amb un clic en algun moment del pròleg', () => {
    const coberts = new Set<string>();
    const afegeix = (o: string) => verbsDe(o).forEach((k) => coberts.add(k));
    recorre((m, darrera) => {
      m.accions().forEach((a) => afegeix(a.ordre));
      ordresFixes(C, m.vista()).forEach(afegeix);
      enllacos(darrera).forEach(afegeix);
    });
    // «conta» demana un talent de rang V (nivell VII), que no s'assoleix al pròleg: es prova en una partida preparada.
    const m = ambTalentsDeRangV();
    m.accions().forEach((a) => afegeix(a.ordre));
    // «agafa» només respon que aquí no hi ha res per agafar: no és cap acció del joc.
    const EXCEPCIONS = ['agafar'];
    const falten = Object.keys(C.ordres.verbs).filter((k) => !coberts.has(k) && !EXCEPCIONS.includes(k));
    expect(falten).toEqual([]);
  });
});
