// Eines de dibuix en SVG per a l'art del joc (pilot de F4.3).
// Tot és reproduïble: l'atzar surt d'una llavor i no hi ha cap imatge de fora.

export type Punt = readonly [number, number];

export const TINTA = '#2b1a14';

/** Atzar amb llavor (mulberry32): el mateix dibuix surt sempre igual. */
export function atzar(llavor: number): () => number {
  let a = llavor >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const n = (x: number): string => String(Math.round(x * 10) / 10);

function rgb(c: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as [number, number, number];
}

/** Mescla dos pigments: k = 0 és el primer, k = 1 el segon. */
export function mescla(a: string, b: string, k: number): string {
  const [x, y] = [rgb(a), rgb(b)];
  return '#' + x.map((v, i) => Math.round(v + ((y[i] ?? 0) - v) * k).toString(16).padStart(2, '0')).join('');
}
export const ombra = (c: string, k = 0.38): string => mescla(c, '#2a1626', k);
export const llum = (c: string, k = 0.4): string => mescla(c, '#fff3d6', k);

/** Corba suau (Catmull-Rom) que passa per tots els punts. */
export function corba(p: readonly Punt[], tancada = false): string {
  const N = p.length;
  const at = (i: number): Punt => (tancada ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))]) as Punt;
  let d = `M${n(at(0)[0])},${n(at(0)[1])}`;
  for (let i = 0; i < (tancada ? N : N - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)},${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)},${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])},${n(c[1])}`;
  }
  return d + (tancada ? 'Z' : '');
}

export const poli = (p: readonly Punt[]): string => 'M' + p.map(([x, y]) => `${n(x)},${n(y)}`).join('L') + 'Z';

function mostreja(p: readonly Punt[], passos: number): Punt[] {
  const at = (i: number): Punt => p[Math.max(0, Math.min(p.length - 1, i))] as Punt;
  const s: Punt[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < passos; k++) {
      const t = k / passos;
      const f = (q: 0 | 1): number =>
        0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - e[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + e[q]) * t * t * t);
      s.push([f(0), f(1)]);
    }
  }
  s.push(at(p.length - 1));
  return s;
}

/** Tira de gruix variable al llarg d'una corba: braços, dits, plecs, branques. */
export function tub(p: readonly Punt[], gruixos: readonly number[], passos = 8, pla: boolean | 'fi' = false): string {
  const s = mostreja(p, passos);
  const a: Punt[] = [];
  const b: Punt[] = [];
  s.forEach((q, i) => {
    const [u, v] = [s[Math.max(0, i - 1)] as Punt, s[Math.min(s.length - 1, i + 1)] as Punt];
    const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1;
    const t = (i / (s.length - 1)) * (gruixos.length - 1);
    const j = Math.min(gruixos.length - 2, Math.floor(t));
    const w = gruixos.length === 1 ? (gruixos[0] ?? 0) : (gruixos[j] ?? 0) + ((gruixos[j + 1] ?? 0) - (gruixos[j] ?? 0)) * (t - j);
    const [nx, ny] = [(-(v[1] - u[1]) / l) * (w / 2), ((v[0] - u[0]) / l) * (w / 2)];
    a.push([q[0] + nx, q[1] + ny]);
    b.push([q[0] - nx, q[1] - ny]);
  });
  const fi = gruixos[gruixos.length - 1] ?? 0;
  const ini = gruixos[0] ?? 0;
  const L = (q: readonly Punt[]): string => q.map(([x, y]) => `L${n(x)},${n(y)}`).join('');
  const b0 = [...b].reverse();
  const [a0, bf, bi] = [a[0] as Punt, b0[0] as Punt, a[0] as Punt];
  if (pla === true) return poli([...a, ...b0]);
  return `M${n(a0[0])},${n(a0[1])}${L(a.slice(1))}${pla ? `L${n(bf[0])},${n(bf[1])}` : `A${n(fi / 2)},${n(fi / 2)} 0 0 0 ${n(bf[0])},${n(bf[1])}`}${L(b0.slice(1))}A${n(ini / 2)},${n(ini / 2)} 0 0 0 ${n(bi[0])},${n(bi[1])}Z`;
}

export const cami = (d: string, fill: string, traç = 0, extra = ''): string =>
  `<path d="${d}" fill="${fill}"${traç ? ` stroke="${TINTA}" stroke-width="${traç}" stroke-linejoin="round" stroke-linecap="round"` : ''}${extra ? ' ' + extra : ''}/>`;

export const linia = (d: string, color = TINTA, w = 2, extra = ''): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra ? ' ' + extra : ''}/>`;

