/* Return to the street: if this project was opened from journey.html,
   the Back controls go back to the exact street position, not home.
   Journey saves {p, target, ts} in sessionStorage before navigating.
   Direct visits (no matching saved entry) keep normal Back behaviour. */
(function () {
  var KEY = 'jx-street-return';
  var saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
  if (!saved || typeof saved.p !== 'number' || !saved.target) return;
  /* stale entries (over 30 minutes) do not hijack Back */
  if (Date.now() - (saved.ts || 0) > 30 * 60 * 1000) return;
  var here = location.pathname.split('/').pop() || 'index.html';
  if (here !== saved.target) return;
  var p = Math.min(Math.max(saved.p, 0), 1);
  var href = 'journey.html#street=' + p.toFixed(4);
  var backs = document.querySelectorAll('a.back, a.back2, .bar a[href^="index.html"], a[href="index.html#projects"], a[href="index.html"]');
  backs.forEach(function (a) {
    if (!/back/i.test(a.textContent) && !a.classList.contains('back')) return;
    a.setAttribute('href', href);
    if (/back/i.test(a.textContent)) {
      /* keep the arrow, name the destination */
      a.textContent = '\u2190 Back to the street';
    }
    a.setAttribute('aria-label', 'Back to the street, where you left it');
  });
})();
