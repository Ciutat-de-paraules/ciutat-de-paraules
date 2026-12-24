/* Plantilles de text del contingut: [[ordre|etiqueta]], {g:m|f}, {variable}, **negreta**, *cursiva*, ~tènue~. */
import { describe, expect, it } from 'vitest';
import { el, textPla } from '../src/motor/sortida.ts';
import { renderRic, renderText, variablesDe, type Context } from '../src/motor/text.ts';
import { html } from '../src/ui/html.ts';

const ctx = (g: 'm' | 'f' = 'f'): Context => ({
  g: (m, f) => (g === 'm' ? m : f),
  variable: (nom, arg) => (nom === 'nom' ? ['Aina'] : nom === 'pnj' ? [el('b', 'np', arg!.toUpperCase())] : undefined)
});
const H = (s: string, g?: 'm' | 'f') => html(renderText(s, ctx(g)));

describe('plantilles de text', () => {
  it('text pla', () => expect(H('Bon dia.')).toBe('Bon dia.'));
  it('variants de gènere', () => {
    expect(H('Benvingu{g:t|da}', 'm')).toBe('Benvingut');
    expect(H('Benvingu{g:t|da}', 'f')).toBe('Benvinguda');
  });
  it('variables simples i amb argument', () => {
    expect(H('Hola, {nom}!')).toBe('Hola, Aina!');
    expect(H('{pnj:mare} riu')).toBe('<b class="np">MARE</b> riu');
  });
  it('una variable desconeguda és un error', () => {
    expect(() => H('{res}')).toThrow(/variable desconeguda/);
  });
  it('enllaços d\'ordre, amb etiqueta o sense', () => {
    expect(H('[[mapa]]')).toBe('<span class="cm" role="button" tabindex="0" data-c="mapa">mapa</span>');
    expect(H('[[parla mare|sa mare]]')).toBe('<span class="cm" role="button" tabindex="0" data-c="parla mare">sa mare</span>');
  });
  it('l\'ordre d\'un enllaç pot dur variables', () => {
    expect(H('[[saluda {nom}|{nom}]]')).toBe('<span class="cm" role="button" tabindex="0" data-c="saluda Aina">Aina</span>');
  });
  it('negreta, cursiva, tènue i salts de línia', () => {
    expect(H('**a** *b* ~c~')).toBe('<b>a</b> <i>b</i> <span class="dim">c</span>');
    expect(H('**a *b* c**')).toBe('<b>a <i>b</i> c</b>');
    expect(H('u\ndos')).toBe('u<br>dos');
  });
  it('marques sense tancar són un error', () => {
    expect(() => H('**a')).toThrow(/sense tancar/);
    expect(() => H('[[a')).toThrow(/sense tancar/);
    expect(() => H('{a')).toThrow(/sense tancar/);
  });
  it('escapa l\'HTML', () => {
    expect(H('<b>&')).toBe('&lt;b&gt;&amp;');
  });
  it('text ric: paràgrafs, contes i versos', () => {
    const n = renderRic(['Diu:', { conte: 'Això era…' }, { vers: 'a\nb' }], ctx());
    expect(html(n)).toBe('Diu:<div class="tale">Això era…</div><div class="verse">a<br>b</div>');
    expect(textPla(n)).toContain('Això era');
  });
  it('variablesDe troba les variables d\'un text ric', () => {
    expect(variablesDe(['{nom} {g:a|b}', { vers: '{pnj:x}' }]).map((v) => v.nom)).toEqual(expect.arrayContaining(['nom', 'pnj']));
  });
});
