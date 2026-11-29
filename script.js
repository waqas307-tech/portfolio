// Portfolio v4 "Remaster" — small helpers only. Each part says what it does.
// Everything here is an enhancement: if this file fails to load, the page
// still shows all of its content (see the reveal note in part 2).

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1) Phone menu: the button opens and closes the nav links.
var menuBtn = document.getElementById('menuBtn');
var mainNav = document.getElementById('mainNav');
menuBtn.addEventListener('click', function () {
  var isOpen = mainNav.classList.toggle('open'); // toggle returns the new state
  menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close the menu after a link is tapped, so the page is visible again.
var navLinks = mainNav.querySelectorAll('a');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    mainNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 2) Reveal on scroll: sections rise in gently as they appear on screen.
// The hidden state (.reveal-init) is added here, by this script — never by
// the stylesheet. If this script fails to run, no element ever gets the
// hidden class and the whole page stays visible. Skipped entirely for
// visitors who prefer reduced motion.
var revealItems = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  revealItems.forEach(function (item) { item.classList.add('reveal-init'); });
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        watcher.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealItems.forEach(function (item) { watcher.observe(item); });
}

// 3) Stat counters: the two numbered stats count up once when the stats
// band scrolls into view. The final numbers are already written in the
// HTML, so no-JavaScript and reduced-motion visitors see them as they are.
var counters = document.querySelectorAll('[data-count]');
if (!reduceMotion && 'IntersectionObserver' in window && counters.length) {
  var countWatcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      var el = entry.target;
      countWatcher.unobserve(el);
      var target = parseInt(el.getAttribute('data-count'), 10);
      var start = null;
      var duration = 1100; // a little over a second — calm, not flashy
      function step(timestamp) {
        if (!start) { start = timestamp; }
        var progress = Math.min((timestamp - start) / duration, 1);
        el.textContent = Math.round(target * progress);
        if (progress < 1) { requestAnimationFrame(step); }
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  counters.forEach(function (el) { countWatcher.observe(el); });
}

// 4) Footer year: always shows the current year automatically.
document.getElementById('year').textContent = new Date().getFullYear();
