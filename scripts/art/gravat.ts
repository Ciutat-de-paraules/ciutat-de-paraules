// Gravat de fusta de dues tintes (negre i vermelló) per al món fantàstic: rondalles, éssers i somnis.
// Es dibuixa en tons de gris i `planxa` ho converteix en línies de gúbia segons la foscor de cada punt.
import { atzar, cami, corba, forma, grup, linia, n, poli, tub, type Punt } from './pinzell.ts';
import { figura, type Figura } from './figures.ts';

export const W = 1600; export const H = 1200;
const B = '#ffffff'; const G1 = '#c4c4c4'; const G2 = '#8e8e8e'; const G3 = '#565656'; const N = '#0c0c0c';

/** Un dimonió. `p` són la mà i el peu de cada costat, relatius al centre del cos (panxa de radi 40). */
interface Dimoni { x: number; y: number; k?: number; rot?: number; mirall?: boolean; mans: [Punt, Punt]; peus: [Punt, Punt]; eina?: string; crit?: boolean }

function dimoni(d: Dimoni, c: string): string {
  const mem = (a: Punt, b: Punt, w: number, dit: boolean): string => {
    const m: Punt = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.22, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.22];
    const g = Math.atan2(b[1] - m[1], b[0] - m[0]);
    return forma(tub([a, m, b], [w, w * 0.72, w * 0.62]), c, '', 4) + [-0.6, 0, 0.6].map((q) => forma(tub([b, [b[0] + Math.cos(g + q) * (dit ? 17 : 22), b[1] + Math.sin(g + q) * (dit ? 17 : 22)]], [9, 3]), c, '', 3.4)).join('');
  };
  const cua = forma(tub([[18, 30], [52, 58], [84, 34], [74, 2], [98, -20]], [15, 12, 10, 8, 7]), c, '', 4) + forma('M98,-20l-20,0l26,-30l16,34z', c, '', 4);
  const boca = d.crit ? forma('M-26,-58Q0,-46 24,-60Q20,-26 -2,-26Q-22,-28 -26,-58Z', N, poli2([[-20, -58], [-14, -46], [-8, -56], [-2, -44], [4, -56], [10, -46], [16, -58]]), 3.4) : forma('M-28,-58Q0,-44 28,-62Q18,-36 0,-36Q-18,-38 -28,-58Z', B, linia('M-18,-60v24M-8,-60v24M2,-60v24M12,-60v24', N, 3), 3.4);
  return grup(cua + mem([-18, 30], d.peus[0], 22, false) + mem([16, 32], d.peus[1], 22, false) + mem([-26, -12], d.mans[0], 17, true)
    + forma(corba([[0, -34], [34, -14], [36, 24], [8, 44], [-26, 36], [-36, 0]], true), c, linia('M-14,8q14,10 30,-2M-12,18q12,8 26,0', N, 3) + `<circle cx="2" cy="26" r="3.4" fill="${N}"/>`, 4.4) + mem([28, -12], d.mans[1], 17, true)
    + forma('M-34,-96C-54,-108 -58,-128 -50,-142C-44,-128 -32,-118 -18,-114Z', B, linia('M-52,-126l10,-4M-46,-114l10,-6', N, 3), 4) + forma('M34,-98C54,-110 58,-130 50,-144C44,-130 32,-120 18,-116Z', B, linia('M52,-128l-10,-4M46,-116l-10,-6', N, 3), 4)
    + forma('M-38,-78L-68,-92L-46,-62Z', c, '', 4) + forma('M38,-80L68,-94L46,-64Z', c, '', 4)
    + forma(corba([[0, -118], [32, -106], [42, -76], [28, -44], [0, -28], [-28, -42], [-42, -74], [-32, -104]], true), c, '', 4.4)
    + `<ellipse cx="-15" cy="-82" rx="11" ry="12" fill="${B}" stroke="${N}" stroke-width="3.6"/><ellipse cx="15" cy="-83" rx="11" ry="12" fill="${B}" stroke="${N}" stroke-width="3.6"/><circle cx="-13" cy="-80" r="4.6" fill="${N}"/><circle cx="17" cy="-81" r="4.6" fill="${N}"/>`
    + linia('M-28,-100L-8,-94M28,-101L8,-95', N, 5) + forma('M-3,-78L-10,-62Q0,-58 8,-63Z', c, '', 3.4) + boca + (d.eina ?? ''),
    `translate(${d.x},${d.y}) rotate(${d.rot ?? 0}) scale(${(d.mirall ? -1 : 1) * (d.k ?? 1)},${d.k ?? 1})`);
}
const poli2 = (p: Punt[]): string => cami(poli(p), B);

