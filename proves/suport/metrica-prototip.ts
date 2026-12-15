/* Mètrica del prototip (còpia literal de la versió anterior a la F3). Només la fa servir el valorador del
   prototip de proves/suport/valorador-prototip.ts, perquè la prova diferencial compari amb el prototip. */

const VOCALS = 'aeiouàèéíòóúïü';
const ACCENTUADES = 'àèéíòóú';

export interface AnalisiVers {
  /** Nuclis vocàlics totals del vers. */
  total: number;
  /** Síl·labes fins a l'última tònica, sense sinalefes. */
  metric: number;
  /** Recompte mínim si es fan totes les sinalefes possibles. */
  min: number;
  /** Recompte màxim (cap sinalefa). */
  max: number;
  /** Terminació a partir de la vocal tònica, sense accents. */
  rhyme: string;
  /** Vocals de la terminació (rima assonant). */
  ass: string;
  /** Darrera paraula amb vocal. */
  last: string;
}

function esVocal(c: string | undefined): boolean {
  return !!c && VOCALS.indexOf(c) >= 0;
}

export function neteja(w: string): string {
  return w.toLowerCase().replace(/[·'’]/g, '').replace(/[^a-zàèéíòóúïüç]/g, '');
}

/** Posicions dels nuclis vocàlics d'una paraula ja neta. */
export function nuclis(w: string): number[] {
  const n: number[] = [];
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    if (!esVocal(c)) continue;
    const p = w[i - 1], nx = w[i + 1];
    if ((c === 'u' || c === 'ü') && (p === 'q' || p === 'g') && esVocal(nx)) continue; // qu, gu, gü
    if (c === 'i' || c === 'u') {
      const pq = (p === 'u' || p === 'ü') && (w[i - 2] === 'q' || w[i - 2] === 'g');
      const prevV = esVocal(p) && !pq;
      const nextV = esVocal(nx);
      if (prevV) continue; // diftong decreixent o i/u consonàntica entre vocals
      if (i === 0 && nextV) continue; // iaia, iode
    }
    n.push(i);
  }
  return n;
}

function indexTonica(w: string, nuc: number[]): number {
  if (nuc.length <= 1) return nuc.length - 1;
  for (let k = 0; k < nuc.length; k++) if (ACCENTUADES.indexOf(w[nuc[k]]) >= 0) return k;
  const darrer = nuc[nuc.length - 1], cua = w.slice(darrer + 1), v = w[darrer];
  if (cua === '' || cua === 's' || (cua === 'n' && (v === 'e' || v === 'i'))) return nuc.length - 2;
  return nuc.length - 1;
}

export function treuAccents(s: string): string {
  return s.replace(/[àá]/g, 'a').replace(/[èé]/g, 'e').replace(/[íï]/g, 'i').replace(/[òó]/g, 'o').replace(/[úü]/g, 'u');
}

/** Analitza un vers: recompte de síl·labes (amb el marge de les sinalefes) i rima. */
export function analitzaVers(text: string): AnalisiVers {
  const crues = text.toLowerCase().split(/[\s\-—–,.;:!?¡¿«»"()]+/).filter(Boolean);
  const paraules = crues.map(neteja).filter((w) => w.length);
  let total = 0;
  const info: { w: string; n: number[] }[] = [];
  paraules.forEach((w) => { const n = nuclis(w); total += n.length; info.push({ w, n }); });
  let li = info.length - 1;
  while (li >= 0 && info[li].n.length === 0) li--;
  if (li < 0) return { total: 0, metric: 0, min: 0, max: 0, rhyme: '', ass: '', last: '' };
  const L = info[li], si = indexTonica(L.w, L.n);
  const post = L.n.length - 1 - si;
  const metric = total - post;
  // sinalefes possibles (abans de la darrera tònica)
  let k = 0;
  for (let j = 0; j < li; j++) {
    const a = info[j].w, b = info[j + 1].w;
    if (!info[j].n.length || !info[j + 1].n.length) continue;
    if (esVocal(a[a.length - 1]) && (esVocal(b[0]) || (b[0] === 'h' && esVocal(b[1])))) {
      if (j + 1 === li && si === 0) continue; // no fusionam amb la tònica final
      k++;
    }
  }
  const rh = treuAccents(L.w.slice(L.n[si]));
  const ass = rh.replace(/[^aeiou]/g, '');
  return { total, metric, min: metric - k, max: metric, rhyme: rh, ass, last: L.w };
}

/** El vers pot fer `objectiu` síl·labes, comptant les sinalefes opcionals. */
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
