/* Esquemes del contingut (YAML). Defineixen la forma de cada fitxer; les referències creuades
   les comprova validar.ts. Sense DOM ni Node: es fa servir al joc, a les proves i als scripts. */
import { z } from 'zod';

export const Id = z.string().regex(/^[a-z0-9_]+$/, 'identificador: només minúscules, xifres i _');
export const Natura = z.enum(['historica', 'versemblant', 'fantastica']);
export const Font = z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]);

/** Text amb marques: [[ordre|etiqueta]], {g:masc|fem}, {pnj:id}, {paraula:id}, {objecte:id}, {variable}, **negreta**, *cursiva*, ~tènue~. */
export const Text = z.string();
/** Text que pot contenir blocs: un conte (prosa en requadre) o uns versos. */
export const TextRic = z.union([
  Text,
  z.array(z.union([Text, z.strictObject({ conte: Text }), z.strictObject({ vers: Text })])).min(1)
]);

const CondicioSimple = z.strictObject({
  missio: Id.optional(),
  estat: z.number().int().optional(),
  estat_menor: z.number().int().optional(),
  estat_minim: z.number().int().optional(),
  te: Id.optional(),
  estadistica: Id.optional(),
  minim: z.number().optional(),
  nit: z.boolean().optional(),
  sala: Id.optional(),
  missions_completes: z.array(Id).min(1).optional(),
  qualitat_minima: z.number().optional(),
  fidelitat_minima: z.number().optional(),
  text_conte: z.array(z.string().min(1)).min(1).optional(),
  /** El jugador té aquest talent. */
  talent: Id.optional()
}).superRefine((c, ctx) => {
  if (Object.keys(c).length === 0) ctx.addIssue({ code: 'custom', message: 'condició buida' });
  const estats = [c.estat, c.estat_menor, c.estat_minim].filter((x) => x !== undefined).length;
  if (c.missio && estats !== 1) ctx.addIssue({ code: 'custom', message: '«missio» necessita exactament un de: estat, estat_menor, estat_minim' });
  if (!c.missio && estats) ctx.addIssue({ code: 'custom', message: 'estat sense «missio»' });
  if ((c.estadistica === undefined) !== (c.minim === undefined)) ctx.addIssue({ code: 'custom', message: '«estadistica» i «minim» van junts' });
});
export const Condicio = z.union([CondicioSimple, z.array(CondicioSimple).min(1)]);
export type Condicio = z.infer<typeof Condicio>;
export type CondicioSimple = z.infer<typeof CondicioSimple>;

export const Saber = z.union([
  z.number().int(),
  z.strictObject({
    base: z.number(),
    qualitat: z.number().optional(),
    talents: z.boolean().optional(),
    fidelitat: z.strictObject({ sobre: z.number(), factor: z.number() }).optional()
  })
]);

/** Cares d'un retrat, a més de la neutra. */
export const EXPRESSIONS = ['content', 'contrariat'] as const;
export type Expressio = (typeof EXPRESSIONS)[number];

const ACCIONS = ['dona', 'treu', 'inicia', 'completa', 'apren', 'saber', 'diners', 'paper', 'diu', 'narra', 'pista', 'guany',
  'dia_minim', 'minut', 'situa', 'bloc_sala', 'neteja_imatges', 'cara', 'fi_capitol', 'si'] as const;

export interface Efecte {
  dona?: string; treu?: string; inicia?: string; completa?: string; apren?: string;
  saber?: z.infer<typeof Saber>; diners?: number; paper?: number;
  diu?: z.infer<typeof TextRic>; narra?: z.infer<typeof TextRic>; pista?: z.infer<typeof TextRic>; guany?: z.infer<typeof TextRic>;
  dia_minim?: number; minut?: number; situa?: string;
  bloc_sala?: { nom: string; descripcio: z.infer<typeof TextRic> };
  neteja_imatges?: true; cara?: { pnj: string; expressio: Expressio };
  fi_capitol?: z.infer<typeof TextRic>;
  si?: Condicio; fa?: Efecte[]; altrament?: Efecte[];
}

