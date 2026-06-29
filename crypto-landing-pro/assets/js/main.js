/* ==========================================================================
   main.js — global site behaviour shared by every page
   Sections: theme toggle · mobile nav · scroll reveal · navbar scroll state
             · back-to-top · active nav link · newsletter forms
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ----------------------------------------------------------------------
     1. Theme toggle (dark / light) — persisted in localStorage
     ---------------------------------------------------------------------- */
  function initThemeToggle() {
    var STORAGE_KEY = 'nova-theme';
    var saved = localStorage.getItem(STORAGE_KEY);

    if (saved === 'light') {
      root.setAttribute('data-theme', 'light');
    }

    var toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isLight = root.getAttribute('data-theme') === 'light';
        if (isLight) {
          root.removeAttribute('data-theme');
          localStorage.setItem(STORAGE_KEY, 'dark');
        } else {
          root.setAttribute('data-theme', 'light');
          localStorage.setItem(STORAGE_KEY, 'light');
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     2. Optional accent-color theme (themes.css) — persisted as well
     ---------------------------------------------------------------------- */
  function initColorTheme() {
    var STORAGE_KEY = 'nova-color-theme';
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) root.setAttribute('data-color-theme', saved);

    document.querySelectorAll('[data-color-theme-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-color-theme-pick');
        if (value === 'default') {
          root.removeAttribute('data-color-theme');
          localStorage.removeItem(STORAGE_KEY);
        } else {
          root.setAttribute('data-color-theme', value);
          localStorage.setItem(STORAGE_KEY, value);
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     3. Mobile navigation drawer
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     4. Navbar background state on scroll
     ---------------------------------------------------------------------- */
  function initNavbarScrollState() {
    var nav = document.querySelector('.navbar');
    if (!nav) return;
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------------------
     5. Scroll reveal — elements with [data-reveal]
     ---------------------------------------------------------------------- */
  function initScrollReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach(function (el, i) {
      el.style.setProperty('--i', i % 8);
      observer.observe(el);
    });
  }

  /* ----------------------------------------------------------------------
     6. Back-to-top button
     ---------------------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;
    window.addEventListener(
      'scroll',
      function () {
        btn.classList.toggle('show', window.scrollY > 480);
      },
      { passive: true }
    );
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------------------
     7. Highlight active nav link based on current path
     ---------------------------------------------------------------------- */
  function initActiveNav() {
    var current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('/').pop();
      if (href === current) a.classList.add('active');
    });
  }

  /* ----------------------------------------------------------------------
     8. Newsletter forms — front-end only stub (wire up to your provider)
     ---------------------------------------------------------------------- */
  function initNewsletterForms() {
    document.querySelectorAll('[data-newsletter-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        var note = form.querySelector('[data-newsletter-note]');
        if (!input || !input.value) return;
        if (note) {
          note.textContent = 'Thanks — check your inbox to confirm.';
          note.style.color = 'var(--c-secondary)';
        }
        input.value = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     9. Smooth-scroll for in-page anchors
     ---------------------------------------------------------------------- */
  function initAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var targetId = a.getAttribute('href');
      if (targetId.length < 2) return;
      var target = document.querySelector(targetId);
      if (!target) return;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ----------------------------------------------------------------------
     10. Copy-to-clipboard helper (used by tokenomics / whitepaper pages)
     ---------------------------------------------------------------------- */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        navigator.clipboard && navigator.clipboard.writeText(text).then(function () {
          var original = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = original; }, 1600);
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initColorTheme();
    initMobileNav();
    initNavbarScrollState();
    initScrollReveal();
    initBackToTop();
    initActiveNav();
    initNewsletterForms();
    initAnchorScroll();
    initCopyButtons();
  });
})();
