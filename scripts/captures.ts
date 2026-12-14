/* npm run captures — obre el joc amb Chromium, en fa uns quants passos i desa captures a proves/captures/
   (escriptori i mòbil de 390 px, tema clar i fosc). Falla si hi ha errors a la consola, imatges que no carreguen
   o desbordament horitzontal. Chromium: $CHROMIUM o /usr/bin/chromium. */
import { mkdirSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { chromium, type Page } from 'playwright-core';
import { createServer } from 'vite';
import { ARREL } from './llegeix-contingut.ts';

const DIR = join(ARREL, 'proves/captures');
const MIDES = { escriptori: { width: 1366, height: 900 }, mobil: { width: 390, height: 844 } };
const TEMES = { clar: 'light', fosc: 'dark' } as const;

/** Passos: ordres a escriure (o una acció) i nom de la captura. */
const PASSOS: { nom: string; ordres?: string[]; fes?: (p: Page) => Promise<void>; pagina?: boolean }[] = [
  { nom: '01-inici', pagina: true },
  { nom: '02-ca-vostra', ordres: ['Aina', 'al·lota', '1'] },
  { nom: '03-sa-mare', ordres: ['parla mare'] },
  { nom: '04-mercat', ordres: ['vés al mercat'] },
  { nom: '05-mapa', fes: async (p) => { await p.click('#mini'); await p.waitForSelector('#mapdlg:not([hidden])'); } },
  { nom: '06-moll', fes: async (p) => { await p.click('#pins .pin[aria-label="El Moll"]'); await p.waitForSelector('#mapdlg[hidden]', { state: 'attached' }); } },
  { nom: '07-horts-glosa', ordres: ['vés a horts', 'parla margalida', 'escriu glosa'] },
  { nom: '08-fitxa', ordres: ['cancel·la', 'fitxa'] }
];

rmSync(DIR, { recursive: true, force: true });
mkdirSync(DIR, { recursive: true });

const servidor = await createServer({ root: ARREL, logLevel: 'error', server: { port: 5199, strictPort: false } });
await servidor.listen();
const url = servidor.resolvedUrls!.local[0];
const navegador = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium' });
const problemes: string[] = [];

try {
  for (const [nomMida, viewport] of Object.entries(MIDES)) for (const [tema, colorScheme] of Object.entries(TEMES)) {
    const mida = `${nomMida}-${tema}`;
    const ctx = await navegador.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', colorScheme });
    const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') problemes.push(`${mida}: consola: ${m.text()} ${m.location().url}`); });
    p.on('pageerror', (e) => problemes.push(`${mida}: ${e.message}`));
    p.on('response', (r) => { if (r.status() >= 400) problemes.push(`${mida}: ${r.status()} ${r.url()}`); });
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);

    for (const pas of PASSOS) {
      for (const o of pas.ordres ?? []) { await p.fill('#cmd', o); await p.press('#cmd', 'Enter'); }
      if (pas.fes) await pas.fes(p);
      await p.waitForLoadState('networkidle');
      await p.waitForFunction(() => [...document.images].every((i) => i.complete));
      const trencades = await p.evaluate(() => [...document.images].filter((i) => i.src && i.naturalWidth === 0).map((i) => i.src));
      for (const s of trencades) problemes.push(`${mida} ${pas.nom}: imatge trencada ${s}`);
      const desborda = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      if (desborda) problemes.push(`${mida} ${pas.nom}: desbordament horitzontal`);
      const fitxer = join(DIR, `${mida}-${pas.nom}.png`);
      await p.screenshot({ path: fitxer, fullPage: !!pas.pagina || nomMida === 'mobil' });
      console.log(`  ✓ ${relative(ARREL, fitxer)}`);
    }
    await ctx.close();
  }
} finally {
  await navegador.close();
  await servidor.close();
}

if (problemes.length) { console.error('\nProblemes:\n' + problemes.map((x) => '  ✗ ' + x).join('\n')); process.exit(1); }
console.log('\nCaptures fetes, sense errors de consola ni imatges trencades.');
