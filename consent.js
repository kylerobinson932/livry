(function () {
  var PIXEL = '1464523075848318';
  var KEY = 'livry-consent';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadPixel() {
    if (!PIXEL || window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL);
    window.fbq('track', 'PageView');
  }

  function track(name) { if (get() === 'yes' && window.fbq) window.fbq('track', name); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (/app\/\?start/.test(h)) track('Lead');
    else if (/app\/\?demo/.test(h)) track('ViewContent');
  });

  var css = '#lc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#0b1f33;color:#fff;border-radius:14px;padding:18px 20px;box-shadow:0 12px 40px rgba(0,0,0,.25);font:15px/1.5 Inter,system-ui,sans-serif}' +
    '@media(max-width:820px){#lc{left:10px;right:10px;bottom:10px;padding:14px 16px;font-size:14px}#lc b{font-size:15px!important}#lc p{margin-bottom:10px!important}#lc button{padding:10px 12px!important;min-width:0!important}}' +
    '#lc b{display:block;font-family:"Space Grotesk",Inter,sans-serif;font-size:17px;margin-bottom:4px}' +
    '#lc p{margin:0 0 14px;color:#c9d6e2}#lc a{color:#fff}' +
    '#lc .r{display:flex;gap:10px;flex-wrap:wrap}' +
    '#lc button{flex:1;min-width:130px;border:0;border-radius:10px;padding:12px 14px;font:600 15px Inter,system-ui,sans-serif;cursor:pointer}' +
    '#lc .y{background:#14a398;color:#fff}#lc .n{background:#fff;color:#0b1f33}';

  function show() {
    if (document.getElementById('lc')) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var d = document.createElement('div'); d.id = 'lc'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = '<b>Is it OK to use cookies?</b>' +
      '<p>Meta cookies show us which of our ads bring people to Livry. Nothing is set unless you say yes. <a href="/privacy.html#cookies">More</a></p>' +
      '<div class="r"><button class="n" type="button">No thanks</button><button class="y" type="button">Yes, that\'s fine</button></div>';
    d.querySelector('.y').onclick = function () { set('yes'); d.remove(); loadPixel(); };
    d.querySelector('.n').onclick = function () {
      var was = get(); set('no'); d.remove();
      ['_fbp', '_fbc'].forEach(function (n) {
        document.cookie = n + '=; Max-Age=0; path=/';
        document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
      });
      if (was === 'yes') location.reload();
    };
    document.body.appendChild(d);
  }

  window.livryCookies = show;

  function start() {
    document.querySelectorAll('[data-cookies]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); show(); });
    });
    var c = get();
    if (c === 'yes') loadPixel();
    else if (c !== 'no') show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
