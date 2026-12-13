/* npm run validar — comprova el contingut: esquemes, referències creuades, textos que demana el motor
   i que public/img no tingui cap imatge pendent de revisió. Surt amb error si hi ha cap error greu. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { carregaContingut, type ErrorContingut } from '../src/contingut/carrega.ts';
import { validaReferencies, type EntradaManifest } from '../src/contingut/validar.ts';
import { CLAUS_TEXT } from '../src/motor/claus.ts';
import { CLAUS_INTERFICIE } from '../src/ui/claus.ts';
import { ARREL, llegeixFitxersContingut } from './llegeix-contingut.ts';

export function llegeixManifest(): EntradaManifest[] {
  return parse(readFileSync(join(ARREL, 'imatges/manifest.yaml'), 'utf8')) ?? [];
}

export function valida(): ErrorContingut[] {
  const r = carregaContingut(llegeixFitxersContingut());
  if (!r.contingut) return r.errors;
  const manifest = llegeixManifest();
  const errs = [...r.errors, ...validaReferencies(r.contingut, manifest)];
  // Textos que el motor demana i no hi són.
  const usades = new Set<string>(CLAUS_TEXT);
  for (const k of usades) if (!(k in r.contingut.textos)) errs.push({ fitxer: 'comu/textos.yaml', on: k, missatge: 'el motor fa servir aquest text i no hi és', greu: true });
  for (const k of Object.keys(r.contingut.textos)) if (!usades.has(k)) errs.push({ fitxer: 'comu/textos.yaml', on: k, missatge: 'text que el motor no fa servir', greu: false });
  // Rètols que la interfície demana i no hi són.
  const ui = new Set<string>(CLAUS_INTERFICIE);
  for (const k of ui) if (!(k in r.contingut.interficie)) errs.push({ fitxer: 'comu/interficie.yaml', on: k, missatge: 'la interfície fa servir aquest rètol i no hi és', greu: true });
  for (const k of Object.keys(r.contingut.interficie)) if (!ui.has(k)) errs.push({ fitxer: 'comu/interficie.yaml', on: k, missatge: 'rètol que la interfície no fa servir', greu: false });
  // Imatges publicades: cap de pendent.
  const pendents = new Set(manifest.filter((m) => m.estat === 'pendent').map((m) => m.fitxer.replace(/\.[a-z]+$/, '')));
  const dirImg = join(ARREL, 'public/img');
  const recorre = (d: string): string[] => existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? recorre(join(d, e.name)) : [e.name]) : [];
  for (const f of recorre(dirImg)) if (pendents.has(f.replace(/\.[a-z]+$/, ''))) errs.push({ fitxer: 'public/img', on: f, missatge: 'imatge pendent de revisió publicada', greu: true });
  return errs;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const errs = valida();
  const greus = errs.filter((e) => e.greu), avisos = errs.filter((e) => !e.greu);
  for (const e of avisos) console.log(`avís  ${e.fitxer} ${e.on ? '[' + e.on + '] ' : ''}${e.missatge}`);
  for (const e of greus) console.error(`ERROR ${e.fitxer} ${e.on ? '[' + e.on + '] ' : ''}${e.missatge}`);
  console.log(greus.length ? `\n${greus.length} errors, ${avisos.length} avisos. El contingut NO és vàlid.` : `Contingut vàlid (${avisos.length} avisos).`);
  process.exit(greus.length ? 1 : 0);
}
