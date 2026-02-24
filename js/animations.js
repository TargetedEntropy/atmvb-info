/* ============================================
   ATMVB Infographic — Scroll Animations & Counters
   ============================================ */
(function () {
  'use strict';

  // ── Scroll-triggered fade-in ──
  var observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    // Observe sections, cards, callouts, tables
    document.querySelectorAll('.section, .card, .callout, .flow-node, .stage-block, .component-card, .tip-card').forEach(function (el) {
      el.classList.add('animate-target');
      observer.observe(el);
    });
  }

  // ── Counter animation ──
  document.querySelectorAll('.stat-number[data-target]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(el);
  });

  function animateCounter(el, target) {
    var duration = 1500;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      var eased = 1 - (1 - progress) * (1 - progress);
      var current = Math.round(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  // ── CSS for fade-in animation ──
  var style = document.createElement('style');
  style.textContent =
    '.animate-target { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }' +
    '.animate-target.animate-in { opacity: 1; transform: translateY(0); }';
  document.head.appendChild(style);

})();
