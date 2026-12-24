/* Interfície del còdex: foli de la partida amb barra (mode, tema, partida), notes al marge (escena o retrat,
   mapa, fitxa, lloc) i mapa gran. Tot el text ve de contingut/: els textos del foli els escriu el motor,
   els rètols són a comu/interficie.yaml.
   Mode assistit (D08): després de cada resposta, el foli acaba amb les accions possibles com a botons;
   en clicar-ne una, l'ordre equivalent apareix escrita al foli. Escriure ho fa sempre el jugador (D09). */
import './estil.css';
import { carregaContingut, type Contingut, type ErrorContingut, type FitxersContingut } from '../contingut/carrega.ts';
import type { Expressio } from '../contingut/esquemes.ts';
import { validaReferencies } from '../contingut/validar.ts';
import { analitzaVers, encaixa } from '../metrica/metrica.ts';
import { GRUPS_ACCIO, Motor, romana, type ArbreTalents, type Vista } from '../motor/motor.ts';
import { el, type Linia } from '../motor/sortida.ts';
import { clicable, llocsMapa, ordreAnar, ordresPartida } from './accions-fixes.ts';
import type { ClauInterficie } from './claus.ts';
import { creaEscriptori } from './escriptori.ts';
import { escapa, html } from './html.ts';

const CLAU_DESAT = 'ciutat-de-paraules/partida-v1';
const CLAU_MODE = 'ciutat-de-paraules/mode';
const CLAU_TEMA = 'ciutat-de-paraules/tema';
const MIDA_MAPA = [1344, 756] as const;

type ModeJoc = 'assistit' | 'ordres';
type Tema = 'light' | 'dark' | 'auto';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const foli = $('foli'), out = $('out'), accionsFoli = $('accions'), definicio = $('definicio'), inp = $<HTMLInputElement>('cmd'), form = $<HTMLFormElement>('f');
const pimg = $<HTMLImageElement>('pimg'), quadre = $('quadre'), pnm = $('pnm'), pcap = $('pcap'), por = $('por'), dlg = $('mapdlg'), taldlg = $('taldlg');

const llegeix = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const escriuLocal = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sense desat */ } };

/* ---------- tema (abans de pintar res) ---------- */

