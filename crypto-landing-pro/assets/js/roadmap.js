/* ==========================================================================
   roadmap.js — phase filter chips + collapsible milestone detail
   Expected markup (see roadmap.html):
     .timeline > .timeline-item[data-phase="2026-q1"][data-status="done"]
   ========================================================================== */
(function () {
  'use strict';

  function initPhaseFilter() {
    var chips = document.querySelectorAll('[data-roadmap-filter]');
    var items = document.querySelectorAll('.timeline-item');
    if (!chips.length) return;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var status = chip.getAttribute('data-roadmap-filter');

        items.forEach(function (item) {
          var match = status === 'all' || item.getAttribute('data-status') === status;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  }

  function initMilestoneToggle() {
    document.querySelectorAll('.timeline-item').forEach(function (item) {
      var header = item.querySelector('.timeline-toggle');
      var details = item.querySelector('.milestones');
      if (!header || !details) return;
      header.addEventListener('click', function () {
        var isOpen = details.style.display !== 'none';
        details.style.display = isOpen ? 'none' : 'grid';
        header.classList.toggle('is-open', !isOpen);
      });
    });
  }

  /* Animate the connecting line drawing in as the timeline scrolls into view */
  function initLineProgress() {
    var timeline = document.querySelector('.timeline');
    if (!timeline || !('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            timeline.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(timeline);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPhaseFilter();
    initMilestoneToggle();
    initLineProgress();
  });
})();
