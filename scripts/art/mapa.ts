// Mapa de Ciutat a la manera de les cartes portolanes de l'escola mallorquina: pergamí amb coll, línies de rumb,
// rosa dels vents i vinyetes. La posició dels llocs segueix les sortides del joc (nord amunt, llevant a la dreta).
import { atzar, cami, corba, forma, grup, linia, llum, n, ombra, poli, tub, TINTA, type Punt } from './pinzell.ts';

export const LLOCS: Record<string, Punt> = {
  la_real: [800, 158], cami_real: [892, 232], horts: [770, 296], porta_pintada: [800, 402],
  ca_nostra: [800, 496], taller: [950, 496], farga: [800, 584], mercat: [800, 672], barri: [650, 672], llotja: [530, 690],
  porta_sc: [436, 640], cami_bellver: [330, 600], bellver: [210, 470], almudaina: [690, 790], seu: [850, 790], santa_clara: [1030, 780], port: [500, 892]
};

const VERMELL = '#b5382a'; const VERD = '#4d7a55'; const BLAU = '#2f5f8c'; const OR = '#d8a945'; const PEDRA = '#e8cf9c'; const TEULA = '#c2543a';

const PELL: Punt[] = [[70, 60], [420, 44], [820, 50], [1240, 40], [1520, 62], [1548, 330], [1540, 700], [1552, 1010], [1510, 1140], [1160, 1156], [760, 1150], [380, 1160], [96, 1140], [52, 900], [60, 520], [48, 240]];
const COSTA: Punt[] = [[30, 742], [90, 760], [140, 812], [118, 868], [170, 910], [230, 886], [262, 836], [330, 822], [392, 842], [440, 868], [560, 872], [640, 868], [740, 890], [880, 886], [1010, 880], [1130, 862], [1210, 822], [1290, 832], [1360, 890], [1440, 924], [1480, 1000], [1560, 1040]];

function casa(x: number, y: number, w: number, h: number, c: string, t = TEULA): string {
  return forma(`M${n(x)},${n(y)}v-${n(h)}h${n(w)}v${n(h)}z`, c, cami(`M${n(x + w * 0.68)},${n(y - h)}h${n(w)}v${n(h)}h-${n(w)}z`, ombra(c, 0.28)), 2) + cami(poli([[x - 3, y - h], [x + w * 0.2, y - h - w * 0.34], [x + w * 0.86, y - h - w * 0.34], [x + w + 3, y - h]]), t, 2)
    + cami(`M${n(x + w * 0.24)},${n(y)}v-${n(h * 0.42)}h${n(w * 0.22)}v${n(h * 0.42)}z`, '#3a2a2c');
}
function torre(x: number, y: number, w: number, h: number, c = PEDRA, merlet = 3): string {
  let s = forma(`M${x - w / 2},${y}v-${h}h${w}v${h}z`, c, cami(`M${x + w * 0.14},${y - h}h${w}v${h}h-${w}z`, ombra(c, 0.28)), 2.4);
  for (let i = 0; i < merlet; i++) s += cami(`M${n(x - w / 2 + (i * w) / (merlet - 0.42))},${y - h}v-8h${n(w * 0.58 / merlet * 1.05)}v8z`, llum(c, 0.25), 1.8);
  return s;
}
const xiprer = (x: number, y: number, k = 1): string => cami(`M${x},${y}c${-9 * k},${-8 * k} ${-6 * k},${-26 * k} 0,${-40 * k}c${6 * k},${14 * k} ${9 * k},${32 * k} 0,${40 * k}z`, VERD, 2);
const olivera = (x: number, y: number, k = 1): string => linia(`M${x},${y}q${-3 * k},${-8 * k} ${k},${-14 * k}`, '#5b3a22', 4 * k) + forma(corba([[x - 15 * k, y - 16 * k], [x - 8 * k, y - 28 * k], [x + 6 * k, y - 29 * k], [x + 16 * k, y - 18 * k], [x + 6 * k, y - 10 * k], [x - 8 * k, y - 10 * k]], true), '#7d935c', linia(`M${x - 8 * k},${y - 20 * k}h4M${x + 2 * k},${y - 23 * k}h5M${x + 4 * k},${y - 15 * k}h5`, '#47603b', 2), 2);
const bandera = (x: number, y: number): string => linia(`M${x},${y}v-26`, TINTA, 2.6) + forma(`M${x},${y - 26}h24l-5,7l5,7h-24z`, '#e8bd4a', linia(`M${x},${y - 24}h24M${x},${y - 20.4}h24M${x},${y - 16.8}h24M${x},${y - 13.2}h24`, VERMELL, 1.7), 1.6);

