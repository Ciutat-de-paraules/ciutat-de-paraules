// Figures de cos sencer a la manera de la pintura gòtica sobre taula: colors plans, plecs marcats,
// front alt, ulls d'ametlla i dits llargs. Cada figura es dibuixa dins 600 × 1200, amb els peus a y = 1160.
import { cami, canó, corba, forma, grup, linia, llum, mescla, ombra, plec, tub, TINTA, type Punt } from './pinzell.ts';

export type Expressio = 'neutre' | 'content' | 'contrariat';

export interface Cap {
  pell: string; cabell: string; galta?: number; edat?: number; pigues?: boolean; barba?: string;
  toca?: 'mocador' | 'cofia' | 'gorra' | 'bonet' | 'caputxa'; colorToca?: string;
  /** Eixample la cara (1 = normal). */
  amplada?: number;
}

function ull(x: number, y: number, w: number, c: Cap, e: Expressio, lluny: boolean): string {
  const o = e === 'content' ? 0.62 : e === 'contrariat' ? 0.72 : 0.92;
  const h = w * 0.33 * o;
  const forat = `M${x - w / 2},${y + 2}Q${x - w * 0.12},${y - h * 1.7} ${x + w / 2},${y + 1}Q${x + w * 0.05},${y + h * 1.25} ${x - w / 2},${y + 2}Z`;
  const ix = x - w * (lluny ? 0.08 : 0.1);
  return forma(forat, '#f6ecd6',
    `<circle cx="${ix}" cy="${y - 0.5}" r="${w * 0.235}" fill="#4b2d1b"/><circle cx="${ix}" cy="${y - 0.5}" r="${w * 0.12}" fill="#160c08"/><circle cx="${ix - w * 0.08}" cy="${y - w * 0.09}" r="${w * 0.055}" fill="#fff8e6"/>`, 0)
    + linia(`M${x - w / 2 - 1},${y + 2}Q${x - w * 0.12},${y - h * 1.75} ${x + w / 2 + 3},${y + 1.5}`, TINTA, 3.4)
    + linia(`M${x - w / 2 + 1},${y - h - 4}Q${x},${y - h * 1.7 - 7} ${x + w / 2},${y - h * 0.8 - 3}`, ombra(c.pell, 0.42), 2)
    + linia(`M${x - w * 0.38},${y + h * 1.1 + 1}Q${x},${y + h * 1.6 + 2} ${x + w * 0.42},${y + h * 0.9 + 1}`, ombra(c.pell, 0.45), 1.8)
    + (e === 'content' ? linia(`M${x - w * 0.42},${y + h * 2 + 5}Q${x},${y + h * 2.4 + 8} ${x + w * 0.45},${y + h * 1.6 + 4}`, ombra(c.pell, 0.28), 2) : '')
    + ((c.edat ?? 0) > 0.4 && !lluny ? linia(`M${x + w * 0.62},${y - 3}l11,-5M${x + w * 0.63},${y + 3}l12,1M${x + w * 0.6},${y + 8}l9,6`, ombra(c.pell, 0.38), 1.6) : '');
}

