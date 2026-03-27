/* ========================================
   Theme Toggle
   Handles light/dark mode switching.
   Checks localStorage first, then system preference.
   ======================================== */

(function () {
  var STORAGE_KEY = 'theme-preference';

  /* Determine the initial theme */
  function getThemePreference() {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;

    /* Fall back to OS-level preference */
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  /* Apply theme to the document and update the toggle button.
     When persist is true the choice is saved to localStorage;
     when false the theme is applied without storing it so the
     OS-preference change listener can still take effect. */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    /* Update button icon */
    var btn = document.querySelector('.nav__theme-toggle');
    if (btn) {
      /* Show sun in dark mode (to switch to light), moon in light mode */
      btn.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  }

  /* Apply theme AND persist the user's explicit choice */
  function setTheme(theme) {
    localStorage.setItem(STORAGE_KEY, theme);
    applyTheme(theme);
  }

  /* Apply on page load (before paint when possible).
     Uses applyTheme so we don't write to localStorage when
     the value came from the OS preference. */
  applyTheme(getThemePreference());

  /* Wire up the toggle button */
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.nav__theme-toggle');
    if (!btn) return;

    /* Re-apply so button text is correct after DOM is ready */
    applyTheme(getThemePreference());

    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  });

  /* Listen for OS preference changes */
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', function (e) {
      /* Only follow OS if user hasn't manually toggled */
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
})();
