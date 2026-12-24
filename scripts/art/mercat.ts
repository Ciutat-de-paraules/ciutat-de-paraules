// La Plaça del Mercat, per capes. 1600 × 1200. De dia, cel d'or brunyit amb dibuix de punxó; de nit, atzurita i estels d'or.
import { atzar, cami, canó, corba, forma, grup, linia, llum, mescla, n, ombra, poli, tub, TINTA, type Punt } from './pinzell.ts';
import { AINA, col, cove, figura } from './figures.ts';
import { ca, COMPRADORA, ESPICIER, FORNERA, gavina, infant, PAGES } from './gent.ts';

export type Hora = 'dia' | 'capvespre' | 'nit';
export const W = 1600;
export const H = 1200;

export const DEFS_CEL = `<linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c874"/><stop offset=".35" stop-color="#d9ac4c"/><stop offset=".55" stop-color="#f0d489"/><stop offset=".8" stop-color="#cf9d3e"/><stop offset="1" stop-color="#e3bd63"/></linearGradient>
<linearGradient id="vespre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3350"/><stop offset=".55" stop-color="#cf6a45"/><stop offset="1" stop-color="#eebb62"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".3" stop-color="#ffb04a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>`;

const estel = (x: number, y: number, r: number, c: string, rot = 0): string => {
  let d = '';
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + rot; const q = i % 2 ? r * 0.34 : i % 4 ? r * 0.7 : r; d += `${i ? 'L' : 'M'}${n(x + Math.cos(a) * q)},${n(y + Math.sin(a) * q)}`; }
  return cami(d + 'Z', c);
};

export function cel(h: Hora): string {
  const r = atzar(1498);
  let s = '';
  if (h === 'nit') {
    s = `<rect width="${W}" height="${H}" fill="#16264f"/>`;
    for (let y = 40, f = 0; y < 760; y += 74, f++) for (let x = (f % 2) * 58 + 24; x < W; x += 116) if (Math.hypot(x + 8 - 1130, y - 190) > 100) s += estel(x + r() * 16 - 8, y + r() * 16 - 8, 9 + r() * 6, r() > 0.25 ? '#e3bd63' : '#f3dc9c', r());
    s += `<circle cx="1130" cy="190" r="62" fill="#efd58c" stroke="#8d6a24" stroke-width="3"/>` + `<circle cx="1156" cy="176" r="54" fill="#16264f"/>` + linia('M1098,172q12,-8 18,2M1090,196q-6,12 2,18M1096,226q12,8 22,2', '#8d6a24', 3);
    return s;
  }
  s = `<rect width="${W}" height="${H}" fill="url(#${h === 'dia' ? 'or' : 'vespre'})"/>`;
  const fosc = h === 'dia' ? '#a87424' : '#5b2540';
  const clar = h === 'dia' ? '#fff0b8' : '#f2b173';
  // Diapré: rombes amb una flor de punxó a cada un, com els fons d'or de les taules.
  for (let y = 0; y < 780; y += 64) for (let x = 0; x < W + 64; x += 64) {
    s += linia(`M${x},${y}l32,32l-32,32l-32,-32Z`, fosc, 1.6, 'opacity=".55"') + linia(`M${x + 1.6},${y + 1.6}l32,32`, clar, 1.2, 'opacity=".7"');
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${n(x + Math.cos(a) * 8)}" cy="${n(y + 32 + Math.sin(a) * 8)}" r="2.7" fill="${fosc}" opacity=".6"/><circle cx="${n(x + Math.cos(a) * 8 + 1)}" cy="${n(y + 33 + Math.sin(a) * 8)}" r="1.4" fill="${clar}" opacity=".9"/>`; }
  }
  const [sx, sy] = h === 'dia' ? [1090, 170] : [1112, 296];
  for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2; const R = i % 2 ? 150 : 118; s += cami(`M${n(sx + Math.cos(a - 0.07) * 66)},${n(sy + Math.sin(a - 0.07) * 66)}${i % 2 ? `L${n(sx + Math.cos(a) * R)},${n(sy + Math.sin(a) * R)}` : `Q${n(sx + Math.cos(a - 0.12) * 96)},${n(sy + Math.sin(a - 0.12) * 96)} ${n(sx + Math.cos(a + 0.05) * R)},${n(sy + Math.sin(a + 0.05) * R)}`}L${n(sx + Math.cos(a + 0.07) * 66)},${n(sy + Math.sin(a + 0.07) * 66)}Z`, h === 'dia' ? '#f6dc8f' : '#f0a24e', 1.6); }
  s += `<circle cx="${sx}" cy="${sy}" r="62" fill="${h === 'dia' ? '#fbe7a6' : '#f6b65c'}" stroke="${TINTA}" stroke-width="2.4"/>`
    + linia(`M${sx - 30},${sy - 12}q10,-8 20,0M${sx + 10},${sy - 12}q10,-8 20,0M${sx - 2},${sy - 6}l-7,20l9,2M${sx - 18},${sy + 30}q18,10 36,0`, '#8a5418', 3) + `<circle cx="${sx - 20}" cy="${sy - 6}" r="3.4" fill="#8a5418"/><circle cx="${sx + 20}" cy="${sy - 6}" r="3.4" fill="#8a5418"/>`;
  return s;
}

