document.querySelectorAll('[data-testimonials]').forEach((component) => {
  const track = /** @type {HTMLElement | null} */ (
    component.querySelector('[data-testimonial-track]')
  );
  const previous = /** @type {HTMLButtonElement | null} */ (
    component.querySelector('[data-carousel-prev]')
  );
  const next = /** @type {HTMLButtonElement | null} */ (
    component.querySelector('[data-carousel-next]')
  );
  const status = /** @type {HTMLElement | null} */ (
    component.querySelector('[data-carousel-status]')
  );
  const progress = /** @type {HTMLElement | null} */ (
    component.querySelector('[data-carousel-progress]')
  );
  const cards = /** @type {HTMLElement[]} */ (
    Array.from(track?.querySelectorAll('.testimonial-card') ?? [])
  );

  if (!track || !previous || !next || !status || !progress || cards.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getCurrentIndex = () => {
    const trackLeft = track.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    return closestIndex;
  };

  const update = () => {
    const index = getCurrentIndex();
    status.textContent = `${String(index + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    progress.style.transform = `scaleX(${(index + 1) / cards.length})`;
    previous.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
  };

  /** @param {number} index */
  const goTo = (index) => {
    const targetIndex = Math.max(0, Math.min(index, cards.length - 1));
    cards[targetIndex].scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    });
  };

  previous.addEventListener('click', () => goTo(getCurrentIndex() - 1));
  next.addEventListener('click', () => goTo(getCurrentIndex() + 1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
