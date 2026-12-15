/* Valorador del prototip: la mètrica i la valoració de prosa d'abans de la F3.
   El fa servir la prova diferencial (amb l'escriptura assistida desactivada) perquè el motor nou continuï
   comparant-se amb el prototip en tot el que no és la valoració nova. */
import type { AnalisiVers } from '../../src/metrica/metrica.ts';
import { valoradorF3, type Valorador } from '../../src/metrica/valoracio.ts';
import * as antiga from './metrica-prototip.ts';

const vers = (t: string): AnalisiVers => ({
  ...antiga.analitzaVers(t), final: '', escansio: { compten: [], sobren: [], sinalefes: [], possibles: [], text: '' }
});

export const valoradorPrototip: Valorador = {
  vers,
  encaixa: antiga.encaixa,
  rimen: antiga.rimen,
  // Sense regles de prosa: ni factor de coherència ni finestra de tancament («acaba» es comporta com «conte»).
  prosa: (text, criteris, aplica) => valoradorF3.prosa(text, criteris, aplica)
};