const FOSC = '#33262b';
/** Finestres amb llum: es tornen a pintar damunt la nit, perquè la gradació no les apagui. */
const enceses: { d: string; x: number; y: number }[] = [];
const encén = (d: string, x: number, y: number): void => { if (!enceses.some((f) => f.d === d)) enceses.push({ d, x, y }); };

function finestra(x: number, y: number, w: number, h: number, nit: boolean, llumDins: boolean, pedra: string, tipus: 'plana' | 'coronella' | 'arc'): string {
  const dins = FOSC;
  const amb = nit && llumDins;
  if (tipus === 'coronella') {
    const a = (q: number): string => `M${q},${y + h}V${y + h * 0.36}Q${q},${y + h * 0.1} ${q + w * 0.22},${y}Q${q + w * 0.44},${y + h * 0.1} ${q + w * 0.44},${y + h * 0.36}V${y + h}Z`;
    if (amb) { encén(a(x), x + w * 0.22, y + h * 0.6); encén(a(x + w * 0.56), x + w * 0.78, y + h * 0.6); }
    return cami(`M${x - 10},${y - 14}h${w + 20}v14h-${w + 20}z`, llum(pedra, 0.4), 2.6) + cami(a(x), dins, 2.6) + cami(a(x + w * 0.56), dins, 2.6)
      + cami(`M${x + w * 0.46},${y + h * 0.34}h${w * 0.08}v${h * 0.66}h-${w * 0.08}z`, '#f1e6d0', 2.2) + cami(`M${x + w * 0.42},${y + h * 0.3}h${w * 0.16}v${h * 0.07}h-${w * 0.16}z`, '#f1e6d0', 2.2) + cami(`M${x - 8},${y + h}h${w + 16}v10h-${w + 16}z`, llum(pedra, 0.4), 2.6);
  }
  if (amb) encén(tipus === 'arc' ? `M${x},${y + h}V${y + w / 2}A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2}V${y + h}Z` : `M${x},${y}h${w}v${h}h-${w}z`, x + w / 2, y + h / 2);
  if (tipus === 'arc') return cami(`M${x - 8},${y + h}V${y + w / 2}A${w / 2 + 8},${w / 2 + 8} 0 0 1 ${x + w + 8},${y + w / 2}V${y + h}Z`, llum(pedra, 0.35), 2.6) + cami(`M${x},${y + h}V${y + w / 2}A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2}V${y + h}Z`, dins, 2.6);
  return cami(`M${x - 7},${y - 8}h${w + 14}v${h + 14}h-${w + 14}z`, llum(pedra, 0.35), 2.4) + cami(`M${x},${y}h${w}v${h}h-${w}z`, dins, 2.4)
    + forma(`M${x - w * 0.62},${y + 2}l${w * 0.6},-2v${h}l-${w * 0.6},8z`, '#5f7a5a', linia(`M${x - w * 0.42},${y}v${h + 8}M${x - w * 0.22},${y}v${h + 8}`, '#33472f', 2.2), 2.4);
}