/** Cap de tres quarts, mirant cap a l'esquerra. Origen al centre de la cara; fa uns 200 d'alt. */
export function cap(c: Cap, e: Expressio): string {
  const p = c.pell;
  const s1 = mescla(ombra(p, 0.3), '#6f7a4a', 0.3); // verdaccio: l'ombra verdosa de davall la carn
  const cara = 'M-55,-62C-64,-38 -58,-22 -56,-8C-58,4 -62,16 -58,32C-56,50 -48,68 -35,84C-26,95 -10,99 1,93C26,82 48,62 57,32C66,8 66,-24 58,-58C44,-108 -36,-112 -55,-62Z';
  const cella = e === 'contrariat' ? ['M-52,-27Q-38,-36 -25,-22', 'M-2,-20Q16,-38 38,-26'] : e === 'content' ? ['M-54,-27Q-42,-42 -26,-33', 'M-6,-33Q14,-47 38,-30'] : ['M-54,-24Q-42,-35 -26,-28', 'M-6,-28Q14,-39 38,-25'];
  const boca = e === 'content'
    ? forma('M-46,56Q-26,60 4,51Q-6,70 -24,70Q-38,69 -46,56Z', '#8d3429', cami('M-44,56Q-26,60 2,52Q-4,61 -22,63Q-38,63 -44,56Z', '#f7ecd4'), 1.6) + linia('M-36,75q12,4 22,-1', ombra(p, 0.35), 2)
      + linia('M-49,54Q-27,61 8,48', '#5a1f1a', 2.4) + linia('M10,42q5,5 2,12', ombra(p, 0.4), 2)
    : e === 'contrariat'
      ? cami('M-42,66Q-32,58 -25,61Q-12,57 -2,67Q-14,63 -23,65Q-34,63 -42,66Z', '#a8493c') + cami('M-36,67Q-24,63 -8,67Q-20,76 -36,67Z', '#bd6352') + linia('M-44,68Q-24,61 0,69', '#5a1f1a', 2.4)
      : cami('M-43,62Q-34,55 -26,59Q-12,54 0,61Q-20,65 -43,62Z', '#a8493c') + cami('M-39,63Q-20,66 -6,62Q-18,75 -30,72Q-36,70 -39,63Z', '#c06a57') + linia('M-45,61Q-22,66 3,59', '#5a1f1a', 2.4);
  const vell = (c.edat ?? 0) > 0.4
    ? linia('M-10,34Q8,42 10,58', ombra(p, 0.36), 2) + linia('M-34,-58Q-6,-66 28,-56M-30,-68Q0,-76 24,-68', ombra(p, 0.2), 1.6) : '';
  const pigues = c.pigues ? [[-50, 24], [-43, 30], [-48, 36], [2, 27], [10, 22], [17, 30], [24, 24], [8, 34], [30, 32], [-28, 14], [-22, 22], [20, 39]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9" fill="${ombra(p, 0.42)}"/>`).join('') : '';
  const barba = c.barba ? cami('M58,10C52,30 38,40 14,42Q-10,36 -26,46Q-44,42 -55,44C-54,78 -36,116 -10,120C24,118 62,70 62,10Z', c.barba)
    + linia('M-30,80q-6,18 4,32M-8,82q-2,20 4,32M16,72q2,20 -2,36M36,56q2,18 -6,34', ombra(c.barba, 0.5), 2) + cami('M-43,64Q-20,58 0,62Q-20,76 -43,64Z', '#a8493c') : '';
  const dins =
    cami('M58,-60C62,-10 60,40 8,100L80,90L80,-70Z', s1, 0, 'opacity=".55"')
    + cami('M-60,40C-46,78 -20,92 6,90L10,110L-60,110Z', s1, 0, 'opacity=".4"')
    + `<ellipse cx="20" cy="30" rx="30" ry="23" fill="url(#galta)" opacity="${(c.galta ?? 0.32) * 2}"/><ellipse cx="-51" cy="28" rx="16" ry="20" fill="url(#galta)" opacity="${(c.galta ?? 0.32) * 2}"/>`
    + `<ellipse cx="-14" cy="-58" rx="40" ry="26" fill="url(#front)"/><ellipse cx="-20" cy="86" rx="13" ry="7" fill="${llum(p, 0.5)}" opacity=".6"/>`
    + cami('M-20,-22C-19,-6 -16,10 -14,24C-11,32 -16,36 -24,35C-22,20 -25,0 -20,-22Z', s1, 0, 'opacity=".6"')
    + cami('M-28,-16C-30,0 -35,14 -34,26L-28,27C-28,12 -26,0 -24,-16Z', llum(p, 0.6), 0, 'opacity=".9"');
  const nas = linia('M-27,-9C-29,4 -35,16 -39,25C-42,33 -35,37 -29,35Q-21,39 -15,33Q-11,28 -15,22', TINTA, 2.5) + linia('M-31,35q5,-3 9,0', '#5a1f1a', 2.4);
  const orella = c.toca === 'mocador' || c.toca === 'cofia' || c.toca === 'caputxa' ? '' : forma('M56,-14C68,-24 78,-12 74,6C72,22 62,32 56,26Z', p, cami('M62,-8q8,2 4,22l-6,4z', s1), 2.5);
  const col = c.cabell;
  const fils = (d: string): string => linia(d, llum(col, 0.22), 2) ;
  const ct = c.colorToca ?? '#efe3c8';
  let dr = ''; // davant de la cara
  let bk = ''; // darrere
  if (c.toca === 'mocador') {
    bk = forma('M40,-80C92,-70 108,-10 92,50C98,86 120,108 132,140C104,140 84,120 70,96C54,112 60,130 48,146C34,120 36,92 48,60Z', ct, plec([[74, -60], [84, 0], [76, 60]], 16, ct) + plec([[92, 60], [100, 96], [116, 128]], 12, ct), 3);
    dr = forma('M-54,-48C-52,-78 -30,-88 -10,-88C22,-86 46,-66 52,-28C60,-4 58,26 62,44C74,20 74,-40 56,-78C30,-112 -48,-112 -54,-48Z', col, fils('M-46,-60Q-20,-88 14,-84M-8,-86Q40,-78 56,-20M4,-88Q50,-80 64,0') + ((c.edat ?? 0) > 0.4 ? linia('M20,-78Q52,-60 60,-10M10,-82Q44,-70 54,-34', '#b9ad9c', 2.2) : ''), 2.5)
      + forma('M-62,-58C-66,-116 -10,-140 40,-122C92,-104 104,-40 86,22C80,40 72,52 62,54C74,20 72,-34 48,-66C22,-94 -30,-92 -62,-58Z', ct,
        plec([[-40, -92], [6, -110], [56, -78], [76, -10]], 13, ct, 0.24) + plec([[0, -122], [60, -100], [88, -40], [84, 20]], 11, ct, 0.24), 3)
      + linia('M60,52q10,10 24,4', TINTA, 3);
  } else if (c.toca === 'cofia') {
    bk = forma('M40,-90C100,-80 112,0 84,60C70,80 52,76 46,60Z', ct, plec([[80, -60], [92, 0], [72, 60]], 14, ct), 3)
      + forma('M52,44C74,60 82,90 70,118C62,104 48,96 44,76Z', col, fils('M58,56q14,24 10,52'), 2.5);
    dr = forma('M-55,-46C-54,-80 -30,-90 -10,-86C6,-90 40,-74 48,-36C52,-14 62,0 60,30C70,60 58,74 66,92C46,80 46,50 50,24C46,-10 36,-44 6,-66C-20,-70 -44,-66 -55,-46Z', col, fils('M-50,-56Q-28,-82 -8,-78M-4,-80Q40,-64 50,-10M54,0q8,30 0,60M10,-76Q46,-50 54,20'), 2.5)
      + forma('M-60,-66C-54,-124 14,-142 58,-110C98,-80 98,-10 76,34C66,44 60,40 58,28C68,-20 54,-60 24,-80C-4,-94 -40,-90 -60,-66Z', ct,
        plec([[-30, -106], [30, -104], [70, -50], [72, 14]], 12, ct, 0.24) + linia('M-56,-74Q-30,-98 4,-94Q48,-82 66,-24', ombra(ct, 0.35), 2, 'stroke-dasharray="1 7"'), 3)
      + linia('M66,34Q52,84 14,104', TINTA, 5) + linia('M66,34Q52,84 14,104', ct, 2.6);
  } else {
    bk = forma('M44,-86C96,-70 104,20 84,86C70,96 54,80 48,50Z', col, fils('M70,-50q22,50 8,120M82,-30q14,50 0,90'), 3);
    dr = forma('M-58,-44C-64,-110 -10,-128 30,-116C76,-102 86,-40 74,8C66,14 60,-6 58,-22C52,-46 34,-60 8,-60C-16,-56 -40,-58 -58,-44Z', col, fils('M-50,-62Q-10,-104 40,-96M-40,-62Q10,-84 62,-50M0,-64Q46,-66 68,-14'), 2.8);
    if (c.toca === 'gorra') dr += forma('M-74,-62C-84,-120 -20,-148 36,-136C92,-124 104,-84 92,-54C50,-84 -20,-88 -74,-62Z', ct, plec([[-40, -120], [10, -128], [70, -90]], 14, ct), 3) + forma('M-78,-58C-50,-92 50,-96 94,-50C96,-40 92,-34 88,-32C50,-70 -30,-74 -72,-44Z', llum(ct, 0.15), '', 3);
    if (c.toca === 'bonet') dr += forma('M-70,-62C-70,-126 6,-150 60,-126C96,-108 92,-70 86,-48C40,-84 -20,-84 -70,-62Z', ct, plec([[-20, -124], [30, -124], [74, -80]], 16, ct), 3);
    if (c.toca === 'caputxa') dr += forma('M-64,-40C-84,-130 20,-160 78,-110C116,-60 104,60 84,120C40,140 -40,140 -48,112C0,116 50,90 62,30C68,-30 40,-84 0,-86C-30,-86 -54,-70 -64,-40Z', ct, plec([[10, -128], [70, -80], [84, 30]], 18, ct) + plec([[60, 40], [40, 100], [0, 130]], 16, ct), 3);
  }
  return grup(bk + forma(cara, p, dins, 3) + orella + vell + pigues
    + ull(-41, -5, 25, c, e, true) + ull(13, -5, 35, c, e, false)
    + linia(cella[0] as string, mescla(col, TINTA, 0.3), 3.6) + linia(cella[1] as string, mescla(col, TINTA, 0.3), 4.2) + nas + barba + (c.barba ? '' : boca) + dr,
    c.amplada ? `scale(${c.amplada},1)` : '');
}

/** Degradats que comparteixen totes les cares. */
export const DEFS_CARA = '<radialGradient id="galta"><stop offset="0" stop-color="#cf4f3a" stop-opacity=".85"/><stop offset=".45" stop-color="#d4604a" stop-opacity=".5"/><stop offset="1" stop-color="#d4604a" stop-opacity="0"/></radialGradient><radialGradient id="front"><stop offset="0" stop-color="#fff0d8" stop-opacity=".6"/><stop offset="1" stop-color="#fff0d8" stop-opacity="0"/></radialGradient>';

export type Mà = 'pinça' | 'agafa' | 'oberta' | 'cap';

/** Mà amb dits llargs. Origen al canell; apunta cap amunt. */
export function mà(tipus: Mà, pell: string): string {
  const dit = (p: Punt[], w: number): string => cami(tub(p, [w, w * 0.95, w * 0.66]), pell, 2.4) + linia(corba(p.slice(1).map(([x, y]) => [x - w * 0.2, y])), llum(pell, 0.5), 2);
  const palmell = (d: string): string => forma(d, pell, cami(d, ombra(pell, 0.28), 0, 'transform="translate(13,6)" opacity=".5"'), 2.6);
  if (tipus === 'pinça') return dit([[14, -36], [27, -52], [16, -70], [6, -64]], 14) + dit([[8, -40], [19, -62], [8, -80], [-3, -73]], 14)
    + palmell('M-14,4C-22,-16 -20,-40 -6,-52C8,-58 24,-48 24,-32C24,-16 18,-6 16,4Z')
    + dit([[2, -44], [6, -74], [-8, -92], [-20, -88]], 14) + dit([[-12, -20], [-26, -42], [-26, -66], [-20, -82]], 15);
  if (tipus === 'agafa') return palmell('M-15,4C-24,-16 -24,-40 -14,-54C2,-62 20,-54 22,-38C24,-18 18,-4 15,4Z')
    + dit([[14, -14], [-8, -16], [-26, -12]], 14) + dit([[18, -26], [-10, -30], [-30, -26]], 14.5) + dit([[19, -39], [-10, -44], [-31, -39]], 15) + dit([[16, -52], [-8, -58], [-27, -53]], 14.5);
  if (tipus === 'oberta') return dit([[14, -44], [26, -70], [30, -92]], 12.5) + dit([[6, -50], [13, -82], [14, -108]], 13.5) + dit([[-4, -52], [-4, -86], [-6, -114]], 13.5) + dit([[-14, -48], [-20, -78], [-26, -102]], 13)
    + palmell('M-14,4C-22,-16 -26,-36 -20,-54C-8,-62 14,-58 20,-46C24,-24 18,-6 15,4Z') + dit([[-14, -16], [-34, -32], [-44, -54]], 14);
  return '';
}

export interface Braç { p: [Punt, Punt, Punt]; mà: Mà; gir: number; mirall?: boolean; màniga?: string; canell?: string; curta?: string; arremangat?: boolean }

export interface Figura {
  cap: Cap; pell?: string; cos: string; vora?: string; camisa?: string; cordó?: boolean;
  faldilla?: string; sota?: string; davantal?: string; calces?: string; túnica?: boolean; cinyell?: string;
  lluny: Braç; prop: Braç;
  darrere?: string; mig?: string; davant?: string; brodat?: string;
}

function braç(b: Braç, f: Figura): string {
  const m = b.màniga ?? f.cos;
  const [e, c, h] = b.p;
  const mig: Punt = [(e[0] + c[0]) / 2 + (c[0] > e[0] ? 5 : -5), (e[1] + c[1]) / 2];
  const camíBraç: Punt[] = [e, mig, c, [(c[0] + h[0]) / 2, (c[1] + h[1]) / 2 + 5], h];
  const angle = (Math.atan2(h[0] - c[0], c[1] - h[1]) * 180) / Math.PI;
  const k = b.arremangat ? 0.62 : 1;
  const tall = (q: Punt[], t: number): Punt[] => t === 1 ? q : [q[0] as Punt, q[1] as Punt, q[2] as Punt, [c[0] + (h[0] - c[0]) * 0.3, c[1] + (h[1] - c[1]) * 0.3]];
  const arrugues = [0.16, 0.3, 0.46, 0.7, 0.86].map((t, i) => {
    const [a, z] = t < 0.5 ? [e, c] : [c, h]; const u = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const [x, y] = [a[0] + (z[0] - a[0]) * u, a[1] + (z[1] - a[1]) * u];
    const g = Math.atan2(z[1] - a[1], z[0] - a[0]) + Math.PI / 2 + (i % 2 ? 0.45 : -0.35);
    const [dx, dy] = [Math.cos(g) * 30, Math.sin(g) * 30];
    return cami(tub([[x + dx, y + dy], [x + dx * 0.2 + 5, y + dy * 0.2 + 6], [x - dx * 0.5, y - dy * 0.5]], [11, 7, 1]), ombra(m, 0.32)) + linia(`M${x + dx + 6},${y + dy + 9}L${x - dx * 0.2 + 5},${y - dy * 0.2 + 9}`, llum(m, 0.3), 2.5);
  }).join('');
  const nu = b.arremangat ? forma(tub([c, [(c[0] + h[0]) / 2, (c[1] + h[1]) / 2 + 4], h], [50, 42, 28]), b.canell ?? f.cap.pell, cami(tub([[c[0], c[1] + 14], [h[0], h[1] + 9]], [22, 12]), ombra(f.cap.pell, 0.25), 0, 'opacity=".6"'), 3) : '';
  const man = grup(mà(b.mà, f.cap.pell), `translate(${h[0]},${h[1]}) rotate(${b.gir + angle})${b.mirall ? ' scale(-1,1)' : ''}`);
  const tela = forma(tub(tall(camíBraç, k), b.arremangat ? [74, 72, 66, 62] : [74, 70, 60, 50, 36]), m, arrugues, 3);
  const puny = !b.arremangat && b.canell ? forma(tub([[h[0] + (c[0] - h[0]) * 0.13, h[1] + (c[1] - h[1]) * 0.13], h], [42, 40]), b.canell, '', 2.6) : '';
  const curta = b.curta ? forma(tub([e, mig, [mig[0] + (c[0] - mig[0]) * 0.55, mig[1] + (c[1] - mig[1]) * 0.55]], [80, 82, 88], 8, 'fi'), b.curta,
    canó([[e[0] + 8, e[1] - 10], [mig[0] + 12, mig[1] - 20], [c[0] + 2, c[1] - 50]], 18, b.curta), 3)
    + (f.vora ? forma(tub([[mig[0] + (c[0] - mig[0]) * 0.42, mig[1] + (c[1] - mig[1]) * 0.42], [mig[0] + (c[0] - mig[0]) * 0.62, mig[1] + (c[1] - mig[1]) * 0.62]], [88, 90], 6, true), f.vora, '', 2.8) : '') : '';
  return nu + man + tela + puny + curta;
}

/** Munta la figura sencera. `e` només canvia la cara. */
export function figura(f: Figura, e: Expressio = 'neutre'): string {
  const c = f.cos;
  let baix = '';
  if (f.calces) {
    const cama = (p: Punt[], k: string): string => forma(tub(p, [78, 62, 50, 54, 30]), k, plec([[(p[0] as Punt)[0] + 14, 600], [(p[2] as Punt)[0] + 12, 900], [(p[4] as Punt)[0] + 8, 1100]], 16, k), 3);
    const peu = (x: number, y: number): string => forma(`M${x + 24},${y - 40}C${x + 30},${y - 10} ${x + 28},${y + 6} ${x + 18},${y + 6}L${x - 60},${y + 6}C${x - 74},${y + 2} ${x - 60},${y - 12} ${x - 30},${y - 18}Q${x - 18},${y - 24} ${x - 16},${y - 42}Z`, '#4a2c1c', linia(`M${x - 56},${y}h76`, '#24130c', 4), 3);
    baix = peu(258, 1134) + cama([[270, 640], [262, 780], [262, 900], [268, 980], [262, 1108]], ombra(f.calces, 0.2)) + peu(366, 1154) + cama([[340, 640], [352, 780], [356, 900], [364, 990], [366, 1126]], f.calces);
  }
  if (f.faldilla) {
    const fa = f.faldilla;
    if (f.sota) baix += forma('M150,1060C140,1110 134,1130 128,1146C230,1176 390,1176 486,1146C480,1120 470,1090 462,1060Z', f.sota, [180, 240, 300, 360, 420].map((x) => plec([[x, 1040], [x - 4, 1170]], 14, f.sota as string, 0.22)).join(''), 3)
      + forma('M196,1146C176,1146 160,1156 150,1166L222,1168Q228,1150 212,1144Z', '#3a2116', '', 3);
    baix += forma('M226,548C196,680 158,900 126,1112C180,1140 206,1118 250,1134C300,1150 340,1122 392,1134C440,1142 470,1130 492,1108C470,900 430,690 398,548Z', fa,
      cami('M392,548C420,700 452,900 470,1140L510,1130L420,548Z', ombra(fa, 0.3), 0, 'opacity=".75"') + cami('M226,548C196,680 158,900 126,1112L160,1120C180,900 216,690 244,548Z', llum(fa, 0.14))
      + canó([[250, 566], [232, 760], [204, 960], [178, 1170]], 30, fa) + canó([[284, 640], [276, 820], [262, 980], [248, 1170]], 26, fa) + canó([[318, 560], [324, 760], [318, 960], [310, 1170]], 34, fa) + canó([[352, 620], [372, 800], [382, 980], [388, 1170]], 28, fa) + canó([[384, 566], [412, 760], [432, 940], [458, 1170]], 34, fa), 3.4);
  }
  if (f.túnica) {
    baix += forma('M222,548C206,640 196,720 188,806C240,830 360,834 424,808C420,720 408,640 398,548Z', c, [232, 268, 306, 344, 384].map((x, i) => plec([[262 + i * 22, 556], [x + (i - 2) * 6, 690], [x + (i - 2) * 14, 830]], 26, c)).join(''), 3.4)
      + (f.vora ? forma('M190,786C240,810 360,814 424,788L425,808C360,834 240,830 187,806Z', f.vora, '', 2.6) : '');
  }
  if (f.davantal) {
    const d = f.davantal;
    baix += forma('M236,552C214,700 190,850 176,980C230,1004 330,1004 380,984C374,850 362,700 352,552Z', d,
      canó([[258, 560], [240, 720], [224, 860], [208, 1010]], 20, d, 0.22) + canó([[292, 600], [288, 740], [282, 880], [272, 1010]], 18, d, 0.22) + canó([[330, 560], [336, 720], [344, 860], [350, 1010]], 22, d, 0.22) + linia('M177,962C230,986 330,986 379,966', ombra(d, 0.3), 2.4) + linia('M232,640h136M222,740h150M210,840h170', ombra(d, 0.14), 2), 3);
  }
  const tors = 'M214,360C222,322 262,304 300,304C344,304 392,322 406,366C414,420 404,490 398,556C350,574 270,572 224,554C222,490 208,430 214,360Z';
  const cos = forma(tors, c, cami('M392,350C380,420 372,500 376,570L420,570L420,350Z', ombra(c, 0.3), 0, 'opacity=".8"') + canó([[236, 372], [246, 440], [258, 500], [264, 552]], 16, c) + canó([[372, 400], [364, 460], [352, 510], [342, 552]], 18, c) + (f.brodat ?? ''), 3.4)
    + forma('M274,250C274,288 266,308 246,322C268,372 336,372 358,322C334,308 327,290 329,250Z', f.cap.pell, cami('M262,262C290,300 330,296 340,262L340,330L300,330Z', mescla(ombra(f.cap.pell, 0.4), '#6f7a4a', 0.3), 0, 'opacity=".6"'), 3)
    + (f.camisa ? forma('M236,316C248,338 272,350 296,352C322,350 346,336 366,316L370,328C356,374 330,396 298,398C266,394 240,370 230,330Z', f.camisa, [250, 270, 290, 310, 330, 350].map((x) => linia(`M${x},336l${(300 - x) * 0.12},50`, ombra(f.camisa as string, 0.35), 2)).join(''), 2.8) : '')
    + (f.vora ? linia(corba([[232, 328], [250, 376], [298, 402], [346, 376], [368, 326]]), TINTA, 17) + linia(corba([[232, 328], [250, 376], [298, 402], [346, 376], [368, 326]]), f.vora, 11.5) : '')
    + (f.cordó ? forma('M284,402L314,402L312,556L286,556Z', f.camisa ?? '#efe3c8', '', 2.6) + [420, 448, 476, 504, 532].map((y) => linia(`M280,${y}l38,20M318,${y}l-38,20`, '#5a3519', 4)).join('') : '')
    + (f.cinyell ? forma('M222,540C270,560 350,562 400,542L399,562C350,582 270,580 222,560Z', f.cinyell, '', 2.8) : '');
  return (f.darrere ?? '') + baix + braç(f.lluny, f) + cos + grup(cap(f.cap, e), 'translate(296,176)') + (f.mig ?? '') + braç(f.prop, f) + (f.davant ?? '');
}

const col = (x: number, y: number, r: number): string => {
  const v = '#5f8f4a'; let s = '';
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const [u, w] = [x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.56]; s += `<ellipse cx="${u}" cy="${w}" rx="${r * 0.52}" ry="${r * 0.46}" fill="${mescla(v, '#2f5a38', (i % 3) * 0.3)}" stroke="${TINTA}" stroke-width="2.4"/>`; }
  s += `<circle cx="${x}" cy="${y}" r="${r * 0.66}" fill="${llum(v, 0.28)}" stroke="${TINTA}" stroke-width="2.4"/>`;
  for (let i = -2; i <= 2; i++) s += linia(`M${x},${y + r * 0.55}Q${x + i * r * 0.16},${y} ${x + i * r * 0.28},${y - r * 0.48}`, llum(v, 0.65), 2.4);
  return s;
};
export { col };

