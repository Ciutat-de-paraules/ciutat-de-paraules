/* npm run imatges — publica a public/img les imatges de imatges/brut que el manifest permet.
   · Cap imatge «pendent» no es publica (les «cal-regenerar» sí, provisionalment).
   · Escenes i mapa: WebP a la mida original (no s'amplien: són píxel art).
   · Retrats: WebP de 640 × 800 (docs/pla-desenvolupament.md, «Flux d'imatges»).
   · Figures (retrat-<nom>-cos…): sense el fons de color llis, retallades i a la mida original.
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
/** Figures de cos sencer sobre un color llis: se'n lleva el fons i es retallen totes les cares d'un personatge igual. */
const COS = /^(retrat-.+-cos)(-.+)?\./;

const manifest = llegeixManifest();
const r = carregaContingut(llegeixFitxersContingut());
if (!r.contingut) { console.error('El contingut no carrega: executa «npm run validar».'); process.exit(1); }
const C = r.contingut;

/** Lleva el color llis del fons (mostrejat a les cantonades), també del contorn mig transparent. */
async function senseFons(fitxer: string): Promise<{ px: Buffer; w: number; h: number; caixa: [number, number, number, number] }> {
  const { data: px, info } = await sharp(join(BRUT, fitxer)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const racons = [4, w - 5].flatMap((x) => [4, h - 5].map((y) => (y * w + x) * 4));
  const fons = [0, 1, 2].map((c) => racons.reduce((s, i) => s + px[i + c], 0) / racons.length);
  const k = fons.indexOf(Math.max(...fons)), altres = [0, 1, 2].filter((c) => c !== k);
  const exces = (r: number[]) => r[k] - Math.max(r[altres[0]], r[altres[1]]);
  const ple = exces(fons);
  if (ple < 60) throw new Error(`${fitxer}: el fons no és d'un color prou viu per retallar-lo`);
  const caixa: [number, number, number, number] = [w, h, 0, 0];
  for (let i = 0; i < px.length; i += 4) {
    const r = [px[i], px[i + 1], px[i + 2]];
    let a = 1 - Math.max(0, exces(r)) / ple;
    a = a < 0.12 ? 0 : a > 0.9 ? 1 : a;
    for (let c = 0; c < 3; c++) px[i + c] = a ? Math.max(0, Math.min(255, Math.round((r[c] - (1 - a) * fons[c]) / a))) : 0;
    px[i + 3] = Math.round(a * 255);
    if (a > 0.5) { const p = i / 4, x = p % w, y = Math.floor(p / w); caixa[0] = Math.min(caixa[0], x); caixa[1] = Math.min(caixa[1], y); caixa[2] = Math.max(caixa[2], x); caixa[3] = Math.max(caixa[3], y); }
  }
  return { px, w, h, caixa };
}

async function figura(fitxer: string) {
  const base = COS.exec(fitxer)![1];
  const germans = manifest.filter((m) => m.estat !== 'pendent' && COS.exec(m.fitxer)?.[1] === base && existsSync(join(BRUT, m.fitxer)));
  const totes = await Promise.all(germans.map((m) => senseFons(m.fitxer)));
  const [x0, y0] = [0, 1].map((c) => Math.max(0, Math.min(...totes.map((t) => t.caixa[c])) - 2));
  const [x1, y1] = [2, 3].map((c) => Math.max(...totes.map((t) => t.caixa[c])) + 2);
  const f = totes[germans.findIndex((m) => m.fitxer === fitxer)];
  return sharp(f.px, { raw: { width: f.w, height: f.h, channels: 4 } }).extract({ left: x0, top: y0, width: Math.min(f.w, x1 + 1) - x0, height: Math.min(f.h, y1 + 1) - y0 });
}

mkdirSync(SORTIDA, { recursive: true });
const generats = new Set<string>();
const tija = (f: string) => f.replace(/\.[a-z]+$/i, '');

for (const m of manifest) {
  if (m.estat === 'pendent') { console.log(`  · ${m.fitxer}: pendent, no es publica`); continue; }
  const origen = join(BRUT, m.fitxer);
  if (!existsSync(origen)) { console.error(`  ✗ ${m.fitxer}: no és a imatges/brut`); process.exitCode = 1; continue; }
  const desti = `${tija(m.fitxer)}.webp`;
  let img = sharp(origen);
  if (COS.test(m.fitxer)) img = await figura(m.fitxer);
  else if (m.fitxer.startsWith('retrat-')) img = img.resize(RETRAT[0], RETRAT[1], { fit: 'cover' });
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
