/* Live Google review count (Kings Driving Centre). Updates every "NNN+ ... reviews" on the page
   from the Google reviews feed, rounded down to the nearest 10. Falls back to the text in the page. */
(function () {
  var API = 'https://api.featurable.com/v1/widgets/ddcb1439-90eb-45c3-9e36-487d61fc303b';
  var KEY = 'kdcReviewCount';
  function store(v) { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (e) { return null; } }
  function apply(total) {
    total = parseInt(total, 10);
    if (!total || total < 100) return;
    var n = Math.floor(total / 10) * 10;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), t, list = [];
    while ((t = w.nextNode())) { if (/\b[1-9]\d{2}\b/.test(t.nodeValue)) list.push(t); }
    list.forEach(function (t) {
      var el = t.parentElement;
      if (!el || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(el.tagName) || el.closest('[data-no-review-sync]')) return;
      var block = el.closest('li, p, a, dd, dt, h1, h2, h3, h4, span, div') || el;
      if (!/review/i.test(block.textContent) || block.textContent.length > 400) return;
      t.nodeValue = t.nodeValue
        .replace(/\b[1-9]\d{2}\+/g, n + '+')
        .replace(/\b(over|more than)\s+[1-9]\d{2}\b/gi, function (m, w) { return w + ' ' + n; });
    });
  }
  function start() {
    var c = store(); if (c) apply(c);
    fetch(API).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.totalReviewCount) { store(String(d.totalReviewCount)); apply(d.totalReviewCount); }
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
