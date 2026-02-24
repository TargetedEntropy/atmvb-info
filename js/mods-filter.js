/* ============================================
   ATMVB Infographic — Mod Catalog Filter/Search
   ============================================ */
(function () {
  'use strict';

  var grid = document.getElementById('mod-grid');
  var searchInput = document.getElementById('mod-search');
  var filterBar = document.getElementById('filter-bar');
  var countLabel = document.getElementById('result-count');
  if (!grid || !window.MODS_DATA) return;

  var mods = window.MODS_DATA;
  var activeCategory = 'All';

  // Category CSS class helper
  function catClass(category) {
    return 'badge-' + category.toLowerCase().replace(/\s+/g, '-');
  }

  // Build category pills
  var categories = ['All'];
  var catCounts = {};
  mods.forEach(function (m) {
    if (categories.indexOf(m.category) === -1) categories.push(m.category);
    catCounts[m.category] = (catCounts[m.category] || 0) + 1;
  });

  categories.forEach(function (cat) {
    var btn = document.createElement('button');
    btn.className = 'filter-pill' + (cat === 'All' ? ' active' : '');
    btn.textContent = cat === 'All' ? 'All (' + mods.length + ')' : cat + ' (' + (catCounts[cat] || 0) + ')';
    btn.setAttribute('data-cat', cat);
    btn.addEventListener('click', function () {
      activeCategory = cat;
      filterBar.querySelectorAll('.filter-pill').forEach(function (p) { p.classList.remove('active'); });
      btn.classList.add('active');
      render();
    });
    filterBar.appendChild(btn);
  });

  // Render cards
  function render() {
    var query = (searchInput.value || '').toLowerCase().trim();
    var filtered = mods.filter(function (m) {
      var matchCat = activeCategory === 'All' || m.category === activeCategory;
      var matchSearch = !query ||
        m.name.toLowerCase().indexOf(query) !== -1 ||
        m.description.toLowerCase().indexOf(query) !== -1 ||
        m.category.toLowerCase().indexOf(query) !== -1;
      return matchCat && matchSearch;
    });

    // Sort alphabetically
    filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });

    countLabel.textContent = 'Showing ' + filtered.length + ' of ' + mods.length + ' mods';

    grid.innerHTML = '';
    filtered.forEach(function (m) {
      var card = document.createElement('div');
      card.className = 'mod-card';
      card.innerHTML =
        '<div class="mod-card-header">' +
          '<span class="mod-name">' + escapeHtml(m.name) + '</span>' +
          '<span class="mod-version">' + escapeHtml(m.version) + '</span>' +
        '</div>' +
        '<span class="badge ' + catClass(m.category) + '">' + escapeHtml(m.category) + '</span>' +
        '<p class="mod-desc">' + escapeHtml(m.description) + '</p>';
      grid.appendChild(card);
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="text-center text-muted" style="grid-column:1/-1;padding:3rem;">No mods match your search.</div>';
    }
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // Event listeners
  searchInput.addEventListener('input', render);

  // Initial render
  render();
})();
