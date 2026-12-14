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

  it('detecta una escena que el manifest no assigna a la sala', () => {
    const errs = ambCanvi('capitol-0/sales.yaml', (d) => { sala(d, 'port').escena = 'escena-mercat'; });
    expect(errs.some((e) => /no diu que «escena-mercat» s'usi per a «port»/.test(e))).toBe(true);
  });

  it('detecta una rima que passa del nombre de versos', () => {
    const errs = ambCanvi('capitol-0/generes.yaml', (d) => { d.find((g: any) => g.id === 'glosa').rimes = [[2, 9]]; });
    expect(errs.some((e) => /glosa.*rima 2-9/.test(e))).toBe(true);
  });
});
