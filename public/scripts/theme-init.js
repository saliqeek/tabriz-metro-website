/* Early theme init: runs before first paint to avoid a flash. External file (no inline script). */
(function () {
  try {
    var stored = localStorage.getItem('tm-theme');
    var theme = stored === 'dark' || stored === 'light' ? stored : null;
    if (!theme) {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
