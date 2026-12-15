/* Escriptura assistida (F3): el vers coix s'explica, es pot reescriure o deixar, i el deixat per una síl·laba
   compta la meitat. La vista diu a la interfície quin vers toca i quantes síl·labes ha de fer. */
import { describe, expect, it } from 'vitest';
import { textPla, type Linia } from '../src/motor/sortida.ts';
import { partidaNova } from './suport/partida.ts';

const text = (ll: Linia[]) => ll.map((l) => textPla(l.f)).join('\n');

/** Partida als horts amb la missió de Na Margalida (q3) en curs, a punt d'escriure una glosa. */
function alsHorts() {
  const p = partidaNova(7);
  for (const o of ['Aina', 'al·lota', '1', 'parla mare', 's', 's', 'dona fardell a aina', 'compra coca', 'vés a horts', 'parla margalida', 'pregunta margalida sobre glosa']) p.motor.ordre(o);
  expect(p.motor.estat()!.missions.q3).toBe(1);
  p.motor.ordre('escriu glosa');
  return p;
}

describe('escriptura assistida', () => {
  it('la vista diu quin vers toca i quantes síl·labes', () => {
    const p = alsHorts();
    expect(p.motor.vista()!.escriptura).toEqual({ tipus: 'vers', vers: 1, de: 4, objectiu: 7, pendent: false });
    p.motor.ordre('Infant que véns de Ciutat');
    expect(p.motor.vista()!.escriptura).toMatchObject({ vers: 2, pendent: false });
  });

  it('el mestre de la missió explica el vers coix, amb l\'escansió, i no el compta encara', () => {
    const p = alsHorts();
    const r = text(p.motor.ordre('Infant que véns de la Ciutat de Mallorca'));
    expect(r).toContain('Na Margalida');
    expect(r).toContain('in·fant que véns de la ciu·tat de ma·llor·(ca)');
    expect(r).toContain("deixa'l");
    const S = p.motor.estat()!;
    expect(S.mode).toMatchObject({ t: 'escriu', linies: [], pendent: 'Infant que véns de la Ciutat de Mallorca' });
    expect(p.motor.vista()!.escriptura).toMatchObject({ vers: 1, pendent: true });
    expect(p.motor.accions().map((a) => a.ordre)).toContain("deixa'l");
  });

  it('explica si hi sobren o hi falten síl·labes, i l\'error de comptar després de la tònica', () => {
    const p = alsHorts();
    expect(text(p.motor.ordre('Infant que véns de la Ciutat de Mallorca'))).toContain('Te\'n surten 11, i n\'han de ser 7. Hi sobren 4 síl·labes');
    expect(text(p.motor.ordre('Infant que véns de la Ciutat'))).toContain('Hi sobra una síl·laba');
    expect(text(p.motor.ordre('Infant de Ciutat'))).toContain('Hi falten 2 síl·labes');
    // Qui compta també les síl·labes de després de la tònica escriu un vers que en fa una o dues de menys.
    expect(text(p.motor.ordre('escolta la pagesa'))).toContain('fins a s\'última síl·laba forta: el que ve després («sa») ja no compta');
    expect(p.motor.ordre('escolta bé sa pagesa').some((l) => l.classe === 'npc')).toBe(false);
  });

  it('el vers reescrit substitueix el coix; «deixa\'l» el conserva', () => {
    const p = alsHorts();
    p.motor.ordre('Infant que véns de la Ciutat de Mallorca');
    p.motor.ordre('Infant que véns de Ciutat');
    expect((p.motor.estat()!.mode as { linies: string[] }).linies).toEqual(['Infant que véns de Ciutat']);
    p.motor.ordre('i encara no saps glosar bé');
    p.motor.ordre('deixa’l'); // apòstrof corbat, com el dels teclats dels mòbils
    const M = p.motor.estat()!.mode as { linies: string[]; pendent?: string };
    expect(M.linies).toEqual(['Infant que véns de Ciutat', 'i encara no saps glosar bé']);
    expect(M.pendent).toBeUndefined();
  });

  it('el vers deixat amb una síl·laba de més compta la meitat; amb més, zero', () => {
    const informe = (primer: string) => {
      const p = alsHorts();
      p.motor.ordre(primer);
      if ((p.motor.estat()!.mode as { pendent?: string }).pendent !== undefined) p.motor.ordre("deixa'l");
      return text([...p.motor.ordre('i encara no saps glosar'), ...p.motor.ordre('escolta bé sa pagesa'), ...p.motor.ordre("que t'ensenyarà a rimar")]);
    };
    expect(informe('Infant que véns de Ciutat')).toContain('✓ v.1: 7 síl·labes');
    expect(informe('Infant que véns de la Ciutat')).toContain('≈ v.1: 8 síl·labes (en volies 7) · final «-at» · val la meitat');
    expect(informe('Infant que véns de la Ciutat de Mallorca')).toContain('✗ v.1: 11 síl·labes (en volies 7)');
  });

  it('sense missió, l\'explicació és del narrador', () => {
    const p = partidaNova(7);
    for (const o of ['Aina', 'al·lota', '1']) p.motor.ordre(o);
    p.motor.ordre('escriu glosa');
    const r = text(p.motor.ordre('Infant que véns de la Ciutat de Mallorca'));
    expect(r).toContain('Comptes les síl·labes amb els dits');
  });

  it('sense escriptura assistida (prova diferencial), el vers coix es compta directament', () => {
    const p = partidaNova(7, undefined, { assistida: false });
    for (const o of ['Aina', 'al·lota', '1', 'escriu glosa', 'Infant que véns de la Ciutat de Mallorca']) p.motor.ordre(o);
    expect((p.motor.estat()!.mode as { linies: string[] }).linies).toHaveLength(1);
  });

  it('una partida desada abans de la F3 (sense «pendent») continua', () => {
    const p = alsHorts();
    const S = p.motor.estat()!;
    expect('pendent' in (S.mode as object)).toBe(false);
  });
});
