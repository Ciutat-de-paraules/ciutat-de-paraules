/* npm run captures — obre el joc amb Chromium, el juga uns quants passos clicant (mode assistit) i desa captures
   a proves/captures/ (escriptori, mòbil de 390 px i de 360 px; tema clar i fosc). Falla si hi ha errors a la consola,
   imatges que no carreguen, desbordament horitzontal, botons d'acció de menys de 44 px o un clic que no troba el botó.
   Chromium: $CHROMIUM o /usr/bin/chromium. */
import { mkdirSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { chromium, type Page } from 'playwright-core';
import { createServer } from 'vite';
import { ARREL } from './llegeix-contingut.ts';

const DIR = join(ARREL, 'proves/captures');
const MIDES = { escriptori: { width: 1366, height: 900 }, mobil: { width: 390, height: 844 }, mobil360: { width: 360, height: 780 } };
const TEMES = { clar: 'light', fosc: 'dark' } as const;

/** Clica el botó d'acció del foli o l'enllaç que executa aquesta ordre. */
const accio = (p: Page, ordre: string) => p.click(`#accions-viu [data-c="${ordre}"], #accions-viu [data-p="${ordre}"]`, { timeout: 3000 });
/** Obre el mapa des de la barra ràpida i clica un lloc de la llegenda. */
async function anarAmbMapa(p: Page, lloc: string) {
  await p.click('#quick [data-c="mapa"]');
  await p.waitForSelector('#mapdlg:not([hidden])');
  await p.click(`#legend button:text-is("${lloc}")`);
  await p.waitForSelector('#mapdlg[hidden]', { state: 'attached' });
}

/** Passos: el nom l'escriu el jugador (D09); tota la resta és amb clics. */
const PASSOS: { nom: string; fes?: (p: Page) => Promise<void>; pagina?: boolean }[] = [
  { nom: '01-inici', pagina: true },
  { nom: '02-ca-vostra', fes: async (p) => { await p.fill('#cmd', 'Aina'); await p.press('#cmd', 'Enter'); await accio(p, 'al·lota'); await accio(p, '1'); } },
  { nom: '03-sa-mare', fes: (p) => accio(p, 'parla mare') },
  { nom: '04-mercat', fes: async (p) => { await accio(p, 'sud'); await accio(p, 'sud'); } },
  { nom: '05-mapa', fes: async (p) => { await p.click('#mini'); await p.waitForSelector('#mapdlg:not([hidden])'); } },
  { nom: '06-moll', fes: async (p) => { await p.click('#pins .pin[aria-label="El Moll"]'); await p.waitForSelector('#mapdlg[hidden]', { state: 'attached' }); } },
  { nom: '07-horts-glosa', fes: async (p) => { await anarAmbMapa(p, 'Horts i possessions'); await accio(p, 'parla margalida'); await accio(p, 'escriu glosa'); } },
  // Escriptura assistida (F3): el vers coix l'explica Na Margalida, i el comptador segueix el vers que s'escriu.
  { nom: '07b-vers-coix', fes: async (p) => { await p.fill('#cmd', 'Infant que véns de la Ciutat de Mallorca'); await p.press('#cmd', 'Enter'); await p.type('#cmd', 'Infant que véns de Ciutat'); } },
  { nom: '08-fitxa', fes: async (p) => { await accio(p, 'cancel·la'); await p.click('#quick [data-c="fitxa"]'); } },
  { nom: '09-mode-ordres', fes: async (p) => { await p.click('[data-mode="ordres"]'); await p.fill('#cmd', 'mira'); await p.press('#cmd', 'Enter'); } }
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
      try { if (pas.fes) await pas.fes(p); } catch (e) { problemes.push(`${mida} ${pas.nom}: ${(e as Error).message.split('\n')[0]}`); }
      await p.waitForLoadState('networkidle');
      await p.waitForFunction(() => [...document.images].every((i) => i.complete));
      const trencades = await p.evaluate(() => [...document.images].filter((i) => i.src && i.naturalWidth === 0).map((i) => i.src));
      for (const s of trencades) problemes.push(`${mida} ${pas.nom}: imatge trencada ${s}`);
      const desborda = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      if (desborda) problemes.push(`${mida} ${pas.nom}: desbordament horitzontal`);
      const petits = await p.evaluate(() => [...document.querySelectorAll<HTMLElement>('#accions-viu button, .barra button, .barra summary')]
        .filter((b) => { const h = b.getBoundingClientRect().height; return b.offsetParent !== null && h > 0 && h < 44; }).map((b) => b.textContent));
      for (const b of petits) problemes.push(`${mida} ${pas.nom}: botó de menys de 44 px «${b}»`);
      const fitxer = join(DIR, `${mida}-${pas.nom}.png`);
      await p.screenshot({ path: fitxer, fullPage: !!pas.pagina || nomMida.startsWith('mobil') });
      console.log(`  ✓ ${relative(ARREL, fitxer)}`);
    }
    await ctx.close();
  }
} finally {
  await navegador.close();
  await servidor.close();
}

if (problemes.length) { console.error('\nProblemes:\n' + problemes.map((x) => '  ✗ ' + x).join('\n')); process.exit(1); }
console.log('\nCaptures fetes, sense errors de consola, imatges trencades, desbordaments ni botons petits.');
