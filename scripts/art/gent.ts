// Gent del mercat per al fons de l'escena: fornera, espicier, pagès, comprador, l'infant d'esquena i animals.
import { cami, canó, forma, grup, linia, llum, ombra, plec, tub, TINTA, type Punt } from './pinzell.ts';
import { cove, type Figura } from './figures.ts';

const TOCA = '#efe4cb';

const coca = (x: number, y: number): string => forma(`M${x - 30},${y}C${x - 28},${y - 18} ${x + 28},${y - 18} ${x + 30},${y}C${x + 24},${y + 12} ${x - 24},${y + 12} ${x - 30},${y}Z`, '#d49a4a',
  [-14, 0, 13].map((d) => `<circle cx="${x + d}" cy="${y - 4}" r="4" fill="#8f4a24"/>`).join('') + linia(`M${x - 20},${y - 8}q18,-8 36,0`, llum('#d49a4a', 0.5), 2.6), 2.6);

export const FORNERA: Figura = {
  cap: { pell: '#e8b48c', cabell: '#6b3a22', galta: 0.55, toca: 'cofia', colorToca: TOCA, amplada: 1.14 },
  cos: '#b98a3a', vora: '#8e3a26', camisa: '#f1e6cf', faldilla: '#7d4a2e', sota: '#d8c394', davantal: '#f0e6cf',
  lluny: { p: [[230, 368], [156, 510], [170, 600]], mà: 'agafa', gir: 0, mirall: true, màniga: '#f1e6cf', arremangat: true },
  prop: { p: [[392, 372], [466, 516], [380, 616]], mà: 'agafa', gir: 10, màniga: '#f1e6cf', arremangat: true },
  mig: coca(226, 556) + coca(284, 552) + coca(338, 556) + coca(256, 540) + coca(312, 538) + cove(284, 566, 226, 92),
};

export const ESPICIER: Figura = {
  cap: { pell: '#dba679', cabell: '#2d1d18', galta: 0.3, toca: 'gorra', colorToca: '#5d2b52', barba: '#3c2820' },
  cos: '#8c2f3f', vora: '#d6ad4f', camisa: '#efe3c8', túnica: true, calces: '#3f4a63', cinyell: '#3d2417',
  lluny: { p: [[232, 368], [166, 500], [110, 410]], mà: 'oberta', gir: 0, màniga: '#8c2f3f', canell: '#d6ad4f' },
  prop: { p: [[388, 372], [450, 516], [340, 580]], mà: 'agafa', gir: 0, màniga: '#8c2f3f', canell: '#d6ad4f' },
};

export const PAGES: Figura = {
  cap: { pell: '#c98f64', cabell: '#59412f', galta: 0.35, edat: 0.7, toca: 'caputxa', colorToca: '#7a5a34' },
  cos: '#8f7a45', camisa: '#e6d8b8', túnica: true, calces: '#6b5a44', cinyell: '#4a2c1c',
  lluny: { p: [[232, 368], [172, 500], [150, 590]], mà: 'agafa', gir: 0, mirall: true, màniga: '#8f7a45' },
  prop: { p: [[388, 372], [452, 510], [396, 610]], mà: 'agafa', gir: 0, màniga: '#8f7a45' },
};

export const COMPRADORA: Figura = {
  cap: { pell: '#b9794f', cabell: '#20130f', galta: 0.25, toca: 'mocador', colorToca: '#d8a84a' },
  cos: '#7b3b63', vora: '#e0c47c', camisa: '#efe3c8', faldilla: '#4d6b57', sota: '#c9a566',
  lluny: { p: [[232, 368], [166, 500], [108, 480]], mà: 'oberta', gir: -10, màniga: '#7b3b63', canell: '#e0c47c' },
  prop: { p: [[388, 372], [450, 520], [380, 610]], mà: 'agafa', gir: 0, màniga: '#7b3b63', canell: '#e0c47c' },
  darrere: '', davant: cove(372, 640, 130, 90) + linia('M312,642Q372,560 432,642', TINTA, 11) + linia('M312,642Q372,560 432,642', '#b98544', 6),
};