const porta = grup(forma('M-52,-90H52V90H-52Z', G1, linia('M-18,-90V90M18,-90V90', N, 4) + linia('M-52,-52H52M-52,52H52', N, 11), 5) + `<circle cx="36" cy="4" r="8" fill="none" stroke="${N}" stroke-width="5"/>`, 'translate(0,-168) rotate(82)');
const biga = forma('M-128,-150L146,-176L150,-146L-124,-120Z', G1, linia('M-140,-138L140,-162M-100,-132L60,-146', N, 3) + `<circle cx="-60" cy="-146" r="5" fill="${N}"/>`, 5);
const caixa = grup(forma('M-64,-36H64V36H-64Z', G1, linia('M-64,-10H64', N, 4) + linia('M-34,-36V36M34,-36V36', N, 7), 5) + forma('M-64,-36L-48,-62H78L64,-36Z', B, linia('M-52,-50H70', N, 3), 5) + forma('M64,-36L78,-62V12L64,36Z', G3, '', 5) + cami('M-8,-16h16v16h-16z', N), 'translate(0,-160)');
const serra = grup(forma('M0,0L104,-10L104,14L6,26Z', B, '', 4) + linia('M8,26l8,10l8,-11l8,10l8,-11l8,10l8,-11l8,10l8,-11l8,10l8,-11l8,10l8,-10', N, 3.4) + forma('M0,-6C-28,-12 -36,26 -8,32L8,28V-4Z', G2, '', 4), 'translate(52,-44) rotate(-38)');
const martell = grup(linia('M0,0L56,-66', N, 14) + linia('M0,0L56,-66', B, 6) + grup(forma('M-26,-15H22L34,0L22,13H-26Z', G2, '', 4), 'translate(60,-70) rotate(42)'), 'translate(46,-36)');

const DIMONIS: Dimoni[] = [
  { x: 800, y: 560, k: 0.62, mans: [[-60, -70], [56, -76]], peus: [[-14, 84], [18, 88]], crit: true },
  { x: 690, y: 520, k: 0.72, rot: -6, mans: [[-66, -146], [62, -150]], peus: [[-46, 78], [40, 92]], eina: biga, crit: true },
  { x: 980, y: 478, k: 0.86, rot: 12, mans: [[-48, -146], [50, -146]], peus: [[-52, 66], [34, 94]], eina: porta },
  { x: 742, y: 318, k: 0.8, rot: 10, mans: [[-54, -124], [54, -124]], peus: [[-52, 78], [50, 66]], eina: caixa, crit: true },
  { x: 1000, y: 232, k: 0.74, rot: 22, mans: [[-70, -36], [56, -44]], peus: [[-46, 84], [54, 60]], eina: serra, crit: true },
  { x: 520, y: 248, k: 0.72, rot: -20, mans: [[-74, -20], [50, -40]], peus: [[-56, 60], [34, 90]], eina: martell },
  { x: 560, y: 1000, k: 0.72, rot: -4, mirall: true, mans: [[-70, -34], [58, -60]], peus: [[-40, 88], [36, 88]], eina: martell, crit: true },
  { x: 1010, y: 1000, k: 0.72, rot: 6, mans: [[-74, -48], [62, -46]], peus: [[-34, 90], [44, 86]] }
];

const FUSTER: Figura = {
  cap: { pell: B, cabell: G3, galta: 0, edat: 0.6, toca: 'gorra', colorToca: G3, barba: '#9a9a9a' }, cos: G1, vora: B, camisa: B, túnica: true, calces: G2, cinyell: N, davantal: B,
  lluny: { p: [[232, 368], [146, 462], [120, 320]], mà: 'oberta', gir: -8, mirall: true, màniga: G1, canell: B }, prop: { p: [[388, 372], [474, 462], [506, 316]], mà: 'oberta', gir: 8, màniga: G1, canell: B }
};
const DONA: Figura = {
  cap: { pell: B, cabell: G3, galta: 0, toca: 'mocador', colorToca: B }, cos: G2, vora: B, camisa: B, cordó: true, faldilla: G1, sota: G3, davantal: B,
  lluny: { p: [[236, 366], [160, 470], [104, 350]], mà: 'pinça', gir: 2, mirall: true, màniga: G2, canell: B }, prop: { p: [[388, 372], [456, 510], [372, 570]], mà: 'agafa', gir: 0, màniga: G2, canell: B }
};

