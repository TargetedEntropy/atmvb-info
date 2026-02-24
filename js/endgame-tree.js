/* ============================================
   ATMVB Infographic — Endgame Component Toggles
   ============================================ */
(function () {
  'use strict';

  // Toggle component card bodies
  document.querySelectorAll('.component-card-header').forEach(function (header) {
    header.addEventListener('click', function () {
      var body = header.nextElementSibling;
      var arrow = header.querySelector('.toggle-arrow');
      if (body) {
        body.classList.toggle('open');
        if (arrow) arrow.classList.toggle('open');
      }
    });
  });

  // Expand All / Collapse All buttons
  var expandBtn = document.getElementById('expand-all');
  var collapseBtn = document.getElementById('collapse-all');

  if (expandBtn) {
    expandBtn.addEventListener('click', function () {
      document.querySelectorAll('.component-body').forEach(function (b) { b.classList.add('open'); });
      document.querySelectorAll('.toggle-arrow').forEach(function (a) { a.classList.add('open'); });
    });
  }
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      document.querySelectorAll('.component-body').forEach(function (b) { b.classList.remove('open'); });
      document.querySelectorAll('.toggle-arrow').forEach(function (a) { a.classList.remove('open'); });
    });
  }
})();
