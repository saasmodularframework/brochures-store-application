(function () {
  var TOTAL = 50;
  var URLS = [
    'https://mobile-apps-server.onrender.com', // 01
    'https://mobile-apps-server.onrender.com', // 02
    'https://mobile-apps-server.onrender.com', // 03
    'https://mobile-apps-server.onrender.com', // 04
    'https://mobile-apps-server.onrender.com', // 05
    'https://mobile-apps-server.onrender.com', // 06
    'https://mobile-apps-server.onrender.com', // 07
    'https://mobile-apps-server.onrender.com', // 08
    'https://mobile-apps-server.onrender.com', // 09
    'https://mobile-apps-server.onrender.com', // 10
    'https://mobile-apps-server.onrender.com', // 11
    'https://mobile-apps-server.onrender.com', // 12
    'https://mobile-apps-server.onrender.com', // 13
    'https://mobile-apps-server.onrender.com', // 14
    'https://mobile-apps-server.onrender.com', // 15
    'https://mobile-apps-server.onrender.com', // 16
    'https://mobile-apps-server.onrender.com', // 17
    'https://mobile-apps-server.onrender.com', // 18
    'https://mobile-apps-server.onrender.com', // 19
    'https://mobile-apps-server.onrender.com', // 20
    'https://mobile-apps-server.onrender.com', // 21
    'https://mobile-apps-server.onrender.com', // 22
    'https://mobile-apps-server.onrender.com', // 23
    'https://mobile-apps-server.onrender.com', // 24
    'https://mobile-apps-server.onrender.com', // 25
    'https://mobile-apps-server.onrender.com', // 26
    'https://mobile-apps-server.onrender.com', // 27
    'https://mobile-apps-server.onrender.com', // 28
    'https://mobile-apps-server.onrender.com', // 29
    'https://mobile-apps-server.onrender.com', // 30
    'https://mobile-apps-server.onrender.com', // 31
    'https://mobile-apps-server.onrender.com', // 32
    'https://mobile-apps-server.onrender.com', // 33
    'https://mobile-apps-server.onrender.com', // 34
    'https://mobile-apps-server.onrender.com', // 35
    'https://mobile-apps-server.onrender.com', // 36
    'https://mobile-apps-server.onrender.com', // 37
    'https://mobile-apps-server.onrender.com', // 38
    'https://mobile-apps-server.onrender.com', // 39
    'https://mobile-apps-server.onrender.com', // 40
    'https://mobile-apps-server.onrender.com', // 41
    'https://mobile-apps-server.onrender.com', // 42
    'https://mobile-apps-server.onrender.com', // 43
    'https://mobile-apps-server.onrender.com', // 44
    'https://mobile-apps-server.onrender.com', // 45
    'https://mobile-apps-server.onrender.com', // 46
    'https://mobile-apps-server.onrender.com', // 47
    'https://mobile-apps-server.onrender.com', // 48
    'https://mobile-apps-server.onrender.com', // 49
    'https://mobile-apps-server.onrender.com'  // 50
  ];
  var ORDER = ['green', 'blue', 'purple', 'beige'];
  var TONES = {
    green:  ['#b5838d', '#e5989b'],
    blue:   ['#3f7fd0', '#1f4a8a'],
    purple: ['#cbc0d3', '#8e9aaf'],
    beige:  ['#e0cfa3', '#b79f66']
  };

  var ROW1 = [
    ['#725752', '#878e88'], 
    ['#736b60', '#aa968a'],  
    ['#dbd4ce', '#b6cbde'],  
    ['#351431', '#bdc696']   
  ];

  var ROW2 = [
    ['#88498f', '#779fa1'], 
    ['#86e7b8', '#d0ffb7'],  
    ['#39304a', '#c8ab83'],  
    ['#86e7b8', '#d0ffb7'], 
    ['#c8963e', '#9e6049']  
  ];
  var POS = 3;               
  var CUSTOM = {};         
  ROW1.forEach(function (c, pg) { CUSTOM[pg * 10 + POS] = c; });
  ROW2.forEach(function (c, pg) { CUSTOM[pg * 10 + 5 + POS] = c; });
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var sites = [];
  for (var i = 1; i <= TOTAL; i++) {
    sites.push({ id: i, title: 'Brochure ' + pad(i), href: URLS[i - 1], page: Math.ceil(i / 10),
      colors: CUSTOM[i] || TONES[ORDER[(i - 1) % 4]] });
  }
  window.BS = { sites: sites, pad: pad };

  var loader = document.getElementById('loader');
  function hideLoader() { if (loader) loader.classList.add('done'); }
  function hideSoon() { setTimeout(hideLoader, Math.max(0, 600 - performance.now())); }
  if (document.readyState === 'complete') hideSoon(); else addEventListener('load', hideSoon);
  addEventListener('pageshow', function (e) { if (e.persisted) hideLoader(); });
  setTimeout(hideLoader, 8000);

  var root = document.documentElement, themeBtn = document.getElementById('themeBtn');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
    try { localStorage.setItem('theme', t); } catch (e) {}
    document.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  }
  var saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  setTheme(saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  themeBtn.onclick = function () { setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); };
  var yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();

  var html = '';
  for (var d = 0; d < 2; d++) sites.forEach(function (s) {
    html += '<a class="retro" href="' + s.href + '"' + (d ? ' tabindex="-1" aria-hidden="true"' : '') + '>' + s.title + '</a>';
  });
  document.getElementById('tickerTrack').innerHTML = html;
})();
