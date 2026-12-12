/* Statistiques La Mano (GoatCounter, sans cookies). Tableau de bord : https://lamano.goatcounter.com
   Pages : une ligne par pièce (/01/ à /08/) et par lieu d'exposition (/).
   Provenance (colonne « Top referrers ») : QR-book (?q=b), Partage-WhatsApp (?q=s), QR-fiche-ou-lien-direct (sans paramètre).
   Clics comptés comme événements : prix-NN, mesure-NN, appel-NN, partage-NN, whatsapp-lieu. */
(function () {
  'use strict';
  window.goatcounter = { no_onload: true };
  var q = (new URLSearchParams(location.search).get('q') || '').toLowerCase();
  var src = q === 'b' ? 'QR-book' : q === 's' ? 'Partage-WhatsApp' : (document.referrer ? null : 'QR-fiche-ou-lien-direct');
  // Nettoie l'adresse affichée pour qu'un partage reparte sans le code de provenance
  if (q && history.replaceState) { try { var u = new URL(location.href); u.searchParams.delete('q'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (e) { } }
  var piece = document.body.getAttribute('data-piece') || 'lieu';
  function send(o) { if (window.goatcounter && window.goatcounter.count) { window.goatcounter.count(o); } }
  function view() { var o = { path: location.pathname }; if (src) o.referrer = src; send(o); }
  var s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://lamano.goatcounter.com/count');
  s.onload = view; document.head.appendChild(s);
  var EV = { bPrix: 'prix', bMesure: 'mesure', cWa: 'prix', cTel: 'appel', share: 'partage', adr: 'itineraire', vMap: 'itineraire' };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#bPrix,#bMesure,#cWa,#cTel,#share,#adr,#vMap');
    if (!a) return;
    var name = piece === 'lieu' && a.id === 'cWa' ? 'whatsapp-lieu' : EV[a.id] + '-' + piece;
    send({ path: name, title: name, event: true });
  }, true);
})();