/** Casa en perspectiva ingènua: una façana i un costat obert cap a la plaça. dir = 1, el costat cau a la dreta. */
function casa(x: number, y: number, w: number, base: number, fons: number, dir: 1 | -1, color: string, o: { nit: boolean; teula?: string; pisos: string[]; portal?: boolean; merlets?: boolean; llums?: number[]; brancals?: boolean }): string {
  const xc = dir === 1 ? x + w : x; // aresta que toca la plaça
  const xf = xc + dir * fons;
  const cau = fons * 0.42;
  const teula = o.teula ?? '#b9502f';
  let s = '';
  const costat = poli([[xc, y], [xf, y + cau * 0.55], [xf, base - cau], [xc, base]]);
  s += forma(costat, ombra(color, 0.3), pedres(xc, y, xf, base, ombra(color, 0.42), dir), 3);
  s += forma(`M${x},${y}h${w}V${base}h-${w}Z`, color, pedres(x, y, x + w, base, ombra(color, 0.17), 0) + cami(`M${x},${base - 34}h${w}v40h-${w}z`, ombra(color, 0.14)), 3.2);
  // Teulada: vessant cap a nosaltres amb filades de teules.
  if (o.merlets) {
    for (let i = 0; i < Math.floor(w / 44); i++) s += cami(`M${x + 6 + i * 44},${y}v-34l13,-14l13,14v34z`, llum(color, 0.2), 2.8);
    s += cami(`M${x - 6},${y - 4}h${w + 12}v14h-${w + 12}z`, llum(color, 0.35), 2.8);
  } else {
    const p: Punt[] = dir === 1 ? [[x - 18, y + 10], [x + w + 14, y + 10], [x + w - 26, y - 74], [x + 14, y - 74]] : [[x - 14, y + 10], [x + w + 18, y + 10], [x + w - 14, y - 74], [x + 26, y - 74]];
    let t = '';
    for (let i = 0; i <= Math.ceil(w / 20) + 2; i++) { const u = i / (Math.ceil(w / 20) + 2); const [a, b] = [(p[0] as Punt)[0] + ((p[1] as Punt)[0] - (p[0] as Punt)[0]) * u, (p[3] as Punt)[0] + ((p[2] as Punt)[0] - (p[3] as Punt)[0]) * u]; t += linia(`M${n(b)},${y - 74}L${n(a)},${y + 10}`, ombra(teula, 0.45), 3) + linia(`M${n(b + 6)},${y - 74}L${n(a + 7)},${y + 10}`, llum(teula, 0.28), 3); }
    for (const v of [0.3, 0.55, 0.8]) t += linia(`M${x - 30},${y - 74 + 84 * v}h${w + 60}`, ombra(teula, 0.3), 2.4, 'stroke-dasharray="12 8"');
    s += cami(poli(dir === 1 ? [[x + w + 14, y + 10], [x + w - 26, y - 74], [xf + 6, y + cau * 0.5]] : [[x - 14, y + 10], [x + 26, y - 74], [xf - 6, y + cau * 0.5]]), ombra(teula, 0.35), 2.8) + forma(poli(p), teula, t, 3);
    for (let i = 0; i < Math.floor(w / 30); i++) s += cami(`M${x + 6 + i * 30},${y + 10}h12v12h-12z`, '#5b3a22', 2);
  }
  const alt = (base - y - (o.portal ? 210 : 60)) / o.pisos.length;
  let k = 0;
  o.pisos.forEach((fila, i) => {
    const m = fila.length;
    [...fila].forEach((f, j) => {
      const cx = x + (w * (j + 1)) / (m + 1);
      const yy = y + 38 + i * alt;
      const hh = Math.min(alt * 0.6, 96);
      const enc = (o.llums ?? []).includes(k++);
      if (f === 'c') s += finestra(cx - 32, yy, 64, hh, o.nit, enc, color, 'coronella');
      if (f === 'p') s += finestra(cx - 17, yy, 36, hh * 0.8, o.nit, enc, color, 'plana');
      if (f === 'a') s += finestra(cx - 19, yy, 38, hh * 0.85, o.nit, enc, color, 'arc');
    });
  });
  if (o.portal) {
    const nA = Math.max(1, Math.floor(w / 150)); const aw = Math.min(104, w / nA - 40);
    for (let i = 0; i < nA; i++) {
      const cx = x + (w * (i + 0.5)) / nA; const top = base - 176;
      let dov = '';
      for (let j = 0; j < 9; j++) { const a = Math.PI + (j / 8) * Math.PI; dov += linia(`M${n(cx + Math.cos(a) * aw / 2)},${n(top + aw / 2 + Math.sin(a) * aw / 2)}L${n(cx + Math.cos(a) * (aw / 2 + 26))},${n(top + aw / 2 + Math.sin(a) * (aw / 2 + 26))}`, ombra(color, 0.5), 2.2); }
      s += cami(`M${n(cx - aw / 2 - 26)},${base}V${n(top + aw / 2)}A${n(aw / 2 + 26)},${n(aw / 2 + 26)} 0 0 1 ${n(cx + aw / 2 + 26)},${n(top + aw / 2)}V${base}Z`, llum(color, 0.3), 2.8) + dov
        + cami(`M${n(cx - aw / 2)},${base}V${n(top + aw / 2)}A${n(aw / 2)},${n(aw / 2)} 0 0 1 ${n(cx + aw / 2)},${n(top + aw / 2)}V${base}Z`, FOSC, 2.8)
        + forma(`M${n(cx - aw / 2)},${base}V${n(top + aw / 2 + 4)}Q${n(cx - aw / 2 + 6)},${n(top + 16)} ${n(cx - aw * 0.16)},${n(top + 8)}V${base - 8}Z`, '#7b4b28', linia(`M${n(cx - aw * 0.38)},${top}V${base}M${n(cx - aw * 0.27)},${top}V${base}`, '#46280f', 2.4) + linia(`M${n(cx - aw / 2)},${base - 40}h${n(aw * 0.36)}M${n(cx - aw / 2)},${base - 110}h${n(aw * 0.36)}`, '#1f1512', 5), 2.6);
    }
  }
  return s;
}

