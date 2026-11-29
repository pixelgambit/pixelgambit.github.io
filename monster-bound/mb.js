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

    // Headings come in as a sequence everywhere: the suit row or small label,
    // then the title, then the text under it, then the rest of a hero.
    const LEAD = 0, TITLE = 120, SUBTEXT = 700, AFTER = 900;
    const headingStep = element => {
      if (element.matches('.mb-kicker, .mb-eyebrow')) return LEAD;
      if (element.matches('h1, h2, .mb-title')) return TITLE;
      if (element.matches('.mb-intro, .pg-lede, .mb-tagline')) return SUBTEXT;
      if (element.matches('p') && element.previousElementSibling?.matches('h2')) return SUBTEXT;
      return -1;
    };

    for (const element of document.querySelectorAll(selector)) {
      const step = headingStep(element);
      const inHero = element.parentElement.parentElement.matches('.mb-hero');
      // Content already on screen stays visible, except that its headings (and the
      // text parts of a hero, but never its images) still play their entrance.
      if (element.getBoundingClientRect().top < window.innerHeight) {
        const heroText = inHero && !element.matches('img, picture, video, iframe, .mb-shot') && !element.querySelector('img, picture, video, iframe');
        if (step >= 0 || heroText) {
          element.style.setProperty('--mb-reveal-delay', `${step >= 0 ? step : AFTER}ms`);
          element.classList.add('mb-reveal-visible');
        }
        continue;
      }
      const siblings = Array.from(element.parentElement.children);
      const isGroup = element.parentElement.matches('.mb-facts, .mb-cards, .mb-gallery, .mb-features, .mb-steps, .mb-faq, .mb-updates');
      const delay = step >= 0 ? step : isGroup ? (siblings.indexOf(element) % 4) * 100 : 0;
      element.style.setProperty('--mb-reveal-delay', `${delay}ms`);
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