export const Efecte: z.ZodType<Efecte> = z.lazy(() => z.strictObject({
  dona: Id.optional(),
  treu: Id.optional(),
  inicia: Id.optional(),
  completa: Id.optional(),
  apren: Id.optional(),
  saber: Saber.optional(),
  diners: z.number().int().optional(),
  paper: z.number().int().optional(),
  diu: TextRic.optional(),
  narra: TextRic.optional(),
  pista: TextRic.optional(),
  guany: TextRic.optional(),
  dia_minim: z.number().int().optional(),
  minut: z.number().int().min(0).max(1439).optional(),
  situa: Id.optional(),
  bloc_sala: z.strictObject({ nom: Text, descripcio: TextRic }).optional(),
  neteja_imatges: z.literal(true).optional(),
  cara: z.strictObject({ pnj: Id, expressio: z.enum(EXPRESSIONS) }).optional(),
  fi_capitol: TextRic.optional(),
  si: Condicio.optional(),
  fa: z.array(Efecte).optional(),
  altrament: z.array(Efecte).optional()
}).superRefine((e, ctx) => {
  const n = ACCIONS.filter((k) => (e as Record<string, unknown>)[k] !== undefined).length;
  if (n !== 1) ctx.addIssue({ code: 'custom', message: `cada efecte fa una sola cosa (n'hi ha ${n}): ${Object.keys(e).join(', ')}` });
  if (e.si !== undefined && !e.fa) ctx.addIssue({ code: 'custom', message: 'un efecte amb «si» necessita «fa»' });
  if (e.si === undefined && (e.fa || e.altrament)) ctx.addIssue({ code: 'custom', message: '«fa» i «altrament» només van amb «si»' });
}));

const Comu = { natura: Natura, font: Font.optional() };

export const Paraula = z.strictObject({ id: Id, text: Text, definicio: Text, ...Comu });

export const Objecte = z.strictObject({
  id: Id, nom: Text, alies: z.array(z.string().min(1)).min(1), descripcio: Text,
  menjar: z.strictObject({ anim: z.number().int(), missatge: Text }).optional(),
  ...Comu
});

export const Detall = z.strictObject({
  text: Text,
  /** El mateix detall quan el personatge ja sap de lletra (condició «lletra» del capítol). */
  llegit: Text.optional(),
  mirada: z.number().int().optional(), paraula: Id.optional(), saber: z.number().int().optional(),
  natura: Natura.optional(), font: Font.optional()
});

export const Article = z.strictObject({
  mots: z.array(z.string().min(1)).min(1),
  preu: z.number().int().min(0),
  nomes_de_dia: z.boolean().optional(),
  fora_de_lloc: Text,
  sense_diners: Text,
  fa: z.array(Efecte),
  rebaixa: z.strictObject({ si: Condicio, preu: z.number().int().min(0), fa: z.array(Efecte) }).optional()
});

export const DIRECCIONS = ['n', 's', 'e', 'o', 'amunt', 'avall', 'dins', 'fora'] as const;
export const Direccio = z.enum(DIRECCIONS);

export const Sala = z.strictObject({
  id: Id, nom: Text,
  zona: z.enum(['ciutat', 'porta', 'fora']),
  ...Comu,
  descripcio: TextRic,
  descripcio_nit: TextRic.optional(),
  pnj: z.array(Id).optional(),
  sortides: z.partialRecord(Direccio, Id),
  porta_muralla: Direccio.optional(),
  detalls: z.record(z.string(), Detall).optional(),
  ven: z.array(Article).optional(),
  entrada: z.strictObject({ si: Condicio, fa: z.array(Efecte).min(1) }).optional(),
  escena: z.string().optional(),
  /** La mateixa escena, de nit. */
  escena_nit: z.string().optional(),
  /** Personatges que es veuen dins l'escena quan hi són: centre (x), peus (y) i alçada (alt), en % de la imatge. */
  figures: z.record(Id, z.strictObject({ x: z.number().min(0).max(100), y: z.number().min(0).max(100), alt: z.number().positive().max(100) })).optional(),
  mapa: z.tuple([z.number(), z.number()]).optional(),
  destacada: z.boolean().optional(),
  interior_de: Id.optional(),
  /** Lloc sota sostre: de nit no s'hi parla dels carrers. */
  interior: z.boolean().optional()
});

