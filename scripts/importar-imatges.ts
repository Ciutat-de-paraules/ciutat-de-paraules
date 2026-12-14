/* npm run imatges — publica a public/img les imatges de imatges/brut que el manifest permet.
   · Cap imatge «pendent» no es publica (les «cal-regenerar» sí, provisionalment).
   · Escenes i mapa: WebP a la mida original (no s'amplien: són píxel art).
   · Retrats: WebP de 640 × 800 (docs/pla-desenvolupament.md, «Flux d'imatges»).
   · Sales sense escena: retall 4:3 del mapa centrat a la seva posició (retall-<sala>.webp), com feia el prototip.
   · Esborra de public/img tot el que no hagi generat aquest script. */
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { carregaContingut } from '../src/contingut/carrega.ts';
import { ARREL, llegeixFitxersContingut } from './llegeix-contingut.ts';
import { llegeixManifest } from './validar.ts';

const BRUT = join(ARREL, 'imatges/brut');
const SORTIDA = join(ARREL, 'public/img');
const MAPA = 'mapa-ciutat.jpg';
const RETALL: [number, number] = [320, 240];
const QUALITAT = 86;
const RETRAT: [number, number] = [640, 800];

const manifest = llegeixManifest();
const r = carregaContingut(llegeixFitxersContingut());
if (!r.contingut) { console.error('El contingut no carrega: executa «npm run validar».'); process.exit(1); }
const C = r.contingut;

mkdirSync(SORTIDA, { recursive: true });
const generats = new Set<string>();
const tija = (f: string) => f.replace(/\.[a-z]+$/i, '');

for (const m of manifest) {
  if (m.estat === 'pendent') { console.log(`  · ${m.fitxer}: pendent, no es publica`); continue; }
  const origen = join(BRUT, m.fitxer);
  if (!existsSync(origen)) { console.error(`  ✗ ${m.fitxer}: no és a imatges/brut`); process.exitCode = 1; continue; }
  const desti = `${tija(m.fitxer)}.webp`;
  let img = sharp(origen);
  if (m.fitxer.startsWith('retrat-')) img = img.resize(RETRAT[0], RETRAT[1], { fit: 'cover' });
  const info = await img.webp({ quality: QUALITAT }).toFile(join(SORTIDA, desti));
  generats.add(desti);
  console.log(`  ✓ ${desti} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} kB${m.estat === 'aprovada' ? '' : ', ' + m.estat})`);
}

const mapa = manifest.find((m) => m.fitxer === MAPA);
if (!mapa || mapa.estat === 'pendent') console.log('  · sense mapa publicable: no es fan retalls');
else {
  const { width: W = 0, height: H = 0 } = await sharp(join(BRUT, MAPA)).metadata();
  for (const S of Object.values(C.sales)) {
    if (S.escena || !S.mapa) continue;
    const [w, h] = RETALL;
    const left = Math.max(0, Math.min(W - w, Math.round(S.mapa[0] - w / 2)));
    const top = Math.max(0, Math.min(H - h, Math.round(S.mapa[1] - h / 2)));
    const desti = `retall-${S.id}.webp`;
    await sharp(join(BRUT, MAPA)).extract({ left, top, width: w, height: h }).webp({ quality: QUALITAT }).toFile(join(SORTIDA, desti));
    generats.add(desti);
    console.log(`  ✓ ${desti} (retall del mapa a ${left},${top})`);
  }
}

for (const f of readdirSync(SORTIDA)) if (!generats.has(f)) { rmSync(join(SORTIDA, f), { recursive: true }); console.log(`  − ${f}: esborrat (no ve del manifest)`); }
console.log(`\n${generats.size} imatges a public/img.`);
