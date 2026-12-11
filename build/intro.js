(function () {
  var panels = [].slice.call(document.querySelectorAll('.panel'));
  var dots = [].slice.call(document.querySelectorAll('.dots a'));
  var hdr = document.querySelector('.top'), root = document.documentElement;

  function setHeader() { root.style.setProperty('--hh', hdr.offsetHeight + 'px'); }
  setHeader(); addEventListener('resize', setHeader);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var i = panels.indexOf(e.target);
      e.target.classList.toggle('in', e.isIntersecting);
      if (e.isIntersecting) dots.forEach(function (d, k) { if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    });
  }, { threshold: 0.55 });
  panels.forEach(function (p) { io.observe(p); });

  function progress() {
    var max = root.scrollHeight - innerHeight;
    root.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(3) : 0);
  }
  addEventListener('scroll', progress, { passive: true }); progress();

  var v = document.getElementById('introVideo');
  v.addEventListener('error', function () { v.remove(); });
  var pr = v.play && v.play(); if (pr && pr.catch) pr.catch(function () {});
})();