function pedres(x0: number, y0: number, x1: number, y1: number, c: string, dir: 0 | 1 | -1): string {
  const r = atzar(Math.round(x0 * 3 + y0)); let s = '';
  const [a, b] = [Math.min(x0, x1), Math.max(x0, x1)];
  for (let y = y0 + 26, f = 0; y < y1; y += 26, f++) {
    const k = dir ? (b - a) * 0.12 * (1 - (2 * (y - y0)) / (y1 - y0)) : 0;
    for (let x = a + (f % 2) * 26; x < b; x += 52) if (r() > 0.45) s += linia(`M${n(x)},${n(y + (dir === 1 ? k : 0))}h${n(24 + r() * 26)}${r() > 0.5 ? 'v-24' : ''}`, c, 2, 'opacity=".8"');
  }
  return s;
}

/** La Seu i les cases baixes: el que es veu cap al sud. */
export function fons(nit: boolean): string {
  let s = '';
  // La Seu: nau alta, contraforts espessos, campanar quadrat i ponent per acabar, amb la bastida.
  const p = '#e2bd86';
  let seu = forma('M600,640V322H1010V640Z', p, '', 3.2);
  for (let i = 0; i < 9; i++) {
    const x = 612 + i * 45;
    seu += cami(`M${x + 17},${640}V${392}q9,-26 18,0V${640}Z`, '#5b3d3a', 2.2);
    seu += forma(`M${x - 5},640V300l9,-34l9,34V640Z`, llum(p, i % 2 ? 0.28 : 0.12), cami(`M${x + 5},300V640h9V300z`, ombra(p, 0.3)) + linia(`M${x - 6},400h20M${x - 6},500h20`, ombra(p, 0.45), 2.2), 2.6);
    seu += linia(`M${x + 4},266v-15M${x - 1},257h10`, TINTA, 2.6);
  }
  seu += forma('M640,322V250H978V322Z', llum(p, 0.2), Array.from({ length: 8 }, (_, i) => `<circle cx="${662 + i * 42}" cy="288" r="12" fill="#5b3d3a" stroke="${TINTA}" stroke-width="2.2"/>`).join(''), 3) + forma('M630,254L654,216H964L988,254Z', '#b9502f', Array.from({ length: 22 }, (_, i) => linia(`M${640 + i * 16},214v42`, '#74301f', 2.4)).join(''), 3);
  for (let i = 0; i < 8; i++) seu += linia(`M${612 + i * 45 + 4},330Q${632 + i * 45},290 ${650 + i * 45},270`, ombra(p, 0.45), 5);
  seu += forma('M716,254V148H784V254Z', llum(p, 0.1), cami('M734,232v-46q15,-26 30,0v46z', '#5b3d3a', 2.4) + cami('M762,148h30v110h-30z', ombra(p, 0.28), 0, 'opacity=".7"'), 3) + forma('M706,150h88v-14h-88z', llum(p, 0.35), '', 2.8);
  for (let i = 0; i < 5; i++) seu += cami(`M${709 + i * 18},136v-16h10v16z`, llum(p, 0.35), 2.4);
  // Bastida a ponent
  seu += linia('M1024,640V300M1064,640V330M1010,360h70M1010,440h70M1010,520h70M1010,360L1064,440M1064,440L1016,520', '#5b3a22', 6) + linia('M1024,640V300M1064,640V330M1010,360h70M1010,440h70M1010,520h70', '#a87a45', 3) + linia('M1024,300L1056,268M1056,268v40', '#5b3a22', 5);
  s += seu;
  // Cases baixes davant La Seu
  const colors = ['#d9a08a', '#e6cf9f', '#b9b49a', '#dcb277', '#cf8f7a', '#e9d9b4', '#c7a98a', '#d9b98c'];
  const r = atzar(21);
  for (let i = 0; i < 13; i++) {
    const x = 392 + i * 66; const y = 560 + r() * 52; const c = colors[i % colors.length] as string; const w = 72;
    s += forma(`M${x},${n(y)}h${w}V800h-${w}Z`, c, '', 2.6) + cami(`M${x + w - 14},${n(y)}h14V800h-14z`, ombra(c, 0.28))
      + forma(poli([[x - 6, y + 4], [x + w + 6, y + 4], [x + w - 8, y - 26], [x + 8, y - 26]]), '#b9502f', Array.from({ length: 8 }, (_, j) => linia(`M${x + j * 11},${n(y - 28)}v36`, '#74301f', 2.2)).join(''), 2.6);
    s += cami(`M${x + 18},${n(y + 26)}h13v20h-13z`, FOSC, 2) + cami(`M${x + 42},${n(y + 58)}h13v20h-13z`, FOSC, 2);
    if (nit && i % 3 === 1 && x > 530 && x < 1030) encén(`M${x + 18},${n(y + 26)}h13v20h-13z`, x + 24, y + 36);
  }
  // Xiprers i palmera
  for (const [x, y, q] of [[470, 600, 1], [1002, 596, 1.1]] as const) s += grup(forma('M0,60C-22,40 -18,-30 0,-90C18,-30 22,40 0,60Z', '#3f6241', linia('M-8,30Q-2,-20 0,-70M8,34Q6,-10 2,-50', '#6f9560', 3), 2.8), `translate(${x},${y}) scale(${q})`);
  if (!nit) s += gavina(560, 190, 1.1) + gavina(500, 240, 0.8) + gavina(900, 130, 0.9);
  return s;
}

