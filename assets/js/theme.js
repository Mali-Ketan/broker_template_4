/* theme.js: applies the saved colour theme and mode before the page paints, and builds the demo switcher.
   Loaded in the head (not deferred) so there is no colour flash. */
(function () {
  // Set to false for a live broker website: the switcher button disappears
  const SHOW_THEME_SWITCHER = true;

  const THEMES = [
    ['template', 'Template (default)'],
    ['navy', 'Navy and Gold'],
    ['teal', 'Care Teal'],
    ['indigo', 'Royal Indigo'],
    ['crimson', 'Heritage Crimson'],
    ['graphite', 'Graphite and Sky']
  ];
  const root = document.documentElement;
  const defaults = { theme: root.getAttribute('data-theme') || 'template', mode: root.getAttribute('data-mode') || 'light' };

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }

  // Apply saved choice (or the visitor's dark preference when nothing is saved)
  const savedTheme = read('ibw-theme');
  const savedMode = read('ibw-mode');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  if (savedMode) root.setAttribute('data-mode', savedMode);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) root.setAttribute('data-mode', 'dark');
  root.classList.add('js');

  if (!SHOW_THEME_SWITCHER) return;

  // Build the switcher panel once the page has loaded
  document.addEventListener('DOMContentLoaded', function () {
    const wrap = document.createElement('div');
    wrap.className = 'theme-switcher';
    wrap.innerHTML =
      '<button type="button" class="theme-btn" aria-expanded="false" aria-controls="themePanel" aria-label="Change colour theme"><i class="bi bi-palette" aria-hidden="true"></i></button>' +
      '<div class="theme-panel" id="themePanel" hidden>' +
      '<p class="theme-panel-title">Colour theme</p>' +
      '<div class="theme-swatches">' + THEMES.map(function (t) {
        return '<button type="button" class="swatch" data-set-theme="' + t[0] + '" aria-pressed="false"><span class="swatch-dot" data-theme="' + t[0] + '"></span><span>' + t[1] + '</span></button>';
      }).join('') + '</div>' +
      '<div class="theme-mode"><span>Dark mode</span><button type="button" class="mode-toggle" role="switch" aria-checked="false" aria-label="Dark mode"><span></span></button></div>' +
      '<button type="button" class="theme-reset">Reset to default</button>' +
      '</div>';
    document.body.appendChild(wrap);

    const btn = wrap.querySelector('.theme-btn');
    const panel = wrap.querySelector('.theme-panel');
    const toggle = wrap.querySelector('.mode-toggle');

    function sync() {
      const theme = root.getAttribute('data-theme');
      wrap.querySelectorAll('[data-set-theme]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setTheme === theme)); });
      toggle.setAttribute('aria-checked', String(root.getAttribute('data-mode') === 'dark'));
    }
    function open(state) {
      panel.hidden = !state;
      btn.setAttribute('aria-expanded', String(state));
    }

    btn.addEventListener('click', function () { open(panel.hidden); });
    wrap.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.addEventListener('click', function () {
        root.setAttribute('data-theme', b.dataset.setTheme);
        write('ibw-theme', b.dataset.setTheme);
        sync();
      });
    });
    toggle.addEventListener('click', function () {
      const mode = root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-mode', mode);
      write('ibw-mode', mode);
      sync();
    });
    wrap.querySelector('.theme-reset').addEventListener('click', function () {
      root.setAttribute('data-theme', defaults.theme);
      root.setAttribute('data-mode', defaults.mode);
      write('ibw-theme', null);
      write('ibw-mode', null);
      sync();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) open(false); });
    sync();
  });
})();