export function cove(x: number, y: number, w: number, h: number): string {
  const v = '#b98544'; let t = '';
  for (let j = 0; j < 7; j++) for (let i = -8; i < 9; i++) t += linia(`M${x + i * w / 15 + (j % 2) * w / 30},${y + j * h / 7}q${w / 30},${h / 9} ${w / 15},0`, (i + j) % 2 ? ombra(v, 0.45) : llum(v, 0.35), 3.4);
  return forma(`M${x - w / 2},${y}C${x - w * 0.46},${y + h * 0.7} ${x - w * 0.36},${y + h} ${x - w * 0.3},${y + h}Q${x},${y + h * 1.12} ${x + w * 0.3},${y + h}C${x + w * 0.38},${y + h} ${x + w * 0.46},${y + h * 0.7} ${x + w / 2},${y}Z`, v, t, 3.2)
    + forma(tub([[x - w / 2, y], [x, y + 16], [x + w / 2, y]], [20, 22, 20]), llum(v, 0.12), Array.from({ length: 22 }, (_, i) => linia(`M${x - w / 2 + i * w / 21},${y - 8}l-9,30`, ombra(v, 0.4), 2.4)).join(''), 3);
}

const TOCA = '#efe4cb';

export const AINA: Figura = {
  cap: { pell: '#e0ac82', cabell: '#3b241a', galta: 0.26, edat: 0.6, toca: 'mocador', colorToca: TOCA },
  cos: '#2f5f8c', vora: '#c9973f', camisa: '#f1e6cf', cordó: true, faldilla: '#2f5f8c', sota: '#a8482f', davantal: '#e9dcc0',
  lluny: { p: [[236, 366], [172, 500], [124, 386]], mà: 'pinça', gir: 4, mirall: true, màniga: '#c79a55', curta: '#2f5f8c' },
  prop: { p: [[386, 372], [446, 512], [330, 600]], mà: 'agafa', gir: 6, màniga: '#c79a55', curta: '#2f5f8c' },
  mig: linia('M150,268L112,330', TINTA, 6) + linia('M150,268L112,330', '#dfe3e6', 3.2) + linia('M148,272C176,330 150,420 200,520S270,600 268,630', '#f6efdc', 3)
    + forma('M262,560C230,580 214,620 206,680C196,740 170,770 176,820C210,800 226,812 250,790C280,800 296,760 300,700C304,650 300,600 292,566Z', '#b5432c', plec([[262, 580], [240, 680], [204, 810]], 26, '#b5432c') + plec([[284, 580], [276, 690], [256, 790]], 20, '#b5432c'), 3),
  davant: linia('M392,560C400,600 404,620 402,650', '#5a3519', 5) + `<g transform="translate(402,650) rotate(8)">${linia('M0,8L-10,66M0,8L12,66', TINTA, 11)}${linia('M0,8L-10,66M0,8L12,66', '#aeb4b6', 6)}<ellipse cx="-9" cy="-4" rx="10" ry="14" fill="none" stroke="${TINTA}" stroke-width="8"/><ellipse cx="10" cy="-4" rx="10" ry="14" fill="none" stroke="${TINTA}" stroke-width="8"/><ellipse cx="-9" cy="-4" rx="10" ry="14" fill="none" stroke="#aeb4b6" stroke-width="4"/><ellipse cx="10" cy="-4" rx="10" ry="14" fill="none" stroke="#aeb4b6" stroke-width="4"/></g>`,
};

export const MARGALIDA: Figura = {
  cap: { pell: '#ecbb93', cabell: '#5a3320', galta: 0.5, pigues: true, toca: 'cofia', colorToca: TOCA },
  cos: '#6d7a35', vora: '#d8b45a', camisa: '#f1e6cf', cordó: true, faldilla: '#a83d2a', sota: '#c9a566', davantal: '#d9bd86',
  lluny: { p: [[234, 368], [164, 520], [206, 640]], mà: 'agafa', gir: -50, mirall: true, màniga: '#f1e6cf', arremangat: true },
  prop: { p: [[388, 372], [460, 520], [372, 640]], mà: 'agafa', gir: 24, màniga: '#f1e6cf', arremangat: true },
  mig: col(232, 548, 46) + col(338, 544, 48) + col(284, 526, 54) + cove(284, 580, 236, 120),
};