export function cases(nit: boolean): string {
  const t = nit;
  return casa(330, 420, 150, 800, 60, 1, '#cf8f7a', { nit: t, pisos: ['pp', 'p'] })
    + casa(1130, 400, 160, 800, 60, -1, '#e6cf9f', { nit: t, pisos: ['aaaa', 'pppp'], llums: [0] })
    + casa(120, 300, 250, 860, 70, 1, '#e8d2a2', { nit: t, pisos: ['cc', 'p'], portal: true, llums: [1] })
    + casa(1250, 270, 240, 860, 70, -1, '#c98873', { nit: t, pisos: ['caa', 'ppp'], portal: true, merlets: true, llums: [3] })
    + casa(-70, 180, 220, 930, 90, 1, '#b7b79c', { nit: t, pisos: ['a', 'c'], portal: true, llums: [1] })
    + casa(1430, 190, 260, 930, 90, -1, '#e3b98a', { nit: t, pisos: ['p', 'c'], portal: true, llums: [1] });
}

export function terra(): string {
  const r = atzar(77); const c = '#d9b487'; let d = '';
  for (let y = 800; y < H; y += 0) {
    const h = 20 + (y - 800) * 0.09; const w = h * 2.7;
    for (let x = -w + r() * w; x < W + w; x += w * (0.92 + r() * 0.25)) {
      const k = r(); const q = mescla(k > 0.5 ? llum(c, (k - 0.5) * 0.5) : ombra(c, (0.5 - k) * 0.32), '#b98a7a', r() * 0.22);
      d += cami(corba([[x + 3, y + h * 0.5], [x + w * 0.2, y + 2], [x + w * 0.75, y + 3], [x + w - 4, y + h * 0.5], [x + w * 0.75, y + h - 2], [x + w * 0.2, y + h - 3]], true), q) ;
    }
    y += h;
  }
  let h = '';
  for (let i = 0; i < 26; i++) { const [x, y] = [r() * W, 870 + r() * 320]; h += linia(`M${n(x)},${n(y)}q-4,-12 -9,-16M${n(x)},${n(y)}q0,-14 1,-20M${n(x)},${n(y)}q5,-10 11,-14`, '#5f7a45', 3); }
  return forma(`M-10,800H${W + 10}V${H + 10}H-10Z`, ombra(c, 0.22), d + h, 3);
}

const taula = (x: number, y: number, w: number, d: number, dins = ''): string => {
  const f = '#8a5a30';
  const cama = (q: number, z: number): string => linia(`M${q - 16},${z}L${q + 12},${z - 104}M${q + 24},${z}L${q - 4},${z - 104}`, TINTA, 13) + linia(`M${q - 16},${z}L${q + 12},${z - 104}M${q + 24},${z}L${q - 4},${z - 104}`, '#a87443', 7.5);
  return cama(x + 34, y + 110) + cama(x + w - 40, y + 110) + forma(poli([[x + d, y - d * 0.7], [x + w - d * 0.4, y - d * 0.7], [x + w, y], [x, y]]), llum(f, 0.25), linia(`M${x},${y - d * 0.24}h${w}M${x},${y - d * 0.48}h${w}`, ombra(f, 0.2), 2.2), 3) + cami(`M${x},${y}h${w}v16h-${w}z`, f, 3) + dins;
};

