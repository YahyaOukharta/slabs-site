/* Ads for the browser versions (Playgama Ad SDK v0.3). One file for every game; copied to games/ads.js by site-games.sh.
   Without a CLID nothing loads and the games use their placeholder. */
(function () {
  'use strict';
  var CLID = ''; // playgama_clid, public by design (it is in the script address)
  var me = document.currentScript, game = me.getAttribute('data-game');
  CLID = window.__clid || CLID;
  if (!CLID) return;

  // Remember the game's sound engines, so an ad can silence them.
  var engines = [], held = [];
  ['AudioContext', 'webkitAudioContext'].forEach(function (k) {
    var Real = window[k];
    if (!Real) return;
    window[k] = new Proxy(Real, { construct: function (T, a) { var c = new T(a[0]); engines.push(c); return c; } });
  });
  function quiet() {
    held = engines.filter(function (c) { return c.state === 'running'; });
    held.forEach(function (c) { c.suspend().catch(function () {}); });
  }
  function loud() { held.forEach(function (c) { c.resume().catch(function () {}); }); held = []; }

  var up = false, busy = false, stock = {};
  function load(kind) { // resolves with a ready ad or null
    if (!up) return Promise.resolve(null);
    if (stock[kind]) return stock[kind];
    return (stock[kind] = window.pgAds.requestOutOfPageAd(kind).then(function (ad) {
      if (ad.state === 'ready') return ad;
      if (ad.state === 'empty') return null;
      return new Promise(function (done) {
        ad.addEventListener('ready', function () { done(ad); });
        ad.addEventListener('empty', function () { done(null); });
      });
    }).catch(function () { return null; }).then(function (ad) { if (!ad) delete stock[kind]; return ad; }));
  }
  function within(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(r, ms, null); })]); }
  function show(kind, wait) { // resolves true when the reward was earned
    if (busy) return Promise.resolve(false);
    busy = true;
    return within(load(kind), wait).then(function (ad) {
      if (!ad) return false;
      delete stock[kind];
      return new Promise(function (done) {
        var earned = false, over = false;
        function end() { if (over) return; over = true; loud(); done(earned); }
        ad.addEventListener('rewarded', function () { earned = true; });
        ad.addEventListener('closed', function () { setTimeout(end, 0); }); // a reward event may arrive in the same moment
        ad.addEventListener('empty', end);
        quiet();
        try { ad.show(); } catch (e) { end(); }
      });
    }).then(function (r) { busy = false; load(kind); return r; }, function () { busy = false; return false; });
  }
  window.webAds = {
    rewarded: function () { return show('rewarded', 6000); },
    interstitial: function () { return show('interstitial', 0).then(function () {}); } // never let the player wait for one
  };
  (window.pgAdsCallbacks = window.pgAdsCallbacks || []).push(function () {
    return window.pgAds.init({ gameId: game }).then(function () { up = true; load('interstitial'); load('rewarded'); }).catch(function () {});
  });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://playgama.com/ads/v0.3.js?clid=' + encodeURIComponent(CLID);
  document.head.appendChild(s);
})();
