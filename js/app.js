// Core UI interactions: theme toggle, mobile navigation drawer, credential tabs, and clipboard toast
(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);
  const root = document.documentElement;

  // Theme Toggle
  const themeBtn = $('#theme');
  if (themeBtn) {
    try {
      const savedTheme = localStorage.getItem('rb-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        root.dataset.theme = savedTheme;
        themeBtn.textContent = 'mode: ' + savedTheme;
      }
    } catch (_) {
      // Ignore storage restrictions
    }

    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      themeBtn.textContent = 'mode: ' + next;
      try {
        localStorage.setItem('rb-theme', next);
      } catch (_) {
        // Ignore storage restrictions
      }
    });
  }

  // Mobile Drawer
  const menuBtn = $('#menu-toggle');
  const drawer = $('#mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'close' : 'menu';
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'menu';
      });
    });
  }

  // Credentials Tabs
  const tabButtons = $$('.tab-btn');
  const tabPanels = $$('.tab-panel');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((panel) => panel.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = $('#tab-' + btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // Toast helper exposed via a custom event so other modules can trigger notifications cleanly
  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 2000);
  }

  window.addEventListener('app:toast', (event) => {
    if (event.detail && typeof event.detail === 'string') {
      showToast(event.detail);
    }
  });

  // Copy Email
  const copyBtn = $('#copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('richardbelen99@gmail.com');
        showToast('Email copied to clipboard');
      } catch (_) {
        showToast('Unable to copy automatically');
      }
    });
  }
})();