export const ReglaDialeg = z.union([
  z.strictObject({ si: Condicio.optional(), fa: z.array(Efecte).optional(), diu: TextRic.optional() }),
  z.strictObject({ altrament: z.array(TextRic).min(1) })
]);

export const Tema = z.strictObject({ text: Text, paraula: Id.optional(), natura: Natura.optional(), font: Font.optional() });

export const Pnj = z.strictObject({
  id: Id, nom: Text, alies: z.array(z.string().min(1)).min(1), descripcio: Text,
  retrat: z.string().optional(),
  /** El retrat és una figura de cos sencer, retallada: serveix per a la conversa i per a l'escena. */
  cos_sencer: z.boolean().optional(),
  /** Altres cares del mateix retrat (efecte «cara»). */
  expressions: z.partialRecord(z.enum(EXPRESSIONS), z.string()).optional(),
  nomes_de_dia: z.boolean().optional(),
  ...Comu,
  dialeg: z.array(ReglaDialeg).optional(),
  temes: z.record(z.string(), Tema).optional(),
  rep: z.record(Id, z.array(Efecte).min(1)).optional(),
  /** Escolta les obres que el jugador li torna a contar (ordre «conta», talent amb efecte «contar»). */
  escolta: z.boolean().optional()
});

export const Missio = z.strictObject({
  id: Id, nom: Text, objectiu: Text, ...Comu,
  /** No cal per acabar el capítol (p. ex. les que obre un talent). */
  opcional: z.boolean().optional(),
  escriptura: z.strictObject({
    genere: Id, sala: Id.optional(), requisit: z.array(z.string().min(1)).optional(),
    /** PNJ que explica el vers coix mentre es compon (escriptura assistida). */
    mestre: Id.optional(),
    /** Qui encarrega l'obra hi posa el paper: un gènere escrit no en gasta. */
    paper_del_client: z.boolean().optional(),
    /** Amb aquest objecte a les mans, la missió no vol una altra obra (la carta ja és feta i s'ha de lliurar). */
    si_no_te: Id.optional(),
    /** Aquests versos han de rimar amb aquest vers donat (desafiament de gloses). */
    rima_obligada: z.strictObject({ versos: z.array(z.number().int().min(1)).min(1), amb: Text }).optional(),
    /** Si el jugador deixa un vers coix, l'obra no compta per a la missió. */
    sense_deixar: z.boolean().optional(),
    exit: z.array(Efecte).min(1), fracas: z.array(Efecte).min(1),
    /** En lloc de «fracas», si l'obra és una còpia d'un text del joc o d'una obra ja premiada. */
    copiada: z.array(Efecte).min(1).optional()
  }).optional(),
  copia: z.strictObject({
    sala: Id, text: Text,
    exigencia: z.strictObject({ base: z.number(), per_mirada: z.number(), mirada_ref: z.number(), minima: z.number() }),
    exit: z.array(Efecte).min(1), fracas: z.array(Efecte).min(1),
    /** Acabada la missió, es pot tornar a copiar un cop al dia, amb aquests efectes. */
    repeticio: z.strictObject({ exit: z.array(Efecte).min(1), feta_avui: TextRic }).optional()
  }).optional(),
  endevinalla: z.strictObject({
    sala: Id, respostes: z.array(z.string().min(1)).min(1),
    encert: z.array(Efecte).min(1), error: z.array(Efecte).min(1)
  }).optional(),
  inici_automatic: z.strictObject({ si: Condicio, fa: z.array(Efecte).min(1) }).optional()
});

