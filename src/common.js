(function () {
  var TOTAL = 100;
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
    'https://github.com/saasmodularframework/scenery-attributive', // 02
    'https://github.com/saasmodularframework/repair-catalogue', // 03
    'https://mobile-apps-server.onrender.com', // 04
    'https://mobile-apps-server.onrender.com', // 05
    'https://github.com/saasmodularframework/oulad-predictive-analytics', // 06
    'https://mobile-apps-server.onrender.com', // 07
    'https://github.com/saasmodularframework/droughts-sustainability', // 08
    'https://mobile-apps-server.onrender.com', // 09
    'https://github.com/saasmodularframework/admin-matrix-dashboard', // 10
    'https://mobile-apps-server.onrender.com', // 01
    'https://mobile-apps-server.onrender.com', // 02
    'https://mobile-apps-server.onrender.com', // 03
    'https://mobile-apps-server.onrender.com', // 04
    'https://mobile-apps-server.onrender.com', // 05
    'https://mobile-apps-server.onrender.com', // 01
    'https://mobile-apps-server.onrender.com', // 02
    'https://mobile-apps-server.onrender.com', // 03
    'https://mobile-apps-server.onrender.com', // 04
    'https://mobile-apps-server.onrender.com', // 05
    'https://mobile-apps-server.onrender.com', // 06
    'https://mobile-apps-server.onrender.com', // 07
    'https://mobile-apps-server.onrender.com', // 08
    'https://mobile-apps-server.onrender.com', // 08
    'https://mobile-apps-server.onrender.com', // 10
    'https://github.com/saasmodularframework/nodejs-shopping-cart', // 11
    'https://github.com/saasmodularframework/azure-java-appm', // 12
    'https://github.com/saasmodularframework/travel-recommendation', // 13
    'https://github.com/saasmodularframework/java-database-capstone', // 14
    'https://github.com/saasmodularframework/react-native-app', // 15
    'https://github.com/saasmodularframework/foodie-app', // 16
    'https://github.com/saasmodularframework/time-tracking-app', // 17
    'https://github.com/saasmodularframework/filters-ar-application', // 18
    'https://github.com/saasmodularframework/server-deploy', // 19
    'https://github.com/saasmodularframework/data-science-project', // 20
    'https://github.com/saasmodularframework/react-native-cateringapp', // 21
    'https://github.com/saasmodularframework/cateringapp', // 22
    'https://github.com/saasmodularframework/android-cateringapp-capstone', // 23
    'https://github.com/saasmodularframework/angularjs-apps', // 24
    'https://github.com/saasmodularframework/mean-stack-application', // 25
    'https://github.com/saasmodularframework/asp.net-mvc5-reactjs-app', // 26
    'https://github.com/saasmodularframework/ios-app', // 27
    'https://github.com/saasmodularframework/machine-learning-project', // 28
    'https://github.com/saasmodularframework/master-capstone-app-dev', // 29
    'https://github.com/saasmodularframework/speech-processing-rnn-ml-project', // 30
    'https://github.com/saasmodularframework/fullstack-capstone-project', // 31
    'https://github.com/saasmodularframework/backend-nodejs-capstone', // 32
    'https://github.com/saasmodularframework/back-end-development-capstone', // 33
    'https://github.com/saasmodularframework/dealer-evaluation', // 34
    'https://mobile-apps-server.onrender.com', // 01
    'https://mobile-apps-server.onrender.com', // 02
    'https://mobile-apps-server.onrender.com', // 03
    'https://mobile-apps-server.onrender.com', // 04
    'https://mobile-apps-server.onrender.com', // 05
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
    'https://github.com/saasmodularframework/laravel-application', // 35
    'https://github.com/saasmodularframework/goods-store-website', // 36
    'https://github.com/saasmodularframework/display-workflow-utility', // 37
    'https://github.com/saasmodularframework/routes-dynamic-website', // 38
    'https://github.com/saasmodularframework/textual-jigsaw-application', // 39
    'https://github.com/saasmodularframework/charts-analytics-application', // 40
    'https://brochures-store.onrender.com/', // 41
    'https://github.com/saasmodularframework/reviews-system-microservices-application', // 42
    'https://github.com/saasmodularframework/java-springboot-application', // 43
    'https://github.com/saasmodularframework/stickers-transfer-application', // 44
    'https://github.com/saasmodularframework/java-library-application', // 45
    'https://github.com/saasmodularframework/data-systems-application', // 46
    'https://mobile-apps-server.onrender.com', // 01
    'https://mobile-apps-server.onrender.com', // 02
    'https://mobile-apps-server.onrender.com', // 03
    'https://mobile-apps-server.onrender.com', // 04
    'https://mobile-apps-server.onrender.com', // 05
    'https://github.com/saasmodularframework/websites-css-preprocessing', // 47
    'https://github.com/saasmodularframework/flask-application', // 48
    'https://github.com/saasmodularframework/query-filtering-swiftui', // 49
    'https://github.com/saasmodularframework/query-filtering-java'  // 50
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
    ['#351431', '#bdc696'], 
    null,                   
    ['#a17c6b', '#5b7b7a'], 
    ['#4a4a48', '#566246'],
    ['#111344', '#dae0f2'], 
    ['#988878', '#b2ffa8'],  
    null                     
  ];

  var ROW2 = [
    ['#88498f', '#779fa1'],  
    ['#86e7b8', '#d0ffb7'],  
    ['#39304a', '#c8ab83'],  
    ['#86e7b8', '#d0ffb7'], 
    ['#c8963e', '#9e6049'],  
    null,                 
    ['#52154e', '#f9cff2'],  
    ['#754668', '#002e2c'], 
    ['#d1d3c4', '#fe5f55'],  
    ['#e5d1d0', '#767b91']  
  ];
  var POS = 3;              
  var CUSTOM = {};
  ROW1.forEach(function (c, pg) { if (c) CUSTOM[pg * 10 + POS] = c; });
  ROW2.forEach(function (c, pg) { if (c) CUSTOM[pg * 10 + 5 + POS] = c; });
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