/** El protagonista, d'esquena: al·lot o al·lota, sense cara, perquè cadascú s'hi pugui posar. 600 × 1200, baixet. */
export function infant(genere: 'm' | 'f'): string {
  const roba = genere === 'f' ? '#3f7a72' : '#a8562c';
  const cos = genere === 'f'
    ? forma('M214,430C250,404 350,404 386,430C396,520 398,600 392,650C420,800 440,960 452,1090C400,1112 200,1112 148,1090C160,960 180,800 208,650C202,600 204,520 214,430Z', roba,
      canó([[250, 640], [226, 860], [196, 1120]], 26, roba) + canó([[290, 660], [286, 880], [272, 1120]], 26, roba) + canó([[332, 640], [346, 860], [360, 1120]], 28, roba) + canó([[300, 440], [300, 540], [298, 640]], 10, roba), 3.4)
      + forma('M208,632C260,652 340,652 392,632L394,658C340,676 260,676 206,658Z', '#d8b45a', '', 2.8)
    : forma('M214,430C250,404 350,404 386,430C396,520 398,600 394,650C410,740 418,790 422,840C360,866 240,866 178,840C182,790 190,740 206,650C202,600 204,520 214,430Z', roba,
      canó([[250, 640], [240, 740], [226, 880]], 24, roba) + canó([[296, 650], [296, 760], [290, 880]], 24, roba) + canó([[340, 640], [352, 740], [360, 880]], 26, roba) + canó([[300, 440], [300, 540], [298, 640]], 10, roba), 3.4)
      + forma('M206,632C260,652 340,652 394,632L396,658C340,676 260,676 204,658Z', '#4a2c1c', '', 2.8);
  const cama = (x: number): string => forma(`M${x - 34},1096C${x - 40},1130 ${x - 44},1160 ${x - 34},1166L${x + 30},1166C${x + 40},1158 ${x + 34},1130 ${x + 30},1096Z`, '#4a2c1c', '', 3)
    + forma(tub([[x, 830], [x - 2, 940], [x, 1010], [x, 1120]], [70, 62, 58, 42]), '#c9b48a', plec([[x + 8, 840], [x + 8, 980], [x + 6, 1120]], 16, '#c9b48a'), 3);
  const bracE: Punt[] = [[228, 446], [180, 560], [186, 680]];
  const bracD: Punt[] = [[372, 446], [424, 560], [410, 690]];
  const b = (p: Punt[]): string => forma(tub([p[2] as Punt, [(p[2] as Punt)[0], (p[2] as Punt)[1] + 40]], [34, 26]), '#e0ac82', '', 2.8) + forma(tub(p, [66, 58, 42]), roba, plec([[(p[0] as Punt)[0] + 12, 440], [(p[1] as Punt)[0] + 14, 560], [(p[2] as Punt)[0] + 12, 700]], 14, roba), 3);
  const cabell = '#4b2d1d';
  const cap = genere === 'f'
    ? forma('M222,300C206,200 250,150 300,150C352,150 394,200 378,300C366,366 340,396 300,396C260,396 234,366 222,300Z', cabell, linia('M300,152Q296,280 300,396M262,166Q232,280 270,388M338,166Q368,280 330,388', llum(cabell, 0.25), 3), 3.2)
      + forma(tub([[300, 380], [312, 440], [296, 500], [306, 570]], [48, 42, 34, 14]), cabell, [400, 430, 460, 490, 520].map((y) => linia(`M276,${y}q26,22 52,-6`, llum(cabell, 0.3), 3)).join(''), 3) + forma('M284,540h34v16h-34z', '#b5432c', '', 2.6)
    : forma('M222,300C206,200 250,150 300,150C352,150 394,200 378,300C372,350 350,384 336,384Q300,396 264,384C250,384 228,350 222,300Z', cabell, linia('M300,152Q290,280 292,390M262,166Q232,280 262,384M338,166Q368,280 334,384', llum(cabell, 0.25), 3), 3.2)
      + forma('M212,262C200,170 250,122 300,122C352,122 400,170 388,262C340,236 260,236 212,262Z', '#35506f', plec([[270, 130], [240, 190], [232, 260]], 14, '#35506f'), 3.2);
  return (genere === 'm' ? cama(256) + cama(344) : cama(262) + cama(338)) + forma('M274,370h52v60h-52z', '#e0ac82', '', 3) + b(bracE) + b(bracD) + cos + cap;
}

/** Ca de coll llarg, com els dels marges dels manuscrits. Origen als peus. */
export function ca(menja = false): string {
  const c = '#d9c4a0';
  const pota = (x: number, t: number): string => forma(tub([[x, -66], [x + t, -34], [x + t * 0.3, -4]], [22, 12, 11]), c, '', 2.6);
  const cap = menja
    ? forma('M-66,-92C-92,-80 -104,-50 -112,-22C-120,-8 -106,-2 -94,-12C-80,-26 -64,-44 -44,-62Z', c, '', 2.8) + forma('M-82,-72C-70,-66 -64,-48 -72,-34C-84,-40 -88,-58 -82,-72Z', ombra(c, 0.35), '', 2.4) + '<circle cx="-96" cy="-40" r="2.6" fill="#1a0f0b"/>'
    : forma('M-60,-84C-74,-120 -86,-142 -112,-140C-132,-136 -150,-126 -148,-118C-132,-110 -112,-112 -100,-104C-92,-84 -80,-66 -62,-58Z', c, '', 2.8) + forma('M-104,-140C-92,-140 -84,-122 -88,-108C-98,-112 -106,-126 -104,-140Z', ombra(c, 0.35), '', 2.4) + '<circle cx="-118" cy="-128" r="2.6" fill="#1a0f0b"/>';
  return pota(-42, -4) + pota(56, 12) + forma('M-76,-88C-50,-108 20,-94 62,-96C84,-92 86,-64 72,-56C44,-60 10,-54 -30,-46C-60,-40 -86,-62 -76,-88Z', c, cami('M-70,-50C-20,-60 30,-70 80,-60L80,-30L-70,-30Z', ombra(c, 0.25)) + linia('M-30,-60q4,-14 2,-24M-16,-60q4,-14 2,-24M-2,-62q4,-12 2,-22', ombra(c, 0.3), 2.4), 3)
    + pota(-58, -8) + pota(68, 10) + forma(tub([[72, -84], [100, -92], [112, -120], [98, -136]], [10, 8, 7, 4]), c, '', 2.6) + cap + linia('M-78,-98q-6,18 -2,36', '#a83d2a', 5);
}

export function gavina(x: number, y: number, k = 1): string {
  return grup(cami('M-26,-8Q-12,-14 0,0Q12,-16 28,-10Q12,-6 2,6Q-10,-4 -26,-8Z', '#f4ecd9', 2), `translate(${x},${y}) scale(${k})`);
}