const cabell = 'M1212,472c-26,-8 -30,24 -8,24c24,0 18,-38 -10,-36c-34,4 -34,52 -2,54c30,0 26,42 -2,40c-26,-2 -22,-34 0,-30c22,6 10,44 -14,46c-26,2 -30,30 -10,36c16,4 26,-12 12,-20';

/** Perfil gruixut, amb un blanc al voltant que separa la figura del fons ratllat. */
export const DEFS_GRAVAT = '<filter id="contorn" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="a"/><feFlood flood-color="#fff"/><feComposite in2="a" operator="in" result="blanc"/><feMorphology in="SourceAlpha" operator="dilate" radius="3.4" result="b"/><feFlood flood-color="#000"/><feComposite in2="b" operator="in" result="negre"/><feMerge><feMergeNode in="blanc"/><feMergeNode in="negre"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';

/** Dibuix en grisos: la planxa negra. */
export function dibuix(): string {
  const r = atzar(24);
  let s = `<rect width="${W}" height="${H}" fill="${G1}"/>`;
  // Paret, finestra amb nit de Sant Joan i sòl de posts.
  s += cami('M70,70H1530V880H70Z', '#a9a9a9');
  for (let y = 110; y < 880; y += 62) s += linia(`M70,${y}H1530`, G2, 3) + Array.from({ length: 13 }, (_, i) => linia(`M${70 + i * 124 + ((y / 62) % 2 > 1 ? 62 : 0)},${y}v62`, G2, 3)).join('');
  s += forma('M196,470V250Q196,150 300,140Q404,150 404,250V470Z', N, `<circle cx="318" cy="244" r="46" fill="${B}"/><circle cx="340" cy="234" r="40" fill="${N}"/>` + [[236, 220], [250, 330], [372, 350], [330, 400], [232, 420], [380, 200]].map(([x, y]) => cami(`M${x},${y! - 13}l4,9l9,4l-9,4l-4,9l-4,-9l-9,-4l9,-4z`, B)).join(''), 9) + cami('M176,470H424V500H176Z', B, 6) + linia('M300,140V470M196,310H404', B, 7);
  // Eines a la paret de la dreta
  s += linia('M1170,170H1480', N, 12) + linia('M1210,176v26M1300,176v20M1400,176v26', N, 5) + grup(forma('M-10,0h20v90h-20z', G2, '', 5) + forma('M-34,90h68v30l-34,18l-34,-18z', B, '', 5), 'translate(1400,196)') + grup(forma('M-16,0H16L54,150H-54Z', B, linia('M-30,60H30M-40,104H40', N, 3.4), 5), 'translate(1300,192)') + grup(forma('M-9,0h18v118h-18z', G2, '', 5) + forma('M-14,118h28l-6,60h-16z', B, '', 5), 'translate(1210,198)');
  s += forma('M70,880H1530V1130H70Z', '#dcdcdc', [910, 948, 994, 1050, 1116].map((y) => linia(`M70,${y}H1530`, N, 4)).join('') + Array.from({ length: 30 }, () => { const [x, y] = [90 + r() * 1400, 890 + r() * 230]; return linia(`M${n(x)},${n(y)}h${n(30 + r() * 80)}`, G3, 3); }).join(''), 7);
  // Fum en espiral que surt de la botella
  const fum: Punt[] = [[800, 720], [782, 650], [860, 600], [900, 520], [800, 430], [690, 440], [640, 340], [760, 210], [920, 190], [1060, 300]];
  s += cami(tub(fum, [16, 70, 128, 168, 200, 210, 190, 160, 110, 20]), '#efefef', 6) + [-0.34, 0, 0.34].map((k) => linia(corba(fum.map(([x, y], i) => [x + k * i * 20, y + k * i * 12])), G2, 5)).join('');
  // Banc de fuster i botella destapada
  s += forma('M560,828H1050L1074,872H536Z', B, linia('M552,846H1058M546,860H1066', G2, 3.4), 6) + cami('M536,872H1074V900H536Z', G2, 6) + forma('M580,900h46v170h-46z', G1, '', 6) + forma('M984,900h46v170h-46z', G1, '', 6) + linia('M626,1010H984', N, 16) + linia('M626,1010H984', G1, 6);
  s += forma('M780,712h40v34C828,760 866,772 866,812C866,842 838,852 800,852C762,852 734,842 734,812C734,772 772,760 780,746Z', '#eeeeee', cami('M820,740C860,768 866,800 850,852H880V730Z', G2) + linia('M752,806q0,-20 20,-30', N, 4) + `<circle cx="786" cy="818" r="12" fill="${N}"/><circle cx="816" cy="808" r="10" fill="${N}"/><circle cx="806" cy="834" r="9" fill="${N}"/>`, 6) + forma('M774,706h52v14h-52z', B, '', 5) + grup(forma('M-14,-20h28v34h-28z', G2, '', 5), 'translate(900,838) rotate(74)');
  for (let i = 0; i < 9; i++) { const [x, y] = [420 + r() * 760, 1086 + r() * 30]; s += linia(`M${n(x)},${n(y)}q12,-26 28,-8q4,16 -10,14q-10,-6 -2,-12`, N, 4); }
  s += grup(figura(FUSTER, 'contrariat'), 'translate(556,304) scale(-.69,.69)', 'filter="url(#contorn)"') + grup(figura(DONA, 'content'), 'translate(1130,296) scale(.7)', 'filter="url(#contorn)"');
  s += DIMONIS.map((d) => dimoni(d, '#f2f2f2')).join('') + linia(cabell, B, 13) + linia(cabell, N, 5.5);
  return s + orla();
}

