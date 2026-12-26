(function () {
"use strict";

var LANGUES = ["fr", "pl", "en", "de"];
var LOCALES = { fr: "fr-FR", pl: "pl-PL", en: "en-GB", de: "de-DE" };
var DUREE_ADDITION = 6 * 3600 * 1000; // une ancienne addition s'efface après 6 heures

function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function lire(cle) { try { return window.localStorage.getItem(cle); } catch (e) { return null; } }
function ecrire(cle, v) { try { window.localStorage.setItem(cle, v); } catch (e) { /* stockage indisponible */ } }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function jolis(s) { return esc(s).replace(/« /g, "«&nbsp;").replace(/ »/g, "&nbsp;»"); }
function norm(s) { return s.toLowerCase().replace(/ł/g, "l").replace(/œ/g, "oe").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " "); }

/* ---------- Index des plats ---------- */
var PLATS = {};
CARTE.forEach(function (c) {
  c.groupes.forEach(function (g) {
    g.plats.forEach(function (p) { p.famille = c.id; p.sansPrix = !!g.sansPrix; PLATS[p.id] = p; });
  });
});

/* ---------- État ---------- */
var langue = lire("polonia-langue");
if (LANGUES.indexOf(langue) < 0) langue = (navigator.language || "fr").slice(0, 2).toLowerCase();
if (LANGUES.indexOf(langue) < 0) langue = "fr";
var actif = "entrees", filtre = null, personnes = 1, addition = [], confirmerVider = null;

try {
  var sauve = JSON.parse(lire("polonia-addition") || "null");
  if (sauve && Date.now() - sauve.date < DUREE_ADDITION) {
    addition = sauve.lignes.filter(function (l) { return PLATS[l.id] && l.q > 0; });
    personnes = sauve.personnes || 1;
  }
} catch (e) { addition = []; }

function T() { return TEXTES[langue]; }
function euros(c) { return new Intl.NumberFormat(LOCALES[langue], { style: "currency", currency: "EUR" }).format(c / 100); }
function connu(p) { return typeof p.prix === "number"; }
function prixHTML(p) {
  if (p.sansPrix) return "";
  if (connu(p)) return '<span class="prix">' + euros(p.prix) + "</span>";
  return '<span class="prix attente">' + (p.prix === "?" ? T().aConfirmer : T().surPlace) + "</span>";
}
function visuel(p) {
  return p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy">' : dessin(p.art, p.famille);
}

/* ---------- Addition (la calculatrice) ---------- */
function cleLigne(id, choix) {
  return id + "|" + Object.keys(choix).sort().map(function (k) { return k + ":" + choix[k]; }).join(",");
}
function choixParDefaut(p) {
  var c = {};
  (p.opts || []).forEach(function (o) { c[o.id] = o.choix[0].id; });
  return c;
}
function texteChoix(p, choix, lg) {
  return (p.opts || []).map(function (o) {
    if (o.id === "accomp" && choix[o.id] === "apres") return "";
    var c = o.choix.filter(function (x) { return x.id === choix[o.id]; })[0];
    return c ? c.label[lg] : "";
  }).filter(Boolean).join(", ");
}
function quantite(id) { return addition.reduce(function (n, l) { return n + (l.id === id ? l.q : 0); }, 0); }
function bilan() {
  return addition.reduce(function (b, l) {
    var p = PLATS[l.id];
    b.articles += l.q;
    if (connu(p)) b.total += p.prix * l.q;
    else if (!p.sansPrix) b.inconnus += l.q;
    return b;
  }, { articles: 0, total: 0, inconnus: 0 });
}
function changer(id, choix, delta) {
  var cle = cleLigne(id, choix);
  var l = addition.filter(function (x) { return x.cle === cle; })[0];
  if (!l) {
    if (delta <= 0) return;
    l = { cle: cle, id: id, choix: choix, q: 0 };
    addition.push(l);
  }
  l.q = Math.min(99, l.q + delta);
  if (l.q <= 0) addition.splice(addition.indexOf(l), 1);
  majAddition();
}
function majAddition() {
  ecrire("polonia-addition", JSON.stringify({ date: Date.now(), lignes: addition, personnes: personnes }));
  confirmerVider = null;
  var b = bilan(), t = T();
  // pastilles sur les cartes, sans redessiner la page
  $$(".plat").forEach(function (el) { $(".qte", el).innerHTML = boutons(PLATS[el.dataset.id]); el.classList.toggle("choisi", quantite(el.dataset.id) > 0); });
  var barre = $("#barre-total");
  barre.hidden = b.articles === 0;
  document.body.classList.toggle("avec-barre", b.articles > 0);
  $("#bt-nombre").textContent = b.articles;
  $("#bt-libelle").textContent = t.voir;
  $("#bt-total").textContent = euros(b.total) + (b.inconnus ? " +" : "");
  rendreAddition($("#cote"), false);
  if ($("#d-addition").open) rendreAddition($("#d-addition .contenu"), true);
}
function rendreAddition(zone, dialogue) {
  var t = T(), b = bilan();
  var foyer = document.activeElement && zone.contains(document.activeElement) ? document.activeElement.getAttribute("data-cle-foyer") : null;
  var h = '<div class="tete-addition"><h2 id="titre-addition' + (dialogue ? "" : "-cote") + '">' + t.addition + "</h2>" +
    (dialogue ? '<button type="button" class="rond fermer" data-a="fermer" aria-label="' + t.fermer + '">×</button>' : "") + "</div>";
  if (!b.articles) {
    h += '<p class="addition-vide">' + t.additionVide + "</p>";
  } else {
    h += '<ul class="lignes">' + addition.map(function (l, i) {
      var p = PLATS[l.id], opts = texteChoix(p, l.choix, langue);
      return '<li><div class="l-nom"><span lang="pl">' + jolis(p.nom) + "</span><small>" + jolis(p.court[langue]) + (opts ? "<br>" + esc(opts) : "") + "</small></div>" +
        '<div class="l-prix">' + (p.sansPrix ? "" : connu(p) ? euros(p.prix * l.q) : '<span class="attente">' + (p.prix === "?" ? t.aConfirmer : t.surPlace) + "</span>") + "</div>" +
        '<div class="pas"><button type="button" data-a="l-moins" data-i="' + i + '" data-cle-foyer="m' + i + '" aria-label="' + t.moins + '">−</button><output>' + l.q + '</output><button type="button" data-a="l-plus" data-i="' + i + '" data-cle-foyer="p' + i + '" aria-label="' + t.plus + '">+</button></div></li>';
    }).join("") + "</ul>";
    h += '<div class="somme"><span>' + (b.inconnus ? t.totalConnu : t.total) + '</span><strong>' + euros(b.total) + "</strong></div>";
    if (b.inconnus) h += '<p class="alerte">' + (b.inconnus === 1 ? t.inconnu1 : t.inconnuN.replace("{n}", b.inconnus)) + "</p>";
    h += '<div class="partage"><span>' + t.partager + '</span><div class="pas"><button type="button" data-a="pers-moins" data-cle-foyer="pm" aria-label="' + t.moins + '"' + (personnes <= 1 ? " disabled" : "") + ">−</button><output>" + personnes + '</output><button type="button" data-a="pers-plus" data-cle-foyer="pp" aria-label="' + t.plus + '">+</button></div><span>' + (personnes > 1 ? t.personnes : t.personne) + "</span></div>";
    if (personnes > 1) h += '<div class="somme part-somme"><span>' + t.parPersonne + "</span><strong>" + euros(Math.ceil(b.total / personnes)) + (b.inconnus ? " +" : "") + "</strong></div>";
    h += '<button type="button" class="principal" data-a="serveur">' + t.montrer + "</button>" +
      '<button type="button" class="discret" data-a="vider" data-cle-foyer="v">' + (confirmerVider ? t.viderOui : t.vider) + "</button>" +
      '<p class="mini">' + t.indicatif + "</p>";
  }
  zone.innerHTML = h;
  if (foyer) { var el = $('[data-cle-foyer="' + foyer + '"]', zone); if (el) el.focus({ preventScroll: true }); }
}
function actionAddition(e) {
  var b = e.target.closest("[data-a]"); if (!b) return;
  var a = b.dataset.a, l = addition[+b.dataset.i];
  if (a === "l-plus") changer(l.id, l.choix, 1);
  else if (a === "l-moins") changer(l.id, l.choix, -1);
  else if (a === "pers-plus") { personnes = Math.min(30, personnes + 1); majAddition(); }
  else if (a === "pers-moins") { personnes = Math.max(1, personnes - 1); majAddition(); }
  else if (a === "vider") {
    if (confirmerVider) { addition = []; personnes = 1; majAddition(); }
    else {
      b.textContent = T().viderOui; confirmerVider = b;
      setTimeout(function () { if (confirmerVider === b) { confirmerVider = null; b.textContent = T().vider; } }, 3500);
    }
  }
  else if (a === "serveur") montrerServeur();
}

/* Écran à montrer au serveur : toujours en polonais et en français */
function montrerServeur() {
  var b = bilan(), t = T();
  $("#d-serveur .contenu").innerHTML =
    '<div class="tete-addition"><h2 id="titre-serveur">Restaurant POLONIA</h2><button type="button" class="rond fermer" data-a="fermer" aria-label="' + t.fermer + '">×</button></div>' +
    '<ul class="commande">' + addition.map(function (l) {
      var p = PLATS[l.id], fr = texteChoix(p, l.choix, "fr");
      return "<li><b>" + l.q + ' ×</b><div><span lang="pl">' + jolis(p.nom) + '</span><small lang="fr">' + jolis(p.court.fr) + (fr ? "<br><em>" + esc(fr) + "</em>" : "") + "</small></div></li>";
    }).join("") + "</ul>" +
    '<div class="somme"><span>' + (b.inconnus ? t.totalConnu : t.total) + "</span><strong>" + euros(b.total) + "</strong></div>" +
    (b.inconnus ? '<p class="alerte">' + (b.inconnus === 1 ? t.inconnu1 : t.inconnuN.replace("{n}", b.inconnus)) + "</p>" : "") +
    '<p class="mini">' + t.pasEnvoye + "</p>" +
    '<button type="button" class="principal" data-a="fermer">' + t.retour + "</button>";
  ouvrir($("#d-serveur"));
}

/* ---------- Cartes des plats ---------- */
function boutons(p) {
  var t = T(), n = quantite(p.id);
  var plus = '<button type="button" class="rond plus" data-a="plus" aria-label="' + t.ajouter + " : " + esc(p.nom) + '">+</button>';
  if (!n) return plus;
  if (p.opts) return '<span class="compte">' + n + "</span>" + plus;
  return '<button type="button" class="rond" data-a="moins" aria-label="' + t.retirer + " : " + esc(p.nom) + '">−</button><span class="compte">' + n + "</span>" + plus;
}
function carteHTML(p) {
  return '<li class="plat' + (quantite(p.id) ? " choisi" : "") + '" data-id="' + p.id + '">' +
    '<div class="vignette">' + visuel(p) + "</div>" +
    '<div class="texte"><h4><button type="button" class="ouvrir" data-a="fiche" lang="pl">' + jolis(p.nom) + "</button></h4>" +
    '<p class="court">' + jolis(p.court[langue]) + "</p>" +
    '<div class="bas">' + prixHTML(p) + '<div class="qte">' + boutons(p) + "</div></div></div></li>";
}
function section(c, mots) {
  var html = "", n = 0;
  c.groupes.forEach(function (g) {
    var plats = g.plats.filter(function (p) {
      if (filtre && p.tags.indexOf(filtre) < 0) return false;
      if (!mots.length) return true;
      var texte = norm([c.pl, c.nom.fr, c.nom[langue], g.titre ? g.titre[langue] : "", p.nom, p.court.fr, p.court[langue], texteNoms(p)].join(" "));
      return mots.every(function (m) { return texte.indexOf(m) > -1; });
    });
    if (!plats.length) return;
    n += plats.length;
    if (g.titre) {
      var titre = g.titre[langue];
      html += '<div class="groupe"><h3>' + esc(titre) + "</h3>" + (g.sous ? "<p>" + esc(g.sous[langue]) + "</p>" : "") + (g.regle ? '<p class="regle">' + esc(g.regle[langue]) + "</p>" : "") + "</div>";
    }
    html += '<ul class="grille">' + plats.map(carteHTML).join("") + "</ul>";
  });
  if (!n) return { n: 0, html: "" };
  var sous = c.nom[langue] === c.pl || (langue === "pl") ? "" : '<small lang="pl">' + c.pl + "</small>";
  return { n: n, html: "<h2>" + esc(c.nom[langue]) + sous + "</h2>" + (c.alcool ? '<p class="mini alcool">' + T().alcool + "</p>" : "") + html };
}
function texteNoms(p) {
  return (p.opts || []).filter(function (o) { return o.id === "parfum"; }).map(function (o) {
    return o.choix.map(function (c) { return c.label.fr + " " + c.label[langue]; }).join(" ");
  }).join(" ");
}
function histoire() {
  var t = T();
  return "<h2>" + t.histoire + '</h2><article class="histoire"><p>' + t.h.join("</p><p>") + "</p>" +
    '<p class="voeu" lang="pl">«&nbsp;Życzymy wam miły czas i smacznego&nbsp;»</p><p class="signature">Anne, Adrien, Richard</p></article>';
}
function categories() { return CARTE.concat([{ id: "histoire" }]); }
function afficher() {
  var mots = norm($("#q").value).split(/\s+/).filter(Boolean);
  var global = mots.length > 0 || !!filtre;
  var carte = $("#carte");
  $$("#onglets button").forEach(function (b) {
    b.setAttribute("aria-selected", !global && b.dataset.id === actif);
    b.tabIndex = b.dataset.id === actif ? 0 : -1;
  });
  if (!global) {
    carte.innerHTML = actif === "histoire" ? histoire() : section(CARTE.filter(function (c) { return c.id === actif; })[0], []).html;
    return;
  }
  var res = CARTE.map(function (c) { return section(c, mots); }).filter(function (r) { return r.n; });
  var avis = filtre === "veg" ? '<p class="avis">' + T().avisVeg + "</p>" : "";
  carte.innerHTML = res.length ? avis + res.map(function (r) { return r.html; }).join("")
    : '<div class="vide"><p>' + T().vide + '</p><button type="button" class="principal" data-a="raz">' + T().toutVoir + "</button></div>";
}

/* ---------- Fiche d'un plat ---------- */
var fiche = { p: null, choix: {}, q: 1 };
function voixPolonaise() {
  if (!("speechSynthesis" in window)) return null;
  return speechSynthesis.getVoices().filter(function (v) { return /^pl/i.test(v.lang); })[0] || null;
}
function ouvrirFiche(id) {
  var p = PLATS[id], t = T();
  fiche = { p: p, choix: choixParDefaut(p), q: 1 };
  var h = '<button type="button" class="rond fermer flottant" data-a="fermer" aria-label="' + t.fermer + '">×</button>' +
    '<div class="grand">' + visuel(p) + "</div>" +
    '<div class="corps"><h2 id="titre-fiche" lang="pl">' + jolis(p.nom) + "</h2>" +
    '<p class="f-court">' + jolis(p.court[langue]) + "</p>" +
    (voixPolonaise() ? '<button type="button" class="ecouter" data-a="ecouter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9q3 3 0 6M19 6q6 6 0 12" fill="none"/></svg>' + t.ecouter + "</button>" : "") +
    '<p class="f-long">' + jolis(p.long[langue]) + "</p>" +
    (p.opts || []).map(function (o) {
      return "<fieldset><legend>" + esc(o.label[langue]) + "</legend>" + o.choix.map(function (c, i) {
        return '<label class="choix"><input type="radio" name="' + o.id + '" value="' + esc(c.id) + '"' + (i ? "" : " checked") + "><span>" + esc(c.label[langue]) + "</span></label>";
      }).join("") + "</fieldset>";
    }).join("") +
    '<p class="mini">' + t.noteFiche + " " + t.allergenes + "." + (p.famille === "vodkas" ? " " + t.alcool : "") + "</p></div>" +
    '<div class="pied-fiche"><div class="pas"><button type="button" data-a="f-moins" aria-label="' + t.moins + '">−</button><output id="f-q">1</output><button type="button" data-a="f-plus" aria-label="' + t.plus + '">+</button></div>' +
    '<button type="button" class="principal" data-a="f-ajouter"></button></div>';
  $("#d-fiche .contenu").innerHTML = h;
  majBoutonFiche();
  ouvrir($("#d-fiche"));
  $("#d-fiche .contenu").scrollTop = 0;
}
function majBoutonFiche() {
  var p = fiche.p, t = T();
  $("#f-q").textContent = fiche.q;
  $('[data-a="f-ajouter"]').textContent = connu(p) ? t.ajouterPrix.replace("{p}", euros(p.prix * fiche.q)) : t.ajouter;
}
function actionFiche(e) {
  var b = e.target.closest("[data-a]"); if (!b) return;
  var a = b.dataset.a;
  if (a === "f-plus") { fiche.q = Math.min(20, fiche.q + 1); majBoutonFiche(); }
  if (a === "f-moins") { fiche.q = Math.max(1, fiche.q - 1); majBoutonFiche(); }
  if (a === "f-ajouter") {
    var choix = {};
    for (var k in fiche.choix) choix[k] = fiche.choix[k];
    changer(fiche.p.id, choix, fiche.q);
    fermer($("#d-fiche"));
    annoncer(T().ajoute);
  }
  if (a === "ecouter") {
    var u = new SpeechSynthesisUtterance(fiche.p.nom.replace(/\(.*?\)|[«»\/]/g, " "));
    u.voice = voixPolonaise(); u.lang = "pl-PL"; u.rate = .85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
}

/* ---------- Fenêtres ---------- */
function ouvrir(d) {
  if (!d.open) d.showModal();
  document.documentElement.classList.add("fige");
}
function fermer(d) { if (d.open) d.close(); }

var minuterie;
function annoncer(msg) {
  var a = $("#annonce");
  a.textContent = msg; a.classList.add("visible");
  clearTimeout(minuterie);
  minuterie = setTimeout(function () { a.classList.remove("visible"); }, 1800);
}

/* ---------- Horaires (heure de Paris, jours fériés non gérés) ---------- */
var MIDI = [720, 840], SOIR = [1140, 1260];
var SEMAINE = [[MIDI], [MIDI, SOIR], [MIDI, SOIR], [MIDI], [], [MIDI, SOIR], [MIDI, SOIR]];
function hm(m) {
  var h = Math.floor(m / 60), mn = ("0" + m % 60).slice(-2);
  return langue === "fr" ? h + "h" + mn : h + ":" + mn;
}
function horaires() {
  var t = T(), parts = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
  var j = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  var min = 60 * +parts.hour + +parts.minute;
  $("#horaires").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
    var txt = SEMAINE[d].map(function (s) { return hm(s[0]) + " – " + hm(s[1]); }).join("<br>") || t.ferme;
    return "<tr" + (d === j ? ' class="auj"' : "") + '><th scope="row">' + t.jours[d] + "</th><td>" + txt + "</td></tr>";
  }).join("");
  var en = SEMAINE[j].filter(function (s) { return min >= s[0] && min < s[1]; })[0], msg = "";
  if (en) msg = t.ouvert.replace("{h}", hm(en[1]));
  else for (var k = 0; k < 8 && !msg; k++) {
    var d = (j + k) % 7;
    var s = SEMAINE[d].filter(function (x) { return k > 0 || x[0] > min; })[0];
    if (s) {
      var jour = langue === "fr" ? t.jours[d].toLowerCase() : t.jours[d];
      msg = (k === 0 ? t.ouvre : k === 1 ? t.ouvreDemain : t.ouvreJour).replace("{h}", hm(s[0])).replace("{j}", jour);
    }
  }
  $("#statut").textContent = msg;
  $("#infos-horaires").classList.toggle("ouvert", !!en);
}

