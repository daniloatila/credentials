(() => {
  const root = document.documentElement;
  root.dataset.hydrating = '';
  let theme;
  let language;
  try {
    theme = localStorage.getItem('pch-theme');
    language = localStorage.getItem('pch-language');
  } catch {
    // Keep browser preferences usable when storage is disabled.
  }
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = theme === 'light' || theme === 'dark' ? theme : dark ? 'dark' : 'light';
  if (language === 'pt' || language === 'en') root.lang = language === 'pt' ? 'pt-BR' : 'en';

  const revealShell = () => delete root.dataset.hydrating;
  const showStartupError = () => {
    revealShell();
    if (root.dataset.portalStarted) return;
    const panel = document.getElementById('startup-panel');
    if (!panel) {
      document.addEventListener('DOMContentLoaded', showStartupError, { once: true });
      return;
    }
    document.getElementById('loading-panel').hidden = true;
    panel.hidden = false;
    for (const variant of panel.querySelectorAll('[data-startup-language]')) {
      variant.hidden = variant.dataset.startupLanguage !== (root.lang === 'en' ? 'en' : 'pt');
      variant.querySelector('[data-file-hint]').hidden = location.protocol !== 'file:';
    }
  };
  window.addEventListener('error', (event) => {
    if (event.target?.id === 'portal-module') showStartupError();
  }, true);

  // Fast loads paint once. A slow application still exposes its loading announcement.
  window.setTimeout(() => {
    revealShell();
    if (!root.dataset.portalStarted && document.getElementById('startup-panel')?.hidden) {
      document.getElementById('loading-panel').hidden = false;
    }
  }, 220);
  window.setTimeout(showStartupError, 8000);
})();
