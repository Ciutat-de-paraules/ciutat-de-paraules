/* El validador detecta errors fets a posta al contingut. */
import { describe, expect, it } from 'vitest';
import { parse, stringify } from 'yaml';
import { carregaContingut, type FitxersContingut } from '../src/contingut/carrega.ts';
import { validaReferencies } from '../src/contingut/validar.ts';
import { llegeixFitxersContingut } from '../scripts/llegeix-contingut.ts';
import { llegeixManifest, valida } from '../scripts/validar.ts';

const originals = llegeixFitxersContingut();
const manifest = llegeixManifest();

/** Valida el contingut després de modificar un fitxer. */
function ambCanvi(fitxer: string, canvi: (dades: any) => void) {
  const fitxers: FitxersContingut = { ...originals };
  const dades = parse(fitxers[fitxer]);
  canvi(dades);
  fitxers[fitxer] = stringify(dades);
  const r = carregaContingut(fitxers);
  const errs = r.contingut ? [...r.errors, ...validaReferencies(r.contingut, manifest)] : r.errors;
  return errs.filter((e) => e.greu).map((e) => `${e.fitxer} ${e.on}: ${e.missatge}`);
}
const sala = (d: any[], id: string) => d.find((s) => s.id === id);

describe('validador', () => {
  it('el contingut actual és vàlid i sense avisos', () => {
    expect(valida().map((e) => `${e.fitxer} ${e.on}: ${e.missatge}`)).toEqual([]);
  });

  it('detecta una sortida trencada', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'ca_nostra').sortides.n = 'porta_inventada'; });
    expect(errs).toEqual(expect.arrayContaining([expect.stringMatching(/ca_nostra → sortides\.n: .*«porta_inventada», que no existeix/)]));
  });

  it('detecta una sala a la qual no s\'hi pot arribar', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { delete sala(d, 'seu').sortides.dins; });
    expect(errs.some((e) => /seu_int: no s'hi pot arribar/.test(e))).toBe(true);
  });

  it('detecta una entrada històrica sense font', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { const s = sala(d, 'llotja'); s.natura = 'historica'; delete s.font; });
    expect(errs.some((e) => /llotja.*historica.*sense.*font/.test(e))).toBe(true);
  });

  it('detecta una natura desconeguda', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'llotja').natura = 'llegendaria'; });
    expect(errs.some((e) => /llotja.*natura/.test(e))).toBe(true);
  });

  it('detecta un personatge inexistent a una sala', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'mercat').pnj.push('pere'); });
    expect(errs.some((e) => /«pere» no existeix/.test(e))).toBe(true);
  });

  it('detecta una referència a un personatge inexistent dins un text', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'mercat').descripcio += ' Hi ha {pnj:pere}.'; });
    expect(errs.some((e) => /mercat.*pere/.test(e))).toBe(true);
  });

  it('detecta una marca de text sense tancar', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'mercat').descripcio += ' **sense tancar'; });
    expect(errs.some((e) => /mercat.*sense tancar/.test(e))).toBe(true);
  });

  it('detecta un efecte que dona un objecte inexistent', () => {
    const errs = ambCanvi('capitol-0/pnj.yaml', (d) => {
      const r = d.find((p: any) => p.id === 'mare').dialeg.find((r: any) => r.fa?.some((e: any) => e.dona === 'fardell'));
      r.fa.find((e: any) => e.dona === 'fardell').dona = 'espasa';
    });
    expect(errs.some((e) => /mare.*«espasa» no existeix/.test(e))).toBe(true);
  });

  it('detecta una condició sobre una missió inexistent', () => {
    const errs = ambCanvi('capitol-0/pnj.yaml', (d) => {
      d.find((p: any) => p.id === 'mare').dialeg.find((r: any) => r.si?.missio).si.missio = 'q99';
    });
    expect(errs.some((e) => /mare.*«q99» no existeix/.test(e))).toBe(true);
  });

  it('detecta un id repetit', () => {
    const errs = ambCanvi('capitol-0/vocabulari.yaml', (d) => { d.push({ ...d[0] }); });
    expect(errs.some((e) => /repetit/.test(e))).toBe(true);
  });

  it('detecta un escenari que no és al manifest', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'mercat').escena = 'escena-inventada'; });
    expect(errs.some((e) => /escena-inventada.*manifest/.test(e))).toBe(true);
  });

  it('detecta una sala que no fa servir l\'escena que li assigna el manifest', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { delete sala(d, 'mercat').escena; });
    expect(errs.some((e) => /escena-mercat.*mercat.*no la fa servir/.test(e))).toBe(true);
  });

  it('comprova l\'escena de nit, la gent de l\'escena i les cares', () => {
    const nit = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'mercat').escena_nit = 'escena-inventada'; });
    expect(nit.some((e) => /escena-inventada.*manifest/.test(e))).toBe(true);
    const gent = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'mercat').figures = { fornera: { x: 50, y: 80, alt: 30 }, margalida: { x: 50, y: 80, alt: 30 } }; });
    expect(gent.some((e) => /«fornera» no és de cos sencer/.test(e))).toBe(true);
    expect(gent.some((e) => /«margalida» no és a «pnj»/.test(e))).toBe(true);
    const cara = ambCanvi('capitol-0/pnj.yaml', (d) => { delete sala(d, 'margalida').expressions.contrariat; });
    expect(cara.some((e) => /«margalida» no té la cara «contrariat»/.test(e))).toBe(true);
  });

  it('detecta una escena que el manifest no assigna a la sala', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'port').escena = 'escena-mercat'; });
    expect(errs.some((e) => /no diu que «escena-mercat» s'usi per a «port»/.test(e))).toBe(true);
  });

  it('detecta una rima que passa del nombre de versos', () => {
    const errs = ambCanvi('capitol-0/generes.yaml', (d) => { d.find((g: any) => g.id === 'glosa').rimes = [[2, 9]]; });
    expect(errs.some((e) => /glosa.*rima 2-9/.test(e))).toBe(true);
  });
});

