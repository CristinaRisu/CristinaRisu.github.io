// Tema claro/oscuro, aparición suave al hacer scroll y filtros de publicaciones.
(function () {
  var root = document.documentElement;

  var btn = document.querySelector('.theme');
  if (btn) btn.addEventListener('click', function () {
    var dark = root.classList.toggle('dark');
    try { localStorage.setItem('cv-theme', dark ? 'dark' : 'light'); } catch (e) {}
  });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var filters = document.querySelectorAll('.filters button');
  if (filters.length) {
    var cards = document.querySelectorAll('.pubs .card');
    var seps = document.querySelectorAll('.pubs .year-sep');
    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filter;
        filters.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        cards.forEach(function (c) {
          var ok = f === 'all' || (f === 'first' ? c.dataset.first === '1' : c.dataset.topic === f);
          c.hidden = !ok;
          if (ok) c.classList.add('in');
        });
        seps.forEach(function (s) {
          s.hidden = !document.querySelector('.pubs .card[data-year="' + s.dataset.year + '"]:not([hidden])');
        });
      });
    });
  }
})();
