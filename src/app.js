(function () {
  var sites = BS.sites, pad = BS.pad, PER_PAGE = 10, PER_ROW = 5, PAGES = sites.length / PER_PAGE;
  var closed = new Set(), page = 1;
  var q = parseInt(new URLSearchParams(location.search).get('page'), 10);
  if (q >= 1 && q <= PAGES) page = q;
  var rowsEl = document.getElementById('rows'), pagerEl = document.getElementById('pager');
  var reopenBtn = document.getElementById('reopen');

  var ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 7l9-3v21l-9 3z" fill="#fff" stroke="#1b1b1b" stroke-width="2" stroke-linejoin="round"/><path d="M11 4l10 3v21l-10-3z" fill="#f2e8cf" stroke="#1b1b1b" stroke-width="2" stroke-linejoin="round"/><path d="M21 7l9-3v21l-9 3z" fill="#fff" stroke="#1b1b1b" stroke-width="2" stroke-linejoin="round"/></svg>';

  function cols() { return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cols'), 10) || 5; }
  var lastCols = cols();

  function cardHTML(s) {
    return '<article class="card" data-id="' + s.id + '" style="--s1:' + s.colors[0] + ';--s2:' + s.colors[1] + '">' +
      '<div class="tbar"><span class="btns">' +
      '<button class="wb close" data-act="close" title="Close" aria-label="Close">&#10005;</button>' +
      '<button class="wb" data-act="min" title="Minimize / restore" aria-label="Minimize or restore">&#8211;</button>' +
      '<button class="wb" data-act="max" title="Full screen / restore" aria-label="Full screen or restore">&#9633;</button>' +
      '</span><span class="tt">brochure-' + pad(s.id) + '.exe</span></div>' +
      '<div class="win"><span class="icon">' + ICON + '</span>' +
      '<div class="body"><img src="example.gif" alt="template" width="240" height="180" draggable="false"></div></div>' +
      '<a class="redir" href="' + s.href + '">' + s.title + '</a></article>';
  }
  function rowHTML(list, dir) {
    var k = Math.max(2, Math.ceil(cols() / list.length) + 1), cells = '';
    for (var d = 0; d < k; d++) list.forEach(function (s) {
      cells += '<div class="cell"' + (d ? ' aria-hidden="true"' : '') + '>' + cardHTML(s) + '</div>';
    });
    return '<div class="row ' + dir + '" style="--n:' + list.length + ';--k:' + k + '"><div class="track">' + cells + '</div></div>';
  }
  function render() {
    var start = (page - 1) * PER_PAGE;
    var items = sites.slice(start, start + PER_PAGE).filter(function (s) { return !closed.has(s.id); });
    var r1 = items.filter(function (s) { return s.id <= start + PER_ROW; });
    var r2 = items.filter(function (s) { return s.id > start + PER_ROW; });
    rowsEl.innerHTML = (r1.length ? rowHTML(r1, 'ltr') : '') + (r2.length ? rowHTML(r2, 'rtl') : '');
    var p = '<button class="retro" data-p="' + Math.max(1, page - 1) + '">&laquo; Prev</button>';
    for (var i = 1; i <= PAGES; i++) p += '<button class="retro" data-p="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    p += '<button class="retro" data-p="' + Math.min(PAGES, page + 1) + '">Next &raquo;</button>';
    pagerEl.innerHTML = p;
    reopenBtn.hidden = closed.size === 0;
    reopenBtn.textContent = 'Reopen closed (' + closed.size + ')';
  }
  pagerEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]'); if (!b) return;
    page = +b.dataset.p; render();
    history.replaceState(null, '', '?page=' + page); window.scrollTo({ top: 0 });
  });
  reopenBtn.onclick = function () { closed.clear(); render(); };

  rowsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var card = b.closest('.card'), id = card.dataset.id, act = b.dataset.act;
    if (act === 'close') { closed.add(+id); render(); }
    if (act === 'min') {
      var on = !card.classList.contains('min');
      rowsEl.querySelectorAll('.card[data-id="' + id + '"]').forEach(function (c) { c.classList.toggle('min', on); });
    }
    if (act === 'max') {
      if (document.fullscreenElement) document.exitFullscreen();
      else { card.classList.remove('min'); if (card.requestFullscreen) card.requestFullscreen(); }
    }
  });
  // Enlarged (full screen) card: replace the gif with light.mp4 / dark.mp4 by theme
  function themeName() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function setMedia(card, on) {
    var body = card.querySelector('.body'); if (!body) return;
    var v = body.querySelector('video');
    if (!on) {
      if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
      body.classList.remove('has-video'); card.classList.remove('vid');
      return;
    }
    if (!v) {
      v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.controls = false;
      v.setAttribute('muted', ''); v.setAttribute('autoplay', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-label', 'Preview video');
      v.addEventListener('error', function () { body.classList.remove('has-video'); card.classList.remove('vid'); v.remove(); }); // missing file: keep the gif
      v.addEventListener('loadeddata', function () { var q = v.play(); if (q && q.catch) q.catch(function () {}); });
      body.appendChild(v);
    }
    v.src = themeName() + '.mp4';
    body.classList.add('has-video'); card.classList.add('vid');
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  document.addEventListener('themechange', function () {
    var full = document.fullscreenElement;
    if (full && full.classList && full.classList.contains('card')) setMedia(full, true);
  });
  function checkCols() { 
    if (document.fullscreenElement) return;
    var c = cols(); if (c !== lastCols) { lastCols = c; render(); }
  }
  addEventListener('resize', checkCols);
  document.addEventListener('fullscreenchange', function () {
    rowsEl.querySelectorAll('.card').forEach(function (c) { setMedia(c, c === document.fullscreenElement); });
    rowsEl.querySelectorAll('[data-act="max"]').forEach(function (b) {
      var full = b.closest('.card') === document.fullscreenElement;
      b.innerHTML = full ? '&#10064;' : '&#9633;';
      b.title = full ? 'Restore' : 'Full screen / restore';
    });
    checkCols();
  });

  render();

  if (!window.THREE) return;
  var W = innerWidth, H = innerHeight;
  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(devicePixelRatio);
  renderer.setSize(W, H);
  document.getElementById('webgl').appendChild(renderer.domElement);
  var scene = new THREE.Scene();
  var cam = new THREE.OrthographicCamera(0, W, H, 0, -600, 600);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  var stage = new THREE.Group(); scene.add(stage);
  var mat = new THREE.MeshStandardMaterial({ color: 0xf2e8cf, roughness: .5 });
  [[-10, .6], [0, 0], [10, -.6]].forEach(function (p) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(10, 26, 2), mat);
    m.position.x = p[0]; m.rotation.y = p[1]; stage.add(m);
  });
  var halo = new THREE.Mesh(new THREE.CircleGeometry(30, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.position.z = -20; stage.add(halo);
  var spot = new THREE.SpotLight(0xfff1c4, 2.2, 0, Math.PI / 5, .4);
  spot.position.set(0, 0, 400); spot.target = stage; scene.add(spot, spot.target);
  stage.visible = spot.visible = false;

  var mx = -1, my = -1;
  addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
  addEventListener('resize', function () {
    W = innerWidth; H = innerHeight; renderer.setSize(W, H);
    cam.right = W; cam.top = H; cam.updateProjectionMatrix();
  });
  var lastCard = null;
  (function loop(t) {
    var el = mx >= 0 ? document.elementFromPoint(mx, my) : null;
    var card = el && el.closest ? el.closest('.card') : null;
    if (card !== lastCard) { if (lastCard) lastCard.classList.remove('lit'); if (card) card.classList.add('lit'); lastCard = card; }
    var icon = card && !document.fullscreenElement ? card.querySelector('.icon') : null;
    if (icon) {
      var r = icon.getBoundingClientRect(), x = r.left + r.width / 2, y = H - (r.top + r.height / 2);
      stage.position.set(x, y, 0);
      spot.position.set(x + Math.sin(t * .002) * 40, y + 40, 400);
      stage.rotation.y = Math.sin(t * .002) * .7; stage.scale.setScalar(.9);
      stage.visible = spot.visible = true;
      renderer.render(scene, cam);
    } else if (stage.visible) {
      stage.visible = spot.visible = false; renderer.clear();
    }
    requestAnimationFrame(loop);
  })(performance.now());
})();
