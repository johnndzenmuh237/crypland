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

/**
 * mobile-nav-fix.js
 * Drop this script at the bottom of <body>, after your existing scripts.
 * It rebuilds the mobile drawer with a working Resources accordion,
 * a backdrop, and a close button — no changes to your HTML needed.
 */

(function () {
  "use strict";

  /* ── 1. Grab elements ──────────────────────────────────────── */
  const navToggle   = document.querySelector(".nav-toggle");
  const drawer      = document.querySelector(".mobile-drawer");

  if (!navToggle || !drawer) return; // nothing to fix

  /* ── 2. Inject a backdrop div (once) ──────────────────────── */
  let backdrop = document.querySelector(".mobile-drawer-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "mobile-drawer-backdrop";
    document.body.appendChild(backdrop);
  }

  /* ── 3. Inject a close button inside the drawer (once) ────── */
  if (!drawer.querySelector(".mobile-drawer-close")) {
    const closeBtn = document.createElement("button");
    closeBtn.className  = "mobile-drawer-close";
    closeBtn.setAttribute("aria-label", "Close menu");
    closeBtn.innerHTML  =
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
         <path d="M18 6 6 18M6 6l12 12"/>
       </svg>`;
    drawer.prepend(closeBtn);
    closeBtn.addEventListener("click", closeDrawer);
  }

  /* ── 4. Rebuild the Resources section as an accordion ──────── */
  //
  // The original HTML lists Resources sub-links as flat <a> tags.
  // We replace them with a toggle button + collapsible sub-list.
  //
  const subLinkDefs = [
    { href: "whitepaper.html",                 label: "Whitepaper"    },
    { href: "team.html",                        label: "Team"          },
    { href: "faq.html",                         label: "FAQ"           },
    { href: "blog.html",                        label: "Blog"          },
    { href: "documentation/installation.html",  label: "Documentation" },
  ];

  // Remove any leftover flat sub-links that may already be in the drawer
  // (they were added in the original HTML for the Resources section)
  const existingSubHrefs = subLinkDefs.map(d => d.href);
  drawer.querySelectorAll("a").forEach(a => {
    if (existingSubHrefs.some(h => a.getAttribute("href") === h)) {
      a.remove();
    }
  });

  // Find the Contact link — we'll insert the accordion before it
  const contactLink = [...drawer.querySelectorAll("a")].find(
    a => a.getAttribute("href") === "contact.html" &&
         a.textContent.trim() === "Contact"
  );

  if (contactLink && !drawer.querySelector(".mobile-parent-btn")) {
    // Build the accordion toggle
    const parentBtn = document.createElement("button");
    parentBtn.className = "mobile-parent-btn";
    parentBtn.setAttribute("aria-expanded", "false");
    parentBtn.innerHTML =
      `Resources
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
         <path d="M6 9l6 6 6-6"/>
       </svg>`;

    // Build the collapsible sub-list
    const subList = document.createElement("div");
    subList.className = "mobile-sub-links";
    subLinkDefs.forEach(({ href, label }) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      subList.appendChild(a);
    });

    // Toggle logic
    parentBtn.addEventListener("click", () => {
      const open = subList.classList.toggle("is-open");
      parentBtn.classList.toggle("is-open", open);
      parentBtn.setAttribute("aria-expanded", String(open));
    });

    // Insert before the Contact link
    drawer.insertBefore(parentBtn, contactLink);
    drawer.insertBefore(subList, contactLink);
  }

  /* ── 5. Open / close helpers ───────────────────────────────── */
  function openDrawer() {
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden"; // prevent page scroll
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  /* ── 6. Wire up toggle button & backdrop ──────────────────── */
  navToggle.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    isOpen ? closeDrawer() : openDrawer();
  });

  backdrop.addEventListener("click", closeDrawer);

  // Close on Escape key
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // Close when a final destination link (not the Resources toggle) is tapped
  drawer.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", closeDrawer);
  });
  // Also close on future sub-links added dynamically
  drawer.addEventListener("click", e => {
    if (e.target.tagName === "A") closeDrawer();
  });

})();
