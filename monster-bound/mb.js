/* Gentle, once-only scroll reveals. No dependencies or scroll-event handlers. */
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const selector = [
    '.mb-hero > .wrap > *',
    '.mb-section > .wrap > :not(.mb-facts):not(.mb-cards):not(.mb-gallery):not(.mb-features):not(.mb-steps):not(.mb-faq):not(.mb-updates)',
    '.mb-facts > *', '.mb-cards > *', '.mb-gallery > *',
    '.mb-features > *', '.mb-steps > *', '.mb-faq > *', '.mb-updates > *', '.mb-footer .wrap'
  ].join(', ');
  const pending = new Set();
  let observer;
  const show = (element, animate = true) => {
    element.classList.remove('mb-reveal-pending');
    if (animate) element.classList.add('mb-reveal-visible');
    pending.delete(element);
    observer?.unobserve(element);
  };

  try {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(entry.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px 32px 0px' });

    for (const element of document.querySelectorAll(selector)) {
      // Keep the initial viewport and deep-linked content immediately visible.
      // Suit rows already on screen still play their left-to-right entrance.
      if (element.getBoundingClientRect().top < window.innerHeight) {
        if (element.matches('.mb-kicker')) element.classList.add('mb-reveal-visible');
        continue;
      }
      const siblings = Array.from(element.parentElement.children);
      const isGroup = element.parentElement.matches('.mb-facts, .mb-cards, .mb-gallery, .mb-features, .mb-steps, .mb-faq, .mb-updates');
      element.style.setProperty('--mb-reveal-delay', `${isGroup ? (siblings.indexOf(element) % 4) * 100 : 0}ms`);
      observer.observe(element);
      pending.add(element);
      element.classList.add('mb-reveal-pending');
    }

    // Keyboard focus must never land inside an invisible panel.
    document.addEventListener('focusin', event => {
      const element = event.target.closest('.mb-reveal-pending');
      if (element) show(element, false);
    });
    motion.addEventListener('change', event => {
      if (!event.matches) return;
      for (const element of pending) show(element, false);
      observer.disconnect();
    });
  } catch {
    // A partial initialization must not leave content hidden.
    for (const element of pending) show(element, false);
    observer?.disconnect();
  }
})();
