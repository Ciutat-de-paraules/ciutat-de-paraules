/* Claus de contingut/comu/interficie.yaml que fa servir la interfície. El validador comprova que hi siguin totes. */
export const CLAUS_INTERFICIE = [
  'hero_alt', 'partida', 'marge', 'ordre', 'envia', 'placeholder_ordre', 'placeholder_escriu', 'placeholder_copia',
  'ciutat', 'compones', 'retrat_de',
  'mapa', 'mapa_obre', 'mapa_dialeg', 'mapa_imatge', 'mapa_tanca', 'mapa_llocs', 'mapa_ajuda', 'ordre_anar',
  'personatge', 'crea_personatge', 'lloc', 'nivell', 'saber', 'anim', 'diners_paper', 'paraules', 'punts',
  'contingut_erroni',
  'barra', 'mode_titol', 'mode_assistit', 'mode_ordres', 'tema_titol', 'tema_clar', 'tema_fosc', 'tema_auto',
  'partida_menu', 'placeholder_nom', 'placeholder_resposta',
  'accions', 'grup_crea', 'grup_composicio', 'grup_camins', 'grup_parla', 'grup_examina', 'grup_coses', 'grup_escriptura', 'grup_tu',
  'escriu_tu', 'duus', 'duus_res', 'comptador_buit', 'comptador',
  'talents_dialeg', 'talents_tanca', 'talents_punts', 'talents_ajuda', 'talents_branques', 'talent_aria',
  'talent_estat_apres', 'talent_estat_disponible', 'talent_estat_bloquejat', 'talents_aprendre',
  'escriptori', 'escriptori_vers', 'escriptori_sillabes', 'escriptori_rima', 'escriptori_buit',
  'escriptori_be', 'escriptori_rima_falta', 'escriptori_rima_consonant', 'escriptori_rima_assonant', 'escriptori_rima_repetida',
  'escriptori_rima_cap', 'escriptori_obligada', 'escriptori_text', 'escriptori_criteris', 'escriptori_hi_es',
  'escriptori_no_hi_es', 'escriptori_lliura', 'escriptori_deixa', 'escriptori_esborra', 'escriptori_esborra_segur',
  'escriptori_foli', 'escriptori_torna', 'rimes_titol', 'rimes_cerca', 'rimes_de',
  'rimes_consonants', 'rimes_assonants', 'rimes_cap', 'rimes_buit'
] as const;

export type ClauInterficie = (typeof CLAUS_INTERFICIE)[number];