function nau(x: number, y: number, k: number, gira = false, reial = false): string {
  return grup(linia('M0,-8V-96M-34,-4V-60M36,-6V-54', TINTA, 4) + forma('M-26,-86Q0,-78 26,-86Q20,-60 28,-36Q0,-26 -28,-36Q-20,-60 -26,-86Z', '#f6ecd4', reial ? `<path d="M-40,-90h80v70h-80z" fill="#e8bd4a"/>` + linia('M-18,-90V-20M-6,-90V-20M6,-90V-20M18,-90V-20', VERMELL, 5) : linia('M-30,-70H30M-30,-52H30', BLAU, 4), 2.4) + forma('M36,-58L62,-22L30,-18Z', '#f6ecd4', '', 2.2) + forma('M-34,-60L-54,-26L-26,-22Z', '#f6ecd4', '', 2.2)
    + forma('M-62,-26L-40,-18Q0,-6 42,-20L66,-34Q62,8 34,16H-32Q-56,8 -62,-26Z', '#8a5530', linia('M-56,-10Q0,8 58,-14M-46,3Q0,14 48,2', OR, 3), 2.8) + cami('M0,-96l24,6l-24,8z', VERMELL, 1.8), `translate(${x},${y}) scale(${gira ? -k : k},${k})`);
}

function rumbs(): string {
  const [cx, cy, R] = [800, 610, 540]; let s = '';
  const p: Punt[] = Array.from({ length: 16 }, (_, i) => [cx + Math.sin((i * Math.PI) / 8) * R, cy - Math.cos((i * Math.PI) / 8) * R]);
  for (let i = 0; i < 16; i++) {
    const [x, y] = p[i] as Punt;
    for (let k = 0; k < 32; k += 1) {
      const a = (k * Math.PI) / 16; const c = k % 4 === 0 ? '#5b3a22' : k % 2 === 0 ? '#3f7a55' : '#b5382a';
      if (k % 2 && i % 2) continue;
      s += linia(`M${n(x)},${n(y)}L${n(x + Math.sin(a) * 1900)},${n(y - Math.cos(a) * 1900)}`, c, 1.3);
    }
  }
  return `<g opacity=".3">${s}</g>`;
}

function rosa(x: number, y: number, r: number): string {
  let s = `<circle r="${r * 1.02}" fill="#f1e0b4" stroke="${TINTA}" stroke-width="3"/><circle r="${r * 0.93}" fill="none" stroke="${VERMELL}" stroke-width="3"/>`;
  for (let ordre = 2; ordre >= 0; ordre--) {
    const q = ordre === 0 ? 4 : ordre === 1 ? 4 : 8; const L = r * [0.9, 0.74, 0.55][ordre]!; const g = r * [0.2, 0.17, 0.11][ordre]!;
    for (let i = 0; i < q; i++) {
      const a = (i / q) * 360 + [0, 45, 22.5][ordre]!; const c = [BLAU, VERMELL, VERD][ordre]!;
      s += grup(cami(`M0,0L${n(-g)},${n(-g)}L0,${n(-L)}Z`, c, 2) + cami(`M0,0L${n(g)},${n(-g)}L0,${n(-L)}Z`, llum(ordre === 0 ? OR : c, ordre === 0 ? 0 : 0.62), 2), `rotate(${a})`);
    }
  }
  s += `<circle r="${r * 0.12}" fill="${OR}" stroke="${TINTA}" stroke-width="2.4"/>`;
  // Tramuntana amb un estel; llevant amb una creu.
  let e = ''; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const q = i % 2 ? 6 : 18; e += `${i ? 'L' : 'M'}${n(Math.sin(a) * q)},${n(-Math.cos(a) * q)}`; }
  s += grup(cami(e + 'Z', OR, 2), `translate(0,${-r * 1.24})`) + grup(cami('M-4,-4L-7,-16H7L4,-4L16,-7V7L4,4L7,16H-7L-4,4L-16,7V-7Z', VERMELL, 1.8), `translate(${r * 1.24},0)`);
  return grup(s, `translate(${x},${y})`);
}

