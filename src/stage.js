(function () {
  var v = document.getElementById('stageVideo'); if (!v) return;
  function load() {
    v.hidden = false; v.muted = true;
    v.src = (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark') + '.mp4';
    var p = v.play && v.play(); if (p && p.catch) p.catch(function () {});
  }
  v.addEventListener('error', function () { v.hidden = true; }); 
  document.addEventListener('themechange', load);
  load();
})();