/* ---------- Langue et thème ---------- */
function appliquerLangue() {
  var t = T();
  document.documentElement.lang = langue;
  $$("[data-t]").forEach(function (el) { el.textContent = t[el.dataset.t]; });
  $("#q").placeholder = t.cherche;
  $("#q").setAttribute("aria-label", t.cherche);
  $("#theme").setAttribute("aria-label", t.sombre);
  $("#theme").title = t.sombre;
  $("#langues").setAttribute("aria-label", t.langue);
  $$("#langues button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.l === langue); });
  $$("#onglets button").forEach(function (b) {
    var c = CARTE.filter(function (x) { return x.id === b.dataset.id; })[0];
    b.textContent = c ? c.nom[langue] : t.histoire;
  });
  horaires();
  afficher();
  majAddition();
}
function appliquerTheme(th) {
  document.documentElement.dataset.theme = th;
  $("#theme").setAttribute("aria-pressed", th === "dark");
  $('meta[name="theme-color"]').content = th === "dark" ? "#2a0f15" : "#6d1a26";
}

/* ---------- Navigation ---------- */
function effacerRecherche() {
  $("#q").value = ""; filtre = null;
  $$(".puce").forEach(function (p) { p.setAttribute("aria-pressed", "false"); });
}
function remonter() {
  var haut = $("#repere").getBoundingClientRect().top + window.scrollY;
  if (window.scrollY > haut) window.scrollTo({ top: haut, behavior: "instant" });
}
function choisir(id) {
  actif = id; effacerRecherche(); afficher(); remonter();
  var zone = $("#onglets"), b = $('[data-id="' + id + '"]', zone);
  zone.scrollTo({ left: b.offsetLeft - zone.clientWidth / 2 + b.offsetWidth / 2 });
}

/* ---------- Démarrage ---------- */
categories().forEach(function (c) {
  var b = document.createElement("button");
  b.type = "button"; b.setAttribute("role", "tab"); b.dataset.id = c.id;
  b.onclick = function () { choisir(c.id); };
  $("#onglets").appendChild(b);
});
$("#onglets").addEventListener("keydown", function (e) {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  var ids = categories().map(function (c) { return c.id; });
  var i = (ids.indexOf(actif) + (e.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length;
  choisir(ids[i]); $('[data-id="' + ids[i] + '"]', $("#onglets")).focus();
});
$("#q").addEventListener("input", function () { afficher(); remonter(); });
$("#q").addEventListener("keydown", function (e) { if (e.key === "Enter") e.target.blur(); });
$$(".puce").forEach(function (p) {
  p.onclick = function () {
    filtre = filtre === p.dataset.f ? null : p.dataset.f;
    $$(".puce").forEach(function (q) { q.setAttribute("aria-pressed", q.dataset.f === filtre); });
    afficher(); remonter();
  };
});
$("#carte").addEventListener("click", function (e) {
  if (e.target.closest('[data-a="raz"]')) { effacerRecherche(); afficher(); return; }
  var li = e.target.closest(".plat"); if (!li) return;
  var p = PLATS[li.dataset.id], b = e.target.closest("[data-a]");
  var a = b ? b.dataset.a : "fiche";
  if (a === "plus" && !p.opts) { changer(p.id, {}, 1); annoncer(T().ajoute); $(".plus", li).focus({ preventScroll: true }); }
  else if (a === "moins") { changer(p.id, {}, -1); var r = $('[data-a="moins"]', li) || $(".plus", li); r.focus({ preventScroll: true }); }
  else ouvrirFiche(p.id);
});
$("#cote").addEventListener("click", actionAddition);
$("#d-addition").addEventListener("click", function (e) { actionAddition(e); });
$("#d-fiche").addEventListener("click", actionFiche);
$("#d-fiche").addEventListener("change", function (e) { if (e.target.type === "radio") fiche.choix[e.target.name] = e.target.value; });
$$("dialog").forEach(function (d) {
  d.addEventListener("click", function (e) { if (e.target === d || e.target.closest('[data-a="fermer"]')) fermer(d); });
  d.addEventListener("close", function () { if (!$$("dialog").some(function (x) { return x.open; })) document.documentElement.classList.remove("fige"); });
});
$("#barre-total").onclick = function () { rendreAddition($("#d-addition .contenu"), true); ouvrir($("#d-addition")); };
$$("#langues button").forEach(function (b) {
  b.onclick = function () { langue = b.dataset.l; ecrire("polonia-langue", langue); appliquerLangue(); };
});
$("#theme").onclick = function () {
  var th = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  ecrire("polonia-theme", th); appliquerTheme(th);
};

appliquerTheme(document.documentElement.dataset.theme || "light");
appliquerLangue();
if ("speechSynthesis" in window) speechSynthesis.getVoices();
setInterval(horaires, 60000);
})();
