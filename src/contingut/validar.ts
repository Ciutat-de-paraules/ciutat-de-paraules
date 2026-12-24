/* Validador de referències creuades del contingut ja carregat (la forma la comproven els esquemes).
   Errors: el joc no es construeix. Avisos: s'informen però no aturen res. */
import type { Contingut, ErrorContingut } from './carrega.ts';
import type { Condicio, Efecte, TextRic } from './esquemes.ts';
import { analitza, variablesDe } from '../motor/text.ts';

export interface EntradaManifest { fitxer: string; us?: string[]; estat: string; mida?: [number, number]; notes?: string }

/** Variables que el motor dona als textos del contingut (fora de textos.yaml). */
const VARIABLES_CONTINGUT = new Set(['origen.obrador', 'origen.pare', 'origen.de', 'data_curta', 'nom', 'origen', 'obres', 'titol', 'nivell', 'paraules', 'preu']);
const MIDA_MAPA: [number, number] = [1344, 756];

export function validaReferencies(C: Contingut, manifest?: EntradaManifest[]): ErrorContingut[] {
  const errs: ErrorContingut[] = [];
  const err = (fitxer: string, on: string, missatge: string) => errs.push({ fitxer, on, missatge, greu: true });
  const avis = (fitxer: string, on: string, missatge: string) => errs.push({ fitxer, on, missatge, greu: false });
  const cap = (f: string) => `capitol-0/${f}`;

  const existeix = (taula: Record<string, unknown>, id: string | undefined, fitxer: string, on: string, que: string) => {
    if (id !== undefined && !(id in taula)) err(fitxer, on, `${que} «${id}» no existeix`);
  };

  // ---------- textos: marques i variables ----------
  const text = (t: TextRic | undefined, fitxer: string, on: string, permeses: Set<string> | null = VARIABLES_CONTINGUT) => {
    if (t === undefined) return;
    try {
      const parts = typeof t === 'string' ? [t] : t.map((p) => (typeof p === 'string' ? p : 'conte' in p ? p.conte : p.vers));
      parts.forEach((p) => analitza(p));
      for (const v of variablesDe(t)) {
        if (v.arg !== undefined) {
          if (v.nom === 'pnj') existeix(C.pnj, v.arg, fitxer, on, 'personatge');
          else if (v.nom === 'paraula') existeix(C.vocabulari, v.arg, fitxer, on, 'paraula');
          else if (v.nom === 'objecte') existeix(C.objectes, v.arg, fitxer, on, 'objecte');
          else if (v.nom === 'copia') { if (!C.missions[v.arg]?.copia) err(fitxer, on, `{copia:${v.arg}}: la missió no té còpia`); }
          else if (v.nom !== 'cap') err(fitxer, on, `marca desconeguda {${v.nom}:${v.arg}}`);
        } else if (permeses && !permeses.has(v.nom)) err(fitxer, on, `variable desconeguda {${v.nom}}`);
      }
    } catch (e) { err(fitxer, on, (e as Error).message); }
  };

  // ---------- condicions i efectes ----------
  const condicio = (c: Condicio | undefined, fitxer: string, on: string) => {
    if (!c) return;
    for (const s of Array.isArray(c) ? c : [c]) {
      existeix(C.missions, s.missio, fitxer, on, 'missió');
      existeix(C.objectes, s.te, fitxer, on, 'objecte');
      existeix(C.regles.estadistiques, s.estadistica, fitxer, on, 'estadística');
      existeix(C.sales, s.sala, fitxer, on, 'sala');
      existeix(C.talents, s.talent, fitxer, on, 'talent');
      s.missions_completes?.forEach((m) => existeix(C.missions, m, fitxer, on, 'missió'));
    }
  };
  /** Paraules del quadern que el joc ensenya en algun lloc. */
  const ensenyades = new Set<string | undefined>();
  const efectes = (efs: Efecte[] | undefined, fitxer: string, on: string) => {
    (efs ?? []).forEach((e, i) => {
      const o = `${on} → efecte ${i + 1}`;
      ensenyades.add(e.apren);
      existeix(C.objectes, e.dona, fitxer, o, 'objecte');
      existeix(C.objectes, e.treu, fitxer, o, 'objecte');
      existeix(C.missions, e.inicia, fitxer, o, 'missió');
      existeix(C.missions, e.completa, fitxer, o, 'missió');
      existeix(C.vocabulari, e.apren, fitxer, o, 'paraula');
      existeix(C.sales, e.situa, fitxer, o, 'sala');
      existeix(C.pnj, e.cara?.pnj, fitxer, o, 'personatge');
      if (e.cara && C.pnj[e.cara.pnj] && !C.pnj[e.cara.pnj].expressions?.[e.cara.expressio]) err(fitxer, o, `«${e.cara.pnj}» no té la cara «${e.cara.expressio}» a «expressions»`);
      for (const t of [e.diu, e.narra, e.pista, e.guany, e.fi_capitol]) text(t, fitxer, o);
      if (e.bloc_sala) { text(e.bloc_sala.nom, fitxer, o); text(e.bloc_sala.descripcio, fitxer, o); }
      condicio(e.si, fitxer, o);
      efectes(e.fa, fitxer, o);
      efectes(e.altrament, fitxer, o);
    });
  };

  // ---------- natura i font ----------
  const natura = (e: { natura?: string; font?: string | string[] }, fitxer: string, on: string) => {
    if (e.natura === 'historica' && !e.font) err(fitxer, on, 'entrada «historica» sense «font»');
  };

  // ---------- sales ----------
  const manif = new Map((manifest ?? []).map((m) => [m.fitxer.replace(/\.[a-z]+$/, ''), m]));
  for (const S of Object.values(C.sales)) {
    const f = cap('sales.yaml'), on = S.id;
    natura(S, f, on);
    text(S.nom, f, on); text(S.descripcio, f, on + ' → descripcio'); text(S.descripcio_nit, f, on + ' → descripcio_nit');
    for (const [d, to] of Object.entries(S.sortides)) {
      if (!C.sales[to!]) { err(f, `${on} → sortides.${d}`, `la sortida porta a «${to}», que no existeix`); continue; }
      if (!Object.values(C.sales[to!].sortides).includes(S.id)) avis(f, `${on} → sortides.${d}`, `no hi ha tornada des de «${to}»`);
    }
    if (S.porta_muralla && !(S.porta_muralla in S.sortides)) err(f, on, `porta_muralla «${S.porta_muralla}» no és cap sortida`);
    S.pnj?.forEach((p) => existeix(C.pnj, p, f, on + ' → pnj', 'personatge'));
    for (const [k, D] of Object.entries(S.detalls ?? {})) {
      existeix(C.vocabulari, D.paraula, f, `${on} → detalls.${k}`, 'paraula'); ensenyades.add(D.paraula);
      text(D.text, f, `${on} → detalls.${k}`);
      if (D.llegit) text(D.llegit, f, `${on} → detalls.${k}.llegit`);
      natura(D, f, `${on} → detalls.${k}`);
    }
    (S.ven ?? []).forEach((A, i) => {
      text(A.fora_de_lloc, f, `${on} → ven[${i}]`); text(A.sense_diners, f, `${on} → ven[${i}]`);
      efectes(A.fa, f, `${on} → ven[${i}]`);
      if (A.rebaixa) { condicio(A.rebaixa.si, f, `${on} → ven[${i}].rebaixa`); efectes(A.rebaixa.fa, f, `${on} → ven[${i}].rebaixa`); }
    });
    if (S.entrada) { condicio(S.entrada.si, f, on + ' → entrada'); efectes(S.entrada.fa, f, on + ' → entrada'); }
    existeix(C.sales, S.interior_de, f, on + ' → interior_de', 'sala');
    if (S.mapa && (S.mapa[0] < 0 || S.mapa[1] < 0 || S.mapa[0] > MIDA_MAPA[0] || S.mapa[1] > MIDA_MAPA[1])) err(f, on, `posició de mapa fora de la imatge (${MIDA_MAPA.join(' × ')})`);
    if (!S.mapa && !S.interior_de) avis(f, on, 'sense posició al mapa');
    if (S.escena_nit && !S.escena) err(f, on, '«escena_nit» necessita «escena»');
    for (const id of Object.keys(S.figures ?? {})) {
      if (!S.escena) err(f, on, '«figures» necessita «escena»');
      if (!S.pnj?.includes(id)) err(f, `${on} → figures`, `«${id}» no és a «pnj» d'aquesta sala`);
      else if (!C.pnj[id]?.cos_sencer) err(f, `${on} → figures`, `el retrat de «${id}» no és de cos sencer`);
    }
    for (const nom of [S.escena, S.escena_nit]) if (nom && manifest) {
      const m = manif.get(nom);
      if (!m) err(f, on, `l'escena «${nom}» no és a imatges/manifest.yaml`);
      else {
        if (m.estat === 'pendent') err(f, on, `l'escena «${nom}» està pendent de revisió i no es pot publicar`);
        if (m.us && !m.us.includes(S.id)) err(f, on, `el manifest no diu que «${nom}» s'usi per a «${S.id}»`);
      }
    }
  }
  // A l'inrevés: si el manifest diu que una escena és d'una sala, la sala l'ha de fer servir.
  for (const [nom, m] of manif) for (const id of m.us ?? []) {
    if (C.sales[id] && C.sales[id].escena !== nom && C.sales[id].escena_nit !== nom) err(cap('sales.yaml'), id, `el manifest diu que «${nom}» és l'escena de «${id}», però la sala no la fa servir`);
  }
  // Totes les sales s'han de poder assolir des de l'inici.
  const vistes = new Set([C.capitol.sala_inicial]), cua = [C.capitol.sala_inicial];
  while (cua.length) { const s = cua.shift()!; for (const to of Object.values(C.sales[s]?.sortides ?? {})) if (to && C.sales[to] && !vistes.has(to)) { vistes.add(to); cua.push(to); } }
  for (const id of Object.keys(C.sales)) if (!vistes.has(id)) err(cap('sales.yaml'), id, 'no s\'hi pot arribar des de la sala inicial');

  // ---------- personatges ----------
  const llocPnj = new Map<string, string[]>();
  for (const S of Object.values(C.sales)) S.pnj?.forEach((p) => llocPnj.set(p, [...(llocPnj.get(p) ?? []), S.id]));
  for (const P of Object.values(C.pnj)) {
    const f = cap('pnj.yaml'), on = P.id;
    natura(P, f, on);
    text(P.descripcio, f, on);
    const ll = llocPnj.get(P.id) ?? [];
    if (ll.length === 0) avis(f, on, 'no és a cap sala');
    if (ll.length > 1) err(f, on, `és a més d'una sala: ${ll.join(', ')}`);
    if ((P.expressions || P.cos_sencer) && !P.retrat) err(f, on, '«expressions» i «cos_sencer» necessiten «retrat»');
    for (const nom of [P.retrat, ...Object.values(P.expressions ?? {})]) if (nom && manifest) {
      const m = manif.get(nom);
      if (!m) err(f, on, `el retrat «${nom}» no és a imatges/manifest.yaml`);
      else if (m.estat === 'pendent') err(f, on, `el retrat «${nom}» està pendent de revisió`);
    }
    (P.dialeg ?? []).forEach((r, i) => {
      const o = `${on} → dialeg[${i}]`;
      if ('altrament' in r) { r.altrament.forEach((t) => text(t, f, o)); if (i !== P.dialeg!.length - 1) err(f, o, '«altrament» ha de ser la darrera regla'); return; }
      condicio(r.si, f, o); efectes(r.fa, f, o); text(r.diu, f, o);
    });
    for (const [k, T] of Object.entries(P.temes ?? {})) { existeix(C.vocabulari, T.paraula, f, `${on} → temes.${k}`, 'paraula'); ensenyades.add(T.paraula); text(T.text, f, `${on} → temes.${k}`); natura(T, f, `${on} → temes.${k}`); }
    for (const [o, efs] of Object.entries(P.rep ?? {})) { existeix(C.objectes, o, f, `${on} → rep`, 'objecte'); efectes(efs, f, `${on} → rep.${o}`); }
  }

  // ---------- missions ----------
  for (const M of Object.values(C.missions)) {
    const f = cap('missions.yaml'), on = M.id;
    natura(M, f, on); text(M.objectiu, f, on);
    if (M.escriptura) {
      existeix(C.generes, M.escriptura.genere, f, on + ' → escriptura', 'gènere');
      existeix(C.sales, M.escriptura.sala, f, on + ' → escriptura', 'sala');
      existeix(C.pnj, M.escriptura.mestre, f, on + ' → escriptura.mestre', 'PNJ');
      const G = C.generes[M.escriptura.genere];
      if (G && M.escriptura.rima_obligada) {
        if (G.tipus !== 'vers') err(f, on + ' → escriptura.rima_obligada', 'només per a gèneres de vers');
        else M.escriptura.rima_obligada.versos.forEach((v) => { if (v > G.versos!) err(f, on + ' → escriptura.rima_obligada', `el vers ${v} passa del vers ${G.versos}`); });
        text(M.escriptura.rima_obligada.amb, f, on + ' → escriptura.rima_obligada');
      }
      if (G && M.escriptura.sense_deixar && G.tipus !== 'vers') err(f, on + ' → escriptura.sense_deixar', 'només per a gèneres de vers');
      if (G && M.escriptura.paper_del_client && G.oral) avis(f, on + ' → escriptura.paper_del_client', 'el gènere és oral: no gasta paper');
      existeix(C.objectes, M.escriptura.si_no_te, f, on + ' → escriptura.si_no_te', 'objecte');
      efectes(M.escriptura.exit, f, on + ' → escriptura.exit'); efectes(M.escriptura.fracas, f, on + ' → escriptura.fracas'); efectes(M.escriptura.copiada, f, on + ' → escriptura.copiada');
    }
    if (M.copia) { existeix(C.sales, M.copia.sala, f, on + ' → copia', 'sala'); efectes(M.copia.exit, f, on + ' → copia.exit'); efectes(M.copia.fracas, f, on + ' → copia.fracas'); efectes(M.copia.repeticio?.exit, f, on + ' → copia.repeticio'); text(M.copia.repeticio?.feta_avui, f, on + ' → copia.repeticio'); }
    if (M.endevinalla) { existeix(C.sales, M.endevinalla.sala, f, on + ' → endevinalla', 'sala'); efectes(M.endevinalla.encert, f, on + ' → endevinalla'); efectes(M.endevinalla.error, f, on + ' → endevinalla'); }
    if (M.inici_automatic) { condicio(M.inici_automatic.si, f, on + ' → inici_automatic'); efectes(M.inici_automatic.fa, f, on + ' → inici_automatic'); }
  }

  // ---------- talents, branques, gèneres, orígens, vocabulari, objectes ----------
  for (const T of Object.values(C.talents)) {
    const f = cap('talents.yaml'), on = T.id;
    natura(T, f, on);
    existeix(C.branques, T.branca, f, on, 'branca');
    existeix(C.talents, T.requereix, f, on, 'talent');
    existeix(C.generes, T.efectes.desbloqueja, f, on, 'gènere');
    const E = T.efectes;
    for (const g of [...Object.keys(E.qualitat ?? {}), ...Object.keys(E.saber ?? {}), ...(E.rima_assonant_plena ?? []),
      ...Object.keys(E.cost ?? {}), ...Object.keys(E.saber_lliure ?? {}), ...(E.oral ?? []), ...(E.contar?.generes ?? []),
      ...(E.cita_final ? [E.cita_final.genere] : [])]) existeix(C.generes, g, f, on + ' → efectes', 'gènere');
    for (const s of [...Object.keys(E.estadistica ?? {}), ...(E.estadistica_alternativa ? [E.estadistica_alternativa.estadistica] : [])]) existeix(C.regles.estadistiques, s, f, on + ' → efectes', 'estadística');
    if (E.oral?.some((g) => C.generes[g]?.oral)) avis(f, on + ' → efectes.oral', 'algun d\'aquests gèneres ja és oral');
    // El gènere que desbloqueja un talent el demana (i a l'inrevés).
    if (E.desbloqueja && C.generes[E.desbloqueja] && C.generes[E.desbloqueja].requereix_talent !== T.id) err(f, on, `desbloqueja «${E.desbloqueja}», però el gènere no el demana (requereix_talent)`);
  }
  for (const B of Object.values(C.branques)) { existeix(C.missions, B.s_obre_amb, cap('branques.yaml'), B.id, 'missió'); text(B.avis, cap('branques.yaml'), B.id); }
  for (const G of Object.values(C.generes)) {
    const f = cap('generes.yaml'), on = G.id;
    natura(G, f, on);
    existeix(C.talents, G.requereix_talent, f, on, 'talent');
    if (G.requereix_talent && C.talents[G.requereix_talent] && C.talents[G.requereix_talent].efectes.desbloqueja !== G.id) err(f, on, `demana «${G.requereix_talent}», però el talent no el desbloqueja`);
    existeix(C.regles.estadistiques, G.estadistica, f, on, 'estadística');
    G.rimes?.forEach(([a, b]) => { if (a > G.versos! || b > G.versos!) err(f, on, `la rima ${a}-${b} passa del vers ${G.versos}`); });
    G.criteris?.forEach((c, i) => {
      text(c.nom, f, `${on} → criteris[${i}]`);
      c.patrons?.forEach((p) => { try { new RegExp(p); } catch { err(f, `${on} → criteris[${i}]`, `expressió regular no vàlida: ${p}`); } });
      condicio(c.nomes_si, f, `${on} → criteris[${i}]`);
    });
  }
  for (const O of Object.values(C.origens)) {
    natura(O, cap('origens.yaml'), O.id);
    for (const s of Object.keys(O.estadistiques)) existeix(C.regles.estadistiques, s, cap('origens.yaml'), O.id, 'estadística');
    text(O.etiqueta, cap('origens.yaml'), O.id);
  }
  for (const P of Object.values(C.vocabulari)) {
    natura(P, cap('vocabulari.yaml'), P.id);
    if (!ensenyades.has(P.id)) avis(cap('vocabulari.yaml'), P.id, 'no es pot aprendre enlloc: cap conversa, detall ni efecte no la dona');
  }
  for (const O of Object.values(C.objectes)) natura(O, cap('objectes.yaml'), O.id);

  // ---------- capítol ----------
  const K = C.capitol, fk = cap('capitol.yaml');
  existeix(C.sales, K.sala_inicial, fk, 'sala_inicial', 'sala');
  existeix(C.sales, K.sala_descans, fk, 'sala_descans', 'sala');
  K.eines_escriptura.forEach((o) => existeix(C.objectes, o, fk, 'eines_escriptura', 'objecte'));
  condicio(K.lletra, fk, 'lletra');
  existeix(C.missions, K.limit_dia?.fins_missio, fk, 'limit_dia', 'missió');
  for (const s of Object.keys(C.regles.estadistiques)) if (!(s in K.estadistiques)) err(fk, 'estadistiques', `falta «${s}»`);
  for (const [k, t] of [['intro', K.intro], ['benvinguda', K.benvinguda], ['pista_inicial', K.pista_inicial]] as const) text(t, fk, k);

  // ---------- textos comuns: només comprovem que les marques tanquen ----------
  for (const [k, t] of Object.entries(C.textos)) text(t, 'comu/textos.yaml', k, null);
  for (const N of C.regles.nivells) text(N.titol, 'comu/regles.yaml', 'nivells');

  return errs;
}