export const Talent = z.strictObject({
  id: Id, branca: Id, cami: Text, nom: Text, nivell: z.number().int().min(1), requereix: Id.optional(), descripcio: Text,
  efectes: z.strictObject({
    qualitat: z.record(Id, z.number()).optional(),
    saber: z.record(Id, z.number()).optional(),
    estadistica: z.record(Id, z.number().int()).optional(),
    desbloqueja: Id.optional(),
    rima_assonant_plena: z.array(Id).optional(),
    cost_vers: z.number().int().optional(),
    /** Multiplicador de qualitat per a tots els gèneres d'un tipus («tota la prosa», «tot el vers»). */
    qualitat_tipus: z.partialRecord(z.enum(['vers', 'prosa']), z.number()).optional(),
    /** Ànim que costa escriure aquests gèneres. */
    cost: z.record(Id, z.number().int().min(0)).optional(),
    /** Multiplicador del saber de les obres lliures (fora de missió) d'aquests gèneres. */
    saber_lliure: z.record(Id, z.number()).optional(),
    /** En aquest tipus d'obra, compta aquesta estadística si és més alta que la del gènere. */
    estadistica_alternativa: z.strictObject({ tipus: z.enum(['vers', 'prosa']), estadistica: Id }).optional(),
    /** Aquests gèneres escrits passen a ser orals (sense lletra, ploma, tinter ni paper). */
    oral: z.array(Id).min(1).optional(),
    /** Ordre «conta»: les obres d'aquests gèneres que arriben a la qualitat mínima es poden tornar a contar. */
    contar: z.strictObject({ generes: z.array(Id).min(1), qualitat_minima: z.number() }).optional(),
    /** En acabar el capítol, es llegeix la millor obra d'aquest gènere que arribi a la qualitat mínima. */
    cita_final: z.strictObject({ genere: Id, qualitat_minima: z.number() }).optional()
  }),
  ...Comu
});

export const Branca = z.strictObject({ id: Id, titol: Text, avis: Text, s_obre_amb: Id, tancada: Text });

const LlistaMots = z.array(z.string().min(1)).min(1);
export const Criteri = z.strictObject({
  nom: Text,
  punts: z.number(),
  comenca: LlistaMots.optional(),
  conte: LlistaMots.optional(),
  /** Com «conte», però només a les darreres paraules del text (regles.prosa.tancament_paraules). */
  acaba: LlistaMots.optional(),
  mots: LlistaMots.optional(),
  patrons: LlistaMots.optional(),
  /** Amb «conte» o «mots»: quants elements diferents de la llista hi han de ser (per defecte, 1). */
  minim: z.number().int().min(1).optional(),
  paraules_minimes: z.number().int().optional(),
  /** Amb «paraules_minimes»: el text no pot passar d'aquestes paraules (brevetat). */
  paraules_maximes: z.number().int().optional(),
  parcial: z.strictObject({ paraules: z.number().int(), punts: z.number() }).optional(),
  nomes_si: Condicio.optional()
}).superRefine((c, ctx) => {
  const n = ['comenca', 'conte', 'acaba', 'mots', 'patrons', 'paraules_minimes'].filter((k) => (c as Record<string, unknown>)[k] !== undefined).length;
  if (n !== 1) ctx.addIssue({ code: 'custom', message: 'cada criteri té una sola prova: comenca, conte, acaba, mots, patrons o paraules_minimes' });
  if (c.parcial && c.paraules_minimes === undefined) ctx.addIssue({ code: 'custom', message: '«parcial» només per a criteris de llargària' });
  if (c.paraules_maximes !== undefined && c.paraules_minimes === undefined) ctx.addIssue({ code: 'custom', message: '«paraules_maximes» va amb «paraules_minimes»' });
  if (c.minim !== undefined && !c.conte && !c.mots) ctx.addIssue({ code: 'custom', message: '«minim» només amb «conte» o «mots»' });
});

