/* Scroll reveal: gentle fade-up on scroll (design-system ch.10).
   No-JS / reduced-motion / no IntersectionObserver => content stays visible. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = 'header, section, .card, .tool-grid > a, .tools > a, .steps > *, .faq details, .final-cta';
  function init() {
    var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
    els = els.filter(function (el) { return !el.classList.contains('sticky-cta'); });
    if (!els.length) return;
    document.documentElement.classList.add('js-reveal');
    // stagger siblings within the same parent
    var counts = new Map();
    els.forEach(function (el) {
      el.setAttribute('data-reveal', '');
      var p = el.parentElement;
      var i = counts.get(p) || 0;
      counts.set(p, i + 1);
      if (i > 0) el.style.transitionDelay = Math.min(i, 4) * 120 + 'ms';
    });
    function show(el) { el.classList.add('is-visible'); }
    if (!('IntersectionObserver' in window)) { els.forEach(show); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
    // safety: never leave content hidden
    setTimeout(function () { els.forEach(show); }, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
