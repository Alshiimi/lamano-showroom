/* La Mano · pages showroom. Données : assets/data.js (généré depuis data/pieces.json par build.py).
   Prix : data/prix.json, écrit par le bouton « Publier les prix » de l'app Direction (Atelier > Showroom). S'il ne
   charge pas, la page reste comme avant (bouton « Demander le prix »). */
(function () {
  'use strict';
  var D = window.LM;
  var T = {
    fr: {
      expose: function (l) { return 'Exposé chez ' + l; },
      photo: 'Photo', croquis: 'Croquis', sig: 'L’équipe La Mano',
      prix: 'Demander le prix', mesure: 'Une version à mes mesures',
      videoKick: 'D’où vient ce bois', videoTitre: 'De la forêt congolaise à notre atelier',
      specs: 'Caractéristiques',
      boisT: 'L’afromosia',
      boisP: 'Au Congo, on l’appelle aussi bohala ou moholé. C’est un bois dense, brun doré, qui résiste aux termites et fonce lentement à la lumière. On le surnomme le teck africain.',
      atelierT: 'Nos artisans',
      atelierP: 'Chaque pièce est faite à la main dans nos ateliers au Congo, du dessin à la finition, par nos menuisiers, ébénistes, sculpteurs, soudeurs et garnisseurs.',
      autres: 'Les autres pièces exposées',
      contactT: 'Un prix, une question, une autre taille ?',
      contactP: 'Écrivez-nous sur WhatsApp. Nous adaptons nos créations à vos mesures et à votre intérieur.',
      wa: 'Écrire sur WhatsApp', appel: 'Appeler', num: 'Numéro :',
      visiteT: function (l) { return 'Venir la voir chez ' + l; }, visiteTc: function (l) { return 'Venir voir les pièces chez ' + l; }, itin: 'Itinéraire',
      locWa: 'Recevoir la localisation sur WhatsApp', msgLoc: function (l, adr) { return 'Bonjour La Mano, pouvez-vous m’envoyer la localisation du showroom ' + l + ' (' + adr + ') ?'; },
      unite: 'l’unité', ou: 'ou',
      partager: 'Envoyer cette pièce à un proche',
      collK: 'Exposé chez', collP: 'Huit pièces faites à la main dans nos ateliers au Congo. Touchez une pièce pour découvrir son histoire.',
      voir: 'Voir toutes les pièces',
      msgPrix: function (n, r, l) { return 'Bonjour La Mano, j’ai vu « ' + n + ' » (' + r + ') chez ' + l + '. Pouvez-vous m’envoyer le prix ?'; },
      msgMesure: function (n, r, l) { return 'Bonjour La Mano, j’ai vu « ' + n + ' » (' + r + ') chez ' + l + '. J’aimerais une version à mes mesures. Mes dimensions : '; },
      msgGen: 'Bonjour La Mano, j’ai découvert vos pièces chez ',
      msgPartage: function (n) { return 'Regarde cette pièce La Mano : ' + n; },
      veux: 'Je veux cette pièce', reservee: 'Réservée', vendue: 'Vendue', vendueP: 'Vendue · une version sur mesure est possible',
      montant: function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + '\u00a0$'; },
      msgAchat: function (n, r, l, px) { return 'Bonjour La Mano, j’ai vu « ' + n + ' » (' + r + ') chez ' + l + ', à ' + px + '. Je suis intéressé(e) : comment faire pour l’acheter ?'; }
    },
    en: {
      expose: function (l) { return 'On display at ' + l; },
      photo: 'Photo', croquis: 'Sketch', sig: 'The La Mano team',
      prix: 'Ask for the price', mesure: 'A version in my size',
      videoKick: 'Where this wood comes from', videoTitre: 'From the Congolese forest to our workshop',
      specs: 'Details',
      boisT: 'Afromosia',
      boisP: 'In Congo it is also called bohala or moholé. A dense, golden-brown wood that stands up to termites and slowly darkens in the light. It is known as African teak.',
      atelierT: 'Our craftsmen',
      atelierP: 'Every piece is handmade in our workshops in Congo, from drawing to finishing, by our joiners, cabinetmakers, carvers, welders and upholsterers.',
      autres: 'The other pieces on display',
      contactT: 'A price, a question, another size?',
      contactP: 'Message us on WhatsApp. We tailor our creations to your measurements and your home.',
      wa: 'Message on WhatsApp', appel: 'Call', num: 'Number:',
      visiteT: function (l) { return 'Come and see it at ' + l; }, visiteTc: function (l) { return 'Come and see the pieces at ' + l; }, itin: 'Directions',
      locWa: 'Get the location on WhatsApp', msgLoc: function (l, adr) { return 'Hello La Mano, could you send me the location of the ' + l + ' showroom (' + adr + ')?'; },
      unite: 'each', ou: 'or',
      partager: 'Send this piece to someone',
      collK: 'On display at', collP: 'Eight pieces handmade in our workshops in Congo. Tap a piece to read its story.',
      voir: 'See all the pieces',
      msgPrix: function (n, r, l) { return 'Hello La Mano, I saw the "' + n + '" (' + r + ') at ' + l + '. Could you send me the price?'; },
      msgMesure: function (n, r, l) { return 'Hello La Mano, I saw the "' + n + '" (' + r + ') at ' + l + '. I would like a version in my size. My measurements: '; },
      msgGen: 'Hello La Mano, I discovered your pieces at ',
      msgPartage: function (n) { return 'Have a look at this La Mano piece: ' + n; },
      veux: 'I want this piece', reservee: 'Reserved', vendue: 'Sold', vendueP: 'Sold · a made-to-measure version is possible',
      montant: function (n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); },
      msgAchat: function (n, r, l, px) { return 'Hello La Mano, I saw the "' + n + '" (' + r + ') at ' + l + ', priced at ' + px + '. I am interested: how can I buy it?'; }
    }
  };

  var ICON = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1Z"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 16.5 16.5 3 21 7.5 7.5 21 3 16.5Zm3.3-.1 1.4 1.4 1-1-1.4-1.4 1.1-1.1 2.1 2.1 1-1-2.1-2.1 1.1-1.1 1.4 1.4 1-1-1.4-1.4 1.1-1.1 2.1 2.1 1-1-2.1-2.1 1.1-1.1 1.4 1.4 1-1-1.4-1.4L16.5 5.8 5.8 16.5l.5-.1Z"/></svg>'
  };

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var wa = function (txt) { return 'https://wa.me/' + D.contact.whatsapp + '?text=' + encodeURIComponent(txt); };
  var base = document.body.getAttribute('data-root') || './';

  var q = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem('lm_lang'); } catch (e) { }
  var lang = q.get('lang') || saved || ((navigator.language || 'fr').slice(0, 2) === 'en' ? 'en' : 'fr');
  if (lang !== 'en') lang = 'fr';

  var pid = document.body.getAttribute('data-piece');
  var P = null;
  D.pieces.forEach(function (p) { if (p.id === pid) P = p; });

  // Prix publiés (data/prix.json) : { pieces: { "01": { prix, statut: vente|reservee|vendue, precision: { fr, en } } } }
  var PRIX = {};
  function px(p) { return PRIX[p.id] || null; }
  function prixTexte(t, x) { return x && x.prix ? t.montant(x.prix) : ''; }
  // Prix à l'unité en premier quand la pièce se vend aussi seule (fauteuils de lecture : 575 $ l'unité, 1 150 $ la paire)
  function prixCourt(t, x) { return x && x.prixUnite ? t.montant(x.prixUnite) + ' ' + t.unite : prixTexte(t, x); }
  function prixMsg(t, x) {
    if (!x || !x.prixUnite) return prixTexte(t, x);
    var pr = x.precision && (x.precision[lang] || x.precision.fr);
    return t.montant(x.prixUnite) + ' ' + t.unite + ' ' + t.ou + ' ' + t.montant(x.prix) + (pr ? ' ' + pr : '');
  }
  fetch(base + 'data/prix.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && j.pieces) { PRIX = j.pieces; render(); } }, function () { });

  function lieuNom(p) { var l = D.lieux[(p || D.pieces[0]).lieu]; return l ? l.nom : ''; }

  function video(t) {
    var v = D.video[lang] || {}, box = $('player'), sec = $('vidSec');
    if (!sec) return;
    if (!P || P.matiere !== 'bois' || (!v.yt && !v.mp4)) { sec.hidden = true; return; }
    sec.hidden = false;
    $('vidKick').textContent = t.videoKick; $('vidTitre').textContent = t.videoTitre;
    box.innerHTML = v.yt
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.yt) + '?rel=0&playsinline=1" title="La Mano" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
      : '<video src="' + esc(base + v.mp4) + '" poster="' + esc(base + 'img/' + P.id + '.jpg') + '" controls playsinline preload="none"></video>';
  }

  function others(t) {
    var h = '';
    D.pieces.forEach(function (p) {
      if (P && p.id === P.id) return;
      var x = px(p), em = !x ? '' : x.statut === 'vendue' ? '<em class="vendue">' + esc(t.vendue) + '</em>' : x.prix ? '<em>' + esc(prixCourt(t, x)) + '</em>' : '';
      h += '<a class="oc" href="' + base + p.id + '/"><div class="im"><img loading="lazy" src="' + base + 'img/' + p.id + '.jpg" alt=""></div><b>N°' + p.id + '</b><span>' + esc(p[lang].nom) + '</span>' + em + '</a>';
    });
    return h;
  }

  function contact(t) {
    var l = lieuNom(P);
    $('cT').textContent = t.contactT; $('cP').textContent = t.contactP;
    $('cWa').innerHTML = ICON.wa + '<span>' + esc(t.wa) + '</span>';
    var x = P ? px(P) : null, achat = x && x.prix && x.statut !== 'vendue';
    $('cWa').href = P ? wa(achat ? t.msgAchat(P[lang].nom, 'N°' + P.id, l, prixMsg(t, x)) : t.msgPrix(P[lang].nom, 'N°' + P.id, l)) : wa(t.msgGen + l + '. ');
    $('cTel').innerHTML = ICON.tel + '<span>' + esc(t.appel) + '</span>';
    $('cTel').href = 'tel:+' + D.contact.whatsapp;
    $('cNum').innerHTML = esc(t.num) + ' <b>' + esc(D.contact.affichage) + '</b>';
    // Où voir les pièces : adresse du lieu d'exposition et lien Google Maps
    var li = D.lieux[(P || D.pieces[0]).lieu], v = $('visite');
    if (v && li && li.adresse) {
      v.hidden = false;
      $('vT').textContent = P ? t.visiteT(li.nom) : t.visiteTc(li.nom);
      $('vAdr').textContent = li.adresse + ' · ' + li.commune + ', ' + li.ville;
      if (!li.maps) {
        $('vMap').href = wa(t.msgLoc(li.nom, li.adresse + ', ' + li.commune + ', ' + li.ville));
        $('vMap').innerHTML = ICON.wa + '<span>' + esc(t.locWa) + '</span>';
      } else {
      $('vMap').href = li.maps;
      $('vMap').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg><span>' + esc(t.itin) + '</span>';
      }
    }
  }

  function renderPiece() {
    var t = T[lang], d = P[lang], l = lieuNom(P);
    $('kick').textContent = t.expose(l);
    $('num').textContent = 'N°' + P.id;
    $('nom').textContent = d.nom;
    $('sImg').alt = d.nom + ' · ' + t.croquis; $('pImg').alt = d.nom;
    $('tPhoto').textContent = t.photo; $('tCroquis').textContent = t.croquis;
    $('histoire').textContent = d.histoire; $('sig').textContent = t.sig;
    var x = px(P), vendue = x && x.statut === 'vendue', achat = x && x.prix && !vendue;
    var zp = $('prix');
    if (zp) {
      zp.className = 'prix' + (vendue ? ' vendue' : '');
      if (vendue) { zp.textContent = t.vendueP; zp.hidden = false; }
      else if (achat) {
        var pr = x.precision && (x.precision[lang] || x.precision.fr);
        var etat = x.statut === 'reservee' ? '<span class="etat">' + esc(t.reservee) + '</span>' : '';
        zp.innerHTML = x.prixUnite
          ? esc(t.montant(x.prixUnite)) + '<small>' + esc(t.unite) + '</small>' + etat + '<span class="lot">' + esc(t.ou + ' ' + prixTexte(t, x) + (pr ? ' ' + pr : '')) + '</span>'
          : esc(prixTexte(t, x)) + (pr ? '<small>' + esc(pr) + '</small>' : '') + etat;
        zp.hidden = false;
      } else zp.hidden = true;
    }
    var zs = $('salon');
    if (zs) {
      if (P.avec && P.avec[lang]) { zs.innerHTML = '<a href="' + base + P.avec.id + '/">' + esc(P.avec[lang]) + ' →</a>'; zs.hidden = false; } else zs.hidden = true;
    }
    $('bPrix').hidden = !!vendue;
    $('bPrix').innerHTML = ICON.wa + '<span>' + esc(achat ? t.veux : t.prix) + '</span>';
    $('bPrix').href = wa(achat ? t.msgAchat(d.nom, 'N°' + P.id, l, prixMsg(t, x)) : t.msgPrix(d.nom, 'N°' + P.id, l));
    $('bMesure').innerHTML = ICON.ruler + '<span>' + esc(t.mesure) + '</span>';
    $('bMesure').href = wa(t.msgMesure(d.nom, 'N°' + P.id, l));
    $('specsT').textContent = t.specs;
    $('specs').innerHTML = d.specs.map(function (s) { return '<li><span>' + esc(s[0]) + '</span><div>' + esc(s[1]) + '</div></li>'; }).join('');
    $('unique').textContent = d.unique;
    $('boisBox').hidden = P.matiere !== 'bois';
    $('boisT').textContent = t.boisT; $('boisP').textContent = t.boisP;
    $('atelierT').textContent = t.atelierT; $('atelierP').textContent = t.atelierP;
    $('autresT').textContent = t.autres; $('others').innerHTML = others(t);
    $('share').innerHTML = ICON.share + '<span>' + esc(t.partager) + '</span>';
    document.title = 'La Mano · ' + d.nom;
    video(t); contact(t);
  }

  function renderCollection() {
    var t = T[lang], l = lieuNom(null);
    $('kick').textContent = t.collK; $('nom').textContent = l; $('intro').textContent = t.collP;
    $('grid').innerHTML = others(t);
    document.title = 'La Mano · ' + l;
    contact(t);
  }

  function render() {
    document.documentElement.lang = lang;
    $('bFr').setAttribute('aria-pressed', lang === 'fr'); $('bEn').setAttribute('aria-pressed', lang === 'en');
    if (P) renderPiece(); else renderCollection();
  }

  function setLang(x) { if (x === lang) return; lang = x; try { localStorage.setItem('lm_lang', x); } catch (e) { } render(); }
  $('bFr').addEventListener('click', function () { setLang('fr'); });
  $('bEn').addEventListener('click', function () { setLang('en'); });

  if (P) {
    // Galerie : boutons Photo / Croquis synchronisés avec le défilement
    var sl = $('slides'), tp = $('tPhoto'), tc = $('tCroquis');
    var go = function (i) { sl.scrollTo({ left: i * sl.clientWidth, behavior: 'smooth' }); };
    tc.addEventListener('click', function () { go(0); });
    tp.addEventListener('click', function () { go(1); });
    sl.addEventListener('scroll', function () {
      var i = Math.round(sl.scrollLeft / Math.max(1, sl.clientWidth));
      tc.setAttribute('aria-pressed', i === 0); tp.setAttribute('aria-pressed', i === 1);
    }, { passive: true });
    $('share').addEventListener('click', function () {
      var url = location.origin + location.pathname + '?q=s', txt = T[lang].msgPartage(P[lang].nom);
      if (navigator.share) { navigator.share({ title: 'La Mano', text: txt, url: url }).catch(function () { }); }
      else { window.open('https://wa.me/?text=' + encodeURIComponent(txt + ' ' + url), '_blank', 'noopener'); }
    });
  }
  render();
})();