export const Genere = z.strictObject({
  id: Id, nom: Text,
  /** El nom amb article: «un goig», «el goig», «del goig». */
  formes: z.strictObject({ un: Text, el: Text, del: Text }),
  /** Altres maneres d'anomenar-lo en una ordre (plurals). */
  alies: z.array(z.string().min(1)).optional(),
  tipus: z.enum(['vers', 'prosa']),
  oral: z.boolean(),
  estadistica: Id.optional(),
  requereix_talent: Id.optional(),
  bloquejat: Text.optional(),
  norma: Text.optional(),
  versos: z.number().int().optional(),
  sillabes: z.number().int().optional(),
  rimes: z.array(z.tuple([z.number().int().min(1), z.number().int().min(1)])).optional(),
  /** Els versos no han de rimar entre ells (estramps): es valora que cap parella de versos seguits rimi. */
  sense_rima: z.boolean().optional(),
  materia: z.strictObject({ nom: Text, conte: LlistaMots, penalitzacio: z.number() }).optional(),
  criteris: z.array(Criteri).optional(),
  ...Comu
}).superRefine((g, ctx) => {
  if (g.bloquejat) return;
  if (!g.estadistica || !g.norma) ctx.addIssue({ code: 'custom', message: 'un gènere jugable necessita «estadistica» i «norma»' });
  if (g.tipus === 'vers' && (!g.versos || !g.sillabes || (!g.rimes === !g.sense_rima))) ctx.addIssue({ code: 'custom', message: 'un gènere de vers necessita versos, sillabes i, o bé rimes, o bé sense_rima' });
  if (g.tipus === 'prosa' && !g.criteris) ctx.addIssue({ code: 'custom', message: 'un gènere de prosa necessita criteris' });
});

export const Origen = z.strictObject({
  id: Id, nom: Text, de: Text, etiqueta: Text, estadistiques: z.record(Id, z.number().int()), obrador: Text, pare: Text, ...Comu
});

export const Capitol = z.strictObject({
  id: Id, titol: Text, subtitol: Text,
  sala_inicial: Id, sala_descans: Id,
  dia: z.number().int(), minut: z.number().int(), diners: z.number().int(), anim: z.number().int(),
  estadistiques: z.record(Id, z.number().int()),
  /** La data no passa d'aquest dia fins que comença la missió que té data fixa. */
  limit_dia: z.strictObject({ dia: z.number().int().min(1), fins_missio: Id }).optional(),
  lletra: Condicio,
  eines_escriptura: z.array(Id),
  intro: TextRic,
  benvinguda: TextRic,
  pista_inicial: TextRic
});

/** Proporció de paraules preses d'un altre text: fins a «lliure», res; a partir de «copia», l'obra és una còpia. */
const Marge = { lliure: z.number().min(0).max(1), copia: z.number().min(0).max(1) };

export const Regles = z.strictObject({
  nivells: z.array(z.strictObject({ saber: z.number().int(), titol: Text })).min(1),
  estadistiques: z.record(Id, z.strictObject({ nom: Text, descripcio: Text })),
  hores: z.array(z.strictObject({ minut: z.number().int(), nom: Text, campana: Text })).min(1),
  nit: z.strictObject({ des_de: z.number().int(), fins_a: z.number().int() }),
  graus: z.array(z.strictObject({ fins_a: z.number(), nom: Text })).min(1),
  calendari: z.strictObject({
    /** Mes (1 = el primer de «mesos») i any (el primer d'«anys») del dia 1 de la partida. */
    mes_inicial: z.number().int().min(1),
    /** «de»: el mes amb la preposició ja elidida («d'abril»). */
    mesos: z.array(z.strictObject({ de: Text, dies: z.number().int().min(28).max(31) })).length(12),
    any_comenca: z.strictObject({ mes: z.number().int().min(1).max(12), dia: z.number().int().min(1).max(31) }),
    anys: z.array(Text).min(1)
  }),
  /** Llindars contra els versos sense paraules de debò (src/metrica/valoracio.ts). */
  vers: z.strictObject({
    diversitat_minima: z.number().min(0).max(1),
    algaravia_maxima: z.number().min(0).max(1),
    factor_minim: z.number().min(0).max(1),
    penalitzacions: z.strictObject({ repeticio: z.number(), algaravia: z.number(), sillabes: z.number() }),
    lletres_per_mot: z.number().min(0)
  }).optional(),
  /** Quanta part d'una obra pot ser d'un altre text (src/metrica/originalitat.ts). */
  originalitat: z.strictObject({
    seguides: z.number().int().min(2),
    ...Marge,
    factor_copia: z.number().min(0).max(1),
    formules: z.array(z.string().min(1)),
    marge_generes: z.record(Id, z.strictObject(Marge)).optional()
  }).optional(),
  /** Recursos que es premien (src/metrica/recursos.ts) i com es pinta l'eix d'ofici. */
  ofici: z.strictObject({
    punts: z.number().min(0), maxim: z.number().min(0),
    /** Punts de l'eix (sobre 100) que fan un recurs i una paraula del quadern. */
    eix: z.strictObject({ recurs: z.number(), paraula: z.number() }),
    no_comparacio: z.array(z.string().min(1))
  }).optional(),
  /** Llindars de la valoració de prosa contra els textos fets per enganyar (src/metrica/valoracio.ts). */
  prosa: z.strictObject({
    mots_funcionals: z.array(z.string().min(1)).min(10),
    proporcio_funcionals: z.number().min(0).max(1),
    diversitat_minima: z.number().min(0).max(1),
    repeticions_maximes: z.number().int().min(1),
    algaravia_maxima: z.number().min(0).max(1),
    paraules_per_frase: z.number().int().min(1),
    tancament_paraules: z.number().int().min(1),
    factor_minim: z.number().min(0).max(1),
    penalitzacions: z.strictObject({ llista: z.number(), repeticio: z.number(), algaravia: z.number(), sense_frases: z.number() })
  }).optional()
});

