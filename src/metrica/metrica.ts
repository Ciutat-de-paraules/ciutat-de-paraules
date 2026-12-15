/* Mètrica catalana: síl·labes fins a l'última tònica, amb sinalefa, sinèresi, clítics i rima.
   Dona un recompte preferit (el que faria un glosador) i un marge (totes les licències possibles).
   Calibrada amb proves/corpus-versos.yaml (fase F3). */

const VOCALS = 'aeiouàáèéíòóúïü';
const ACCENTUADES = 'àáèéíòóú';
/** Caràcters que es conserven dins la paraula per mostrar-la, però que no són lletres. */
const TRANSPARENTS = "'-";

/** Pronoms febles que poden anar darrere el verb (amb guionet o apòstrof): són àtons. */
const ENCLITICS = new Set(['me', 'te', 'se', 'ne', 'nos', 'vos', 'los', 'les', 'lo', 'la', 'li', 'ho', 'hi', 'en', 'el', 'm', 't', 's', 'n', 'l', 'ns', 'ls', 'us']);
/** Mots àtons: articles, pronoms febles, preposicions i conjuncions. */
const ATONS = new Set(['el', 'la', 'els', 'les', 'lo', 'los', 'es', 'sa', 'ses', 'so', 'sos', 'un', 'en', 'na', 'n', 'de', 'a', 'amb', 'per', 'i', 'o', 'que', 'qui', 'si', 'ni', 'em', 'et', 'ens', 'us', 'me', 'te', 'se', 'ne', 'li', 'hi', 'ho', 'mon', 'ton', 'son', 'ma', 'ta', 'mos', 'tos', 'mes', 'tes', 'com', 'quan', 'pus', 'sens']);

export type Final = 'aguda' | 'plana' | 'esdruixola';

export interface AnalisiVers {
  /** Nuclis vocàlics totals del vers. */
  total: number;
  /** Recompte preferit: síl·labes fins a l'última tònica, amb les sinalefes i sinèresis habituals. */
  metric: number;
  /** Recompte mínim si es fan totes les sinalefes i sinèresis possibles. */
  min: number;
  /** Recompte màxim (cap sinalefa ni sinèresi). */
  max: number;
  /** Terminació a partir de la vocal tònica, sense accents. */
  rhyme: string;
  /** Vocals de la terminació (rima assonant). */
  ass: string;
  /** Darrera paraula amb vocal. */
  last: string;
  /** Final del vers segons on cau l'accent de la darrera paraula. */
  final: Final | '';
  /** Escansió preferida, síl·laba a síl·laba: les que no compten (després de la tònica) van a part. */
  escansio: Escansio;
}

export interface Escansio {
  /** Síl·labes que compten, en ordre. Una sinalefa uneix dues paraules amb «‿». */
  compten: string[];
  /** Síl·labes després de l'última tònica, que no compten. */
  sobren: string[];
  /** Llocs on s'ha fet sinalefa (p. ex. «ca‿i»). */
  sinalefes: string[];
  /** Llocs on es podria fer una sinalefa o una sinèresi que l'escansió preferida no fa. */
  possibles: string[];
  /** Text llegible: «In·fant que véns de Ciu·tat», amb les síl·labes que no compten entre parèntesis. */
  text: string;
}

function esVocal(c: string | undefined): boolean {
  return !!c && VOCALS.indexOf(c) >= 0;
}