/** Vela de barca estesa damunt una parada. */
function vela(x: number, y: number, w: number, c: string, ratlla: string, pals: number): string {
  const pal = (q: number, a: number, b: number): string => linia(`M${q},${a}V${b}`, TINTA, 15) + linia(`M${q},${a}V${b}`, '#9a6a3a', 9) + linia(`M${q - 2},${a}V${b}`, '#c79a63', 2.4);
  const d = `M${x},${y + 62}C${x + w * 0.1},${y + 18} ${x + w * 0.16},${y} ${x + w * 0.2},${y - 14}C${x + w * 0.4},${y + 18} ${x + w * 0.7},${y + 14} ${x + w * 0.92},${y - 18}C${x + w * 0.96},${y + 14} ${x + w * 0.98},${y + 40} ${x + w},${y + 60}C${x + w * 0.84},${y + 92} ${x + w * 0.7},${y + 66} ${x + w * 0.52},${y + 90}C${x + w * 0.34},${y + 72} ${x + w * 0.18},${y + 98} ${x},${y + 62}Z`;
  let r = '';
  for (let i = 0; i < 6; i++) r += cami(tub([[x + w * (0.22 + i * 0.14), y - 30], [x + w * (0.16 + i * 0.15), y + 30], [x + w * (0.08 + i * 0.165), y + 110]], [w * 0.035, w * 0.045, w * 0.06], 8, true), ratlla);
  return pal(x + w * 0.2, y - 14, y + pals - 60) + pal(x + w * 0.92, y - 16, y + pals - 60)
    + { toString: () => forma(d, c, r + canó([[x + w * 0.3, y - 6], [x + w * 0.27, y + 40], [x + w * 0.22, y + 100]], 20, c, 0.25) + canó([[x + w * 0.62, y], [x + w * 0.62, y + 40], [x + w * 0.6, y + 100]], 24, c, 0.25) + canó([[x + w * 0.86, y - 6], [x + w * 0.88, y + 40], [x + w * 0.88, y + 100]], 20, c, 0.25), 3.2) }.toString()
    + pal(x + 14, y + 56, y + pals) + pal(x + w - 14, y + 54, y + pals);
}

const gerra = (x: number, y: number, k: number, c = '#b5653a'): string => grup(linia('M-24,-92q-26,8 -16,34M24,-92q26,8 16,34', TINTA, 11) + linia('M-24,-92q-26,8 -16,34M24,-92q26,8 16,34', c, 5.5) + forma('M-16,-112H16L14,-94C44,-78 44,-36 18,0H-18C-44,-36 -44,-78 -14,-94Z', c, cami('M12,-100C40,-76 38,-30 14,4H40V-100Z', ombra(c, 0.3)) + linia('M-28,-62q28,10 56,0M-28,-52q28,10 56,0', llum(c, 0.45), 3) + linia('M-20,-74q-6,20 2,40', llum(c, 0.5), 4), 3) + cami('M-20,-116h40v8h-40z', llum(c, 0.2), 2.6), `translate(${x},${y}) scale(${k})`);

const munt = (x: number, y: number, r: number, c: string, files: number, fulla = false): string => {
  let s = '';
  for (let f = 0; f < files; f++) for (let i = 0; i < files + 2 - f; i++) { const [a, b] = [x + (i - (files + 1 - f) / 2) * r * 1.85, y - f * r * 1.35]; s += `<circle cx="${n(a)}" cy="${n(b)}" r="${r}" fill="${mescla(c, llum(c), ((i * 7 + f * 3) % 5) / 9)}" stroke="${TINTA}" stroke-width="2.2"/><circle cx="${n(a - r * 0.3)}" cy="${n(b - r * 0.35)}" r="${r * 0.26}" fill="${llum(c, 0.7)}"/>` + (fulla ? cami(`M${n(a)},${n(b - r)}q${r * 0.7},-${r} ${r * 1.1},-${r * 0.3}q-${r * 0.6},${r * 0.6} -${r * 1.1},${r * 0.3}z`, '#4d7a45', 1.8) : ''); }
  return s;
};

const nap = (x: number, y: number): string => cami(`M${x},${y - 14}q-4,-26 -14,-32M${x},${y - 14}q2,-26 8,-34M${x},${y - 14}q8,-20 20,-22`, 'none', 5) + linia(`M${x},${y - 14}q-4,-26 -14,-32M${x},${y - 14}q2,-26 8,-34M${x},${y - 14}q8,-20 20,-22`, '#5f8f4a', 3.4) + forma(`M${x - 15},${y - 8}C${x - 10},${y - 22} ${x + 10},${y - 22} ${x + 15},${y - 8}C${x + 14},${y + 6} ${x + 3},${y + 10} ${x},${y + 22}C${x - 3},${y + 10} ${x - 14},${y + 6} ${x - 15},${y - 8}Z`, '#f0e4d0', cami(`M${x - 18},${y - 24}h36v16h-36z`, '#a8557a'), 2.4);

