/* Interfície provisional del còdex: foli de la partida, notes al marge (escena, mapa, fitxa, lloc) i mapa gran.
   Tot el text ve de contingut/: els textos del foli els escriu el motor, els rètols són a comu/interficie.yaml. */
import './estil.css';
import { carregaContingut, type Contingut, type ErrorContingut, type FitxersContingut } from '../contingut/carrega.ts';
import { validaReferencies } from '../contingut/validar.ts';
import { Motor, romana, type Vista } from '../motor/motor.ts';
import type { Linia } from '../motor/sortida.ts';
import type { ClauInterficie } from './claus.ts';
import { escapa, html } from './html.ts';

const CLAU_DESAT = 'ciutat-de-paraules/partida-v1';
const MIDA_MAPA = [1344, 756] as const;

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const out = $('out'), inp = $<HTMLInputElement>('cmd'), form = $<HTMLFormElement>('f');
const pimg = $<HTMLImageElement>('pimg'), pnm = $('pnm'), por = $('por'), dlg = $('mapdlg');

/* ---------- contingut ---------- */

const crus = import.meta.glob('/contingut/**/*.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const fitxers: FitxersContingut = Object.fromEntries(Object.entries(crus).map(([k, v]) => [k.replace(/^\/contingut\//, ''), v]));
const carrega = carregaContingut(fitxers);
const errors: ErrorContingut[] = [...carrega.errors, ...(carrega.contingut && import.meta.env.DEV ? validaReferencies(carrega.contingut) : [])].filter((e) => e.greu);

if (!carrega.contingut || errors.length) mostraErrors(errors);
else comenca(carrega.contingut);

function mostraErrors(errs: ErrorContingut[]): void {
  const cap = carrega.contingut?.interficie.contingut_erroni ?? '';
  out.innerHTML = `<div class="err">${escapa(cap)}</div><div class="errors-contingut">${escapa(errs.map((e) => `${e.fitxer} ${e.on}: ${e.missatge}`).join('\n'))}</div>`;
}

/* ---------- partida ---------- */

function comenca(C: Contingut): void {
  const R = (clau: ClauInterficie, vars: Record<string, string | number> = {}) =>
    (C.interficie[clau] ?? clau).replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));

  // Rètols estàtics.
  document.title = C.capitol.titol;
  $('titol').innerHTML = escapa(C.capitol.titol).replace(/(^|\s)(\p{Lu})/gu, '$1<b>$2</b>');
  $('subtitol').textContent = C.capitol.subtitol ?? '';
  for (const e of document.querySelectorAll<HTMLElement>('[data-t]')) e.textContent = R(e.dataset.t as ClauInterficie);
  for (const e of document.querySelectorAll<HTMLImageElement>('[data-t-alt]')) e.alt = R(e.dataset.tAlt as ClauInterficie);
  for (const e of document.querySelectorAll<HTMLElement>('[data-t-aria]')) e.setAttribute('aria-label', R(e.dataset.tAria as ClauInterficie));
  for (const e of document.querySelectorAll<HTMLElement>('[data-t-title]')) e.title = R(e.dataset.tTitle as ClauInterficie);
  $('quick').innerHTML = C.ordres.quick.map((c) => `<button type="button" data-c="${escapa(c)}">${escapa(c)}</button>`).join('');

  // Imatges: escena de la sala o retall del mapa; retrat del personatge si n'hi ha.
  const imatgeSala = (id: string) => (C.sales[id]?.escena ? `img/${C.sales[id].escena}.webp` : `img/retall-${id}.webp`);
  let escena: string | null = null, retrat: { id: string; nom: string } | null = null;

  const motor = new Motor(C, {
    escena: (id) => { escena = id; pinta(); },
    retrat: (id, nom) => { retrat = id && C.pnj[id]?.retrat ? { id, nom: nom ?? C.pnj[id].nom } : null; pinta(); },
    obreMapa: () => obreMapa(),
    magatzem: {
      llegeix: () => { try { return localStorage.getItem(CLAU_DESAT); } catch { return null; } },
      escriu: (d) => { try { localStorage.setItem(CLAU_DESAT, d); } catch { /* sense desat */ } },
      esborra: () => { try { localStorage.removeItem(CLAU_DESAT); } catch { /* sense desat */ } }
    }
  });

  function pinta(): void {
    const v = motor.vista();
    if (retrat) {
      por.classList.remove('escena');
      pimg.src = `img/${C.pnj[retrat.id].retrat}.webp`; pnm.textContent = retrat.nom; pimg.alt = R('retrat_de', { nom: retrat.nom });
      return;
    }
    por.classList.add('escena');
    pimg.alt = '';
    if (escena === 'escriptori') { pimg.src = imatgeSala(v?.sala ?? C.capitol.sala_inicial); pnm.textContent = R('compones'); }
    else if (escena) { pimg.src = imatgeSala(escena); pnm.textContent = v?.nomSala ?? ''; }
    else { pimg.src = imatgeSala(C.capitol.sala_inicial); pnm.textContent = v && v.estat.nom ? v.nomSala : R('ciutat'); }
  }

  function escriu(ll: Linia[]): void {
    for (const l of ll) {
      const d = document.createElement('div');
      d.className = l.classe;
      d.innerHTML = html(l.f);
      out.appendChild(d);
    }
    while (out.children.length > 400) out.removeChild(out.firstChild!);
    out.scrollTop = out.scrollHeight;
    actualitza();
  }

  const pct = (a: number, b: number) => Math.max(0, Math.min(100, b ? (a / b) * 100 : 100)).toFixed(0) + '%';
  const posicio = (p: [number, number]) => `left:${(p[0] / MIDA_MAPA[0]) * 100}%;top:${(p[1] / MIDA_MAPA[1]) * 100}%`;
  /** Sala que es marca al mapa (els interiors es marquen a la sala de fora). */
  const alMapa = (v: Vista, id: string) => v.sales.find((s) => s.id === id)?.interior_de ?? id;

  function actualitza(): void {
    const v = motor.vista();
    pinta();
    if (!v) return;
    const S = v.estat;
    if (!S.nom || v.mode === 'crea') { $('who').textContent = R('crea_personatge'); return; }
    $('who').innerHTML =
      `<div class="row"><b>${escapa(S.nom)}</b><span>${escapa(R('nivell', { nivell: v.nivellRoma }))}</span></div><div class="q"><i>${escapa(v.titol)}</i></div>` +
      `<div class="row" style="margin-top:8px"><span>${escapa(R('saber'))}</span><span>${S.saber} / ${v.seguent}</span></div><div class="meter xp"><i style="width:${pct(S.saber - v.anterior, v.seguent - v.anterior)}"></i></div>` +
      `<div class="row"><span>${escapa(R('anim'))}</span><span>${S.anim} / ${v.maxAnim}</span></div><div class="meter"><i style="width:${pct(S.anim, v.maxAnim)}"></i></div>` +
      Object.entries(v.estadistiques).map(([k, nom]) => `<div class="st"><span>${escapa(nom)}</span><div class="meter"><i style="width:${(S.estad[k] ?? 0) * 10}%"></i></div><b>${romana(S.estad[k] ?? 0)}</b></div>`).join('') +
      `<div class="row" style="margin-top:10px"><span>${escapa(R('diners_paper', { diners: S.diners, paper: S.paper }))}</span><span>${escapa(R('paraules', { n: Object.keys(S.paraules).length }))}</span></div>` +
      (S.puntsTalent || S.puntsEstad ? `<div class="q" style="margin-top:6px;color:var(--verm)">${escapa(R('punts', { talent: S.puntsTalent, estadistica: S.puntsEstad }))}</div>` : '') +
      (v.missio ? `<div class="qq">${escapa(v.missio)}</div>` : '');
    const p = C.sales[alMapa(v, v.sala)]?.mapa;
    if (p) $('dot').setAttribute('style', posicio(p));
    if (!dlg.hidden) dibuixaMapa();
    $('place').textContent = v.nomSala;
    $('time').textContent = `${v.hora} · ${v.data}`;
    $('pad').innerHTML = v.sortides.map((e) => `<button type="button" data-c="${escapa(e.dir)}" title="${escapa(e.nomSala)}">${escapa(e.nomDir)}</button>`).join('');
    inp.placeholder = R(v.mode === 'escriu' ? 'placeholder_escriu' : v.mode === 'copia' ? 'placeholder_copia' : 'placeholder_ordre');
  }

  /* ---------- mapa gran ---------- */

  function dibuixaMapa(): void {
    const v = motor.vista();
    if (!v) return;
    const aqui = alMapa(v, v.sala);
    const llocs = v.sales.filter((s) => !s.interior_de);
    $('pins').innerHTML = llocs.map((s) => {
      if (!s.mapa) return '';
      const ordre = R('ordre_anar', { lloc: s.nom.toLowerCase() });
      return `<button type="button" class="pin${s.destacada ? '' : ' minor'}${s.id === aqui ? ' here' : ''}" style="${posicio(s.mapa)}" data-c="${escapa(ordre)}" aria-label="${escapa(s.nom)}" title="${escapa(s.nom)}"><span>${escapa(s.nom)}</span></button>`;
    }).join('');
    $('legend').innerHTML = llocs.map((s) =>
      `<button type="button" class="${s.id === aqui ? 'here' : s.vista ? '' : 'unseen'}" data-c="${escapa(R('ordre_anar', { lloc: s.nom.toLowerCase() }))}">${escapa(s.nom)}</button>`).join('');
  }
  function obreMapa(): void { dibuixaMapa(); dlg.hidden = false; $('mapclose').focus(); }
  function tancaMapa(): void { dlg.hidden = true; inp.focus(); }
  $('mapclose').addEventListener('click', tancaMapa);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) tancaMapa(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dlg.hidden) tancaMapa(); });

  /* ---------- ordres ---------- */

  const historial: string[] = [];
  let hi = 0;
  function executa(c: string): void {
    if (c) { historial.push(c); hi = historial.length; }
    escriu(motor.ordre(c));
    if (dlg.hidden) inp.focus();
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); const c = inp.value; inp.value = ''; executa(c); });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hi > 0) { hi--; inp.value = historial[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(historial.length, hi + 1); inp.value = historial[hi] ?? ''; e.preventDefault(); }
  });
  // Enllaços i botons amb data-c: executen l'ordre. Amb «...», la deixen al camp per completar-la.
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-c]');
    if (!t) return;
    const c = t.dataset.c!;
    if (!dlg.hidden && dlg.contains(t)) dlg.hidden = true;
    if (c.includes('...')) { inp.value = c.replace('...', ''); inp.focus(); return; }
    executa(c);
  });

  escriu(motor.inicia());
  inp.focus();
}