describe('validador · talents i missions de la F3b', () => {
  const per = (d: any[], id: string) => d.find((x) => x.id === id);
  it('detecta una condició amb un talent inexistent', () => {
    const errs = ambCanvi('capitol-0/pnj.yaml', (d) => { per(d, 'margalida').dialeg.find((r: any) => JSON.stringify(r.si ?? '').includes('glo4')).si[0].talent = 'glo9'; });
    expect(errs.some((e) => /margalida.*talent «glo9» no existeix/.test(e))).toBe(true);
  });
  it('detecta una rima obligada que passa dels versos del gènere', () => {
    const errs = ambCanvi('capitol-0/missions.yaml', (d) => { per(d, 'qd1').escriptura.rima_obligada.versos = [2, 6]; });
    expect(errs.some((e) => /qd1.*rima_obligada.*el vers 6 passa del vers 4/.test(e))).toBe(true);
  });
  it('detecta un talent que desbloqueja un gènere que no el demana', () => {
    const errs = ambCanvi('capitol-0/generes.yaml', (d) => { per(d, 'llegenda').requereix_talent = 'ron3'; });
    expect(errs.some((e) => /ron4.*desbloqueja «llegenda», però el gènere no el demana/.test(e))).toBe(true);
    expect(errs.some((e) => /llegenda.*demana «ron3», però el talent no el desbloqueja/.test(e))).toBe(true);
  });
  it('detecta un efecte de talent amb un gènere inexistent', () => {
    const errs = ambCanvi('capitol-0/talents.yaml', (d) => { per(d, 'dev5').efectes.oral = ['goig', 'salm']; });
    expect(errs.some((e) => /dev5.*gènere «salm» no existeix/.test(e))).toBe(true);
  });
  it('detecta un criteri amb «paraules_maximes» sense mínim i un gènere de vers sense rimes', () => {
    const errs = ambCanvi('capitol-0/generes.yaml', (d) => {
      const c = per(d, 'verset').criteris.find((x: any) => x.paraules_maximes); delete c.paraules_minimes; c.mots = ['amic'];
      delete per(d, 'estramps').sense_rima;
    });
    expect(errs.some((e) => /verset.*«paraules_maximes» va amb «paraules_minimes»/.test(e))).toBe(true);
    expect(errs.some((e) => /estramps.*rimes, o bé sense_rima/.test(e))).toBe(true);
  });
});