const peix = (x: number, y: number, c = '#9fb0b0'): string => forma(`M${x - 34},${y}C${x - 18},${y - 15} ${x + 10},${y - 12} ${x + 22},${y}L${x + 38},${y - 11}V${y + 11}L${x + 22},${y}C${x + 10},${y + 12} ${x - 18},${y + 13} ${x - 34},${y}Z`, c, linia(`M${x - 14},${y - 9}q6,9 0,18M${x - 4},${y - 2}h20M${x - 4},${y + 4}h16`, ombra(c, 0.5), 2), 2.2) + `<circle cx="${x - 24}" cy="${y - 2}" r="2.2" fill="${TINTA}"/>`;

const rotlle = (x: number, y: number, c: string): string => forma(`M${x},${y}h84v26h-84z`, c, linia(`M${x},${y + 9}h84M${x},${y + 18}h84`, ombra(c, 0.35), 2.4) + linia(`M${x},${y + 4}h84`, llum(c, 0.5), 2.4), 2.6) + `<ellipse cx="${x}" cy="${y + 13}" rx="8" ry="13" fill="${llum(c, 0.25)}" stroke="${TINTA}" stroke-width="2.6"/><path d="M${x - 3},${y + 13}a4,7 0 1 0 5,-6" fill="none" stroke="${TINTA}" stroke-width="1.8"/>`;

export const LLOC_AINA = { x: 230, y: 610, k: 0.47 } as const;
export const LLOC_FORNERA = { x: 960, y: 590, k: 0.47 } as const;
const posa = (cos: string, x: number, y: number, k: number, mirall = false): string => grup(cos, mirall ? `translate(${x + 600 * k},${y}) scale(${-k},${k})` : `translate(${x},${y}) scale(${k})`);

/** Parades: el que hi ha darrere de la gent (veles i pals). */
export function veles(nit: boolean): string {
  if (nit) return '';
  return vela(150, 520, 420, '#f0e4c8', '#a83d2a', 470) + vela(1000, 500, 440, '#f0e4c8', '#3f6f8f', 480);
}
export function gentDarrere(): string {
  return posa(figura(PAGES), 604, 556, 0.33, true) + posa(figura(ESPICIER, 'content'), 736, 552, 0.34) + posa(figura(COMPRADORA), 836, 580, 0.35, false);
}
export const aina = (): string => posa(figura(AINA), LLOC_AINA.x, LLOC_AINA.y, LLOC_AINA.k);
export const fornera = (): string => posa(figura(FORNERA, 'content'), LLOC_FORNERA.x + 130, LLOC_FORNERA.y, LLOC_FORNERA.k);

export function parades(nit: boolean): string {
  if (nit) return taula(170, 990, 400, 60) + taula(1010, 1000, 430, 60) + cove(330, 1064, 96, 62) + cami('M1030,950l30,-8l12,10l-26,10z', '#8a8f6a', 2.2) + col(560, 1140, 20) + col(600, 1156, 15);
  const roba = rotlle(196, 938, '#2f5f8c') + rotlle(210, 914, '#b5432c') + rotlle(196, 966, '#6d7a35') + rotlle(222, 890, '#d6a33f');
  const drap = forma('M330,962C380,940 470,944 520,960L530,1060C500,1046 480,1074 450,1056C420,1076 390,1050 340,1070Z', '#7b3b63', canó([[380, 950], [376, 1000], [372, 1090]], 16, '#7b3b63') + canó([[450, 950], [456, 1000], [460, 1090]], 16, '#7b3b63') + [350, 390, 430, 470, 510].map((x, i) => `<path d="M${x},${984 + (i % 2) * 26}l8,-10l8,10l-8,10z" fill="#d6ad4f"/>`).join(''), 3);
  const verdura = munt(1080, 968, 14, '#e08a2c', 3, true) + col(1176, 960, 28) + col(1226, 958, 28) + col(1200, 932, 28) + [1282, 1312, 1342].map((x) => nap(x, 962)).join('') + munt(1396, 972, 11, '#c9a27a', 3);
  return taula(170, 990, 400, 60, roba + drap) + taula(1010, 1000, 430, 60, verdura)
    + gerra(84, 1070, 1) + gerra(136, 1092, 0.8, '#8d8a5a')
    + grup(cove(0, 0, 120, 66) + peix(-24, -4) + peix(16, -10, '#b9b3a0') + peix(-6, -20), 'translate(1486,1050)')
    + grup(cove(0, 0, 110, 70) + munt(0, -4, 12, '#7a5236', 2), 'translate(960,1040)');
}

