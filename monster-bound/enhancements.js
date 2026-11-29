/* Optional visitor tools. Links, screenshots and installation guidance work without JavaScript. */
(() => {
  const checkboxes = [...document.querySelectorAll('.mb-step-check input')];
  const progress = document.querySelector('.mb-checklist-progress');
  const reset = document.querySelector('#reset-test-checklist');
  if (!checkboxes.length || !progress || !reset) return;
  const update = () => {
    const checked = checkboxes.filter(input => input.checked).length;
    document.querySelector('#test-progress').textContent = `${checked} of ${checkboxes.length} steps checked`;
    reset.hidden = checked === 0;
    for (const input of checkboxes) input.closest('li').classList.toggle('is-complete', input.checked);
  };
  progress.hidden = false;
  for (const input of checkboxes) input.addEventListener('change', update);
  reset.addEventListener('click', () => {
    for (const input of checkboxes) input.checked = false;
    update();
    checkboxes[0].focus();
  });
  window.addEventListener('pageshow', update);
  update();
})();

(() => {
  const bar = document.querySelector('.mb-mobile-join');
  const hero = document.querySelector('#hero-join');
  const join = document.querySelector('#join');
  const footer = document.querySelector('.mb-footer');
  if (!bar || !hero || !join || !footer || !('IntersectionObserver' in window)) return;
  let pastHero = false;
  let atJoin = false;
  let atFooter = false;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === hero) pastHero = entry.boundingClientRect.bottom < 0;
      if (entry.target === join) atJoin = entry.isIntersecting;
      if (entry.target === footer) atFooter = entry.isIntersecting;
    }
    bar.hidden = !pastHero || atJoin || atFooter;
  });
  for (const element of [hero, join, footer]) observer.observe(element);
  document.body.classList.add('mb-mobile-join-ready');
})();

(() => {
  const dialog = document.querySelector('.mb-lightbox');
  const links = [...document.querySelectorAll('.mb-gallery-open')];
  if (!dialog || typeof dialog.showModal !== 'function' || !links.length) return;
  const image = dialog.querySelector('#viewer-image');
  const source = dialog.querySelector('#viewer-source');
  const caption = dialog.querySelector('#viewer-caption');
  const count = dialog.querySelector('#viewer-count');
  let index = 0;
  let opener;
  let swipe;
  const show = next => {
    index = (next + links.length) % links.length;
    const original = links[index].querySelector('img');
    source.srcset = links[index].href.replace(/\.jpg$/, '.webp');
    image.src = links[index].href;
    image.alt = original.alt;
    caption.textContent = links[index].closest('figure').querySelector('figcaption').textContent;
    count.textContent = `${index + 1} of ${links.length}`;
  };
  links.forEach((link, position) => link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(position);
    dialog.showModal();
  }));
  dialog.querySelector('.mb-viewer-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.mb-viewer-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.mb-viewer-next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('close', () => {
    swipe = null;
    opener?.focus({preventScroll: true});
  });
  dialog.addEventListener('keydown', event => {
    if (!dialog.open || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.querySelector('.mb-viewer-picture').addEventListener('pointerdown', event => {
    swipe = event.isPrimary && event.pointerType !== 'mouse' ? {x: event.clientX, y: event.clientY} : null;
  });
  dialog.querySelector('.mb-viewer-picture').addEventListener('pointerup', event => {
    if (!swipe) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  });
  dialog.querySelector('.mb-viewer-picture').addEventListener('pointercancel', () => { swipe = null; });
})();

// Keep the large third-party player off the initial loading path.
(() => {
  const shell = document.querySelector('.mb-trailer-preview');
  const button = shell?.querySelector('.mb-play-trailer');
  const fallback = shell?.querySelector('.mb-trailer-fallback');
  if (!shell || !button || !fallback) return;
  button.hidden = false;
  fallback.hidden = true;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/bQuC0HTsD5k?rel=0&autoplay=1';
    frame.title = 'Monster Bound Official Trailer';
    frame.allow = 'autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    shell.replaceChildren(frame);
    shell.classList.remove('mb-trailer-preview');
    frame.focus();
  }, {once: true});
})();

// Copy the canonical signup route, with an honest manual-copy fallback.
(() => {
  const field = document.querySelector('#signup-return-url');
  const button = document.querySelector('#copy-signup-link');
  const feedback = document.querySelector('#signup-copy-feedback');
  if (!field || !button || !feedback) return;
  button.hidden = false;
  const selectLink = () => {
    field.focus();
    field.select();
    field.setSelectionRange(0, field.value.length);
  };
  field.addEventListener('click', selectLink);
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Manual copy needed');
      await navigator.clipboard.writeText(field.value);
      button.textContent = 'Copy again';
      feedback.textContent = 'Copied. Paste it into your notes or a message to yourself so you can return later.';
    } catch {
      selectLink();
      feedback.textContent = 'The link is selected. Use Copy on your keyboard, or touch and hold the link on your phone to copy it.';
    } finally {
      button.disabled = false;
    }
  });
})();
