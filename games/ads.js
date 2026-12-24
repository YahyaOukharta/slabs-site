/* Ads for the browser versions (Playgama Ad SDK v0.3). One file for every game; copied to games/ads.js by site-games.sh.
   Without a CLID nothing loads and the games use their placeholder. */
(function () {
  'use strict';
  var CLID = 'p_26bd0a87-859e-43ab-8acb-aa94203129a0'; // playgama_clid, public by design (it is in the script address)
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

  var up = false, busy = false;
  // One request per ad break, never in advance or kept: Playgama's terms (9.8 e) forbid prefetching and storing ads.
  function load(kind) { // resolves with a ready ad or null
    if (!up) return Promise.resolve(null);
    return window.pgAds.requestOutOfPageAd(kind).then(function (ad) {
      if (ad.state === 'ready') return ad;
      if (ad.state === 'empty') return null;
      return new Promise(function (done) {
        ad.addEventListener('ready', function () { done(ad); });
        ad.addEventListener('empty', function () { done(null); });
      });
    }).catch(function () { return null; });
  }
  function within(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(r, ms, null); })]); }
  function show(kind, wait) { // true: reward earned, false: skipped, null: no ad was available
    if (busy) return Promise.resolve(false);
    busy = true;
    return within(load(kind), wait).then(function (ad) {
      if (!ad) return null;
      return new Promise(function (done) {
        var earned = false, over = false;
        var seen = true;
        function end() { if (over) return; over = true; loud(); done(seen ? earned : null); }
        ad.addEventListener('rewarded', function () { earned = true; });
        ad.addEventListener('closed', function () { setTimeout(end, 0); }); // a reward event may arrive in the same moment
        ad.addEventListener('empty', function () { seen = false; end(); });
        quiet();
        try { ad.show(); } catch (e) { seen = false; end(); }
      });
    }).then(function (r) { busy = false; return r; }, function () { busy = false; return null; });
  }
  window.webAds = {
    // No ad in stock is not the player's fault: the reward is given. A skipped ad gives nothing.
    rewarded: function () { return up ? show('rewarded', 6000).then(function (r) { return r !== false; }) : undefined; },
    interstitial: function () { return show('interstitial', 2500).then(function () {}); } // a short wait at most
  };
  (window.pgAdsCallbacks = window.pgAdsCallbacks || []).push(function () {
    return window.pgAds.init({ gameId: game }).then(function () { up = true; }).catch(function () {});
  });
  function start() {
    if (!game) return; // the games page only asks, it shows no ads
    var s = document.createElement('script');
    s.async = true; s.src = 'https://playgama.com/ads/v0.3.js?clid=' + encodeURIComponent(CLID);
    document.head.appendChild(s);
  }

  // The ad system stores data in the browser. In Europe that needs a yes first; one answer counts for all games.
  var KEY = 'site-ads-choice', choice = null, zone = '';
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var ask = !zone || /^(Europe|Arctic)\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)|^Asia\/(Nicosia|Famagusta)|^Africa\/Ceuta|^America\/(Cayenne|Guadeloupe|Martinique)|^Indian\/(Reunion|Mayotte)|^(GB|Eire|Iceland|Poland|Portugal|WET|CET|MET|EET)$/.test(zone);
  if (choice === 'yes' || (!ask && choice !== 'no')) return start();
  if (choice === 'no') return;
  function bar() {
    var d = document.createElement('div');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Ads');
    d.style.cssText = 'position:fixed;z-index:2147483000;left:12px;right:12px;bottom:12px;max-width:440px;margin:0 auto;padding:16px 18px;border-radius:18px;background:#fff;color:#17302b;font:500 15px/1.4 system-ui,sans-serif;box-shadow:0 10px 34px rgba(0,0,0,.35)';
    d.innerHTML = '<p style="margin:0 0 12px">Ads keep these games free. May our ad partner Playgama store data in your browser to show them? The games work either way. <a href="/slabs-site/games/privacy.html" style="color:#0b6b5a">Privacy</a></p><div style="display:flex;gap:10px"></div>';
    [['No thanks', 'no'], ['Allow ads', 'yes']].forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = o[0];
      b.style.cssText = 'flex:1;min-height:46px;border:0;border-radius:12px;font:700 15px system-ui,sans-serif;cursor:pointer;color:#fff;background:#0b6b5a';
      b.onclick = function () { try { localStorage.setItem(KEY, o[1]); } catch (e) {} d.remove(); if (o[1] === 'yes') start(); };
      d.lastChild.appendChild(b);
    });
    ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) { d.addEventListener(t, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(d);
  }
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
})();
