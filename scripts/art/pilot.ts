/* npm run pilot — dibuixa el pilot d'art de la F4.3 a imatges/pilot i en munta la pàgina de mostra.
   · No toca public/img ni el joc: és només perquè l'autor decideixi (decisions proposades D21 i D22).
   · Els noms i les descripcions de la pàgina surten de contingut/. */
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { carregaContingut } from '../../src/contingut/carrega.ts';
import { ARREL, llegeixFitxersContingut } from '../llegeix-contingut.ts';
import { AINA, DEFS_CARA, figura, MARGALIDA, type Expressio, type Figura } from './figures.ts';
import * as gravat from './gravat.ts';
import { LLOCS, mapa } from './mapa.ts';
import * as M from './mercat.ts';
import { filtres, svg } from './pinzell.ts';

const SORTIDA = join(ARREL, 'imatges/pilot');
mkdirSync(SORTIDA, { recursive: true });

const desa = async (nom: string, dibuix: string, qualitat = 84): Promise<void> => {
  const f = join(SORTIDA, `${nom}.webp`);
  await sharp(Buffer.from(dibuix), { unlimited: true }).webp({ quality: qualitat, alphaQuality: 90 }).toFile(f);
  console.log(`  ✓ ${nom}.webp (${Math.round(statSync(f).size / 1024)} kB)`);
};
const tremp = (cos: string): string => `<g filter="url(#tremp)">${cos}</g>`;

const feines: Promise<void>[] = [];

// 1. El mercat, per capes i per hores.
for (const h of ['dia', 'capvespre', 'nit'] as const) {
  const nit = h === 'nit'; const encès = h !== 'dia';
  const hora = (cos: string): string => (h === 'dia' ? tremp(cos) : `<g filter="url(#${h})">${tremp(cos)}</g>`);
  const defs = filtres(M.W, M.H) + DEFS_CARA + M.DEFS_CEL;
  const capa = (nom: string, cos: string): void => { feines.push(desa(`mercat-${h}-${nom}`, svg(M.W, M.H, defs, cos))); };
  capa('1-cel', M.cel(h));
  capa('2-ciutat', hora(M.fons(encès) + M.terra() + M.cases(encès)) + (encès ? M.llums(nit ? 1 : 0.8) : ''));
  capa('3-gent', hora(M.veles(nit) + (nit ? '' : M.gentDarrere() + M.aina() + M.fornera()) + M.parades(nit)) + (nit ? M.haloInfant() : ''));
  capa('4-davant', hora(M.davant(nit)) + (nit ? M.llanterna() : ''));
  capa('5-marc', M.marc(nit));
}

// 2. Figures de cos sencer, retallades, amb tres expressions.
const gent: [string, Figura][] = [['aina', AINA], ['margalida', MARGALIDA]];
for (const [nom, f] of gent) for (const e of ['neutre', 'content', 'contrariat'] as Expressio[]) {
  feines.push(desa(`figura-${nom}-${e}`, svg(600, 1200, filtres(600, 1200) + DEFS_CARA, tremp(figura(f, e)))));
}

// 3. Mapa.
feines.push(desa('mapa-portola', svg(1600, 1200, filtres(1600, 1200, 3), tremp(mapa())), 88));

// 4. Gravat: dues planxes, negre i vermelló.
const grisos = async (dibuix: string, fons: string): Promise<{ data: Buffer; canals: number }> => {
  const { data, info } = await sharp(Buffer.from(svg(gravat.W, gravat.H, DEFS_CARA + gravat.DEFS_GRAVAT, dibuix)), { unlimited: true }).flatten({ background: fons }).toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  return { data, canals: info.channels };
};
const [k, r] = await Promise.all([grisos(gravat.dibuix(), '#ffffff'), grisos(gravat.vermelló(), '#000000')]);
const N = gravat.W * gravat.H;
const gris = new Uint8Array(N); const roig = new Uint8Array(N);
for (let i = 0; i < N; i++) { gris[i] = k.data[i * k.canals] ?? 255; roig[i] = (r.data[i * r.canals] ?? 0) > 140 && (r.data[i * r.canals + 1] ?? 0) < 120 ? 255 : 0; }
const fg = join(SORTIDA, 'gravat-fameliars.webp');
feines.push(sharp(gravat.planxa(gris, roig, gravat.W, gravat.H), { raw: { width: gravat.W, height: gravat.H, channels: 4 } }).webp({ quality: 82 }).toFile(fg).then(() => console.log(`  ✓ gravat-fameliars.webp (${Math.round(statSync(fg).size / 1024)} kB)`)));

await Promise.all(feines);

// 5. Pàgina de mostra.
const c = carregaContingut(llegeixFitxersContingut());
if (!c.contingut) { console.error('El contingut no carrega: executa «npm run validar».'); process.exit(1); }
const C = c.contingut;
const llocs = Object.entries(LLOCS).map(([id, [x, y]]) => {
  const S = C.sales[id];
  if (!S) throw new Error(`El mapa té un lloc que no és al contingut: ${id}`);
  return { id, nom: S.nom, x, y, gran: S.destacada === true };
});
const persones = Object.fromEntries(['francina', 'fornera', 'margalida'].map((id) => [id, { nom: C.pnj[id]?.nom, text: C.pnj[id]?.descripcio }]));
const html = readFileSync(join(ARREL, 'scripts/art/pilot.html'), 'utf8').replace('/*DADES*/', `const LLOCS = ${JSON.stringify(llocs)};\nconst GENT = ${JSON.stringify(persones)};`);
writeFileSync(join(SORTIDA, 'index.html'), html);
console.log('\nObre imatges/pilot/index.html al navegador.');
