// Client-side Inspect / DevTools Deterrent
// Note: Client-side checks deter casual inspection only; never rely on them to hide secrets.
(() => {
  'use strict';

  function notify(msg) {
    window.dispatchEvent(new CustomEvent('app:toast', { detail: msg }));
  }

  // Block right-click context menu
  document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    notify('Inspect & context menu disabled');
  });

  // Block common DevTools & View-Source keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    const key = (event.key || '').toUpperCase();
    const ctrlOrMeta = event.ctrlKey || event.metaKey;

    const isF12 = event.key === 'F12';
    const isDevToolsShortcut = ctrlOrMeta && event.shiftKey && ['I', 'J', 'C'].includes(key);
    const isMacDevTools = event.metaKey && event.altKey && ['I', 'J', 'C', 'U'].includes(key);
    const isViewSource = ctrlOrMeta && key === 'U';

    if (isF12 || isDevToolsShortcut || isMacDevTools || isViewSource) {
      event.preventDefault();
      event.stopPropagation();
      notify('Inspect shortcuts are disabled');
    }
  }, true);
})();
