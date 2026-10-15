(function () {
  'use strict';

  var root = document.documentElement;
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  var storageKey = 'yoonsu-color-theme';
  var preference = null;
  var themeButton;

  try {
    var saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch (_) { /* The toggle still works when storage is unavailable. */ }

  function applyTheme() {
    var theme = root.dataset.autoDark === 'true'
      ? (preference || (systemTheme.matches ? 'dark' : 'light')) : 'light';
    root.dataset.theme = theme;
    var favicon = document.getElementById('site-favicon');
    if (favicon) favicon.href = favicon.dataset[theme];
    if (themeButton) {
      var label = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode';
      themeButton.setAttribute('aria-label', label);
      themeButton.title = label;
    }
  }

  // Run before styles load to avoid a flash of the wrong theme.
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', function (event) {
    if (event.key !== storageKey && event.key !== null) return;
    preference = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
    applyTheme();
  });

  document.addEventListener('DOMContentLoaded', function () {
    themeButton = document.querySelector('.theme-toggle');
    if (themeButton) {
      themeButton.hidden = false;
      applyTheme();
      themeButton.addEventListener('click', function () {
        preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(storageKey, preference); } catch (_) {}
        applyTheme();
      });
    }

    var nav = document.querySelector('.site-nav');
    var menuButton = document.querySelector('.menu-toggle');
    var menu = document.getElementById('site-menu');
    var mobile = window.matchMedia('(max-width: 600px)');
    if (!nav || !menuButton || !menu) return;
    nav.classList.add('is-enhanced');

    function setMenu(open) {
      menuButton.hidden = !mobile.matches;
      menu.hidden = mobile.matches && !open;
      menuButton.setAttribute('aria-expanded', String(mobile.matches && open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });
    var brand = nav.querySelector('.site-brand');
    if (brand) brand.addEventListener('click', function () { setMenu(false); });
    menu.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (!link) return;
      setMenu(false);
      if (link.hash) {
        var target = document.getElementById(link.hash.slice(1));
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target)) setMenu(false);
    });
    mobile.addEventListener('change', function () { setMenu(false); });
    setMenu(false);

    // Use heading positions, not intersecting section heights: the last section is long.
    var sectionLinks = Array.from(menu.querySelectorAll('a[href^="#"]'));
    var sections = sectionLinks.map(function (link) {
      return document.getElementById(link.hash.slice(1));
    });
    var updatePending = false;
    function updateCurrentSection() {
      updatePending = false;
      var active = 0;
      var threshold = nav.offsetHeight + 40;
      sections.forEach(function (section, index) {
        if (section && section.getBoundingClientRect().top <= threshold) active = index;
      });
      sectionLinks.forEach(function (link, index) {
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    function scheduleSectionUpdate() {
      if (updatePending) return;
      updatePending = true;
      window.requestAnimationFrame(updateCurrentSection);
    }
    window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
    window.addEventListener('resize', scheduleSectionUpdate);
    window.addEventListener('hashchange', scheduleSectionUpdate);
    window.addEventListener('load', scheduleSectionUpdate);
    if (document.fonts) document.fonts.ready.then(scheduleSectionUpdate);
    updateCurrentSection();
  });
})();
