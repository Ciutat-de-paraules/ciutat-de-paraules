/* npm run partida — juga cada capítol de principi a fi amb el seu guió (proves/partides/<capítol>.yaml).
   Falla si un capítol no té guió, si cap ordre del guió dona error, si l'estat final no és l'esperat
   o si la partida desada no es recupera igual. */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { carregaContingut } from '../src/contingut/carrega.ts';
import { Motor } from '../src/motor/motor.ts';
import { textPla } from '../src/motor/sortida.ts';
import { llegeixGuio } from '../proves/suport/compara.ts';
import { generadorAleatori } from '../proves/suport/aleatori.ts';
import { ARREL, DIR_CONTINGUT, llegeixFitxersContingut } from './llegeix-contingut.ts';

const capitols = readdirSync(DIR_CONTINGUT).filter((d) => /^capitol-/.test(d)).sort();
const fitxers = llegeixFitxersContingut();
let fallades = 0;
const falla = (cap: string, m: string) => { fallades++; console.error(`  ✗ ${cap}: ${m}`); };

for (const cap of capitols) {
  console.log(`\n${cap}`);
  const cami = join(ARREL, 'proves/partides', `${cap}.yaml`);
  if (!existsSync(cami)) { falla(cap, `no té partida automàtica (${cami.slice(ARREL.length + 1)})`); continue; }
  const r = carregaContingut(fitxers, cap);
  if (!r.contingut) { falla(cap, 'el contingut no carrega; executa «npm run validar»'); continue; }
  const C = r.contingut;
  const guio = llegeixGuio(cami);

  let desat: string | null = null;
  const magatzem = { llegeix: () => desat, escriu: (d: string) => { desat = d; }, esborra: () => { desat = null; } };
  const motor = new Motor(C, { aleatori: generadorAleatori(guio.llavor), magatzem });
  motor.inicia();
  let errors = 0;
  guio.ordres.forEach((o, i) => {
    for (const l of motor.ordre(String(o))) {
      if (l.classe !== 'err') continue;
      errors++;
      falla(cap, `pas ${i + 1} «${o}» → ${textPla(l.f)}`);
    }
  });

  const S = motor.estat()!;
  const missions = Object.keys(C.missions);
  const fetes = missions.filter((m) => (S.missions[m] ?? 0) >= 2);
  console.log(`  ${guio.ordres.length} ordres · ${errors} errors · missions ${fetes.length}/${missions.length}` +
    ` · nivell ${S.nivell} · saber ${S.saber} · ${Object.keys(S.paraules).length}/${Object.keys(C.vocabulari).length} paraules · dia ${S.dia}`);

  const F = guio.final;
  if (!F) falla(cap, 'el guió no té bloc «final»');
  else {
    for (const [m, e] of Object.entries(F.missions ?? {})) if ((S.missions[m] ?? 0) !== e) falla(cap, `missió ${m}: estat ${S.missions[m] ?? 0}, se n'esperava ${e}`);
    if (F.sala && S.sala !== F.sala) falla(cap, `acaba a «${S.sala}», s'esperava «${F.sala}»`);
  }
  const pendents = missions.filter((m) => !fetes.includes(m));
  if (pendents.length) falla(cap, `missions sense acabar: ${pendents.join(', ')}`);

  // La partida desada es recupera igual.
  const copia = new Motor(C, { magatzem });
  copia.inicia();
  if (JSON.stringify(copia.estat()) !== JSON.stringify(S)) falla(cap, 'la partida desada no es recupera igual');
}

console.log(fallades ? `\n${fallades} problemes.` : `\nTots els capítols es poden jugar de principi a fi (${capitols.length}).`);
process.exit(fallades ? 1 : 0);