/** Planxa del vermelló: només els cossos dels dimonions. */
export const vermelló = (): string => DIMONIS.map((d) => dimoni({ ...d, eina: '' }, '#ff0000')).join('');

function orla(): string {
  let s = `<path d="M0,0H${W}V${H}H0ZM84,84V${H - 84}H${W - 84}V84Z" fill="${N}" fill-rule="evenodd"/><path d="M14,14H${W - 14}V${H - 14}H14Z" fill="none" stroke="${B}" stroke-width="5"/><path d="M76,76H${W - 76}V${H - 76}H76Z" fill="none" stroke="${B}" stroke-width="5"/>`;
  const fulla = (x: number, y: number, a: number): string => grup(cami('M0,0C-12,-14 -30,-8 -38,8C-24,18 -8,14 0,0ZM0,0C12,-14 30,-8 38,8C24,18 8,14 0,0Z', B) + linia('M-6,2L-28,6M6,2L28,6', N, 2.6) + `<circle cx="0" cy="-15" r="6" fill="${B}"/>`, `translate(${x},${y}) rotate(${a})`);
  for (let x = 130; x < W - 90; x += 89.4) s += fulla(n2(x), 46, 0) + fulla(n2(x), H - 44, 180);
  for (let y = 130; y < H - 90; y += 94) s += fulla(46, n2(y), -90) + fulla(W - 46, n2(y), 90);
  for (const [x, y] of [[45, 45], [W - 45, 45], [45, H - 45], [W - 45, H - 45]] as const) s += `<circle cx="${x}" cy="${y}" r="20" fill="${B}"/><circle cx="${x}" cy="${y}" r="9" fill="${N}"/>`;
  return s;
}
const n2 = (x: number): number => Math.round(x);

/** Converteix els grisos en línies de gúbia. `gris` i `roig` són plans d'un byte per punt; torna RGBA. */
export function planxa(gris: Uint8Array, roig: Uint8Array, ample: number, alt: number): Uint8Array {
  const o = new Uint8Array(ample * alt * 4); const e = ample / W; const P = 11 * e;
  for (let y = 0; y < alt; y++) for (let x = 0; x < ample; x++) {
    const i = y * ample + x; const g = (gris[i] ?? 255) / 255;
    const u = x / e; const v = y / e;
    const mà = Math.sin(u * 0.021) * 3.2 + Math.sin(v * 0.05 + u * 0.007) * 2 + Math.sin(u * 0.13) * 0.5;
    const l1 = Math.abs((((v + u * 0.32 + mà) * e) / P % 1 + 1) % 1 - 0.5) * 2; // 0 al mig de la línia
    const l2 = Math.abs((((v - u * 0.55 + mà) * e) / P % 1 + 1) % 1 - 0.5) * 2;
    const fosc = 1 - g;
    let negre = fosc > 0.8 || (fosc > 0.12 && l1 < fosc * 0.78) || (fosc > 0.5 && l2 < (fosc - 0.32) * 0.95);
    if (fosc <= 0.12) negre = false;
    // La planxa vermella no hi encaixa del tot, com en les estampes acolorides a mà.
    const dx = Math.round(3 * e); const j = Math.max(0, y - dx) * ample + Math.max(0, x - dx);
    const c: [number, number, number, number] = negre ? [28, 18, 14, 255] : (roig[j] ?? 0) > 128 ? [190, 58, 38, 235] : [0, 0, 0, 0];
    o.set(c, i * 4);
  }
  return o;
}
