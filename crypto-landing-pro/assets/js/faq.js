/* ==========================================================================
   faq.js — accordion toggle, category filter, live search
   Expected markup (see faq.html):
     .accordion-item[data-category="general"]
       .accordion-trigger
       .accordion-panel > .accordion-panel-inner
   ========================================================================== */
(function () {
  'use strict';

  function closeItem(item) {
    var panel = item.querySelector('.accordion-panel');
    item.classList.remove('open');
    panel.style.maxHeight = null;
    item.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
  }

  function openItem(item) {
    var panel = item.querySelector('.accordion-panel');
    item.classList.add('open');
    panel.style.maxHeight = panel.scrollHeight + 'px';
    item.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'true');
  }

  function initAccordion() {
    var items = document.querySelectorAll('.accordion-item');
    items.forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        // Close siblings within the same accordion for a clean single-open UX
        var parent = item.closest('.accordion');
        if (parent) {
          parent.querySelectorAll('.accordion-item.open').forEach(function (openEl) {
            if (openEl !== item) closeItem(openEl);
          });
        }
        isOpen ? closeItem(item) : openItem(item);
      });
    });
  }

  function initCategoryFilter() {
    var chips = document.querySelectorAll('[data-faq-category]');
    var items = document.querySelectorAll('.accordion-item');
    if (!chips.length) return;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var cat = chip.getAttribute('data-faq-category');

        items.forEach(function (item) {
          var match = cat === 'all' || item.getAttribute('data-category') === cat;
          item.classList.toggle('hidden', !match);
          if (!match && item.classList.contains('open')) closeItem(item);
        });
      });
    });
  }

  function initSearch() {
    var input = document.querySelector('[data-faq-search]');
    var emptyState = document.querySelector('[data-faq-empty]');
    if (!input) return;

    input.addEventListener('input', function () {
      var query = input.value.trim().toLowerCase();
      var items = document.querySelectorAll('.accordion-item');
      var visibleCount = 0;

      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        var match = text.indexOf(query) !== -1;
        item.classList.toggle('hidden', !match);
        if (match) visibleCount++;
        if (!match && item.classList.contains('open')) closeItem(item);
      });

      if (emptyState) emptyState.style.display = visibleCount === 0 ? 'block' : 'none';

      // reset category chips to "all" while searching
      if (query) {
        document.querySelectorAll('[data-faq-category]').forEach(function (c) {
          c.classList.toggle('active', c.getAttribute('data-faq-category') === 'all');
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAccordion();
    initCategoryFilter();
    initSearch();
  });
})();
