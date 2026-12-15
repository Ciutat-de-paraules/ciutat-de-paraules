/* npm run partida — juga cada capítol de principi a fi de dues maneres:
   només amb ordres (proves/partides/<capítol>.yaml) i només amb clics (proves/partides-clics/<capítol>.yaml).
   Si n'hi ha, juga també el guió de l'especialista en talents (proves/partides-talents/<capítol>.yaml, només ordres):
   el jugador que explora i ho posa tot en un camí (F3b).
   Falla si un capítol no té algun dels dos primers guions, si cap pas dona error, si un clic no l'ofereix la interfície,
   si l'estat final (missions, sala, talents) no és l'esperat, si queda alguna missió no opcional per acabar
   o si la partida desada no es recupera igual. */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { carregaContingut, type Contingut } from '../src/contingut/carrega.ts';
import type { Estat } from '../src/motor/estat.ts';
import { Motor, type Magatzem } from '../src/motor/motor.ts';
import { textPla } from '../src/motor/sortida.ts';
import { type Final, llegeixGuio } from '../proves/suport/compara.ts';
import { jugaClics, llegeixGuioClics } from '../proves/suport/clics.ts';
import { generadorAleatori } from '../proves/suport/aleatori.ts';
import { ARREL, DIR_CONTINGUT, llegeixFitxersContingut } from './llegeix-contingut.ts';

const capitols = readdirSync(DIR_CONTINGUT).filter((d) => /^capitol-/.test(d)).sort();
const fitxers = llegeixFitxersContingut();
let fallades = 0;
const falla = (cap: string, m: string) => { fallades++; console.error(`  ✗ ${cap}: ${m}`); };

function memoria(): Magatzem & { dades: () => string | null } {
  let desat: string | null = null;
  return { llegeix: () => desat, escriu: (d) => { desat = d; }, esborra: () => { desat = null; }, dades: () => desat };
}

/** Comprovacions comunes en acabar una partida. */
function comprova(cap: string, C: Contingut, S: Estat, F: Final | undefined, magatzem: Magatzem, resum: string): void {
  // Les missions opcionals (les que obren els talents) no calen per acabar el capítol.
  const missions = Object.keys(C.missions).filter((m) => !C.missions[m].opcional);
  const fetes = missions.filter((m) => (S.missions[m] ?? 0) >= 2);
  const opcionals = Object.keys(C.missions).filter((m) => C.missions[m].opcional && (S.missions[m] ?? 0) >= 2);
  const talents = Object.keys(S.talents).sort();
  console.log(`  ${resum} · missions ${fetes.length}/${missions.length}${opcionals.length ? ` (+${opcionals.length} opcionals)` : ''}` +
    ` · nivell ${S.nivell} · saber ${S.saber} · ${Object.keys(S.paraules).length}/${Object.keys(C.vocabulari).length} paraules · dia ${S.dia}` +
    ` · talents: ${talents.join(', ') || '—'}`);
  if (!F) falla(cap, 'el guió no té bloc «final»');
  else {
    for (const [m, e] of Object.entries(F.missions ?? {})) if ((S.missions[m] ?? 0) !== e) falla(cap, `missió ${m}: estat ${S.missions[m] ?? 0}, se n'esperava ${e}`);
    if (F.sala && S.sala !== F.sala) falla(cap, `acaba a «${S.sala}», s'esperava «${F.sala}»`);
    if (F.talents && JSON.stringify([...F.talents].sort()) !== JSON.stringify(talents)) falla(cap, `talents: ${talents.join(', ') || '—'}; se n'esperaven ${F.talents.join(', ')}`);
  }
  const pendents = missions.filter((m) => !fetes.includes(m));
  if (pendents.length) falla(cap, `missions sense acabar: ${pendents.join(', ')}`);
  // La partida desada es recupera igual.
  const copia = new Motor(C, { magatzem });
  copia.inicia();
  if (JSON.stringify(copia.estat()) !== JSON.stringify(S)) falla(cap, 'la partida desada no es recupera igual');
}

for (const cap of capitols) {
  console.log(`\n${cap}`);
  const r = carregaContingut(fitxers, cap);
  if (!r.contingut) { falla(cap, 'el contingut no carrega; executa «npm run validar»'); continue; }
  const C = r.contingut;

  /** Juga un guió d'ordres. */
  const juga = (cami: string, nom: string) => {
    const guio = llegeixGuio(cami);
    const magatzem = memoria();
    const motor = new Motor(C, { aleatori: generadorAleatori(guio.llavor), magatzem });
    motor.inicia();
    let errors = 0;
    guio.ordres.forEach((o, i) => {
      for (const l of motor.ordre(String(o))) {
        if (l.classe !== 'err') continue;
        errors++;
        falla(cap, `${nom}, pas ${i + 1} «${o}» → ${textPla(l.f)}`);
      }
    });
    comprova(cap, C, motor.estat()!, guio.final, magatzem, `${nom}: ${guio.ordres.length} ordres · ${errors} errors`);
  };

  // Només amb ordres.
  const cami = join(ARREL, 'proves/partides', `${cap}.yaml`);
  if (!existsSync(cami)) falla(cap, `no té partida automàtica d'ordres (${cami.slice(ARREL.length + 1)})`);
  else juga(cami, 'només ordres');

  // Especialista en talents (opcional per capítol).
  const camiTalents = join(ARREL, 'proves/partides-talents', `${cap}.yaml`);
  if (existsSync(camiTalents)) juga(camiTalents, 'especialista');

  // Només amb clics (mode assistit).
  const camiClics = join(ARREL, 'proves/partides-clics', `${cap}.yaml`);
  if (!existsSync(camiClics)) falla(cap, `no té partida automàtica de clics (${camiClics.slice(ARREL.length + 1)})`);
  else {
    const guio = llegeixGuioClics(camiClics);
    const magatzem = memoria();
    const motor = new Motor(C, { aleatori: generadorAleatori(guio.llavor), magatzem });
    const { problemes } = jugaClics(C, motor, guio, motor.inicia());
    problemes.forEach((p) => falla(cap, `clics, ${p}`));
    const clics = guio.passos.filter((p) => 'clic' in p).length;
    comprova(cap, C, motor.estat()!, guio.final, magatzem, `només clics: ${clics} clics + ${guio.passos.length - clics} textos escrits · ${problemes.length} problemes`);
  }
}

console.log(fallades ? `\n${fallades} problemes.` : `\nTots els capítols es poden jugar de principi a fi, amb ordres i amb clics (${capitols.length}), i arriben als talents previstos.`);
process.exit(fallades ? 1 : 0);