/** Paraula en minúscules, sense puntuació ni apòstrofs. */
export function neteja(w: string): string {
  return w.toLowerCase().replace(/[·•'’‘-]/g, '').replace(/[^a-zàáèéíòóúïüç]/g, '');
}

/** Com neteja, però conserva apòstrofs i guionets (per mostrar la paraula i trobar-hi els clítics). */
function netejaVisible(w: string): string {
  return w.toLowerCase().replace(/[\u2018\u2019\u00b4\u0060]/g, "'").replace(/[•]/g, '·').replace(/[^a-zàáèéíòóúïüç'·-]/g, '')
    .replace(/^['-]+|['-]+$/g, '');
}

/** Posició de la lletra anterior a i, saltant apòstrofs, punts volats i guionets (-1 si no n'hi ha). */
function anterior(w: string, i: number): number {
  let k = i - 1;
  while (k >= 0 && (TRANSPARENTS.indexOf(w[k]) >= 0 || w[k] === '·')) k--;
  return k;
}

/** Posicions dels nuclis vocàlics d'una paraula (pot dur apòstrofs, punts volats i guionets). */
export function nuclis(w: string): number[] {
  const n: number[] = [];
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    if (!esVocal(c)) continue;
    const ip = anterior(w, i), p = ip >= 0 ? w[ip] : undefined, nx = w[i + 1];
    if ((c === 'u' || c === 'ü') && (p === 'q' || p === 'g') && esVocal(nx)) continue; // qu, gu, gü
    if (c === 'i' || c === 'u') {
      const ipp = ip >= 0 ? anterior(w, ip) : -1;
      const pq = (p === 'u' || p === 'ü') && ipp >= 0 && (w[ipp] === 'q' || w[ipp] === 'g');
      // Diftong decreixent (veig, cau) o i/u consonàntica entre vocals (noia). Fan hiat, però:
      //   ii dins el mot (apreciïs) i la i dels verbs en -ir a l'infinitiu, futur i condicional,
      //   on no s'escriu la dièresi (llu·ir, co·i·ré, tra·i·ri·a).
      const hiatIr = c === 'i' && /^(r|rà|ré|ràs|rem|reu|ran|ria|ries|ríem|ríeu|rien)$/.test(w.slice(i + 1).replace(/['-].*$/, ''));
      if (esVocal(p) && !pq && !(p === c && i < w.length - 1) && !hiatIr) continue;
      const inici = ip < 0 || (p === 'h' && ipp < 0);
      if (inici && esVocal(nx) && nx !== 'i' && nx !== 'u') continue; // iode, hiena
    }
    n.push(i);
  }
  return n;
}

function indexTonica(w: string, nuc: number[]): number {
  if (nuc.length <= 1) return nuc.length - 1;
  for (let k = 0; k < nuc.length; k++) if (ACCENTUADES.indexOf(w[nuc[k]]) >= 0) return k;
  const darrer = nuc[nuc.length - 1], cua = w.slice(darrer + 1).replace(/['·-]/g, ''), v = w[darrer];
  if (cua === '' || cua === 's' || (cua === 'n' && (v === 'e' || v === 'i'))) return nuc.length - 2;
  return nuc.length - 1;
}

export function treuAccents(s: string): string {
  return s.replace(/[àá]/g, 'a').replace(/[èé]/g, 'e').replace(/[íï]/g, 'i').replace(/[òó]/g, 'o').replace(/[úü]/g, 'u');
}

/* ---------- paraules del vers ---------- */

interface Paraula {
  /** Paraula visible (minúscules, amb apòstrofs i guionets dels clítics). */
  w: string;
  /** Nuclis vocàlics (posicions dins w). */
  n: number[];
  /** Índex (dins n) de la vocal tònica; -1 si no en té. */
  ton: number;
  /** Mot àton (article, pronom feble, preposició...). */
  aton: boolean;
  /** Hi ha una pausa (coma, punt...) just després. */
  pausa: boolean;
}

/** Separa una forma com «dona-li» o «porta'l» en arrel i enclítics. */
function arrelIClitics(w: string): { arrel: string; clitics: string } {
  let arrel = w, clitics = '';
  for (;;) {
    const m = /^(.*[a-zàèéíòóúïüç])([-'])([a-z]+)$/.exec(arrel);
    if (!m || !ENCLITICS.has(m[3])) break;
    // «l'» i «d'» davant: són proclítics; aquí només miram el final de la paraula.
    arrel = m[1]; clitics = m[2] + m[3] + clitics;
  }
  return { arrel, clitics };
}

function paraules(text: string): Paraula[] {
  const P: Paraula[] = [];
  const peces = text.replace(/[\u2018\u2019\u00b4\u0060]/g, "'").split(/\s+|—|–/).filter(Boolean);
  for (const peca of peces) {
    const pausa = /[,.;:!?»"”)]$/.test(peca);
    // Els guionets que no introdueixen un clític separen paraules (Juana-Aina).
    const parts: string[] = [];
    for (const tros of peca.split('-')) {
      const t = netejaVisible(tros);
      if (!t) continue;
      if (parts.length && ENCLITICS.has(t.replace(/^.*'/, '')) && /^[a-z']+$/.test(t) && (ENCLITICS.has(t) || /^[a-z]+'[a-z]+$/.test(t))) parts[parts.length - 1] += '-' + t;
      else parts.push(t);
    }
    parts.forEach((w, i) => {
      const { arrel } = arrelIClitics(w);
      const n = nuclis(w), na = nuclis(arrel);
      const net = neteja(w);
      const aton = ATONS.has(net) || (/^[a-z]+'[a-z]+$/.test(w) && ATONS.has(neteja(arrel)) && na.length <= 1);
      P.push({ w, n, ton: n.length ? indexTonica(arrel, na) : -1, aton, pausa: pausa && i === parts.length - 1 });
    });
  }
  return P.filter((p) => p.n.length > 0 || P.length === 1);
}

/** Divideix una paraula en síl·labes (una per nucli). */
export function sillabes(w: string, n: number[] = nuclis(w)): string[] {
  if (n.length <= 1) return [w];
  const talls: number[] = [];
  for (let k = 0; k < n.length - 1; k++) {
    const a = n[k], b = n[k + 1];
    let entre = w.slice(a + 1, b);
    let tall = a + 1;
    // la i o la u d'un diftong decreixent queda amb la vocal anterior (cai·xa, ai·gua)
    if (entre.length > 1 && (entre[0] === 'i' || entre[0] === 'u')) { tall++; entre = entre.slice(1); }
    // L'apòstrof, el guionet i el punt volat (al·|lo) marquen el tall.
    const marca = Math.max(entre.lastIndexOf("'"), entre.lastIndexOf('-'), entre.lastIndexOf('·'));
    if (marca >= 0) tall += marca + 1;
    else if (entre.length >= 2) {
      const inseparable = /^(bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|tr|ll|ny|qu|gu|gü)$/.test(entre.slice(-2));
      tall += entre.length - (inseparable ? 2 : 1);
    }
    talls.push(Math.min(tall, b));
  }
  const s: string[] = [];
  let ini = 0;
  for (const t of talls) { s.push(w.slice(ini, t)); ini = t; }
  s.push(w.slice(ini));
  return s;
}

/* ---------- unions entre nuclis ---------- */

/** Mots febles davant dels quals la -r final muda fa sinalefa. */
const R_MUDA = new Set(['a', 'es', 'el', 'et', 'em', 'en']);

interface Unio {
  /** Índex global del primer nucli de la parella. */
  i: number;
  tipus: 'sinalefa' | 'sinèresi';
  /** L'escansió preferida la fa. */
  preferida: boolean;
}

/** Analitza un vers: recompte preferit, marge de llicències, escansió i rima. */
export function analitzaVers(text: string): AnalisiVers {
  const P = paraules(text);
  const buit: AnalisiVers = { total: 0, metric: 0, min: 0, max: 0, rhyme: '', ass: '', last: '', final: '', escansio: { compten: [], sobren: [], sinalefes: [], possibles: [], text: '' } };
  let li = P.length - 1;
  while (li >= 0 && P[li].n.length === 0) li--;
  if (li < 0) return buit;

  // Nuclis en ordre, amb la paraula on són.
  const N: { p: number; k: number }[] = [];
  P.forEach((p, pi) => p.n.forEach((_, k) => N.push({ p: pi, k })));
  const L = P[li], si = L.ton < 0 ? L.n.length - 1 : L.ton;
  const F = N.findIndex((x) => x.p === li && x.k === si); // índex global de la darrera tònica

  const unions: Unio[] = [];
  const usats = new Set<number>();
  for (let g = 0; g < N.length - 1; g++) {
    const a = N[g], b = N[g + 1];
    const A = P[a.p], B = P[b.p];
    if (a.p === b.p) {
      // Sinèresi: i/u àtona seguida d'una altra vocal (grà·ci·es → grà·cies).
      const ca = A.w[A.n[a.k]], pos = A.n[a.k];
      if ((ca === 'i' || ca === 'u') && A.n[a.k + 1] === pos + 1 && a.k !== A.ton) {
        // El glosador la fa després de la tònica (grà·cies), no abans (pre·ci·ós, glo·ri·ós).
        unions.push({ i: g, tipus: 'sinèresi', preferida: A.ton >= 0 && a.k > A.ton });
      }
      continue;
    }
    // Sinalefa: vocal final + vocal inicial (o h + vocal).
    if (a.k !== A.n.length - 1 || b.k !== 0) continue;
    // En mallorquí la -r final sovint no se sent (tocà, venì, doblé): davant un mot feble pot fer sinalefa.
    const rMuda = A.n[a.k] === A.w.length - 2 && A.w.endsWith('r') && R_MUDA.has(neteja(B.w));
    if (A.n[a.k] !== A.w.length - 1 && !rMuda) continue;
    const ini = B.n[0];
    if (!(ini === 0 || (ini === 1 && B.w[0] === 'h'))) continue;
    const tonicaA = !A.aton && A.ton === A.n.length - 1;
    // No es fusiona amb la tònica final si el darrer mot és monosíl·lab (tu i jo) o si l'anterior també és tònica (ha | u·na).
    if (b.p === li && b.k === si && (L.n.length === 1 || tonicaA)) continue;
    // La sinalefa és la norma, també després d'una tònica (ensenyarà‿a, té‿un). Excepcions del corpus:
    let pref = !rMuda; // la -r muda és una llicència: entra al marge, però no a l'escansió preferida
    const na = neteja(A.w), nb = neteja(B.w);
    if (/^([a-z]')?hi$/.test(A.w)) pref = false; // «hi» proclític davant vocal: n'hi ha, hi estic (però deixau-m'hi‿anar)
    if (na === 'a' && (nb === 'un' || nb === 'una')) pref = false; // a un
    if (!A.aton && A.ton === A.n.length - 1 && nb === 'i') pref = false; // tu i jo
    if (A.n.length === 1 && usats.has(g - 1)) pref = false; // un monosíl·lab no fa dues sinalefes
    if (pref) usats.add(g);
    unions.push({ i: g, tipus: 'sinalefa', preferida: pref });
  }

  const total = N.length;
  const post = N.length - 1 - F;
  const max = F + 1;
  const abansDeF = unions.filter((u) => u.i + 1 <= F);
  const metric = max - abansDeF.filter((u) => u.preferida).length;
  const min = max - abansDeF.length;

  // Escansió visible.
  const sil: string[] = [];
  P.forEach((p) => { if (p.n.length) sil.push(...sillabes(p.w, p.n)); });
  const pref = new Set(abansDeF.filter((u) => u.preferida).map((u) => u.i));
  const compten: string[] = [], sinalefes: string[] = [], possibles: string[] = [];
  for (let g = 0; g <= F; g++) {
    if (g > 0 && pref.has(g - 1)) {
      const u = unions.find((x) => x.i === g - 1)!;
      const junt = u.tipus === 'sinalefa' ? '‿' : '';
      compten[compten.length - 1] += junt + sil[g];
      if (u.tipus === 'sinalefa') sinalefes.push(sil[g - 1] + '‿' + sil[g]);
    } else compten.push(sil[g]);
  }
  for (const u of abansDeF) if (!u.preferida) possibles.push(sil[u.i] + (u.tipus === 'sinalefa' ? '‿' : '') + sil[u.i + 1]);
  const sobren = sil.slice(F + 1);

  // Text: síl·labes separades per «·» dins la paraula i per espai entre paraules.
  const parts: string[] = [];
  let g = 0;
  P.forEach((p) => {
    if (!p.n.length) return;
    let s = '';
    p.n.forEach((_, k) => {
      const t = sil[g];
      // Dins la paraula, «·» separa síl·labes; no n'hi ha després d'un apòstrof o guionet ni en una sinèresi.
      const sep = k === 0 || /['-]$/.test(s) || pref.has(g - 1) ? '' : '·';
      if (g === F + 1) s += sep + '(' + t; else s += sep + t;
      g++;
    });
    parts.push(s);
  });
  let txt = '';
  g = 0;
  P.forEach((p) => {
    if (!p.n.length) return;
    if (txt) txt += pref.has(g - 1) ? '‿' : ' ';
    txt += parts.shift();
    g += p.n.length;
  });
  if (post > 0) txt += ')';

  const rh = treuAccents(neteja(L.w.slice(L.n[si])));
  const ass = rh.replace(/[^aeiou]/g, '');
  return {
    total, metric, min, max, rhyme: rh, ass, last: neteja(L.w),
    final: post === 0 ? 'aguda' : post === 1 ? 'plana' : 'esdruixola',
    escansio: { compten, sobren, sinalefes, possibles, text: txt }
  };
}

/** El vers pot fer `objectiu` síl·labes, comptant les llicències possibles. */
export function encaixa(a: AnalisiVers, objectiu: number): boolean {
  return objectiu >= a.min && objectiu <= a.max;
}

/** Qualitat de la rima entre dos versos: 1 consonant, 0,6 assonant, 0,4 paraula repetida, 0 cap. */
export function rimen(a: AnalisiVers, b: AnalisiVers): number {
  if (!a.rhyme || !b.rhyme) return 0;
  if (a.last === b.last) return 0.4; // rima idèntica: pobra
  if (a.rhyme === b.rhyme) return 1; // consonant
  if (a.ass === b.ass) return 0.6; // assonant
  return 0;
}