// Els identificadors no es repeteixen mai dins una execució: hi ha objectes dibuixats en carregar els mòduls.
let comptador = 0;
export const nouId = (p: string): string => `${p}${++comptador}`;

/** Una forma pintada al tremp: color pla, el que hi va retallat a dins (plecs, dibuix) i el perfil. */
export function forma(d: string, color: string, dins = '', traç = 3): string {
  const id = nouId('c');
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${cami(d, color)}<g clip-path="url(#${id})">${dins}</g>${traç ? linia(d, TINTA, traç) : ''}`;
}

/** Plec de roba: ombra que s'eixampla cap avall i un fil de llum al costat. */
export function plec(p: readonly Punt[], w: number, color: string, k = 0.3): string {
  const q = p.map(([x, y]) => [x + w * 0.75, y] as Punt);
  return cami(tub(p, [w * 0.12, w * 0.7, w]), ombra(color, k)) + cami(tub(q, [1, w * 0.3, w * 0.45]), llum(color, 0.3));
}

/** Filtres comuns: pols de la mà, gra del tremp i gradació de la llum segons l'hora. */
export function filtres(ample: number, alt: number, mà = 4): string {
  const f = `x="0" y="0" width="${ample}" height="${alt}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"`;
  return `<filter id="tremp" ${f}>
<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="o"/>
<feDisplacementMap in="SourceGraphic" in2="o" scale="${mà}" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.09 0.35" numOctaves="3" seed="3"/>
<feColorMatrix values="0.34 0 0 0 0.80  0.34 0 0 0 0.79  0.34 0 0 0 0.77  0 0 0 0 1" result="g"/>
<feComposite in="d" in2="g" operator="arithmetic" k1="1" k2="0" k3="0" k4="0"/></filter>
<filter id="nit" ${f}><feColorMatrix values="0.22 0.10 0.04 0 0.015  0.10 0.27 0.09 0 0.03  0.12 0.22 0.36 0 0.10  0 0 0 1 0"/></filter>
<filter id="capvespre" ${f}><feColorMatrix values="0.88 0.10 0 0 0.03  0.10 0.68 0.02 0 0  0.08 0.08 0.56 0 0.05  0 0 0 1 0"/></filter>
<filter id="boira" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>`;
}

/** Plec llarg de canó: neix fi, s'eixampla fins a la vora i té un fil de llum al costat. */
export function canó(p: readonly Punt[], w: number, color: string, k = 0.3): string {
  return cami(tub(p, [0.5, w * 0.35, w * 0.8, w]), ombra(color, k * 0.62)) + cami(tub(p.map(([x, y]) => [x - w * 0.18, y] as Punt), [0.5, w * 0.12, w * 0.3, w * 0.42]), ombra(color, k * 1.35))
    + cami(tub(p.slice(1).map(([x, y]) => [x + w * 0.72, y - 10] as Punt), [0.5, w * 0.24, 1]), llum(color, 0.26));
}

export const svg = (ample: number, alt: number, defs: string, cos: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ample} ${alt}" width="${ample}" height="${alt}"><defs>${defs}</defs>${cos}</svg>\n`;

export const grup = (cos: string, t = '', extra = ''): string => `<g${t ? ` transform="${t}"` : ''}${extra ? ' ' + extra : ''}>${cos}</g>`;
