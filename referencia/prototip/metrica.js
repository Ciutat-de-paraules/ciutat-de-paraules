/* Mètrica catalana aproximada: síl·labes fins a l'última tònica, sinalefes possibles i rima. */
var Metrica = (function () {
  var VOW = 'aeiouàèéíòóúïü';
  var ACC = 'àèéíòóú';
  function isV(c) { return !!c && VOW.indexOf(c) >= 0; }
  function clean(w) { return w.toLowerCase().replace(/[·'’]/g, '').replace(/[^a-zàèéíòóúïüç]/g, ''); }

  function nuclei(w) {
    var n = [];
    for (var i = 0; i < w.length; i++) {
      var c = w[i]; if (!isV(c)) continue;
      var p = w[i - 1], nx = w[i + 1];
      if ((c === 'u' || c === 'ü') && (p === 'q' || p === 'g') && isV(nx)) continue; // qu, gu, gü
      if (c === 'i' || c === 'u') {
        var pq = (p === 'u' || p === 'ü') && (w[i - 2] === 'q' || w[i - 2] === 'g');
        var prevV = isV(p) && !pq;
        var nextV = isV(nx);
        if (prevV) continue;                 // diftong decreixent o i/u consonàntica entre vocals
        if (i === 0 && nextV) continue;      // iaia, iode
      }
      n.push(i);
    }
    return n;
  }

  function stressIdx(w, nuc) {
    if (nuc.length <= 1) return nuc.length - 1;
    for (var k = 0; k < nuc.length; k++) if (ACC.indexOf(w[nuc[k]]) >= 0) return k;
    var last = nuc[nuc.length - 1], tail = w.slice(last + 1), v = w[last];
    if (tail === '' || tail === 's' || (tail === 'n' && (v === 'e' || v === 'i'))) return nuc.length - 2;
    return nuc.length - 1;
  }

  function deacc(s) {
    return s.replace(/[àá]/g, 'a').replace(/[èé]/g, 'e').replace(/[íï]/g, 'i').replace(/[òó]/g, 'o').replace(/[úü]/g, 'u');
  }

  function line(text) {
    var raw = text.toLowerCase().split(/[\s\-—–,.;:!?¡¿«»"()]+/).filter(Boolean);
    var words = raw.map(clean).filter(function (w) { return w.length; });
    var total = 0, info = [];
    words.forEach(function (w) { var n = nuclei(w); total += n.length; info.push({ w: w, n: n }); });
    var li = info.length - 1;
    while (li >= 0 && info[li].n.length === 0) li--;
    if (li < 0) return { total: 0, metric: 0, min: 0, max: 0, rhyme: '', ass: '', last: '' };
    var L = info[li], si = stressIdx(L.w, L.n);
    var post = L.n.length - 1 - si;
    var metric = total - post;
    // sinalefes possibles (abans de la darrera tònica)
    var k = 0;
    for (var j = 0; j < li; j++) {
      var a = info[j].w, b = info[j + 1].w;
      if (!info[j].n.length || !info[j + 1].n.length) continue;
      if (isV(a[a.length - 1]) && (isV(b[0]) || (b[0] === 'h' && isV(b[1])))) {
        if (j + 1 === li && si === 0) continue; // no fusionam amb la tònica final
        k++;
      }
    }
    var rh = deacc(L.w.slice(L.n[si]));
    var ass = rh.replace(/[^aeiou]/g, '');
    return { total: total, metric: metric, min: metric - k, max: metric, rhyme: rh, ass: ass, last: L.w };
  }

  function fits(a, target) { return target >= a.min && target <= a.max; }

  function rhymes(a, b) {
    if (!a.rhyme || !b.rhyme) return 0;
    if (a.last === b.last) return 0.4;           // rima idèntica: pobra
    if (a.rhyme === b.rhyme) return 1;            // consonant
    if (a.ass === b.ass) return 0.6;              // assonant
    return 0;
  }
  return { line: line, fits: fits, rhymes: rhymes, nuclei: nuclei, clean: clean, deacc: deacc };
})();
if (typeof module !== 'undefined') module.exports = Metrica;