export const Ordres = z.strictObject({
  direccions: z.record(Direccio, z.strictObject({ nom: Text, sinonims: z.array(z.string().min(1)).min(1) })),
  verbs: z.record(Id, z.array(z.string().min(1)).min(1)),
  anar_preposicions: z.array(z.string().min(1)),
  lloc_preposicions: z.array(z.string().min(1)),
  lloc_articles: z.array(z.string().min(1)),
  detall_articles: z.array(z.string().min(1)),
  pnj_articles: z.array(z.string().min(1)),
  pnj_apostrof: z.string(),
  pregunta_preposicions: z.array(z.string().min(1)),
  dona_preposicio: z.string().min(1),
  llegeix_obra: z.string().min(1),
  /** Paraula que confirma una ordre que no es pot desfer («reinicia sí»). */
  confirma: z.string().min(1),
  /** Prefix (plegat) que cancel·la una composició o una còpia. */
  cancel_prefix: z.string().min(1),
  fi_prosa: z.string().min(1),
  genere_femeni: z.string().min(1),
  genere_masculi: z.string().min(1),
  quick: z.array(z.string().min(1))
});

export const Textos = z.record(z.string(), TextRic);

/** Rètols de la interfície: text pla amb {variables}. */
export const Interficie = z.record(z.string(), z.string());

export type Paraula = z.infer<typeof Paraula>;
export type Objecte = z.infer<typeof Objecte>;
export type Sala = z.infer<typeof Sala>;
export type Pnj = z.infer<typeof Pnj>;
export type Missio = z.infer<typeof Missio>;
export type Talent = z.infer<typeof Talent>;
export type Branca = z.infer<typeof Branca>;
export type Genere = z.infer<typeof Genere>;
export type Criteri = z.infer<typeof Criteri>;
export type Origen = z.infer<typeof Origen>;
export type Capitol = z.infer<typeof Capitol>;
export type Regles = z.infer<typeof Regles>;
export type Ordres = z.infer<typeof Ordres>;
export type TextRic = z.infer<typeof TextRic>;
export type Direccio = z.infer<typeof Direccio>;
export type Article = z.infer<typeof Article>;
export type ReglaDialeg = z.infer<typeof ReglaDialeg>;

/** Fitxers de cada capítol i l'esquema de cada entrada. */
export const FITXERS_CAPITOL = {
  'sales.yaml': Sala,
  'pnj.yaml': Pnj,
  'missions.yaml': Missio,
  'objectes.yaml': Objecte,
  'vocabulari.yaml': Paraula,
  'talents.yaml': Talent,
  'branques.yaml': Branca,
  'generes.yaml': Genere,
  'origens.yaml': Origen
} as const;
