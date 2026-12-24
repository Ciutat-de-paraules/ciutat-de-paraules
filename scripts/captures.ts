/* npm run captures — obre el joc amb Chromium, el juga uns quants passos clicant (mode assistit) i desa captures
   a proves/captures/ (escriptori, mòbil de 390 px i de 360 px; tema clar i fosc). Falla si hi ha errors a la consola,
   imatges que no carreguen, desbordament horitzontal, botons d'acció de menys de 44 px o un clic que no troba el botó.
   Per a l'arbre de talents (F3b) carrega la partida de l'especialista (proves/partides-talents) amb dos punts per gastar.
   Chromium: $CHROMIUM o /usr/bin/chromium. */
import { mkdirSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { chromium, type Page } from 'playwright-core';
import { createServer } from 'vite';
import { carregaContingut } from '../src/contingut/carrega.ts';
import { Motor } from '../src/motor/motor.ts';
import { generadorAleatori } from '../proves/suport/aleatori.ts';
import { llegeixGuio } from '../proves/suport/guio.ts';
import { ARREL, llegeixFitxersContingut } from './llegeix-contingut.ts';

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

/** Partida desada de l'especialista en talents del pròleg, amb dos punts de talent per gastar. */
function partidaAmbPunts(): string {
  const C = carregaContingut(llegeixFitxersContingut(), 'capitol-0').contingut!;
  const guio = llegeixGuio(join(ARREL, 'proves/partides-talents/capitol-0.yaml'));
  let desat = '';
  const motor = new Motor(C, { aleatori: generadorAleatori(guio.llavor), magatzem: { llegeix: () => null, escriu: (d) => { desat = d; }, esborra: () => {} } });
  motor.inicia();
  for (const o of guio.ordres) motor.ordre(String(o));
  const S = JSON.parse(desat);
  S.puntsTalent = 2;
  return JSON.stringify(S);
}
const PARTIDA_TALENTS = partidaAmbPunts();

/** Passos: el nom l'escriu el jugador (D09); tota la resta és amb clics. */
const PASSOS: { nom: string; fes?: (p: Page) => Promise<void>; pagina?: boolean }[] = [
  { nom: '01-inici', pagina: true },
  { nom: '02-ca-vostra', fes: async (p) => { await p.fill('#cmd', 'Aina'); await p.press('#cmd', 'Enter'); await accio(p, 'al·lota'); await accio(p, '1'); } },
  { nom: '03-sa-mare', fes: (p) => accio(p, 'parla mare') },
  { nom: '04-mercat', fes: async (p) => { await accio(p, 'sud'); await accio(p, 'sud'); } },
  // F4.3: clicar la figura de l'escena és «parla amb…».
  { nom: '04b-aina', fes: async (p) => { await p.click('#quadre .figura[data-c="parla aina"]', { timeout: 3000 }); await p.waitForSelector('#por.cos'); } },
  { nom: '05-mapa', fes: async (p) => { await p.click('#mini'); await p.waitForSelector('#mapdlg:not([hidden])'); } },
  { nom: '06-moll', fes: async (p) => { await p.click('#pins .pin[aria-label="El Moll"]'); await p.waitForSelector('#mapdlg[hidden]', { state: 'attached' }); } },
  { nom: '07-horts-glosa', fes: async (p) => { await anarAmbMapa(p, 'Horts i possessions'); await accio(p, 'parla margalida'); await accio(p, 'escriu glosa'); } },
  // Escriptori (F4.2): el vers coix l'explica Na Margalida; els versos es refan en qualsevol ordre i l'obra es lliura.
  { nom: '07b-vers-coix', fes: async (p) => {
    await p.fill('#esc-v1', 'Jo no sé glosar com tu'); await p.fill('#esc-v2', 'però tenc moltes ganes de riure amb tu');
    await p.focus('#esc-v2'); await p.waitForSelector('#esc-glossa .np');
  } },
  { nom: '07c-escriptori', fes: async (p) => {
    await p.fill('#esc-v2', 'però tenc ganes de riure,'); await p.fill('#esc-v3', "i si tu m'ensenyes bé");
    await p.fill('#esc-v4', 'faré gloses per a viure.'); await p.focus('#esc-v4');
    await p.waitForFunction(() => /consonant/.test(document.getElementById('esc-glossa')!.textContent!));
    if (await p.isVisible('#esc-prosa')) throw new Error('el requadre de prosa surt en un vers');
  } },
  { nom: '07d-foli', fes: async (p) => { await p.click('#esc-foli'); await p.waitForSelector('#foli', { state: 'visible' }); } },
  { nom: '07e-valoracio', fes: async (p) => { await p.click('#accions-viu button'); await p.click('#esc-lliura'); await p.waitForSelector('#out .report'); } },
  { nom: '07f-rondalla', fes: async (p) => {
    await accio(p, 'escriu rondalla'); await p.fill('#esc-prosa', 'Això era i no era un gegant que vivia dins una cova de Mallorca.\nCada nit baixava a la mar a escoltar com cantaven els pescadors.');
    await p.waitForSelector('#esc-criteris .ok');
  } },
  { nom: '08-fitxa', fes: async (p) => { await p.click('#esc-deixa'); await p.click('#quick [data-c="fitxa"]'); } },
  { nom: '09-mode-ordres', fes: async (p) => { await p.click('[data-mode="ordres"]'); await p.fill('#cmd', 'mira'); await p.press('#cmd', 'Enter'); } },
  { nom: '09b-mercat-nit', fes: async (p) => {
    await p.click('[data-mode="assistit"]');
    await p.evaluate(() => { const k = 'ciutat-de-paraules/partida-v1', d = JSON.parse(localStorage.getItem(k)!); d.sala = 'mercat'; d.minut = 1300; localStorage.setItem(k, JSON.stringify(d)); });
    await p.reload({ waitUntil: 'networkidle' });
    await p.waitForSelector('#pimg[src*="mercat-nit"]', { timeout: 3000 });
    if (await p.$('#quadre .figura')) throw new Error('de nit hi ha gent a l\'escena del mercat');
  } },
  // Arbre de talents (F3b): en mode assistit, «talents» obre el diàleg; un node en mostra la fitxa i «Aprèn-lo» l'aprèn.
  { nom: '10-arbre', fes: async (p) => {
    await p.evaluate((d) => { localStorage.setItem('ciutat-de-paraules/partida-v1', d); localStorage.setItem('ciutat-de-paraules/mode', 'assistit'); }, PARTIDA_TALENTS);
    await p.reload({ waitUntil: 'networkidle' });
    await p.fill('#cmd', 'talents'); await p.press('#cmd', 'Enter');
    await p.waitForSelector('#taldlg:not([hidden])');
  } },
  { nom: '11-arbre-fitxa', fes: (p) => p.locator('#arbre .node.disponible:visible').first().click({ timeout: 3000 }) },
  { nom: '12-arbre-apres', fes: async (p) => { await p.click('#glossa .aprendre', { timeout: 3000 }); await p.click('#arbre .node.apres:visible >> nth=-1', { timeout: 3000 }); } },
  { nom: '13-arbre-vers', fes: async (p) => {
    // A pantalla estreta es canvia de branca amb les pestanyes; a l'escriptori es veuen les dues pàgines.
    if (await p.locator('#talpest button:visible').count()) await p.locator('#talpest button').last().click();
  } }
];

rmSync(DIR, { recursive: true, force: true });
mkdirSync(DIR, { recursive: true });

const servidor = await createServer({ root: ARREL, logLevel: 'error', server: { port: 5199, strictPort: false } });
await servidor.listen();
const url = servidor.resolvedUrls!.local[0];
const navegador = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium' });
const problemes: string[] = [];

try {
  // Una mida per fil: cada una té el seu context i no comparteix res amb les altres.
  await Promise.all(Object.entries(MIDES).map(async ([nomMida, viewport]) => { for (const [tema, colorScheme] of Object.entries(TEMES)) {
    const mida = `${nomMida}-${tema}`;
    const ctx = await navegador.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', colorScheme });
    const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') problemes.push(`${mida}: consola: ${m.text()} ${m.location().url}`); });
    p.on('pageerror', (e) => problemes.push(`${mida}: ${e.message}`));
    // El joc no demana res a fora: les tipografies són al paquet.
    p.on('request', (r) => { if (!r.url().startsWith(url) && !/^(data|blob):/.test(r.url())) problemes.push(`${mida}: petició externa ${r.url()}`); });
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
      const petits = await p.evaluate(() => [...document.querySelectorAll<HTMLElement>('#accions-viu button, #escriptori button, #escriptori input, #escriptori summary, .barra button, .barra summary, #taldlg button')]
        .filter((b) => { const h = b.getBoundingClientRect().height; return b.offsetParent !== null && h > 0 && h < 44; }).map((b) => b.textContent));
      for (const b of petits) problemes.push(`${mida} ${pas.nom}: botó de menys de 44 px «${b}»`);
      // E15: en arribar a un lloc, el nom i la descripció es veuen sense desplaçar el foli.
      if (pas.nom === '04-mercat') {
        const vist = await p.evaluate(() => {
          const f = document.getElementById('foli')!.getBoundingClientRect(), d = [...document.querySelectorAll('#out .rdesc')].at(-1)?.getBoundingClientRect();
          return !!d && d.top >= f.top && d.bottom <= f.bottom;
        });
        if (!vist) problemes.push(`${mida} ${pas.nom}: la descripció del lloc queda fora de vista`);
      }
      const fitxer = join(DIR, `${mida}-${pas.nom}.png`);
      await p.screenshot({ path: fitxer, fullPage: !!pas.pagina || nomMida.startsWith('mobil') });
      console.log(`  ✓ ${relative(ARREL, fitxer)}`);
    }
    await ctx.close();
  } }));
} finally {
  await navegador.close();
  await servidor.close();
}

if (problemes.length) { console.error('\nProblemes:\n' + problemes.map((x) => '  ✗ ' + x).join('\n')); process.exit(1); }
console.log('\nCaptures fetes, sense errors de consola, imatges trencades, desbordaments ni botons petits.');