/** L'illa sencera, amb les barres, com la pintaven els cartògrafs mallorquins. Contorn aproximat per coordenades reals. */
function illa(x: number, y: number, k: number): string {
  const g: Punt[] = [[2.36, 39.58], [2.51, 39.69], [2.62, 39.75], [2.69, 39.8], [2.8, 39.86], [2.95, 39.92], [3.06, 39.93], [3.21, 39.96], [3.09, 39.89], [3.13, 39.87], [3.23, 39.88], [3.13, 39.83], [3.12, 39.79], [3.2, 39.75], [3.34, 39.79], [3.47, 39.71], [3.38, 39.62], [3.34, 39.54], [3.26, 39.42], [3.18, 39.34], [3.05, 39.265], [2.98, 39.31], [2.92, 39.36], [2.79, 39.365], [2.73, 39.47], [2.72, 39.53], [2.64, 39.565], [2.57, 39.54], [2.52, 39.46], [2.45, 39.53]];
  const p: Punt[] = g.map(([lo, la]) => [x + (lo - 2.9) * 0.77 * k, y - (la - 39.61) * k]);
  const c: Punt = [x + (2.65 - 2.9) * 0.77 * k, y - (39.59 - 39.61) * k];
  let barres = ''; for (let i = 0; i < 9; i++) if (i % 2) barres += cami(`M${n(x - 0.44 * k + i * 0.098 * k)},${n(y - k)}h${n(0.098 * k)}v${2 * k}h-${n(0.098 * k)}z`, VERMELL);
  return forma(poli(p), '#e8bd4a', barres, 3) + torre(c[0], c[1] + 5, 15, 24) + grup(bandera(0, 0), `translate(${n(c[0])},${n(c[1] - 24)})`);
}

const L = (k: string): Punt => LLOCS[k] as Punt;

