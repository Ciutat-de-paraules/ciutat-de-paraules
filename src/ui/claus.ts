/* Claus de contingut/comu/interficie.yaml que fa servir la interfície. El validador comprova que hi siguin totes. */
export const CLAUS_INTERFICIE = [
  'hero_alt', 'partida', 'marge', 'ordre', 'envia', 'placeholder_ordre', 'placeholder_escriu', 'placeholder_copia',
  'ciutat', 'compones', 'retrat_de',
  'mapa', 'mapa_obre', 'mapa_dialeg', 'mapa_imatge', 'mapa_tanca', 'mapa_llocs', 'mapa_ajuda', 'ordre_anar',
  'personatge', 'crea_personatge', 'lloc', 'nivell', 'saber', 'anim', 'diners_paper', 'paraules', 'punts',
  'contingut_erroni'
] as const;

export type ClauInterficie = (typeof CLAUS_INTERFICIE)[number];
