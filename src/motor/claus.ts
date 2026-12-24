/* Claus de contingut/comu/textos.yaml que fa servir el motor. El validador comprova que hi siguin totes. */
export const CLAUS_TEXT = [
  'ordre_parla', 'ordre_examina', 'ordre_pregunta', 'ordre_escriu', 'eco', 'no_entenc', 'agafa',
  'ningu_aixi', 'data', 'data_curta', 'campana', 'espera', 'hora',
  'nit_carrers', 'sala_pnj', 'sala_detalls', 'sala_sortides', 'sortida_item', 'no_pots_anar',
  'porta_tancada', 'porta_tancada_fora', 'lloc_desconegut', 'ja_hi_ets', 'sense_cami', 'cami_tallat',
  'camines', 'mapa_obert', 'res_especial', 'manca_mirada', 'pnj_silenci', 'temes_pista',
  'pregunta_a_qui', 'no_en_se_res', 'dona_us', 'no_dus', 'no_ho_vol', 'ningu_demana',
  'reps', 'inventari', 'inventari_res', 'compra_que', 'no_menjar', 'dormir_lloc',
  'becada', 'dorms', 'anim_recuperat', 'paraula_nova', 'saber_guany', 'nivell_nou',
  'missio_nova', 'missio_completada', 'fitxa_cap', 'fitxa_punts', 'talents_cap', 'branca_tancada',
  'talent_apres', 'talent_disponible', 'talent_desconegut', 'talent_ja', 'talent_branca_tancada', 'sense_punts_talent',
  'talent_nivell', 'talent_requereix', 'talent_apres_avis', 'estadistica_quina', 'sense_punts_estadistica', 'estadistica_maxim',
  'estadistica_puja', 'quadern', 'quadern_item', 'quadern_buit', 'diari', 'diari_activa',
  'diari_feta', 'diari_buit', 'obra_item', 'obres_cap', 'obra_inexistent', 'genere_quin',
  'genere_sense_talent', 'sense_lletra', 'sense_eines', 'sense_paper', 'massa_cansat', 'compons',
  'vers_instruccions', 'prosa_instruccions', 'composicio_cancel', 'no_has_escrit', 'escriptura_insuficient', 'vers_ok',
  'vers_ko', 'rima_consonant', 'rima_assonant', 'rima_repetida', 'rima_cap', 'criteri_ok',
  'criteri_parcial', 'criteri_ko', 'massa_curta', 'valoracio_titol', 'valoracio_paraules', 'valoracio_estadistica',
  'valoracio_talents', 'valoracio_qualitat', 'copia_inici', 'copia_res', 'copia_deixes', 'copia_informe',
  'com_et_dius', 'ets_allot', 'escriu_allot', 'origen_pregunta', 'origen_item', 'origen_estadistica',
  'tria_origen', 'desat', 'carregada', 'sense_desat', 'ajuda',
  'ordre_cancel', 'ordre_allot', 'ordre_allota', 'accio_allot', 'accio_allota', 'accio_sortida',
  'accio_compra', 'accio_dona', 'accio_menja', 'accio_escriu', 'accio_copia', 'accio_respon',
  'accio_fi', 'accio_cancel', 'accio_dorm', 'accio_espera', 'accio_apren', 'accio_millora',
  'vers_quasi', 'coix_narrador', 'coix_mestre', 'consell_sobra', 'consell_falta',
  'consell_final', 'consell_final_mestre', 'coix_tria', 'sobra_u', 'sobra_n', 'falta_u', 'falta_n', 'coherencia_llista', 'coherencia_repeticio',
  'coherencia_algaravia', 'coherencia_sense_frases', 'valoracio_coherencia', 'ordre_deixa', 'accio_deixa',
  // F3b · talents
  'talent_tancat', 'talents_peu', 'talent_fitxa', 'talent_requisit', 'talent_fitxa_genere', 'talent_estat_apres',
  'talent_estat_disponible', 'talent_estat_pots', 'talent_estat_bloquejat', 'talent_motiu_branca', 'talent_motiu_requereix',
  'talent_motiu_nivell', 'talent_motiu_punts', 'paper_del_client', 'rima_obligada_ok', 'rima_obligada_ko', 'vers_deixat_missio',
  'rima_sobra', 'sense_rima_ok', 'cita_final', 'conta_sense_talent', 'conta_quina', 'conta_cap_obra', 'conta_no_val',
  'conta_no_escolta', 'conta_avui', 'conta_ja', 'conta_ningu', 'conta_escolta', 'accio_conta',
  // F4.1 · correccions
  'parla_amb_qui', 'parla_ningu', 'obra_repetida', 'reinicia_avis'
] as const;

export type ClauText = (typeof CLAUS_TEXT)[number];