function vinyetes(): [number, string][] {
  const v: [number, string][] = [];
  const posa = (k: string, s: string, dx = 0, dy = 0, q = 1): void => { const [x, y] = L(k); v.push([y + dy, grup(s, `translate(${x + dx},${y + dy}) scale(${q})`)]); };
  // La Seu: nau, contraforts, campanar i la bastida a ponent.
  let s = forma('M-74,0V-74H70V0Z', PEDRA, '', 2.6);
  for (let i = 0; i < 7; i++) s += cami(`M${-62 + i * 20},0v-52q5,-10 10,0v52z`, '#5b3d3a', 1.4) + cami(`M${-72 + i * 20},0v-84l5,-13l5,13v84z`, llum(PEDRA, 0.25), 1.8);
  s += forma('M-60,-74L-52,-104H56L64,-74Z', TEULA, '', 2.4) + torre(-22, -96, 24, 46) + linia('M-92,0V-70M-80,0V-78M-96,-22h22M-96,-46h22M-92,-70l18,24', '#7a5230', 3);
  posa('seu', s, 6, 4, 1.02);
  // Almudaina: torres, galeria d'arcs i la bandera del rei.
  s = forma('M-58,0V-46H58V0Z', '#dcb277', [-40, -20, 0, 20, 40].map((x) => cami(`M${x - 7},-8v-18a7,7 0 0 1 14,0v18z`, '#4a2f2c', 1.4)).join(''), 2.4) + cami('M-58,-46L-48,-60H48L58,-46Z', TEULA, 2.2) + torre(-58, 2, 24, 70, '#dcb277') + torre(58, 2, 24, 70, '#dcb277') + torre(6, -46, 22, 44, '#dcb277') + bandera(6, -98);
  posa('almudaina', s, 0, 6, 0.95);
  // Llotja: caixa amb quatre torres primes i merlets.
  s = forma('M-46,0V-66H46V0Z', '#efd9a9', cami('M-34,-8V-40Q-34,-52 -24,-58Q-14,-52 -14,-40V-8ZM34,-8V-40Q34,-52 24,-58Q14,-52 14,-40V-8Z', '#4a2f2c', 1.6) + cami('M-9,0V-30Q-9,-42 0,-48Q9,-42 9,-30V0Z', '#7b4b28', 1.6), 2.6);
  for (let i = 0; i < 7; i++) s += cami(`M${-42 + i * 12.4},-66v-8h7v8z`, '#efd9a9', 1.4);
  s += torre(-46, 2, 15, 92, '#efd9a9', 2) + torre(46, 2, 15, 92, '#efd9a9', 2);
  posa('llotja', s, 0, 10, 0.92);
  // Santa Clara: església petita amb espadanya i la tàpia de l'hort.
  s = casa(-40, 0, 50, 34, '#efe0bd') + forma('M10,0V-56Q22,-72 34,-56V0Z', '#efe0bd', cami('M17,-38v-10a5,5 0 0 1 10,0v10z', '#4a2f2c', 1.4), 2.4) + linia('M22,-66v-14M16,-75h12', TINTA, 2.4) + cami('M-52,4h100v-14h-100z', '#d9b98c', 2) + xiprer(44, -4, 1.1) + xiprer(-50, -2, 0.9);
  posa('santa_clara', s, 0, 8, 1.05);
  // Mercat: tres veles de colors.
  s = ''; for (const [x, y, c] of [[-26, -14, VERMELL], [22, -16, BLAU], [-2, 4, VERD]] as const) s += linia(`M${x - 16},${y}v-20M${x + 16},${y}v-20`, '#5b3a22', 3) + forma(`M${x - 24},${y - 16}L${x - 14},${y - 34}H${x + 14}L${x + 24},${y - 16}Q${x + 12},${y - 10} ${x},${y - 16}Q${x - 12},${y - 10} ${x - 24},${y - 16}Z`, '#f6ecd4', linia(`M${x - 8},${y - 36}L${x - 13},${y - 8}M${x + 8},${y - 36}L${x + 13},${y - 8}`, c, 7), 2.2);
  posa('mercat', `<ellipse cx="0" cy="-6" rx="58" ry="26" fill="#e6c891" stroke="${TINTA}" stroke-width="1.6"/>` + s, 0, 6, 1.02);
  // Farga: casa amb fum; taller: casa amb posts; ca vostra: casa amb un portal vermell.
  posa('farga', casa(-22, 0, 44, 32, '#cf8f7a') + cami('M8,-46h10v-16h-10z', PEDRA, 1.8) + linia('M13,-66q-12,-10 0,-20t2,-18', '#6b5f5a', 4) + cami('M-14,6h28l-4,-7h-6l-2,-6h-10l2,6h-6z', '#3a3a40', 1.6), 0, 2);
  posa('taller', casa(-22, 0, 44, 34, '#e6cf9f') + linia('M26,2L38,-40M32,3L44,-38M20,2L32,-42', TINTA, 6) + linia('M26,2L38,-40M32,3L44,-38M20,2L32,-42', '#c08a4c', 3.4), 0, 6);
  posa('ca_nostra', casa(-24, 0, 48, 38, '#f0dfb4') + cami('M-12,0v-17a6,6 0 0 1 12,0v17z', VERMELL, 1.8), 0, 6, 1.1);
  posa('barri', casa(-50, -6, 34, 40, '#d9a08a') + casa(-14, -10, 34, 50, '#b9b99c') + casa(18, -2, 38, 40, '#e8d2a2'), 0, 8);
  // Portes
  const porta = torre(-22, 4, 24, 54) + torre(22, 4, 24, 54) + forma('M-12,4V-34H12V4Z', PEDRA, cami('M-8,6V-14a8,8 0 0 1 16,0V6z', '#3a2a2c', 1.6), 2.2);
  posa('porta_pintada', porta + linia('M-22,-20v-12M-27,-27h10M22,-20v-12M17,-27h10', VERMELL, 3.4), 0, 4);
  posa('porta_sc', porta, 0, 6);
  // Bellver: rodó, amb tres torres i la de l'homenatge apartada, dalt del puig.
  s = forma(corba([[-150, 74], [-118, 20], [-60, -8], [0, -14], [70, -4], [118, 30], [146, 76]]) + 'Z', '#9fae76', '', 2.6);
  const ra = atzar(5); for (let i = 0; i < 26; i++) { const a = ra() * 230 - 115; const b = 16 + ra() * 52; if (Math.abs(a) > 62 || b > 40) s += xiprer(Math.round(a), Math.round(b), 0.5 + ra() * 0.22); }
  s += forma('M-50,8C-50,24 50,24 50,8V-38H-50Z', PEDRA, cami('M20,-40H60V30H20Z', ombra(PEDRA, 0.25)), 2.6) + `<ellipse cx="0" cy="-38" rx="50" ry="15" fill="${llum(PEDRA, 0.3)}" stroke="${TINTA}" stroke-width="2.4"/><ellipse cx="0" cy="-36" rx="27" ry="7.5" fill="#6b4a3a" stroke="${TINTA}" stroke-width="2"/>`
    + torre(-50, 14, 18, 66) + torre(0, 24, 18, 58) + torre(50, 14, 18, 66) + torre(88, 14, 24, 96) + cami('M58,-22h20v8h-20z', PEDRA, 1.8) + bandera(88, -82);
  posa('bellver', s);
  // La Real: església, claustre i xiprers.
  s = casa(-62, 6, 60, 26, '#f1e4c4') + casa(-10, 0, 62, 44, '#f1e4c4') + torre(-14, 0, 20, 72, '#f1e4c4', 2) + cami('M-24,-72L-14,-92L-4,-72Z', TEULA, 2) + xiprer(66, 4, 1.2) + xiprer(80, 8, 1) + xiprer(-74, 8, 1.1);
  posa('la_real', s, 0, 14);
  // Horts: quadres de conreu i oliveres.
  const q = (x: number, y: number, c: string): string => forma(poli([[x, y], [x + 62, y], [x + 50, y - 26], [x + 8, y - 26]]), c, [0, 1, 2, 3, 4].map((i) => linia(`M${x + 6 + i * 13},${y}L${x + 12 + i * 9},${y - 26}`, ombra(c, 0.4), 2.6, 'stroke-dasharray="5 3"')).join(''), 2);
  posa('horts', q(-92, 14, '#8fae64') + q(-26, 14, '#c9a566') + q(-90, -16, '#b9b46a') + q(-28, -16, '#7fa35c') + casa(44, 8, 34, 22, '#f0dfb4') + olivera(102, 12) + olivera(130, 2) + olivera(-118, 4), -10, 6);
  return v;
}

