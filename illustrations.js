/* Illustrations originales des plats, dessinées en SVG.
   La vaisselle reprend les pois bleu cobalt de la céramique polonaise de Bolesławiec. */
(function () {
  "use strict";
  var R; // générateur pseudo-aléatoire (le même dessin à chaque fois)
  function graine(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    R = function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return ((h >>> 0) % 10000) / 10000; };
  }
  function al(a, b) { return a + (b - a) * R(); }
  function f(n) { return Math.round(n * 10) / 10; }
  function circ(x, y, r, c, o) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function ell(x, y, rx, ry, c, a, o) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + c + '"' + (a ? ' transform="rotate(' + f(a) + ' ' + f(x) + ' ' + f(y) + ')"' : '') + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function path(d, c, extra) { return '<path d="' + d + '" fill="' + c + '" ' + (extra || '') + '/>'; }
  function trait(d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function g(x, y, a, s, in_) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a || 0) + ') scale(' + (s || 1) + ')">' + in_ + '</g>'; }
  function ombre(x, y, rx, ry) { return ell(x + 2, y + 4, rx, ry, "#3a1d05", 0, .16); }

  /* point au hasard dans un disque */
  function dans(cx, cy, r) { var a = al(0, 6.283), d = Math.sqrt(R()) * r; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; }
  function semis(cx, cy, r, n, coul, t1, t2) {
    var s = "";
    for (var i = 0; i < n; i++) { var p = dans(cx, cy, r); s += circ(p[0], p[1], al(t1, t2), coul[i % coul.length]); }
    return s;
  }
  function herbes(cx, cy, r, n) {
    var s = "";
    for (var i = 0; i < n; i++) {
      var p = dans(cx, cy, r), a = al(0, 360);
      s += g(p[0], p[1], a, al(.7, 1.1), trait("M-5 0L5 0M-1 0L2-3M1 0L4 3M-3 0L-1-3", i % 3 ? "#3f7a34" : "#5c9a3f", 1.3));
    }
    return s;
  }

  /* ---------- Vaisselle ---------- */
  function assiette(r) {
    r = r || 86;
    var s = ell(102, 107, r + 2, r, "#3a1d05", 0, .2) + circ(100, 100, r, "#fbf8ef") +
      '<circle cx="100" cy="100" r="' + (r - 2) + '" fill="none" stroke="#1f3f7d" stroke-width="3"/>';
    var n = 22;
    for (var i = 0; i < n; i++) {
      var a = i / n * 6.2832, x = 100 + Math.cos(a) * (r - 10), y = 100 + Math.sin(a) * (r - 10);
      s += circ(x, y, 5, "#1f3f7d") + circ(x, y, 2.7, "#fbf8ef") + circ(x, y, 1.3, "#2f7a8c");
      var b = a + 3.1416 / n;
      s += circ(100 + Math.cos(b) * (r - 10), 100 + Math.sin(b) * (r - 10), 1.5, "#2c5aa0");
    }
    s += '<circle cx="100" cy="100" r="' + (r - 18) + '" fill="none" stroke="#1f3f7d" stroke-width="1.4"/>';
    return s;
  }
  function bol(liquide, contenu) {
    return assiette(86) + circ(101, 103, 66, "#3a1d05", .14) + circ(100, 100, 66, "#fbf8ef") +
      '<circle cx="100" cy="100" r="62" fill="none" stroke="#1f3f7d" stroke-width="2.5" stroke-dasharray="1 8" stroke-linecap="round"/>' +
      circ(100, 100, 56, liquide) + contenu +
      trait("M62 78Q74 56 100 52", "#fff", 5, .28);
  }
  function ramequin(cx, cy, r, contenu) {
    return ombre(cx, cy, r + 2, r) + circ(cx, cy, r, "#fbf8ef") +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '" fill="none" stroke="#1f3f7d" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>' +
      circ(cx, cy, r - 7, contenu);
  }

  /* ---------- Aliments ---------- */
  function pierog(x, y, a, pate, bord, s) {
    var d = "M-27 6C-27-18 27-18 27 6C18 13-18 13-27 6Z";
    var c = ombre(0, 2, 27, 13) + path(d, pate) + path("M-19 4C-17-9 17-9 19 4C10 8-10 8-19 4Z", "#fff", 'opacity=".22"');
    for (var i = 0; i <= 10; i++) {
      var t = Math.PI + i / 10 * Math.PI;
      c += g(Math.cos(t) * 23.5, 5 + Math.sin(t) * 17, i * 18 - 90, 1, trait("M-2.4 0L2.4 0", bord, 1.8));
    }
    c += trait("M-25 7C-14 12 14 12 25 7", bord, 2, .7);
    return g(x, y, a, s || 1.08, c);
  }
  function pierogi(garniture, pate, bord) {
    pate = pate || "#f4dca0"; bord = bord || "#cfa352";
    var s = assiette();
    for (var i = 0; i < 5; i++) {
      var t = -90 + i * 72, r = t * Math.PI / 180;
      s += pierog(100 + Math.cos(r) * 36, 101 + Math.sin(r) * 36, t + 90, pate, bord, .93);
    }
    return s + garniture;
  }
  function oignons(n, r) {
    var s = "";
    for (var i = 0; i < (n || 26); i++) { var p = dans(100, 102, r || 44); s += g(p[0], p[1], al(0, 180), 1, trait("M-3 0Q0-2.5 3 0", i % 3 ? "#a9651d" : "#d99a35", 2.2)); }
    return s;
  }
  function des(n, coul, r, cx, cy) {
    var s = "";
    for (var i = 0; i < n; i++) { var p = dans(cx || 100, cy || 102, r || 42); s += g(p[0], p[1], al(0, 90), al(.8, 1.2), '<rect x="-2.5" y="-2.5" width="5" height="5" rx="1.2" fill="' + coul[i % coul.length] + '"/>'); }
    return s;
  }
  function champignon(x, y, a, s) {
    return g(x, y, a, s, path("M-9 0C-9-11 9-11 9 0C5 2-5 2-9 0Z", "#8a5a32") + path("M-3 1L-4 9Q0 11 4 9L3 1Z", "#e8d2ae") + trait("M-5-5Q0-8 5-5", "#b98a5a", 1.4));
  }
  function champignons(n, cx, cy, r, t) {
    var s = "";
    for (var i = 0; i < n; i++) { var p = dans(cx, cy, r); s += champignon(p[0], p[1], al(-90, 90), (t || 1) * al(.75, 1.1)); }
    return s;
  }
  function tache(x, y, r, coul, o) {
    var n = 10, pts = [], i;
    for (i = 0; i < n; i++) { var a = i / n * 6.2832, d = r * al(.78, 1.16); pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); }
    var d0 = "M" + f((pts[0][0] + pts[n - 1][0]) / 2) + " " + f((pts[0][1] + pts[n - 1][1]) / 2);
    for (i = 0; i < n; i++) { var p = pts[i], q = pts[(i + 1) % n]; d0 += "Q" + f(p[0]) + " " + f(p[1]) + " " + f((p[0] + q[0]) / 2) + " " + f((p[1] + q[1]) / 2); }
    return path(d0 + "Z", coul, o ? 'opacity="' + o + '"' : '');
  }
  function galette(x, y, r) {
    var s = ombre(x, y, r, r) + tache(x, y, r, "#b9701f") + tache(x, y, r * .82, "#e0a33c") + tache(x - 2, y - 3, r * .5, "#efc160", .8);
    for (var i = 0; i < 34; i++) { var p = dans(x, y, r - 3); s += g(p[0], p[1], al(0, 180), 1, trait("M-4 0L4 0", ["#f6d585", "#c5832a", "#9a5815"][i % 3], 1.3)); }
    return s;
  }
  function monticule(x, y, r, c1, c2) {
    return ombre(x, y, r, r * .85) + tache(x, y, r, c1) + tache(x - 3, y - 4, r * .65, c2) +
      trait("M" + (x - r * .5) + " " + y + "c6-14 30-14 24 0s-18 6-12-2", "#fff", 3, .6);
  }
  function cornichon(x, y, a, s) {
    var c = ombre(0, 0, 25, 10) + path("M-25 0C-24-12 20-13 25-2C27 9-20 13-25 0Z", "#5f7f2b") + trait("M-17-4Q0-9 17-4", "#a3bd57", 3, .8);
    for (var i = 0; i < 9; i++) c += circ(al(-18, 18), al(-4, 6), 1.2, "#40581c");
    return g(x, y, a, s, c);
  }
  function rondelle(x, y, r) {
    var s = ombre(x, y, r, r * .9) + circ(x, y, r, "#587627") + circ(x, y, r - 2.5, "#c8d585");
    for (var i = 0; i < 6; i++) { var a = i / 6 * 6.28; s += ell(x + Math.cos(a) * r * .42, y + Math.sin(a) * r * .42, 1.6, 2.6, "#f1efc4", i * 60); }
    return s;
  }
  function saucisse(x, y, r) { return circ(x + 1, y + 2, r, "#3a1d05", .2) + circ(x, y, r, "#8f3c28") + circ(x, y, r - 2.5, "#d27a62") + semis(x, y, r - 4, 7, ["#f4cdb9", "#a84a36"], .8, 1.8); }
  function hareng(x, y, a, s) {
    var c = ombre(0, 0, 40, 14) +
      path("M-42 0C-30-17 20-18 40-5C42 0 40 6 34 9C10 18-28 16-42 0Z", "#d8d3c6") +
      path("M-42 0C-30-17 20-18 40-5C16-9-20-9-42 0Z", "#5d7284") +
      trait("M-30 2Q0-4 32 1", "#a0705a", 2.5, .75);
    for (var i = -26; i < 30; i += 9) c += trait("M" + i + " -1q5 6 0 11", "#a9a597", 1.2);
    c += trait("M-26 7Q0 13 26 7", "#fff", 2.5, .7);
    return g(x, y, a, s, c);
  }
  function anneaux(n, cx, cy, r, coul) {
    var s = "";
    for (var i = 0; i < n; i++) { var p = dans(cx, cy, r); s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(al(7, 12)) + '" ry="' + f(al(5, 9)) + '" fill="none" stroke="' + (coul || "#f7f0f2") + '" stroke-width="2.6"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="6" ry="4" fill="none" stroke="#b36a93" stroke-width=".8" opacity=".7"/>'; }
    return s;
  }
  function filandres(n, cx, cy, r, coul, w) {
    var s = "";
    for (var i = 0; i < n; i++) { var p = dans(cx, cy, r); s += g(p[0], p[1], al(0, 180), 1, trait("M-8 0q4 " + f(al(-6, 6)) + " 8 0t8 0", coul[i % coul.length], w || 2)); }
    return s;
  }
  function kluska(x, y) { return ombre(x, y, 19, 16) + ell(x, y, 19, 17, "#f0d68f") + ell(x - 4, y - 5, 11, 8, "#f9e8b4") + ell(x, y + 1, 6, 5, "#c99f4c") + ell(x, y + 2.5, 4.5, 3, "#e4c16e"); }
  function krokiet(x, y, a) {
    var c = ombre(0, 0, 44, 20) + '<rect x="-46" y="-19" width="92" height="38" rx="17" fill="#c47c24"/><rect x="-40" y="-15" width="78" height="20" rx="10" fill="#dfa13c"/>';
    for (var i = 0; i < 70; i++) c += circ(al(-42, 42), al(-16, 16), al(.8, 2.1), ["#f3cd74", "#a35d12", "#e9b558"][i % 3]);
    return g(x, y, a, 1, c);
  }
  function golabek(x, y, a) {
    var c = ombre(0, 0, 40, 24) + path("M-42 0C-42-32 40-32 42 0C40 30-40 30-42 0Z", "#a9bd63") +
      path("M-30-6C-22-22 20-24 32-8C14-2-10-1-30-6Z", "#cad886") +
      trait("M-38 2C-12-6 14-4 38 4M-12-2C-6-10 0-17 8-20M0-2C8 6 16 14 24 18M-18-2C-20 8-26 14-30 16M14-1C20-8 28-12 34-12", "#eef2c4", 1.8);
    return g(x, y, a, 1, c);
  }
  function viandes(n, cx, cy, r) {
    var s = "";
    for (var i = 0; i < n; i++) {
      var p = dans(cx, cy, r), t = al(9, 13);
      s += g(p[0], p[1], al(0, 90), 1, ombre(0, 0, t, t) + '<rect x="' + f(-t) + '" y="' + f(-t * .85) + '" width="' + f(2 * t) + '" height="' + f(1.7 * t) + '" rx="6" fill="#70301a"/><rect x="' + f(-t + 2) + '" y="' + f(-t * .85 + 2) + '" width="' + f(2 * t - 6) + '" height="' + f(t) + '" rx="4" fill="#9a4a28"/>' + trait("M-4-3q4-3 8-1", "#c97a50", 1.6));
    }
    return s;
  }
  function creme(x, y, r) { return tache(x, y, r, "#fffdf5") + trait("M" + (x - r * .4) + " " + y + "q" + (r * .4) + " " + (-r * .6) + " " + (r * .7) + " 0t" + (-r * .3) + " " + (r * .3), "#e9e1c9", 2); }
  function cerise(x, y, r) { return ombre(x, y, r, r) + circ(x, y, r, "#8b0f2a") + circ(x - r * .3, y - r * .35, r * .28, "#fff", .55); }
  function fraise(x, y, a) {
    var c = path("M0 13C-16 2-13-11 0-8C13-11 16 2 0 13Z", "#d12e32") + path("M-7-9L-2-6L0-12L2-6L8-9L4-3L-4-3Z", "#4d8a3a");
    for (var i = 0; i < 7; i++) c += circ(al(-6, 6), al(-2, 6), .9, "#f7d36a");
    return g(x, y, a, 1, ombre(0, 0, 11, 10) + c);
  }
  function myrtille(x, y, r) { return ombre(x, y, r, r) + circ(x, y, r, "#35365f") + circ(x - r * .25, y - r * .25, r * .35, "#7f86b8", .8) + circ(x + r * .15, y + r * .15, r * .22, "#1d1d3a"); }
  /* part de gâteau vue de trois quarts */
  function part(x, y, s, pavot) {
    var c = ombre(4, 30, 52, 16) +
      path("M-50-2L40 12L40 42L-50 28Z", "#f2da8e") +
      path("M40 12L56-18L56 12L40 42Z", "#dcbd69") +
      path("M-50-2L18-34L56-18L40 12Z", "#c9832f") +
      path("M-38-3L18-28L46-17L34 6Z", "#dc9c3f") +
      path("M-50 28L40 42L40 36L-50 22Z", "#b98235") + path("M40 42L56 12L56 6L40 36Z", "#96652a");
    if (pavot) {
      c += path("M-50 12L40 26L40 37L-50 23Z", "#3b2b36") + path("M40 26L56-4L56 7L40 37Z", "#2a1e27");
      for (var i = 0; i < 40; i++) { var px = al(-47, 37); c += circ(px, 14 + (px + 50) * .156 + al(0, 8), .9, "#8d7a8d"); }
    } else {
      for (var j = 0; j < 16; j++) { var qx = al(-46, 36); c += circ(qx, 4 + (qx + 50) * .156 + al(0, 15), al(.7, 1.6), "#e3c370"); }
    }
    return g(x, y, 0, s, c);
  }
  function boule(x, y, r, c1, c2) {
    return ombre(x, y + r * .5, r, r * .6) + circ(x, y, r, c1) + tache(x, y + r * .62, r * .5, c1) + tache(x + r * .5, y + r * .5, r * .38, c1) +
      circ(x - r * .25, y - r * .3, r * .55, c2, .75) + trait("M" + (x - r * .6) + " " + (y + r * .1) + "q" + r * .5 + " " + r * .3 + " " + r + " -" + r * .1, c2, 2.5);
  }
  function verre(x, y, s, liquide, clair) {
    var c = ombre(0, 46, 30, 7) +
      path("M-27-42L-19 40Q-18 47 0 47Q18 47 19 40L27-42Z", "#ffffff", 'opacity=".55"') +
      path("M-23-22L-17 32Q-16 37 0 37Q16 37 17 32L23-22Z", liquide) +
      ell(0, -22, 23, 5, clair) +
      '<ellipse cx="0" cy="-42" rx="27" ry="6" fill="none" stroke="#7f98a8" stroke-width="2"/>' +
      trait("M-27-42L-19 40Q-18 47 0 47Q18 47 19 40L27-42", "#7f98a8", 2) +
      trait("M-17-32L-12 30", "#fff", 4, .7);
    return g(x, y, 0, s, c);
  }
  function napperon() {
    var s = circ(100, 100, 84, "#fbf8ef", .55);
    for (var i = 0; i < 28; i++) { var a = i / 28 * 6.2832; s += circ(100 + Math.cos(a) * 84, 100 + Math.sin(a) * 84, 7, "#fbf8ef", .55); }
    return s + '<circle cx="100" cy="100" r="72" fill="none" stroke="#1f3f7d" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round" opacity=".7"/>';
  }
  function pot(c, bord, grains) {
    return assiette(86) + ramequin(100, 100, 56, c) + trait("M70 100c10-22 50-22 54-2s-20 28-34 16s0-24 14-16", bord, 6) +
      semis(100, 100, 42, grains ? 46 : 0, [grains || "#000"], .8, 1.8);
  }

  /* ---------- Les plats ---------- */
  var ART = {
    "hareng": function () { return assiette() + hareng(100, 78, -12, 1) + hareng(102, 116, 168, 1) + anneaux(6, 100, 100, 40) + herbes(100, 100, 46, 12) + semis(100, 100, 50, 14, ["#e8c04a"], 1, 2.6); },
    "hareng-tomates": function () {
      var s = assiette() + hareng(96, 80, 18, 1) + hareng(104, 120, -166, 1);
      for (var i = 0; i < 9; i++) { var p = dans(100, 100, 42); s += tache(p[0], p[1], 9, "#a3261c") + trait("M" + (p[0] - 4) + " " + p[1] + "q4-3 8 1", "#d9573a", 2); }
      return s + herbes(100, 100, 44, 9);
    },
    "hareng-moutarde": function () {
      return assiette() + tache(100, 102, 50, "#e4bc45") + semis(100, 102, 42, 40, ["#a97c17"], .8, 1.6) + hareng(98, 84, -8, .92) + hareng(102, 118, 172, .92) +
        semis(128, 98, 13, 22, ["#e8611c", "#f08a2e"], 2.2, 3.4) + semis(72, 104, 12, 20, ["#1c1c24", "#3a3a48"], 2, 3) + herbes(100, 100, 40, 7);
    },
    "wedlin": function () {
      var s = assiette(), i;
      function tranche(x, y, a) { return g(x, y, a, 1, ombre(0, 0, 25, 18) + path("M-26 4C-24-22 24-22 26 0C16 20-14 20-26 4Z", "#e59c93") + trait("M-20-6C-8-16 14-15 21-4", "#f8e4dc", 4.5) + trait("M-16 6q14-8 30 0M-10 0q10-4 18 2", "#f3c9bf", 2)); }
      s += tranche(74, 76, -30) + tranche(94, 68, -5) + tranche(114, 78, 25);
      [[70, 118], [90, 128], [82, 105]].forEach(function (p) { s += circ(p[0] + 1, p[1] + 2, 17, "#3a1d05", .2) + circ(p[0], p[1], 17, "#8e2b25") + circ(p[0], p[1], 14.5, "#ab3a30") + semis(p[0], p[1], 12, 13, ["#f1d3c4"], 1, 2.6); });
      for (i = 0; i < 4; i++) s += saucisse(124 + i * 4, 100 + i * 11, 13);
      return s + herbes(108, 98, 14, 7);
    },
    "smalec": function () {
      var s = assiette();
      s += g(122, 78, 28, 1, ombre(0, 0, 30, 28) + path("M-28 26V-6C-40-28 40-28 28-6V26Z", "#9c5f23") + path("M-23 22V-7C-32-22 32-22 23-7V22Z", "#ebcf99") + semis(0, 4, 18, 14, ["#cfa764", "#f6e3b8"], 1.5, 3));
      s += ramequin(76, 106, 34, "#f4eede") + tache(76, 104, 20, "#fffbee") + des(14, ["#b9771f", "#d99a3c"], 20, 76, 106);
      return s + rondelle(114, 130, 15) + rondelle(136, 120, 15) + herbes(96, 138, 8, 3);
    },
    "surowki": function () {
      return assiette() + tache(78, 82, 30, "#dfe3b4") + filandres(34, 78, 82, 22, ["#f4f4d6", "#c7d28f", "#fff"], 2.4) +
        tache(124, 86, 30, "#e0761c") + filandres(34, 124, 86, 22, ["#f79a33", "#c85d0c", "#fbb255"], 2.4) +
        tache(100, 126, 30, "#8a1538") + filandres(34, 100, 126, 22, ["#b52a55", "#6d0e2b", "#c84b70"], 2.4) + herbes(100, 100, 20, 6);
    },
    "zurek": function () { var s = ""; [[78, 88], [118, 80], [126, 116], [86, 122], [103, 102]].forEach(function (p) { s += saucisse(p[0], p[1], 11.5); }); return bol("#d9bd7a", tache(96, 104, 36, "#e5cd91", .8) + s + herbes(100, 100, 44, 16) + semis(100, 100, 46, 18, ["#8a7136"], .7, 1.4)); },
    "zurek-pain": function () {
      var s = assiette() + circ(103, 108, 68, "#3a1d05", .2) + tache(100, 102, 68, "#8f521c") + tache(100, 100, 62, "#b0702a") + circ(100, 98, 49, "#eccf96") + circ(100, 100, 43, "#d9bd7a");
      [[84, 92], [114, 88], [108, 118], [86, 116]].forEach(function (p) { s += saucisse(p[0], p[1], 9.5); });
      s += herbes(100, 102, 32, 12) + trait("M46 94q4-24 22-36M152 110q-4 20-20 32", "#d99a4c", 5, .85) + semis(100, 100, 62, 0, ["#fff"], 1, 2);
      return s + g(146, 56, 24, 1, ombre(0, 0, 30, 22) + ell(0, 0, 31, 23, "#8f521c") + ell(-2, -3, 24, 16, "#bd7c31") + trait("M-14-6q14-10 28 0", "#e3aa5e", 3));
    },
    "barszcz": function () { return bol("#8c1233", tache(92, 96, 34, "#a8183f", .8) + trait("M74 112c10 18 46 16 52-6", "#d8627f", 3, .7) + herbes(104, 92, 24, 18) + semis(100, 100, 48, 12, ["#e58aa0"], .8, 1.6)); },
    "flaczki": function () { return bol("#c7822f", filandres(30, 100, 100, 40, ["#f3e2c0", "#e7cfa2"], 6) + des(12, ["#e8701a"], 38) + herbes(100, 100, 44, 15) + semis(100, 100, 48, 22, ["#a63a14"], .8, 1.6)); },
    "zupa-jour": function () { var s = filandres(18, 100, 100, 38, ["#f6e3a1", "#efd580"], 2.6); [[80, 84], [122, 96], [92, 122], [114, 72], [72, 110]].forEach(function (p) { s += circ(p[0], p[1], 9, "#e8701a") + circ(p[0], p[1], 4, "#f89b3f"); }); return bol("#dfa62f", s + semis(100, 100, 42, 9, ["#5f9a3c"], 3, 4.5) + herbes(100, 100, 44, 12)); },

    "pierogi-ruskie": function () { return pierogi(oignons(34) + herbes(100, 100, 42, 6)); },
    "pierogi-swojskie": function () { return pierogi(des(24, ["#a9432c", "#8a2f1f", "#c9694a"]) + oignons(12) + herbes(100, 100, 42, 5)); },
    "pierogi-epinards": function () { return pierogi(semis(100, 102, 44, 24, ["#fffdf3", "#f4efdc"], 1.5, 3.6) + herbes(100, 100, 40, 9), "#d3da92", "#8b9c45"); },
    "pierogi-choux": function () { return pierogi(champignons(7, 100, 102, 40, .9) + filandres(14, 100, 102, 40, ["#eef0c4"], 2) + oignons(8)); },
    "pierogi-viande": function () { return pierogi(oignons(16) + des(12, ["#6e3418"]) + herbes(100, 100, 44, 16), "#f0d494", "#c69440"); },
    "pierogi-oie": function () { return pierogi(filandres(20, 100, 102, 38, ["#7a3b1c", "#a45a2b"], 3) + semis(100, 102, 42, 12, ["#9e1b32"], 2.5, 3.6) + herbes(100, 100, 42, 4), "#efd08a", "#bd8a38"); },
    "pierogi-veau": function () { var s = semis(100, 102, 44, 18, ["#f6cf5a"], 1.5, 3); for (var i = 0; i < 5; i++) { var p = dans(100, 102, 34); s += g(p[0], p[1], al(0, 360), 1, path("M-10 0C-4-8 6-7 10 0C4 7-6 6-10 0Z", "#5f8a4a") + trait("M-9 0H9", "#a9c48a", 1)); } return pierogi(s); },
    "pierogi-jour": function () { return pierogi(oignons(14) + herbes(100, 100, 40, 9) + des(9, ["#a9432c"])); },

    "placki-sauce": function () { return assiette() + galette(74, 88, 33) + galette(124, 80, 31) + galette(108, 130, 32) + tache(104, 102, 30, "#8a5a2e") + tache(100, 98, 20, "#a87340") + champignons(8, 104, 102, 24, .85) + creme(108, 96, 7) + herbes(102, 102, 28, 8); },
    "placki": function () { return assiette() + galette(80, 84, 40) + galette(118, 118, 40) + herbes(100, 100, 40, 6); },
    "krupniok": function () {
      function boudin(x, y, a) { return g(x, y, a, 1, ombre(0, 0, 42, 15) + path("M-42 6C-46-10-30-18-4-13S36-16 42-4S30 16 6 13S-36 20-42 6Z", "#3d150f") + trait("M-32-4C-18-11 2-6 26-8", "#9a4a36", 4, .85) + semis(0, 2, 24, 12, ["#c7a377"], .9, 1.8)); }
      return assiette() + monticule(72, 118, 32, "#efd583", "#f8e8ae") + boudin(108, 74, 14) + boudin(116, 104, 26) + cornichon(120, 138, -18, .9) + oignons(10, 26) + herbes(74, 116, 20, 9);
    },
    "klops": function () {
      function steak(x, y, a) { var c = ombre(0, 0, 34, 24) + ell(0, 0, 35, 25, "#6d3310") + ell(-2, -3, 29, 19, "#96501d") + semis(0, -2, 20, 24, ["#b9702c", "#5a2609", "#d08f42"], .9, 2.4) + trait("M-18-10q14-9 30-2", "#d9994e", 3, .8); return g(x, y, a, 1, c); }
      return assiette() + monticule(72, 92, 36, "#eed78a", "#faecb8") + steak(122, 80, 22) + steak(114, 126, -14) + rondelle(66, 134, 13) + herbes(74, 90, 24, 11);
    },
    "golabki": function () { return assiette() + tache(100, 102, 58, "#b93220") + tache(96, 98, 40, "#d0462a") + golabek(94, 76, -16) + golabek(106, 126, 14) + trait("M70 66c18 10 40 8 54 24M74 136c20-4 36-18 62-12", "#c23a24", 6, .9) + creme(132, 96, 8) + herbes(100, 100, 44, 10); },
    "bigos": function () { var s = assiette() + tache(100, 102, 58, "#a9772e") + filandres(70, 100, 102, 46, ["#d9b25c", "#c08f3c", "#e8cc7e", "#8c5a1f"], 3); [[78, 84], [122, 90], [104, 128], [76, 122]].forEach(function (p) { s += saucisse(p[0], p[1], 11); }); return s + champignons(5, 104, 100, 34) + semis(100, 102, 46, 9, ["#3b1d24"], 3, 4) + herbes(100, 100, 40, 5); },
    "oie-chou": function () {
      var s = assiette() + tache(100, 104, 58, "#c29640") + filandres(60, 100, 104, 46, ["#e8cc7e", "#d2aa55", "#f1dd9c"], 3);
      s += g(100, 98, -32, 1, ombre(0, 0, 46, 24) + path("M-46 0C-46-30 2-34 20-12L40-6C48-18 62-6 50 1C62 8 48 20 40 8L20 10C2 32-46 28-46 0Z", "#8f4314") + path("M40-6C48-18 62-6 50 1C62 8 48 20 40 8Z", "#f2e6cc") + path("M-38-6C-32-24-4-24 10-10C-8-4-24-2-38-6Z", "#c06a20") + trait("M-30-12q14-10 30-2", "#eda353", 3.5));
      return s + semis(100, 104, 48, 10, ["#8e1b30"], 2.5, 3.6) + herbes(100, 110, 44, 7);
    },
    "gulasz": function () { return assiette() + tache(100, 102, 60, "#8c2f14") + tache(94, 96, 42, "#a63d18") + viandes(11, 100, 102, 36) + filandres(8, 100, 102, 38, ["#d8341f", "#e8701a"], 5) + trait("M62 104c6 26 36 40 62 28", "#d9662f", 3, .7) + creme(116, 84, 9) + herbes(108, 90, 18, 9); },
    "krokiety": function () { return assiette() + tache(124, 130, 27, "#8f603a") + champignons(6, 124, 130, 18, .85) + krokiet(88, 78, 18) + krokiet(92, 116, 26) + herbes(108, 118, 38, 9); },
    "krokiety-viande": function () {
      return assiette() + tache(132, 126, 25, "#8f603a") + champignons(5, 132, 126, 16, .8) + krokiet(92, 74, -8) +
        g(80, 122, 34, 1, ombre(0, 0, 36, 20) + path("M-36-19H20Q34-19 34 0T20 19H-36Q-44 0-36-19Z", "#c47c24") + ell(-37, 0, 9, 19, "#eccd84") + ell(-37, 0, 6, 14, "#7a3a1c") + des(8, ["#a4562c", "#5e2a12"], 7, -37, 1) + semis(6, 0, 18, 34, ["#f3cd74", "#a35d12"], .9, 2)) + herbes(110, 112, 30, 7);
    },

    "kluski-para": function () {
      function bun(x, y) { return ombre(x, y, 36, 32) + tache(x, y, 35, "#f1e2bd") + circ(x - 4, y - 5, 26, "#fbf2d8") + circ(x - 10, y - 12, 9, "#fffdf2", .8); }
      return assiette() + bun(76, 90) + bun(125, 116) + herbes(122, 74, 8, 3);
    },
    "slaskie": function () { return assiette() + kluska(76, 72) + kluska(122, 74) + kluska(66, 110) + kluska(104, 104) + kluska(138, 112) + kluska(102, 140) + herbes(100, 100, 46, 5); },
    "kopytka": function () {
      var s = assiette(), pos = [[76, 70], [108, 66], [132, 86], [64, 100], [96, 94], [118, 112], [80, 128], [112, 138], [140, 116], [88, 110]];
      pos.forEach(function (p) { s += g(p[0], p[1], al(-40, 40), 1, ombre(0, 0, 17, 12) + path("M-20 0L-6-12L20-2L6 12Z", "#edd080", 'stroke="#edd080" stroke-width="4" stroke-linejoin="round"') + path("M-14-1L-4-8L12-3L-1 1Z", "#f8e6a8") + trait("M-6 4l12-3M-2 8l9-3", "#c9a24c", 1.2)); });
      return s + oignons(10) + herbes(100, 100, 40, 6);
    },
    "puree": function () { return assiette() + monticule(100, 102, 56, "#eed78a", "#faecb8") + trait("M72 106c4-32 56-34 58-4s-36 30-40 8s22-24 24-8", "#d9bb62", 4, .8) + herbes(104, 96, 24, 14); },
    "ogorki": function () { return assiette() + cornichon(92, 76, -24, 1.35) + cornichon(108, 110, 14, 1.35) + rondelle(72, 128, 15) + rondelle(100, 138, 15) + rondelle(128, 132, 14) + herbes(100, 100, 44, 9); },
    "sauce": function () { return assiette() + ramequin(100, 100, 60, "#8a5a2e") + tache(94, 94, 32, "#a87340") + champignons(11, 100, 100, 36) + trait("M70 112c14 18 44 16 56 0", "#c99b64", 3, .7) + herbes(100, 100, 34, 8); },
    "smietana": function () { return pot("#f8f4e4", "#fffef8"); },
    "musztarda": function () { return pot("#d3a017", "#eabb34"); },
    "miodowa": function () { return pot("#c07f14", "#dd9d2b", "#7c4a0a"); },
    "chrzan": function () { return pot("#ece8da", "#fbfaf3", "#cfc9b4"); },
    "ail": function () { return pot("#efe9cd", "#fbf7e2", "#6f9a45") ; },

    "d-twarog": function () { return assiette() + pierog(92, 70, -16, "#f7e3ae", "#d3aa5c", 1.25) + pierog(80, 116, -68, "#f7e3ae", "#d3aa5c", 1.25) + pierog(120, 124, 40, "#f7e3ae", "#d3aa5c", 1.25) + creme(120, 88, 19) + semis(100, 100, 50, 30, ["#fff"], .8, 1.5); },
    "nalesnik": function () {
      var s = assiette() + g(96, 100, -18, 1, ombre(0, 6, 56, 40) + path("M-54 34L-4-46Q4-54 12-44L56 28Q4 54-54 34Z", "#e0a848") + path("M-40 28L2-34L40 24Q4 40-40 28Z", "#edc26a") + semis(0, 12, 26, 20, ["#b9741f"], 1.5, 4) + trait("M-44 31Q4 46 48 27", "#fbe4ad", 4));
      s += tache(108, 114, 24, "#8b0f2a", .85) + cerise(100, 106, 9) + cerise(120, 112, 9) + cerise(108, 126, 9) + cerise(136, 74, 8) + cerise(146, 92, 8) + creme(82, 92, 12);
      return s + semis(100, 100, 54, 26, ["#fff"], .7, 1.4);
    },
    "d-fruits": function () { var s = assiette() + pierog(88, 74, -20, "#ead2b6", "#a9748a", 1.2) + pierog(78, 116, -70, "#f7e3ae", "#c99a55", 1.2) + pierog(116, 122, 36, "#ead2b6", "#a9748a", 1.2) + creme(118, 88, 14); [[104, 98], [96, 108], [134, 104], [128, 72], [142, 86], [100, 142]].forEach(function (p) { s += myrtille(p[0], p[1], 6.5); }); return s + fraise(62, 76, -30) + fraise(142, 128, 40) + fraise(68, 140, 20); },
    "ciasta": function () { return assiette() + part(86, 76, .68) + part(112, 122, .68, true) + semis(100, 100, 54, 24, ["#fff"], .7, 1.4); },
    "sernik": function () { return assiette() + part(98, 96, 1.05) + semis(100, 86, 40, 40, ["#fff"], .8, 1.5) + fraise(142, 134, 30) + herbes(64, 140, 5, 2); },
    "seromak": function () { return assiette() + part(98, 96, 1.05, true) + semis(100, 100, 60, 26, ["#3b2b36"], .9, 1.6); },
    "ciasto-glace": function () { return assiette() + part(82, 100, .78) + boule(132, 108, 25, "#f6e9c4", "#fffaea") + herbes(134, 78, 4, 2); },
    "glace": function () { return assiette() + ramequin(100, 106, 54, "#e7eef2") + boule(100, 94, 38, "#f4e4b8", "#fff6da") + semis(100, 92, 30, 18, ["#8a6a3a"], .7, 1.3); },
    "sorbet": function () { return assiette() + ramequin(100, 106, 54, "#e7eef2") + boule(100, 94, 38, "#c2255a", "#e45c88") + myrtille(134, 130, 7) + myrtille(120, 140, 7) + herbes(112, 64, 4, 3); },

    "v-soplica": function () { var s = napperon() + verre(100, 94, 1.2, "#c97a1e", "#e59b3a"); [[52, 134], [66, 146], [142, 140]].forEach(function (p) { s += ombre(p[0], p[1], 10, 10) + circ(p[0], p[1], 11, "#a9682a") + path("M" + (p[0] - 8) + " " + (p[1] - 7) + "q8-10 16 0q-8 5-16 0Z", "#d9a866"); }); return s + cerise(154, 126, 9); },
    "v-autres": function () { return napperon() + verre(100, 94, 1.2, "#c9bd4a", "#e3da78") + trait("M92 132C96 96 104 60 134 26", "#4f7c2a", 4) + trait("M100 120C108 92 124 70 150 58", "#77a23c", 3); },
    "v-blanche": function () {
      var s = napperon() + verre(100, 94, 1.2, "#dcebf2", "#f2f9fc");
      function epi(x, y, a) { var c = trait("M0 40V-20", "#a9832e", 2); for (var i = 0; i < 5; i++) c += ell(-5, -18 + i * 8, 3.5, 7, "#d9b04a", -32) + ell(5, -18 + i * 8, 3.5, 7, "#c99a34", 32); return g(x, y, a, 1, c + ell(0, -28, 3.5, 8, "#d9b04a")); }
      return s + epi(50, 116, -22) + epi(150, 116, 22);
    },
    "v-speciale": function () { var s = napperon() + verre(74, 100, .95, "#e8f2f7", "#fbfdff") + verre(128, 92, 1.05, "#4a2560", "#6d3a86"); [[108, 150], [122, 156], [136, 146], [152, 134]].forEach(function (p) { s += myrtille(p[0], p[1], 8); }); return s; }
  };

  /* la couleur du fond de chaque vignette est réglée dans css/style.css */
  var cache = {};

  window.dessin = function (art, famille) {
    var cle = art + "|" + famille;
    if (!cache[cle]) {
      graine(art);
      cache[cle] = '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><rect class="fond f-' + famille + '" x="-80" y="-30" width="360" height="260"/>' + (ART[art] ? ART[art]() : assiette()) + '</svg>';
    }
    return cache[cle];
  };
  window.ILLUSTRATIONS = ART;
})();