let tema: Tema = (['light', 'dark', 'auto'] as const).find((t) => t === llegeix(CLAU_TEMA)) ?? 'auto';
function aplicaTema(): void {
  if (tema === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = tema;
  for (const b of document.querySelectorAll<HTMLElement>('[data-tema]')) b.setAttribute('aria-pressed', String(b.dataset.tema === tema));
}
aplicaTema();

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

/** Caplletra d'un nom per a la miniatura: la inicial del nom propi («En Tomeu» → T, «N'Aina» → A). */
function caplletra(nom: string): string {
  const inicials = [...nom.matchAll(/(?:^|[\s'’])(\p{Lu})/gu)].map((m) => m[1]);
  return inicials[1] ?? inicials[0] ?? nom.charAt(0).toUpperCase();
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
  const boto = (c: string, text = c) => `<button type="button" data-c="${escapa(c)}">${escapa(text)}</button>`;
  $('quick').innerHTML = C.ordres.quick.map((c) => boto(c)).join('');
  $('menu-partida').innerHTML = ordresPartida(C).map((c) => boto(c)).join('');
  aplicaTema();

  // Imatges: escena de la sala o retall del mapa; retrat del personatge (imatge o miniatura amb caplletra).
  const imatgeSala = (id: string) => {
    const S = C.sales[id], nom = (motor.vista()?.nit && S?.escena_nit) || S?.escena;
    return `img/${nom ?? `retall-${id}`}.webp`;
  };
  let escena: string | null = null, retrat: { id: string; nom: string; cara?: Expressio } | null = null;

  const motor = new Motor(C, {
    escena: (id) => { escena = id; pinta(); },
    retrat: (id, nom, cara) => { retrat = id && C.pnj[id] ? { id, nom: nom ?? C.pnj[id].nom, cara } : null; pinta(); },
    obreMapa: () => obreMapa(),
    // L'arbre s'obre sol només en mode assistit; en mode d'ordres, «talents» només escriu al foli.
    obreTalents: () => { if (mode === 'assistit') obreArbre(); },
    exporta: baixa,
    magatzem: {
      llegeix: () => llegeix(CLAU_DESAT),
      escriu: (d) => escriuLocal(CLAU_DESAT, d),
      esborra: () => { try { localStorage.removeItem(CLAU_DESAT); } catch { /* sense desat */ } }
    }
  });

  /** Desa un fitxer de text a l'ordinador del jugador (ordre «exporta»). No surt del navegador. */
  function baixa(nom: string, text: string): void {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    a.download = nom.replace(/[\\/:*?"<>|]/g, '-');
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function posaImatge(src: string): void {
    pimg.hidden = false;
    if (pimg.getAttribute('src') !== src) pimg.src = src;
  }

  /** Gent de cos sencer dins l'escena, si és a la sala. Clicar-la escriu «parla amb…» (D08). */
  function pintaFigures(id: string | null, v: Vista | null): void {
    quadre.querySelectorAll('.figura').forEach((f) => f.remove());
    por.classList.toggle('amb-gent', !!id && !!C.sales[id]?.figures);
    if (!id || !v || v.sala !== id) return;
    const ac = motor.accions();
    for (const [pnj, F] of Object.entries(C.sales[id]?.figures ?? {})) {
      if (!v.presents.includes(pnj)) continue;
      const P = C.pnj[pnj], ordre = ac.find((a) => a.grup === 'parla' && a.etiqueta === P.nom)?.ordre;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'figura'; b.title = P.nom; b.setAttribute('aria-label', P.nom);
      if (ordre) b.dataset.c = ordre; else b.disabled = true;
      b.style.cssText = `left:${F.x}%;top:${F.y - F.alt}%;height:${F.alt}%`;
      const img = document.createElement('img');
      img.src = `img/${P.retrat}.webp`; img.alt = '';
      b.appendChild(img); quadre.appendChild(b);
    }
  }

  function pinta(): void {
    const v = motor.vista();
    por.classList.remove('miniatura', 'cos');
    pintaFigures(retrat ? null : escena, v);
    pcap.textContent = '';
    if (retrat) {
      por.classList.remove('escena');
      pnm.textContent = retrat.nom;
      const P = C.pnj[retrat.id], img = (retrat.cara && P.expressions?.[retrat.cara]) || P.retrat;
      por.classList.toggle('cos', !!P.cos_sencer);
      if (img) { posaImatge(`img/${img}.webp`); pimg.alt = R('retrat_de', { nom: retrat.nom }); }
      else {
        // Sense retrat encara: miniatura amb la caplletra (els noms els posa l'HTML, D11).
        pimg.hidden = true; pimg.alt = '';
        por.classList.add('miniatura');
        pcap.textContent = caplletra(retrat.nom);
      }
      por.setAttribute('aria-label', R('retrat_de', { nom: retrat.nom }));
      return;
    }
    por.removeAttribute('aria-label');
    por.classList.add('escena');
    pimg.alt = '';
    if (escena === 'escriptori') { posaImatge(imatgeSala(v?.sala ?? C.capitol.sala_inicial)); pnm.textContent = R('compones'); }
    else if (escena) { posaImatge(imatgeSala(escena)); pnm.textContent = v?.nomSala ?? ''; }
    else { posaImatge(imatgeSala(C.capitol.sala_inicial)); pnm.textContent = v && v.estat.nom ? v.nomSala : R('ciutat'); }
  }

  /* ---------- mode de joc ---------- */

  let mode: ModeJoc = llegeix(CLAU_MODE) === 'ordres' ? 'ordres' : 'assistit';
  /** Ordre preparada per un botó «prepara» que el jugador ha de completar (p. ex. «respon …»). */
  let preparada: string | null = null;

  function aplicaMode(): void {
    document.body.classList.toggle('mode-ordres', mode === 'ordres');
    for (const b of document.querySelectorAll<HTMLElement>('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    mostraEscriptori();
    pintaAccions();
    habilita();
  }
  for (const b of document.querySelectorAll<HTMLElement>('[data-mode]')) b.addEventListener('click', () => {
    mode = b.dataset.mode === 'ordres' ? 'ordres' : 'assistit';
    escriuLocal(CLAU_MODE, mode);
    aplicaMode();
  });
  for (const b of document.querySelectorAll<HTMLElement>('[data-tema]')) b.addEventListener('click', () => {
    tema = (b.dataset.tema as Tema) ?? 'auto';
    escriuLocal(CLAU_TEMA, tema);
    aplicaTema();
  });

  /* ---------- escriptori (F4.2) ---------- */

  const escriptori = creaEscriptori({ motor, C, R, executa: (c) => executa(c, true) });
  const terme = document.querySelector<HTMLElement>('.term')!;
  /** El jugador compon, però ara mira el foli (la conversa, l'exemple del mestre). */
  let miraFoli = false;
  const alEscriptori = () => mode === 'assistit' && motor.vista()?.mode === 'escriu';
  function mostraEscriptori(): void {
    const compon = alEscriptori();
    if (!compon) miraFoli = false;
    $('escriptori').hidden = !compon || miraFoli;
    terme.classList.toggle('escrivint', compon && !miraFoli);
    terme.classList.toggle('mirant', compon && miraFoli);
    if (compon && !miraFoli) escriptori.obre();
  }
  function canviaVista(foliALaVista: boolean): void {
    miraFoli = foliALaVista;
    mostraEscriptori(); pintaAccions();
    if (miraFoli) { foli.scrollTop = foli.scrollHeight; accionsFoli.querySelector('button')?.focus({ preventScroll: true }); }
    else escriptori.enfoca();
  }
  $('esc-foli').addEventListener('click', () => canviaVista(true));

  /** Cal que el jugador escrigui: nom, composició, còpia o una ordre preparada. */
  function calEscriure(v: Vista | null): boolean {
    if (!v) return false;
    const M = v.estat.mode;
    return !!preparada || (M?.t === 'crea' && M.pas === 0) || M?.t === 'escriu' || M?.t === 'copia';
  }

  /** Bloc d'accions al final del foli (només en mode assistit). Substitueix l'anterior. */
  function pintaAccions(): void {
    accionsFoli.replaceChildren();
    if (mode !== 'assistit') return;
    if (alEscriptori()) {
      // Mentre es compon, els botons són a l'escriptori; al foli només hi ha el de tornar-hi.
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = R('escriptori_torna');
      b.addEventListener('click', () => canviaVista(false));
      const d = document.createElement('div');
      d.id = 'accions-viu'; d.className = 'accions';
      d.appendChild(b); accionsFoli.appendChild(d);
      return;
    }
    const v = motor.vista();
    const ac = motor.accions();
    const escriure = calEscriure(v);
    if (!ac.length && !escriure) return;
    const d = document.createElement('div');
    d.id = 'accions-viu';
    d.className = 'accions';
    d.setAttribute('role', 'group');
    d.setAttribute('aria-label', R('accions'));
    let h = '';
    if (escriure) h += `<p class="hint escriu-tu">${escapa(R('escriu_tu'))}</p>`;
    for (const g of GRUPS_ACCIO) {
      const del = ac.filter((a) => a.grup === g);
      if (!del.length) continue;
      h += `<div class="grup"><p class="rub">${escapa(R(`grup_${g}` as ClauInterficie))}</p><div class="botons">` +
        del.map((a) => `<button type="button" ${a.prepara ? 'data-p' : 'data-c'}="${escapa(a.ordre)}">${escapa(a.etiqueta)}</button>`).join('') +
        '</div></div>';
    }
    d.innerHTML = h;
    accionsFoli.appendChild(d);
  }

  /** Mentre es compon, es copia o es tria personatge, desactiva els clics que el motor llegiria com a text. */
  function habilita(): void {
    const v = motor.vista(), ac = motor.accions();
    for (const b of document.querySelectorAll<HTMLElement>('.term [data-c], .side [data-c]')) {
      const actiu = clicable(b.dataset.c!, v, ac);
      if (b instanceof HTMLButtonElement) b.disabled = !actiu;
      else { b.setAttribute('aria-disabled', String(!actiu)); b.tabIndex = actiu ? 0 : -1; }
    }
  }

  /* ---------- foli ---------- */

  /** Primera línia de la darrera resposta: el foli s'hi desplaça perquè es llegeixi des del començament (E15). */
  let darrera: HTMLElement | null = null;
  function escriu(ll: Linia[]): void {
    darrera = null;
    definicio.replaceChildren();
    for (const l of ll) {
      const d = document.createElement('div');
      d.className = l.classe;
      d.innerHTML = html(l.f);
      out.appendChild(d);
      darrera ??= d;
    }
    while (out.children.length > 400) out.removeChild(out.firstChild!);
    actualitza();
    mostraEscriptori();
    pintaAccions();
    habilita();
    // Si la resposta i les accions hi caben, el navegador s'atura al final i es veu tot.
    foli.scrollTop = darrera ? darrera.offsetTop - 8 : foli.scrollHeight;
  }

  /** Focus després d'un clic: la primera acció si es veu sencera; si no, el començament de la resposta, perquè
      l'espai o les fletxes desplacin el foli i no premin un botó que el jugador encara no ha vist. */
  function enfocaResposta(): void {
    const b = accionsFoli.querySelector<HTMLElement>('button');
    const desti = darrera ? darrera.offsetTop - 8 : foli.scrollHeight;
    if (b && b.offsetTop + b.offsetHeight <= desti + foli.clientHeight) { b.focus({ preventScroll: true }); return; }
    if (darrera) { darrera.tabIndex = -1; darrera.focus({ preventScroll: true }); }
  }

  /** Comptador de síl·labes en directe mentre s'escriu un vers (F3). Guia, però no escriu res (D09). */
  let anunciat = '';
  function comptador(): void {
    const E = motor.vista()?.escriptura, caixa = $('comptador');
    if (!E || E.tipus !== 'vers') { caixa.hidden = true; anunciat = ''; return; }
    caixa.hidden = false;
    const txt = inp.value.trim(), a = txt ? analitzaVers(txt) : null;
    const ok = !!a && encaixa(a, E.objectiu);
    const n = !a || !a.max
      ? R('comptador_buit', { vers: E.vers, de: E.de, objectiu: E.objectiu })
      : R('comptador', { vers: E.vers, de: E.de, sillabes: ok ? E.objectiu : a.metric, objectiu: E.objectiu });
    caixa.classList.toggle('ok', ok);
    caixa.classList.toggle('ko', !!a?.max && !ok);
    // Només s'anuncia quan canvia el recompte, no a cada tecla.
    if (n !== anunciat) { $('comptador-n').textContent = n; anunciat = n; }
    $('comptador-esc').textContent = a?.max ? a.escansio.text : '';
  }

  const pct = (a: number, b: number) => Math.max(0, Math.min(100, b ? (a / b) * 100 : 100)).toFixed(0) + '%';
  const posicio = (p: [number, number]) => `left:${(p[0] / MIDA_MAPA[0]) * 100}%;top:${(p[1] / MIDA_MAPA[1]) * 100}%`;
  /** Sala que es marca al mapa (els interiors es marquen a la sala de fora). */
  const alMapa = (v: Vista, id: string) => v.sales.find((s) => s.id === id)?.interior_de ?? id;

  function actualitza(): void {
    const v = motor.vista();
    pinta();
    comptador();
    if (!v) return;
    const S = v.estat;
    inp.placeholder = R(preparada ? 'placeholder_resposta' : S.mode?.t === 'crea' && S.mode.pas === 0 ? 'placeholder_nom'
      : v.mode === 'escriu' ? 'placeholder_escriu' : v.mode === 'copia' ? 'placeholder_copia' : 'placeholder_ordre');
    if (!S.nom || v.mode === 'crea') { $('who').textContent = R('crea_personatge'); return; }
    const objectes = S.inventari.map((i) => C.objectes[i]?.nom ?? i);
    const millores = motor.accions().filter((a) => a.ordre.startsWith(C.ordres.verbs.millorar[0] + ' '));
    $('who').innerHTML =
      `<div class="row"><b>${escapa(S.nom)}</b><span>${escapa(R('nivell', { nivell: v.nivellRoma }))}</span></div><div class="q"><i>${escapa(v.titol)}</i></div>` +
      `<div class="row" style="margin-top:8px"><span>${escapa(R('saber'))}</span><span>${S.saber} / ${v.seguent}</span></div><div class="meter xp"><i style="width:${pct(S.saber - v.anterior, v.seguent - v.anterior)}"></i></div>` +
      `<div class="row"><span>${escapa(R('anim'))}</span><span>${S.anim} / ${v.maxAnim}</span></div><div class="meter"><i style="width:${pct(S.anim, v.maxAnim)}"></i></div>` +
      Object.entries(v.estadistiques).map(([k, nom]) => `<div class="st"><span>${escapa(nom)}</span><div class="meter"><i style="width:${(S.estad[k] ?? 0) * 10}%"></i></div><b>${romana(S.estad[k] ?? 0)}</b></div>`).join('') +
      `<div class="row" style="margin-top:10px"><span>${escapa(R('diners_paper', { diners: S.diners, paper: S.paper }))}</span><span>${escapa(R('paraules', { n: Object.keys(S.paraules).length }))}</span></div>` +
      `<div class="q duus">${escapa(objectes.length ? R('duus', { objectes: objectes.join(', ') }) : R('duus_res'))}</div>` +
      (S.puntsTalent || S.puntsEstad ? `<div class="q" style="margin-top:6px;color:var(--verm)">${escapa(R('punts', { talent: S.puntsTalent, estadistica: S.puntsEstad }))}</div>` : '') +
      (S.puntsTalent || millores.length ? `<div class="pad">${S.puntsTalent ? boto(C.ordres.verbs.talents[0]) : ''}${millores.map((a) => boto(a.ordre, a.etiqueta)).join('')}</div>` : '') +
      (v.missio ? `<div class="qq">${escapa(v.missio)}</div>` : '');
    const p = C.sales[alMapa(v, v.sala)]?.mapa;
    if (p) $('dot').setAttribute('style', posicio(p));
    if (!dlg.hidden) dibuixaMapa();
    if (!taldlg.hidden) dibuixaArbre();
    $('place').textContent = v.nomSala;
    $('time').textContent = `${v.hora} · ${v.data}`;
    $('pad').innerHTML = v.sortides.map((e) => `<button type="button" data-c="${escapa(e.nomDir)}" title="${escapa(e.nomSala)}">${escapa(e.nomDir)}</button>`).join('');
  }

  /* ---------- mapa gran ---------- */

  function dibuixaMapa(): void {
    const v = motor.vista();
    if (!v) return;
    const aqui = alMapa(v, v.sala);
    const llocs = llocsMapa(v);
    $('pins').innerHTML = llocs.map((s) => {
      if (!s.mapa) return '';
      return `<button type="button" class="pin${s.destacada ? '' : ' minor'}${s.id === aqui ? ' here' : ''}" style="${posicio(s.mapa)}" data-c="${escapa(ordreAnar(C, s.nom))}" aria-label="${escapa(s.nom)}" title="${escapa(s.nom)}"${s.id === aqui ? ' aria-current="location"' : ''}><span>${escapa(s.nom)}</span></button>`;
    }).join('');
    $('legend').innerHTML = llocs.map((s) =>
      `<button type="button" class="${s.id === aqui ? 'here' : s.vista ? '' : 'unseen'}" data-c="${escapa(ordreAnar(C, s.nom))}"${s.id === aqui ? ' aria-current="location"' : ''}>${escapa(s.nom)}</button>`).join('');
  }
  let focusAbans: HTMLElement | null = null;
  function obreMapa(): void {
    focusAbans = document.activeElement as HTMLElement | null;
    dibuixaMapa(); dlg.hidden = false; $('mapclose').focus();
  }
  function tancaMapa(): void { dlg.hidden = true; (focusAbans && document.contains(focusAbans) ? focusAbans : inp).focus(); }
  $('mapclose').addEventListener('click', tancaMapa);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) tancaMapa(); });

  /* ---------- arbre de talents (F3b) ---------- */

  /** Branca que es veu a pantalla estreta (una cada vegada) i talent del qual es mostra la fitxa. */
  let brancaVista: string | null = null, talentVist: string | null = null;
  function dibuixaArbre(): void {
    const A: ArbreTalents | null = motor.arbreTalents();
    if (!A) return;
    brancaVista ??= A.branques.find((b) => b.oberta)?.id ?? A.branques[0].id;
    $('talpunts').textContent = R('talents_punts', { punts: A.punts });
    $('talpest').innerHTML = A.branques.map((b) =>
      `<button type="button" data-branca="${escapa(b.id)}" aria-pressed="${b.id === brancaVista}">${escapa(b.titol)}</button>`).join('');
    const estat = { apres: R('talent_estat_apres'), disponible: R('talent_estat_disponible'), bloquejat: R('talent_estat_bloquejat') };
    $('arbre').innerHTML = A.branques.map((b) =>
      `<section class="pagina${b.oberta ? '' : ' tancada'}${b.id === brancaVista ? ' activa' : ''}" aria-label="${escapa(b.titol)}"><h3>${escapa(b.titol)}</h3>` +
      (b.oberta ? '' : `<p class="avis">${escapa(b.tancada)}</p>`) +
      '<div class="camins">' + b.camins.map((c) =>
        `<div class="cami"><p class="nomcami">${escapa(c.nom)}</p><ol class="rangs">` + c.talents.map((t) =>
          `<li><button type="button" class="node ${t.estat}" data-talent="${escapa(t.id)}" aria-pressed="${t.id === talentVist}"` +
          ` aria-label="${escapa(R('talent_aria', { cami: c.nom, rang: t.rang, nom: t.nom, estat: estat[t.estat] }))}">` +
          `<span class="r">${escapa(t.rang)}</span><span class="n">${escapa(t.nom)}</span></button></li>`).join('') +
        '</ol></div>').join('') + '</div></section>').join('');
    const T = talentVist ? A.branques.flatMap((b) => b.camins.flatMap((c) => c.talents)).find((t) => t.id === talentVist) : undefined;
    $('glossa').innerHTML = T ? html(T.fitxa) + (T.estat === 'disponible'
      ? `<button type="button" class="aprendre" data-c="${escapa(`${A.ordreAprendre} ${T.id}`)}">${escapa(R('talents_aprendre'))}</button>` : '') : '';
  }
  function obreArbre(): void {
    if (!taldlg.hidden) { dibuixaArbre(); return; }
    focusAbans = document.activeElement as HTMLElement | null;
    talentVist = null;
    dibuixaArbre(); taldlg.hidden = false; $('talclose').focus();
  }
  function tancaArbre(): void { taldlg.hidden = true; (focusAbans && document.contains(focusAbans) ? focusAbans : inp).focus(); }
  $('talclose').addEventListener('click', tancaArbre);
  taldlg.addEventListener('click', (e) => {
    if (e.target === taldlg) { tancaArbre(); return; }
    const t = e.target as HTMLElement;
    const node = t.closest<HTMLElement>('[data-talent]'), pest = t.closest<HTMLElement>('[data-branca]');
    if (node) { talentVist = node.dataset.talent!; dibuixaArbre(); taldlg.querySelector<HTMLElement>(`[data-talent="${talentVist}"]`)?.focus(); }
    else if (pest) { brancaVista = pest.dataset.branca!; talentVist = null; dibuixaArbre(); taldlg.querySelector<HTMLElement>(`[data-branca="${brancaVista}"]`)?.focus(); }
  });

  /** Diàleg obert ara mateix (mapa o arbre), si n'hi ha. */
  const dialegObert = (): HTMLElement | null => (!dlg.hidden ? dlg : !taldlg.hidden ? taldlg : null);
  document.addEventListener('keydown', (e) => {
    const D = dialegObert();
    if (!D) return;
    if (e.key === 'Escape') { if (D === dlg) tancaMapa(); else tancaArbre(); return; }
    if (e.key !== 'Tab') return;
    // El focus no surt del diàleg mentre és obert.
    const f = [...D.querySelectorAll<HTMLElement>('button')].filter((b) => b.offsetParent !== null);
    if (!f.length) return;
    const [primer, darrer] = [f[0], f[f.length - 1]];
    if (e.shiftKey && document.activeElement === primer) { darrer.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === darrer) { primer.focus(); e.preventDefault(); }
  });

  /* ---------- ordres ---------- */

  const historial: string[] = [];
  let hi = 0;
  /** Executa una ordre. Si ve d'un clic i el motor no l'ha escrita al foli, l'escriu la interfície (D08). */
  function executa(c: string, clic = false): void {
    if (c && !clic) { historial.push(c); hi = historial.length; }
    let ll = motor.ordre(c);
    if (clic && c && ll[0]?.classe !== 'echo') ll = [{ classe: 'echo', f: [el('span', 'you', motor.textPla('eco', { ordre: c }))] }, ...ll];
    escriu(ll);
    if (!taldlg.hidden) {
      // Des de l'arbre, «aprèn» deixa el diàleg obert: el focus torna al talent (o al botó de tancar).
      (taldlg.querySelector<HTMLElement>(`[data-talent="${talentVist}"]`) ?? $('talclose')).focus();
      return;
    }
    if (!dlg.hidden) return;
    if (alEscriptori()) {
      // En pantalla estreta, l'escriptori ha de quedar a la vista sencer.
      if (terme.getBoundingClientRect().top < 0 || matchMedia('(max-width:900px)').matches) terme.scrollIntoView({ block: 'start' });
      escriptori.enfoca();
      return;
    }
    if (!clic || calEscriure(motor.vista())) inp.focus();
    else enfocaResposta();
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const c = inp.value; inp.value = '';
    preparada = null;
    executa(c);
  });
  inp.addEventListener('input', () => {
    if (preparada && !inp.value.startsWith(preparada)) { preparada = null; actualitza(); }
    comptador();
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hi > 0) { hi--; inp.value = historial[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(historial.length, hi + 1); inp.value = historial[hi] ?? ''; e.preventDefault(); }
  });
  /** Definició d'una paraula del foli, sota el foli: el «title» només surt amb el ratolí. */
  function mostraDefinicio(t: HTMLElement): void {
    const nom = document.createElement('b');
    nom.textContent = t.textContent;
    definicio.replaceChildren(nom, ` ${t.title}`);
  }
  // Els enllaços i les paraules (foli i fitxa de talent) es premen també amb Retorn o espai.
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if ((e.key === 'Enter' || e.key === ' ') && t.matches('span[role=button]')) { e.preventDefault(); t.click(); }
  });
  // Botons i enllaços amb data-c executen l'ordre; amb data-p (o «...») la deixen al camp perquè el jugador la completi.
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-c],[data-p],[data-def]');
    if (!t || t.getAttribute('aria-disabled') === 'true') return;
    if (t.dataset.def !== undefined) { mostraDefinicio(t); return; }
    if (t.dataset.p !== undefined) {
      preparada = t.dataset.p + ' ';
      inp.value = preparada; actualitza(); pintaAccions(); inp.focus();
      return;
    }
    const c = t.dataset.c!;
    if (!dlg.hidden && dlg.contains(t)) dlg.hidden = true;
    const menu = $<HTMLDetailsElement>('menu');
    if (menu.contains(t)) menu.open = false;
    if (c.includes('...')) { inp.value = c.replace('...', ''); inp.focus(); return; }
    preparada = null;
    executa(c, true);
  });

  aplicaMode();
  escriu(motor.inicia());
  if (alEscriptori()) escriptori.enfoca(); else inp.focus();
}