export function davant(nit: boolean, genere: 'm' | 'f' = 'f'): string {
  if (nit) return posa(infant(genere), 1000, 720, 0.4) + grup(ca(true), 'translate(690,1140) scale(1.15)');
  return posa(infant(genere), 506, 692, 0.42) + grup(ca(false), 'translate(850,1150) scale(1.05)');
}

const halo = (x: number, y: number, r: number): string => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="url(#halo)"/>`;

/** Finestres enceses, pintades damunt la gradació. S'ha de cridar després de `fons` i `cases`. */
export function llums(força: number): string {
  return `<g opacity="${força}">` + enceses.map((f) => halo(f.x, f.y, 74)).join('') + enceses.map((f) => cami(f.d, '#f6bb55', 2.6)).join('') + '</g>';
}
export const haloInfant = (): string => `<g opacity=".8">${halo(1156, 1010, 330)}</g>`;
export const llanterna = (): string => grup(linia('M0,-40V-16', TINTA, 4) + forma('M-15,-16H15L20,34H-20Z', '#ffd98a', cami('M0,24q-10,-12 0,-30q10,18 0,30z', '#fff6d6'), 3.4) + cami('M-20,-20L0,-34L20,-20Z', '#6b4a22', 3) + cami('M-22,34h44v8h-44z', '#6b4a22', 3), 'translate(1164,1010)');

/** Marc de retaule: arc conopial amb fulles d'or. Tapa només les vores. */
export function marc(nit: boolean): string {
  const o = nit ? '#8f7340' : '#d8a945'; const t = 26;
  const arc = `M${t},430C${t},190 ${W * 0.2},96 ${W * 0.36},84C${W * 0.44},78 ${W * 0.48},60 ${W / 2},${t}C${W * 0.52},60 ${W * 0.56},78 ${W * 0.64},84C${W * 0.8},96 ${W - t},190 ${W - t},430`;
  const blau = nit ? '#101a38' : '#2c4a7c';
  let s = '';
  const carcanyol = `M0,0H${W}V${H}H${W - t}V430C${W - t},190 ${W * 0.8},96 ${W * 0.64},84C${W * 0.56},78 ${W * 0.52},60 ${W / 2},${t}C${W * 0.48},60 ${W * 0.44},78 ${W * 0.36},84C${W * 0.2},96 ${t},190 ${t},430V${H}H0Z`;
  let f = '';
  const fulla = 'M0,4C-3,-6 -22,-2 -25,-15C-16,-14 -15,-21 -19,-31C-9,-28 -5,-35 0,-46C5,-35 9,-28 19,-31C15,-21 16,-14 25,-15C22,-2 3,-6 0,4Z';
  let mig = linia('M34,300C60,170 150,70 470,34', TINTA, 9) + linia('M34,300C60,170 150,70 470,34', o, 5.5);
  for (const [x, y, a, k] of [[37, 285, 62, 0.8], [52, 226, -40, 0.95], [74, 178, 78, 0.9], [106, 134, -30, 1.15], [152, 98, 100, 0.8], [206, 74, -14, 1], [280, 56, 20, 0.7], [360, 44, 175, 0.6], [470, 34, 80, 0.75]] as const)
    mig += grup(cami(fulla, o, 2.6) + linia('M0,0V-36M0,-12L-14,-16M0,-12L14,-16', ombra(o, 0.5), 2), `translate(${x},${y}) rotate(${a}) scale(${k})`);
  for (const [x, y] of [[60, 60], [30, 120], [110, 28], [200, 24], [300, 20]] as const) mig += `<circle cx="${x}" cy="${y}" r="5" fill="${llum(o, 0.4)}" stroke="${TINTA}" stroke-width="2"/>`;
  f = mig + grup(mig, `translate(${W},0) scale(-1,1)`);
  s = forma(carcanyol, blau, f, 0) + linia(arc + `V${H - 13}H${t}Z`, TINTA, 26) + linia(arc + `V${H - 13}H${t}Z`, o, 19) + linia(arc + `V${H - 13}H${t}Z`, llum(o, 0.55), 4) + linia(arc + `V${H - 13}H${t}Z`, ombra(o, 0.5), 3, 'stroke-dasharray="2 13" transform="translate(4,4)"');
  return s;
}
