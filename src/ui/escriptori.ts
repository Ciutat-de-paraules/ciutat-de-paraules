/* Escriptori (F4.2): editor de diverses línies del mode assistit. El jugador escriu els versos en l'ordre que vol;
   al marge hi té les síl·labes i la rima, i al costat, la glossa del mestre i el quadern de rimes.
   No escriu mai res per ell (D09): les rimes són paraules que ja té, i no s'hi posen soles en clicar-les.
   Tot el que s'hi fa té una ordre equivalent (corregeix, relleg, rimes, lliura, esborra, cancel·la; D08). */
import type { Contingut } from '../contingut/carrega.ts';
import type { Escriptori, Motor, VersEscriptori } from '../motor/motor.ts';
import type { ClauInterficie } from './claus.ts';
import { escapa, html } from './html.ts';

type Retol = (clau: ClauInterficie, vars?: Record<string, string | number>) => string;
interface Entorn { motor: Motor; C: Contingut; R: Retol; executa(ordre: string): void }

/** Temps sense teclejar abans de dir res del vers: ni a mig escriure ni a cada tecla per al lector de pantalla. */
const PAUSA = 600;

export function creaEscriptori({ motor, C, R, executa }: Entorn) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const caixa = $('escriptori'), versos = $('esc-versos'), prosa = $<HTMLTextAreaElement>('esc-prosa'), criteris = $('esc-criteris');
  const glossa = $('esc-glossa'), cerca = $<HTMLInputElement>('esc-cerca'), rimes = $('esc-rimes');
  const lliura = $<HTMLButtonElement>('esc-lliura'), esborra = $<HTMLButtonElement>('esc-esborra'), deixa = $<HTMLButtonElement>('esc-deixa');
  const camps = () => [...versos.querySelectorAll<HTMLInputElement>('input')];
  let actiu = 0, rellotge = 0, segur = false;

  /* ---------- pintar ---------- */

  /** Refà l'editor amb el que hi ha al motor. Només en obrir-lo o després d'una ordre: mai mentre s'escriu. */
  function obre(): void {
    const E = motor.escriptori();
    if (!E) return;
    $('esc-titol').innerHTML = html(E.titol);
    $('esc-norma').innerHTML = html(E.norma);
    const M = motor.estat()!.mode as { pendent?: string }, linies = [...E.linies];
    // Qui ve del mode d'ordres amb un vers coix pendent el troba al seu lloc.
    if (M.pendent !== undefined) linies[motor.vista()!.escriptura!.vers - 1] = M.pendent;
    versos.hidden = E.tipus !== 'vers';
    prosa.hidden = criteris.hidden = E.tipus !== 'prosa';
    document.querySelector<HTMLDetailsElement>('.esc-quadern')!.open = E.tipus === 'vers';
    versos.innerHTML = E.versos.map((v) =>
      `<li class="vers"><label class="num" for="esc-v${v.n}"><span class="nomes-lector">${escapa(R('escriptori_vers', { n: v.n }))}</span><span aria-hidden="true">${v.n}</span></label>` +
      `<input id="esc-v${v.n}" type="text" maxlength="200" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="next" aria-describedby="esc-m${v.n}" value="${escapa(linies[v.n - 1] ?? '')}">` +
      `<span class="marge" id="esc-m${v.n}"></span><span class="esc" aria-hidden="true"></span></li>`).join('');
    prosa.value = E.tipus === 'prosa' ? linies.join('\n') : '';
    cerca.value = '';
    const buit = E.versos.findIndex((v) => !linies[v.n - 1]?.trim());
    actiu = buit < 0 ? 0 : buit;
    calma();
    if (M.pendent !== undefined) desa(); else marges();
    peu();
  }

  /** Passa el que hi ha escrit al motor, que el desa i en mira la mesura. */
  function desa(): void {
    motor.esborrany(versos.hidden ? prosa.value.split('\n') : camps().map((c) => c.value));
    marges();
  }

  function marges(): void {
    const E = motor.escriptori();
    if (!E) return;
    versos.querySelectorAll<HTMLElement>('li').forEach((li, i) => {
      const v = E.versos[i];
      li.classList.toggle('ok', v.ok);
      li.classList.toggle('ko', !v.buit && !v.ok);
      li.classList.toggle('actiu', i === actiu);
      const rima = v.rima === 'consonant' || v.rima === 'assonant' ? ' be' : v.rima ? ' mal' : '';
      li.querySelector('.marge')!.innerHTML = `<b class="sil">${escapa(R('escriptori_sillabes', { sillabes: v.sillabes, objectiu: v.objectiu }))}</b>` +
        (v.lletra ? ` <span class="rima${rima}"><span class="nomes-lector">${escapa(R('escriptori_rima'))} </span>${escapa(v.lletra)}</span>` : '');
      li.querySelector('.esc')!.textContent = v.escansio;
    });
    criteris.innerHTML = E.criteris.map((c) => `<li class="${c.ok ? 'ok' : ''}">${escapa(c.nom)}<span class="nomes-lector"> ${escapa(R(c.ok ? 'escriptori_hi_es' : 'escriptori_no_hi_es'))}</span></li>`).join('');
    lliura.disabled = !E.pot;
    esborra.disabled = !E.linies.some((l) => l.trim());
  }

  /** Glossa i rimes del vers on és el jugador. */
  function peu(): void {
    const E = motor.escriptori();
    if (!E) return;
    const v = E.versos[actiu];
    const h = v ? glossaVers(E, v) : '';
    if (glossa.innerHTML !== h) glossa.innerHTML = h;
    pintaRimes(E, v);
  }

  function glossaVers(E: Escriptori, v: VersEscriptori): string {
    const l: string[] = [`<p class="rub">${escapa(R('escriptori_vers', { n: v.n }))}</p>`];
    if (v.buit) l.push(`<p>${escapa(R('escriptori_buit', { objectiu: v.objectiu }))}</p>`);
    else if (v.glossa) l.push(`<p>${html(v.glossa)}</p>`);
    else l.push(`<p class="be">${escapa(R('escriptori_be', { sillabes: v.sillabes }))}</p>`);
    const altre = v.parella ? E.versos[v.parella - 1] : null;
    if (v.obligada) l.push(`<p>${escapa(R('escriptori_obligada', { rima: v.obligada }))}</p>`);
    else if (altre) {
      const clau = v.rima ? (`escriptori_rima_${v.rima}` as const) : 'escriptori_rima_falta';
      l.push(`<p class="${v.rima === 'consonant' ? 'be' : ''}">${escapa(R(clau, { n: altre.n, final: v.final, altre: altre.final }))}</p>`);
    }
    return l.join('');
  }

  /** Quadern de rimes: per al mot que es cerca, o per a la rima que demana el vers on és el jugador. */
  function pintaRimes(E: Escriptori, v: VersEscriptori | undefined): void {
    const Q = motor.quadernRimes();
    if (!Q.length) { rimes.innerHTML = `<p>${escapa(R('rimes_buit'))}</p>`; return; }
    const parella = v?.parella ? E.versos[v.parella - 1].text : '';
    const mot = cerca.value.trim() || v?.obligada || (v?.lletra ? parella.trim() || v.text : '');
    const r = mot ? motor.rimesAmb(mot) : null;
    const llista = (clau: ClauInterficie, l: string[]) => `<p><b>${escapa(R(clau))}</b> ${escapa(l.length ? l.join(', ') : R('rimes_cap'))}</p>`;
    rimes.innerHTML = r?.rima
      ? `<p class="rima-de">${escapa(R('rimes_de', { rima: r.rima }))}</p>` + llista('rimes_consonants', r.consonants) + llista('rimes_assonants', r.assonants)
      : `<ul>${Q.map((q) => `<li><b>-${escapa(q.rima)}</b> ${escapa(q.mots.join(', '))}</li>`).join('')}</ul>`;
  }

  /** El botó de tornar a començar demana una segona premuda: el que hi ha escrit es perd. */
  function calma(): void { segur = false; esborra.textContent = R('escriptori_esborra'); }

  /* ---------- escoltar ---------- */

  const espera = () => { clearTimeout(rellotge); rellotge = window.setTimeout(peu, PAUSA); };
  function vesA(i: number): void {
    const c = camps()[i];
    if (c) c.focus(); else if (i >= camps().length && !lliura.disabled) lliura.focus();
  }
  caixa.addEventListener('input', (e) => {
    calma();
    if (e.target === cerca) { peu(); return; }
    desa(); espera();
  });
  versos.addEventListener('focusin', (e) => {
    const i = camps().indexOf(e.target as HTMLInputElement);
    if (i < 0) return;
    const canvia = i !== actiu;
    actiu = i;
    versos.querySelectorAll('li').forEach((li, k) => li.classList.toggle('actiu', k === i));
    // Se'n surt la rima cercada: ara interessa la del vers nou.
    if (canvia) { cerca.value = ''; clearTimeout(rellotge); peu(); }
  });
  versos.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    const i = camps().indexOf(e.target as HTMLInputElement);
    if (i < 0) return;
    if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); vesA(i + 1); }
    else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); vesA(i - 1); }
  });
  // Enganxar uns quants versos els reparteix, un per línia, a partir d'on és el jugador.
  versos.addEventListener('paste', (e) => {
    const l = (e.clipboardData?.getData('text') ?? '').split(/\r?\n/).filter((x) => x.trim());
    const i = camps().indexOf(e.target as HTMLInputElement);
    if (i < 0 || l.length < 2) return;
    e.preventDefault();
    l.slice(0, camps().length - i).forEach((x, k) => { camps()[i + k].value = x.trim().slice(0, 200); });
    desa(); peu();
  });
  const verb = (k: string) => C.ordres.verbs[k][0];
  lliura.addEventListener('click', () => executa(verb('lliurar')));
  deixa.addEventListener('click', () => executa(motor.textPla('ordre_cancel')));
  esborra.addEventListener('click', () => {
    if (!segur) { segur = true; esborra.textContent = R('escriptori_esborra_segur'); return; }
    executa(verb('esborrar'));
  });

  return {
    obre,
    enfoca(): void { (versos.hidden ? prosa : camps()[actiu])?.focus(); }
  };
}
