/* JSM Metalworks app: the App Store tip, the only Support button in this app (memoli, Dec 30, 2026). App only: scripts/app_bundle.py copies this file
   into www/ and adds it to every page; the website never loads it.

   The native side (StoreKit 2) is a Capacitor plugin named JSMTips:
     getProducts({ ids: [String] })  -> { products: [{ id, displayPrice }] }     prices as the App Store words them
     purchase({ id: String })        -> { status: 'success' | 'pending' | 'cancelled' }   a failure rejects
   It verifies and finishes every transaction itself, also the ones that arrive later (Transaction.updates), and may
   then emit 'tipCompleted'. A tip unlocks nothing. Without the plugin (an older build, Android) no button shows.
   No price is ever written here: what the store does not return is not offered. */
(function () {
  'use strict';
  if (window.__jsmTips) return; window.__jsmTips = true;
  var IDS = ['com.jsm.metalworks.tip.coffee', 'com.jsm.metalworks.tip.latte', 'com.jsm.metalworks.tip.bigthanks'];
  var L = (document.documentElement.lang || 'en').slice(0, 2);
  var T = {
    en: { btn: 'Say thanks with a tip', title: 'Leave a tip', text: 'A one-time tip helps keep JSM Metalworks free. It unlocks nothing: every calculator is already yours.',
      n: ['Coffee', 'Latte', 'Big thanks'], load: 'Loading prices…', none: 'Tips are not available right now. Please try again later.', again: 'Try again', wait: 'Waiting for the App Store…',
      ok: 'Thank you! Your tip helps keep JSM Metalworks free.', pend: 'Your tip is waiting for approval. Thank you!', bad: 'The tip did not go through. Please try again.', close: 'Close', apple: 'Paid through the App Store.' },
    fr: { btn: 'Dire merci avec un pourboire', title: 'Laisser un pourboire', text: 'Un pourboire unique aide à garder JSM Metalworks gratuit. Il ne débloque rien : tous les calculateurs sont déjà à vous.',
      n: ['Café', 'Latte', 'Grand merci'], load: 'Chargement des prix…', none: 'Les pourboires ne sont pas disponibles pour le moment. Réessayez plus tard.', again: 'Réessayer', wait: 'En attente de l’App Store…',
      ok: 'Merci! Votre pourboire aide à garder JSM Metalworks gratuit.', pend: 'Votre pourboire attend une approbation. Merci!', bad: 'Le pourboire n’a pas été envoyé. Réessayez.', close: 'Fermer', apple: 'Payé par l’App Store.' },
    es: { btn: 'Dar las gracias con una propina', title: 'Dejar una propina', text: 'Una propina única ayuda a que JSM Metalworks siga siendo gratis. No desbloquea nada: todas las calculadoras ya son suyas.',
      n: ['Café', 'Latte', 'Muchas gracias'], load: 'Cargando precios…', none: 'Las propinas no están disponibles en este momento. Inténtelo más tarde.', again: 'Reintentar', wait: 'Esperando al App Store…',
      ok: '¡Gracias! Su propina ayuda a que JSM Metalworks siga siendo gratis.', pend: 'Su propina espera aprobación. ¡Gracias!', bad: 'La propina no se completó. Inténtelo de nuevo.', close: 'Cerrar', apple: 'Se paga por el App Store.' },
    de: { btn: 'Mit einem Trinkgeld Danke sagen', title: 'Trinkgeld geben', text: 'Ein einmaliges Trinkgeld hilft, JSM Metalworks kostenlos zu halten. Es schaltet nichts frei: Alle Rechner stehen Ihnen schon offen.',
      n: ['Kaffee', 'Latte', 'Großes Dankeschön'], load: 'Preise werden geladen…', none: 'Trinkgeld ist gerade nicht möglich. Bitte später erneut versuchen.', again: 'Erneut versuchen', wait: 'Warten auf den App Store…',
      ok: 'Vielen Dank! Ihr Trinkgeld hilft, JSM Metalworks kostenlos zu halten.', pend: 'Ihr Trinkgeld wartet auf Genehmigung. Vielen Dank!', bad: 'Das Trinkgeld ging nicht durch. Bitte erneut versuchen.', close: 'Schließen', apple: 'Bezahlung über den App Store.' },
    tr: { btn: 'Bahşişle teşekkür edin', title: 'Bahşiş bırakın', text: 'Tek seferlik bir bahşiş, JSM Metalworks’in ücretsiz kalmasına yardımcı olur. Hiçbir özelliği açmaz: tüm hesaplayıcılar zaten sizin.',
      n: ['Kahve', 'Latte', 'Çok teşekkürler'], load: 'Fiyatlar yükleniyor…', none: 'Bahşiş şu anda kullanılamıyor. Lütfen daha sonra yeniden deneyin.', again: 'Yeniden dene', wait: 'App Store bekleniyor…',
      ok: 'Teşekkürler! Bahşişiniz JSM Metalworks’in ücretsiz kalmasına yardımcı olur.', pend: 'Bahşişiniz onay bekliyor. Teşekkürler!', bad: 'Bahşiş tamamlanamadı. Lütfen yeniden deneyin.', close: 'Kapat', apple: 'Ödeme App Store üzerinden yapılır.' }
  };
  T = T[L] || T.en;
  function plug() {
    var C = window.Capacitor, P = C && C.Plugins && C.Plugins.JSMTips;
    if (!P || typeof P.getProducts !== 'function' || typeof P.purchase !== 'function') return null;
    if (typeof C.isPluginAvailable === 'function' && !C.isPluginAvailable('JSMTips')) return null;
    return P;
  }
  var CSS = '.jsm-tip-btn{font:inherit;font-weight:600;border:1px solid var(--accent-ui,var(--gold,#d9a441));color:var(--accent-ui,var(--gold,#d9a441));background:transparent;padding:9px 16px;border-radius:5px;box-sizing:border-box;max-width:100%;text-align:left;cursor:pointer}' +
    '.about-support .jsm-tip-btn{min-height:44px;margin-top:6px}' +
    '.jsm-tip-bg{position:fixed;inset:0;z-index:100000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55)}' +
    '.jsm-tip{box-sizing:border-box;width:100%;max-width:440px;max-height:92vh;overflow:auto;background:var(--panel,#1d2025);color:var(--text,var(--ink,#e8e6e1));border:1px solid var(--line,#34363e);border-radius:18px 18px 0 0;padding:20px 20px calc(18px + env(safe-area-inset-bottom));font-size:16px;line-height:1.45}' +
    '@media (min-width:600px){.jsm-tip-bg{align-items:center}.jsm-tip{border-radius:18px}}' +
    '.jsm-tip h2{margin:0 0 8px;font-size:20px;color:inherit}.jsm-tip p{margin:0 0 14px}.jsm-tip .jsm-tip-s{color:var(--dim,var(--muted,#a09d96));font-size:13px;margin:10px 0 12px}' +
    '.jsm-tip-o{display:flex;justify-content:space-between;gap:12px;align-items:center;width:100%;min-height:52px;margin:0 0 8px;padding:10px 16px;font:inherit;font-weight:600;text-align:left;color:inherit;background:transparent;border:1px solid var(--line,#34363e);border-radius:12px;cursor:pointer}' +
    '.jsm-tip-o b{color:var(--accent-ui,var(--gold,#d9a441))}.jsm-tip-o[disabled]{opacity:.5;cursor:default}' +
    '.jsm-tip-x{width:100%;min-height:46px;font:inherit;font-weight:600;color:inherit;background:transparent;border:1px solid var(--line,#34363e);border-radius:12px;cursor:pointer}' +
    '.jsm-tip button:focus-visible,.jsm-tip-btn:focus-visible{outline:2px solid var(--accent-ui,#d9a441);outline-offset:2px}@media print{.jsm-tip-bg,.jsm-tip-btn{display:none!important}}';
  var bg = null, from = null, busy = false;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function shut() { if (!bg || busy) return; bg.remove(); bg = null; document.removeEventListener('keydown', key, true); if (from && from.focus) from.focus(); }
  function key(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(bg.querySelectorAll('button'), function (b) { return !b.disabled; }), i = f.indexOf(document.activeElement);
    if (!f.length) return;
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
  function open(btn) {
    if (bg) return;
    from = btn; bg = el('div', 'jsm-tip-bg');
    var box = el('div', 'jsm-tip'), h = el('h2', '', T.title), list = el('div'), msg = el('p', 'jsm-tip-m'), x = el('button', 'jsm-tip-x', T.close);
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); h.id = 'jsmTipT'; box.setAttribute('aria-labelledby', 'jsmTipT'); msg.setAttribute('role', 'status'); x.type = 'button';
    box.appendChild(h); box.appendChild(el('p', '', T.text)); box.appendChild(list); box.appendChild(msg); box.appendChild(el('p', 'jsm-tip-s', T.apple)); box.appendChild(x); bg.appendChild(box);
    x.addEventListener('click', shut); bg.addEventListener('click', function (e) { if (e.target === bg) shut(); });
    document.body.appendChild(bg); document.addEventListener('keydown', key, true); x.focus();
    load(list, msg, x);
  }
  function load(list, msg, x) {
    var here = bg, done = false; list.textContent = ''; msg.textContent = T.load;
    var fail = function () {
      if (done || bg !== here) return; done = true; msg.textContent = T.none;
      var a = el('button', 'jsm-tip-o', T.again); a.type = 'button'; a.addEventListener('click', function () { load(list, msg, x); }); list.appendChild(a);
    };
    var t = setTimeout(fail, 15000), P = plug();
    if (!P) { clearTimeout(t); fail(); return; }
    Promise.resolve().then(function () { return P.getProducts({ ids: IDS.slice() }); }).then(function (r) {
      clearTimeout(t); if (done || bg !== here) return;
      var got = {}; ((r && r.products) || []).forEach(function (p) { if (p && p.id && p.displayPrice) got[p.id] = String(p.displayPrice); });
      var ids = IDS.filter(function (id) { return got[id]; });
      if (!ids.length) { fail(); return; }
      done = true; msg.textContent = '';
      ids.forEach(function (id) {
        var b = el('button', 'jsm-tip-o'); b.type = 'button'; b.setAttribute('data-tip', id); b.appendChild(el('span', '', T.n[IDS.indexOf(id)])); b.appendChild(el('b', '', got[id]));
        b.addEventListener('click', function () { buy(id, list, msg, x); }); list.appendChild(b);
      });
    }).catch(function () { clearTimeout(t); fail(); });
  }
  function buy(id, list, msg, x) {
    var P = plug(); if (busy || !P) return;
    var bs = Array.prototype.slice.call(list.querySelectorAll('button')).concat(x), off = function (v) { busy = v; bs.forEach(function (b) { b.disabled = v; }); };
    off(true); msg.textContent = T.wait;   /* one purchase at a time: the App Store's own sheet confirms it */
    Promise.resolve().then(function () { return P.purchase({ id: id }); }).then(function (r) {
      var s = r && r.status; off(false);
      if (s === 'success' || s === 'pending') { list.textContent = ''; msg.textContent = s === 'success' ? T.ok : T.pend; }
      else msg.textContent = s === 'cancelled' ? '' : T.bad;
      x.focus();
    }).catch(function () { off(false); msg.textContent = T.bad; x.focus(); });
  }
  function add() {
    if (!plug()) return;
    if (!document.getElementById('jsm-tip-style')) { var st = el('style'); st.id = 'jsm-tip-style'; st.textContent = CSS; document.head.appendChild(st); }
    document.querySelectorAll('.jsm-foot-support').forEach(function (h) {
      if (h.querySelector('.jsm-tip-btn')) return;
      var b = el('button', 'jsm-tip-btn', T.btn); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', function () { open(b); }); 
      var first = h.querySelector('a');   
      if (!first) { h.appendChild(b); return; }
      first.parentNode.insertBefore(b, first); if (h.classList.contains('about-support')) first.parentNode.insertBefore(document.createTextNode(' '), first);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
  window.addEventListener('load', function () { add(); setTimeout(add, 1200); });   /* the calculators place their footer a moment later */
})();
