(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // 509 dots: one per collected honeypot event
  var wrap = document.getElementById('dots');
  var dots = [];
  if (wrap) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 509; i++) {
      var d = document.createElement('i');
      frag.appendChild(d);
      dots.push(d);
    }
    wrap.appendChild(frag);
  }

  function fillDots() {
    if (reduce) { dots.forEach(function (d) { d.classList.add('on'); }); return; }
    var n = 0;
    (function step() {
      var end = Math.min(n + 9, dots.length);
      for (; n < end; n++) dots[n].classList.add('on');
      if (n < dots.length) requestAnimationFrame(step);
    })();
  }

  // Scroll reveal + dots trigger
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  if (wrap) {
    if ('IntersectionObserver' in window) {
      var dio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { fillDots(); dio.disconnect(); }
      }, { threshold: 0.3 });
      dio.observe(wrap);
    } else { fillDots(); }
  }

  // Active nav link
  var links = {};
  document.querySelectorAll('#menu a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var secs = Object.keys(links).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('on'); });
          var l = links[e.target.id]; if (l) l.classList.add('on');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { nio.observe(s); });
  }
})();
