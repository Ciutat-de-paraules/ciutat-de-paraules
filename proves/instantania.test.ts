/* Instantània: el que surt al foli i l'estat de la partida, ordre a ordre, per a cada guió.
   No diu si el comportament és bo; diu si ha canviat. Un canvi volgut es veu al diff de proves/instantanies/
   i s'accepta amb «npx vitest run proves/instantania.test.ts -u». */
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { Estat } from '../src/motor/estat.ts';
import { textPla } from '../src/motor/sortida.ts';
import { llegeixGuio } from './suport/guio.ts';
import { partidaNova } from './suport/partida.ts';

const cami = (r: string) => fileURLToPath(new URL(r, import.meta.url));

function resum(S: Estat): string {
  const m = Object.entries(S.missions).map(([k, v]) => `${k}:${v}`).join(' ');
  return `${S.sala} · dia ${S.dia} · minut ${S.minut} · saber ${S.saber} · nivell ${S.nivell} · ànim ${S.anim}` +
    ` · diners ${S.diners} · paper ${S.paper} · duu [${S.inventari.join(', ')}] · missions [${m}]`;
}

describe('instantània dels guions', () => {
  for (const dir of ['partides', 'partides-talents']) {
    for (const f of readdirSync(cami(`./${dir}/`)).filter((x) => x.endsWith('.yaml')).sort()) {
      it(`${dir}/${f}`, async () => {
        const guio = llegeixGuio(cami(`./${dir}/${f}`));
        const { motor, esdeveniments } = partidaNova(guio.llavor);
        const r: string[] = [];
        let abans = '';
        for (const o of guio.ordres) {
          esdeveniments.length = 0;
          r.push(`› ${o}`);
          for (const l of motor.ordre(String(o))) if (l.classe !== 'echo') r.push(`  [${l.classe}] ${textPla(l.f).replace(/\n/g, '\n    ')}`);
          if (esdeveniments.length) r.push(`  (imatges: ${esdeveniments.map((e) => `${e.tipus} ${e.valor}`).join(', ')})`);
          const ara = resum(motor.estat()!);
          if (ara !== abans) r.push(`  = ${ara}`);
          abans = ara;
        }
        await expect(r.join('\n') + '\n').toMatchFileSnapshot(cami(`./instantanies/${dir}-${f.replace('.yaml', '.txt')}`));
      });
    }
  }
});
