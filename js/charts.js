/* ============================================
   ATMVB Infographic — CSS Bar Chart Renderer
   ============================================ */
(function () {
  'use strict';

  /**
   * Render a horizontal bar chart into a container element.
   * @param {string} containerId - ID of the container element
   * @param {Array} data - Array of {label, value, displayValue?, cssClass?}
   * @param {Object} [options] - {maxValue?, suffix?, barClass?}
   */
  window.renderBarChart = function (containerId, data, options) {
    var container = document.getElementById(containerId);
    if (!container) return;

    options = options || {};
    var maxValue = options.maxValue || Math.max.apply(null, data.map(function (d) { return d.value; }));
    var suffix = options.suffix || '';

    container.innerHTML = '';
    container.className = 'bar-chart';

    data.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'bar-row';

      var label = document.createElement('div');
      label.className = 'bar-label';
      label.textContent = item.label;

      var track = document.createElement('div');
      track.className = 'bar-track';

      var fill = document.createElement('div');
      fill.className = 'bar-fill' + (item.cssClass ? ' ' + item.cssClass : '');
      var pct = Math.max(0.5, (item.value / maxValue) * 100);
      fill.style.width = '0%';

      var value = document.createElement('div');
      value.className = 'bar-value';
      value.textContent = (item.displayValue || formatNumber(item.value)) + suffix;

      track.appendChild(fill);
      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(value);
      container.appendChild(row);

      // Animate on next frame
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          fill.style.width = pct + '%';
        });
      });
    });
  };

  function formatNumber(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K';
    return n.toLocaleString();
  }

  window.formatNumber = formatNumber;
})();
