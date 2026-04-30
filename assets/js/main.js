/**
 * KernelAesthetic Theme — Main JavaScript
 * Terminal typing effect, project filters, and micro-interactions.
 */

// ── Animate progress bars on scroll ───────────────────────────────────────
(function initProgressBars() {
  var bars = document.querySelectorAll('[data-progress]');
  if (!bars.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var bar = entry.target;
        bar.style.width = bar.getAttribute('data-progress') + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.1 });

  bars.forEach(function(bar) {
    bar.style.width = '0%';
    bar.style.transition = 'width 1s ease-out';
    observer.observe(bar);
  });
})();

// ── Smooth reveal on scroll ────────────────────────────────────────────────
(function initReveal() {
  var els = document.querySelectorAll('.reveal-on-scroll');
  if (!els.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-4');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(function(el) {
    el.classList.add('opacity-0', 'translate-y-4', 'transition-all', 'duration-500');
    observer.observe(el);
  });
})();