export function mapa(): string {
  const r = atzar(1375); const pell = corba(PELL, true); const id = 'pell';
  let s = `<clipPath id="${id}"><path d="${pell}"/></clipPath><path d="${pell}" fill="#1a0f0a" opacity=".32" transform="translate(9,12)"/>` + cami(pell, '#ead7a6');
  let dins = '';
  for (let i = 0; i < 26; i++) dins += `<ellipse cx="${n(r() * 1600)}" cy="${n(r() * 1200)}" rx="${n(50 + r() * 170)}" ry="${n(30 + r() * 110)}" fill="${r() > 0.5 ? '#c79f5e' : '#f8ebc8'}" opacity=".16" filter="url(#boira)"/>`;
  // Mar: blau molt aigualit i ones a la vora de la costa.
  const mar = corba(COSTA) + 'L1600,1200L0,1200Z';
  dins += `<path d="${mar}" fill="#8fb3a9" opacity=".42"/>` + rumbs();
  for (let k = 1; k <= 4; k++) dins += linia(corba(COSTA.map(([x, y]) => [x + k * 2, y + k * 13])), '#2f6a7c', 3 - k * 0.45, `opacity="${n(0.85 - k * 0.16)}" stroke-dasharray="${26 - k * 4} ${5 + k * 5}"`);
  for (let i = 0; i < 46; i++) { const [x, y] = [90 + r() * 1400, 960 + r() * 170]; if (Math.hypot(x - 1200, y - 1010) > 175 && Math.hypot(x - 230, y - 1040) > 150) dins += linia(`M${n(x)},${n(y)}q9,-8 18,0t18,0`, '#2f6a7c', 2, 'opacity=".5"'); }
  dins += linia(corba(COSTA), TINTA, 4.4);
  // Serra: roques escalonades, com als retaules.
  for (const [x, y, w, h, c] of [[90, 330, 230, 150, '#a79a86'], [250, 280, 250, 170, '#94a07a'], [440, 240, 200, 120, '#b3a48c'], [980, 240, 240, 130, '#9aa884'], [1160, 270, 260, 160, '#a79a86'], [1330, 340, 200, 120, '#b3a48c']] as const)
    dins += forma(poli([[x, y], [x + w * 0.12, y - h * 0.5], [x + w * 0.24, y - h * 0.46], [x + w * 0.36, y - h * 0.94], [x + w * 0.5, y - h], [x + w * 0.62, y - h * 0.62], [x + w * 0.76, y - h * 0.66], [x + w, y]]), c, cami(poli([[x + w * 0.5, y - h], [x + w * 0.46, y - h * 0.3], [x + w * 0.36, y], [x + w * 0.6, y], [x + w * 0.62, y - h * 0.62]]), ombra(c, 0.25)) + cami(poli([[x + w * 0.76, y - h * 0.66], [x + w * 0.74, y], [x + w, y]]), ombra(c, 0.25)), 2.6);
  for (const [x, y, k] of [[560, 330, 1.1], [600, 360, 0.9], [520, 372, 1], [1080, 350, 1.1], [1130, 380, 1], [1200, 350, 1.2], [1260, 420, 1], [1330, 470, 1.1], [1290, 540, 1], [1380, 580, 1.2], [1320, 660, 1], [1420, 700, 1], [120, 610, 1], [90, 680, 1.1], [340, 470, 1], [380, 420, 0.9]] as const) dins += olivera(x, y, k);
  dins += casa(1210, 500, 40, 26, '#f0dfb4') + casa(1360, 780, 44, 26, '#e8d2a2') + casa(1330, 410, 36, 24, '#e8d2a2');
  // Riera: baixa de la serra i travessa la ciutat fins al port.
  const riera: Punt[] = [[470, 236], [560, 300], [610, 400], [588, 480], [600, 560], [582, 640], [600, 740], [592, 820], [606, 880]];
  // Camins
  const camí = (p: Punt[]): string => linia(corba(p), TINTA, 9.5) + linia(corba(p), '#dcb981', 6);
  dins += camí([L('porta_pintada'), [796, 350], [812, 312], [866, 272], [894, 232], [856, 192], [806, 176]]) + camí([L('porta_sc'), [390, 632], [330, 606], [292, 566], [250, 520], [222, 494]]) + camí([[540, 720], [512, 800], [500, 880]]);
  // Murada
  const mur: Punt[] = [[436, 640], [452, 524], [540, 444], [670, 410], [800, 402], [950, 410], [1080, 450], [1166, 540], [1186, 660], [1160, 780], [1110, 846], [960, 862], [800, 862], [650, 850], [500, 836], [446, 760]];
  dins += cami(poli(mur), '#e3c68f');
  dins += cami(tub(riera, [7, 14, 18, 22], 10, true), '#5f97a3', 2.4) + linia(corba(riera), '#cfe3dc', 2.4, 'stroke-dasharray="20 16"');
  const pany = (a: Punt, b: Punt): string => { let q = forma(poli([a, b, [b[0], b[1] - 24], [a[0], a[1] - 24]]), PEDRA, '', 2.2); const N = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13)); for (let i = 0; i < N; i++) { const t = (i + 0.2) / N; q += cami(`M${n(a[0] + (b[0] - a[0]) * t)},${n(a[1] + (b[1] - a[1]) * t - 23)}v-7h6v7z`, llum(PEDRA, 0.25), 1.4); } return q; };
  const cosa: [number, string][] = [];
  mur.forEach((a, i) => { const b = mur[(i + 1) % mur.length] as Punt; cosa.push([Math.min(a[1], b[1]) - (a[1] < 500 && b[1] < 500 ? 20 : 0), pany(a, b)]); if (a[1] !== 402 && a[1] !== 640) cosa.push([a[1], torre(a[0], a[1] + 4, 26, 48)]); });
  // Cases petites que omplen els barris, lluny dels llocs del joc i de la riera.
  const colors = ['#e6cf9f', '#d9a08a', '#efe0bd', '#c7b98f', '#dcb277', '#cf8f7a'];
  const lliures = Object.entries(LLOCS);
  for (let y = 474; y < 850; y += 27) for (let x = 470; x < 1160; x += 32) {
    const [a, b] = [x + r() * 12 - 6, y + r() * 9];
    const dedins = mur.reduce((acc, p, i) => { const q = mur[(i + 1) % mur.length] as Punt; return p[1] > b !== q[1] > b && a < ((q[0] - p[0]) * (b - p[1])) / (q[1] - p[1]) + p[0] ? !acc : acc; }, false);
    const vora = mur.some((p, i) => { const q = mur[(i + 1) % mur.length] as Punt; const t = Math.max(0, Math.min(1, ((a + 12 - p[0]) * (q[0] - p[0]) + (b - p[1]) * (q[1] - p[1])) / ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2))); return Math.hypot(a + 12 - p[0] - t * (q[0] - p[0]), b - p[1] - t * (q[1] - p[1])) < 24; });
    const prop = lliures.some(([k, [px, py]]) => { const g = k === 'seu' ? [112, 96, 20] : k === 'almudaina' ? [88, 84, 20] : k === 'llotja' ? [72, 84, 24] : k === 'santa_clara' ? [76, 74, 24] : k === 'mercat' ? [78, 44, 36] : k === 'barri' ? [70, 62, 22] : [48, 58, 24]; return Math.abs(a + 12 - px) < g[0]! && b > py - g[1]! && b < py + g[2]!; });
    const aigua = Math.abs(a + 12 - 592) < 32;
    if (dedins && !vora && !prop && !aigua && r() > 0.12) cosa.push([b, casa(a, b, 20 + r() * 9, 13 + r() * 10, colors[Math.floor(r() * colors.length)] as string)]);
  }
  for (const y of [560, 716]) cosa.push([y, forma(`M560,${y}q32,-26 64,0v9q-32,-20 -64,0z`, PEDRA, '', 2.2)]);
  cosa.push(...vinyetes());
  dins += cosa.sort((a, b) => a[0] - b[0]).map((q) => q[1]).join('');
  // Moll, cadena i naus
  dins += forma(poli([[448, 868], [560, 872], [548, 906], [470, 900]]), '#cfa873', '', 2.6) + forma(poli([[486, 900], [512, 902], [520, 968], [490, 966]]), '#cfa873', linia('M488,920h30M489,938h30M491,954h30', '#7a5230', 2), 2.6) + nau(410, 950, 0.62) + nau(604, 960, 0.55, true) + nau(850, 1040, 1.05, false, true) + nau(1410, 1040, 0.66, true);
  dins += torre(150, 850, 20, 62, PEDRA) + linia('M146,780q4,-14 0,-22q10,8 10,22z', VERMELL, 4);
  dins += illa(236, 1040, 212) + rosa(1200, 1006, 104);
  // Un peix gros, com a les cartes: fantasia de mar.
  dins += grup(forma('M-70,0C-50,-34 10,-36 44,-8L74,-28Q66,-2 78,24L44,8C10,30 -50,28 -70,0Z', '#6f9a94', linia('M-30,-20q12,20 0,38M-10,-24q12,24 0,44M12,-22q10,22 0,38', '#2f5a5c', 3) + cami('M-70,4Q-46,18 -20,16L-40,30Z', '#cfe0cf'), 2.8) + `<circle cx="-48" cy="-6" r="5" fill="#f6ecd4" stroke="${TINTA}" stroke-width="2.4"/>` + linia('M-68,2q12,6 22,2', TINTA, 2.6) + cami('M-10,-26l12,-18l14,20z', '#4f7f7c', 2.4), 'translate(700,1096) scale(.9)');
  // Forats i cosit de la pell, i greca de la vora
  const vora = corba(PELL.map(([x, y]) => [800 + (x - 800) * 0.965, 600 + (y - 600) * 0.955]), true);
  s += `<g clip-path="url(#${id})">${dins}</g>` + linia(vora, '#5b3a22', 9) + linia(vora, OR, 5.5) + linia(vora, VERMELL, 2, 'stroke-dasharray="14 10"') + linia(pell, '#7a5230', 3.4);
  return s;
}
