/* flow.js: small dots travelling along diagram connector lines, in the
   direction the data flows. Mark a connector with data-flow (optional
   data-flow-color, data-flow-r). Dots pause off-screen and sit still
   under prefers-reduced-motion. Decorative only: aria-hidden. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  document.querySelectorAll('path[data-flow]').forEach(function (path) {
    var svg = path.ownerSVGElement;
    if (!svg) return;
    var color = path.getAttribute('data-flow-color') || '#C25A2E';
    var r = parseFloat(path.getAttribute('data-flow-r') || '4');
    var d = path.getAttribute('d');
    var len = 0;
    try { len = path.getTotalLength(); } catch (e) { len = 0; }

    if (reduced || !len) {
      if (len) {
        var mid = path.getPointAtLength(len / 2);
        var still = document.createElementNS(NS, 'circle');
        still.setAttribute('cx', mid.x); still.setAttribute('cy', mid.y);
        still.setAttribute('r', r); still.setAttribute('fill', color);
        still.setAttribute('aria-hidden', 'true');
        path.parentNode.appendChild(still);
      }
      return;
    }

    /* one dot per ~90 units of line, capped, calm constant speed */
    var count = Math.max(2, Math.min(5, Math.round(len / 90)));
    var dur = Math.max(1.6, len / 85);
    for (var i = 0; i < count; i++) {
      var dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('r', r);
      dot.setAttribute('fill', color);
      dot.setAttribute('opacity', '0.92');
      dot.setAttribute('aria-hidden', 'true');
      var motion = document.createElementNS(NS, 'animateMotion');
      motion.setAttribute('dur', dur.toFixed(2) + 's');
      motion.setAttribute('begin', (-dur * i / count).toFixed(2) + 's');
      motion.setAttribute('repeatCount', 'indefinite');
      motion.setAttribute('path', d);
      dot.appendChild(motion);
      path.parentNode.appendChild(dot);
    }
  });

  /* pause every diagram animation while it is off-screen */
  var svgs = document.querySelectorAll('svg');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var svg = entry.target;
        if (!svg.querySelector('animateMotion')) return;
        if (entry.isIntersecting) { svg.unpauseAnimations(); }
        else { svg.pauseAnimations(); }
      });
    }, { rootMargin: '80px' });
    svgs.forEach(function (svg) { io.observe(svg); });
  }

  /* HTML flow lines (LMS pipeline): CSS animation, paused off-screen */
  var lines = document.querySelectorAll('.flow-line');
  if ('IntersectionObserver' in window && lines.length) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('flow-paused', !entry.isIntersecting);
      });
    }, { rootMargin: '80px' });
    lines.forEach(function (line) { io2.observe(line); });
  }

  /* fallback list/grid panels: dim backdrop, X, Escape, backdrop tap,
     focus back to the toggle on close */
  document.querySelectorAll('details.fallback-panel').forEach(function (panel) {
    var summary = panel.querySelector('summary');
    var backdrop = document.createElement('div');
    backdrop.className = 'panel-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    panel.parentNode.insertBefore(backdrop, panel);
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'fb-close';
    close.setAttribute('aria-label', 'Close list view');
    close.textContent = '\u2715';
    panel.appendChild(close);
    function shut() {
      if (!panel.open) return;
      panel.open = false;
      if (summary) summary.focus();
    }
    panel.addEventListener('toggle', function () {
      backdrop.classList.toggle('on', panel.open);
    });
    close.addEventListener('click', shut);
    backdrop.addEventListener('click', shut);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') shut();
    });
  });
})();
