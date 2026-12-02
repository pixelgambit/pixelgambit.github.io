/* Keep anchor destinations below the sticky header, including wrapped phone layouts. */
(() => {
  const header = document.querySelector('.mb-header');
  if (!header) return;
  const measure = () => document.documentElement.style.setProperty('--mb-header-offset', Math.ceil(header.getBoundingClientRect().height + 16) + 'px');
  measure();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(header);
  else window.addEventListener('resize', measure, {passive: true});
})();

/* An immediate return to the top. Independent of the optional entrance animations. */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const marker = document.createElement('span');
  marker.className = 'mb-scroll-marker';
  marker.setAttribute('aria-hidden', 'true');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mb-back-top';
  button.textContent = 'Top';
  button.setAttribute('aria-label', 'Back to top');
  button.hidden = true;
  document.body.append(marker, button);
  new IntersectionObserver(entries => { button.hidden = entries[0].boundingClientRect.bottom >= 0; }).observe(marker);
  button.addEventListener('click', () => {
    const heading = document.querySelector('h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({preventScroll: true}); }
    window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  });
})();

/* Gentle, once-only scroll reveals. No dependencies or scroll-event handlers. */
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  // Groups whose items come in one after another, left to right.
  const GROUPS = ['.mb-facts', '.mb-cards', '.mb-gallery', '.mb-art-grid', '.mb-features', '.mb-steps', '.mb-faq', '.mb-updates', '.pg-apps', '.facts'];
  const GROUP_STEP = 220; // ms between neighbouring items
  const selector = [
    '.mb-hero > .wrap > *',
    '.mb-section > .wrap > ' + GROUPS.map(g => `:not(${g})`).join(''),
    ...GROUPS.map(g => `${g} > *`),
    '.mb-footer .wrap'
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

    const hasMedia = element => element.matches('img, picture, video, iframe, .mb-shot') || !!element.querySelector('img, picture, video, iframe');

    for (const element of document.querySelectorAll(selector)) {
      const step = headingStep(element);
      const inHero = element.parentElement.parentElement.matches('.mb-hero');
      const isGroup = element.parentElement.matches(GROUPS.join(', '));
      const groupDelay = isGroup ? (Array.from(element.parentElement.children).indexOf(element) % 4) * GROUP_STEP : 0;
      // Content already on screen stays visible, except that its headings, the text
      // parts of a hero and text-only group cards still play their entrance. Images
      // never wait to appear.
      if (element.getBoundingClientRect().top < window.innerHeight) {
        // The Monster Bound banner hero shows at once: it is the page's largest
        // element on phones, and fading it in delayed it by over a second.
        if (element.closest('.mb-hero-banner')) continue;
        if (step >= 0) {
          element.style.setProperty('--mb-reveal-delay', `${step}ms`);
          element.classList.add('mb-reveal-visible');
        } else if ((inHero && !hasMedia(element)) || (isGroup && !element.parentElement.matches('.mb-gallery, .mb-art-grid'))) {
          element.style.setProperty('--mb-reveal-delay', `${AFTER + groupDelay}ms`);
          element.classList.add('mb-reveal-visible');
        }
        continue;
      }
      const delay = step >= 0 ? step : groupDelay;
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

/* Close the small-screen navigation on selection, outside click and Escape. */
(() => {
  const menu = document.querySelector('.mb-explore');
  if (!menu) return;
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();

/* Shared help links reveal their disclosure, including links from other pages. */
(() => {
  const revealHash = () => {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (!id) return;
    let target = document.getElementById(id);
    if (!target) return;
    for (let parent = target; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true;
    }
  };
  revealHash();
  window.addEventListener('hashchange', revealHash);
})();
