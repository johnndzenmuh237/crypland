/* ==========================================================================
   charts.js — dependency-free canvas donut chart
   Usage:
     <canvas data-donut-chart
             data-labels='["Public Sale","Team","Ecosystem","Treasury","Liquidity"]'
             data-values='[30,15,25,20,10]'
             data-colors='["#6C5CE7","#00E5C7","#FFB84D","#FF5C7A","#2E6BFF"]'
             width="360" height="360"></canvas>
   Optionally pair with .legend-list[data-donut-legend] to auto-build a legend.
   ========================================================================== */
(function () {
  'use strict';

  function buildLegend(container, labels, values, colors) {
    if (!container) return;
    container.innerHTML = '';
    labels.forEach(function (label, i) {
      var row = document.createElement('div');
      row.className = 'legend-row';
      row.innerHTML =
        '<span class="legend-dot" style="background:' + colors[i % colors.length] + '"></span>' +
        '<span class="name">' + label + '</span>' +
        '<span class="pct">' + values[i] + '%</span>';
      container.appendChild(row);
    });
  }

  function drawDonut(canvas, labels, values, colors, progress) {
    var ctx = canvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    var size = canvas.clientWidth || parseInt(canvas.getAttribute('width'), 10) || 320;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    var cx = size / 2;
    var cy = size / 2;
    var radius = size * 0.38;
    var thickness = size * 0.13;

    var total = values.reduce(function (a, b) { return a + b; }, 0) || 1;
    var startAngle = -Math.PI / 2;

    values.forEach(function (value, i) {
      var sliceAngle = (value / total) * Math.PI * 2 * progress;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
      ctx.lineWidth = thickness;
      ctx.strokeStyle = colors[i % colors.length];
      ctx.lineCap = 'butt';
      ctx.stroke();
      startAngle += sliceAngle;
    });

    return { cx: cx, cy: cy, radius: radius, thickness: thickness };
  }

  function animate(canvas, labels, values, colors, duration) {
    var start = null;
    function frame(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      drawDonut(canvas, labels, values, colors, eased);
      if (progress < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function initDonutCharts() {
    document.querySelectorAll('[data-donut-chart]').forEach(function (canvas) {
      var labels, values, colors;
      try {
        labels = JSON.parse(canvas.getAttribute('data-labels') || '[]');
        values = JSON.parse(canvas.getAttribute('data-values') || '[]');
        colors = JSON.parse(canvas.getAttribute('data-colors') || '[]');
      } catch (e) {
        return;
      }
      if (!labels.length || !values.length) return;

      var legendTarget = document.querySelector(canvas.getAttribute('data-legend-target') || '');
      buildLegend(legendTarget, labels, values, colors);

      var run = function () { animate(canvas, labels, values, colors, 1400); };

      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                run();
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );
        observer.observe(canvas);
      } else {
        run();
      }

      window.addEventListener('resize', function () {
        drawDonut(canvas, labels, values, colors, 1);
      });
    });
  }

  /* ----------------------------------------------------------------------
     Simple animated progress ring (used for vesting / unlock % indicators)
     Usage: <svg data-ring data-percent="62" ...>
              <circle class="ring-track" .../><circle class="ring-fill" .../>
            </svg>
     ---------------------------------------------------------------------- */
  function initProgressRings() {
    document.querySelectorAll('[data-ring]').forEach(function (svg) {
      var percent = parseFloat(svg.getAttribute('data-percent') || '0');
      var fill = svg.querySelector('.ring-fill');
      if (!fill) return;
      var radius = fill.r.baseVal.value;
      var circumference = 2 * Math.PI * radius;
      fill.style.strokeDasharray = circumference;
      fill.style.strokeDashoffset = circumference;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              fill.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)';
              fill.style.strokeDashoffset = circumference - (percent / 100) * circumference;
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      observer.observe(svg);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initDonutCharts();
    initProgressRings();
  });
})();
