const toggle = /** @type {HTMLButtonElement | null} */ (
  document.querySelector('[data-menu-toggle]')
);
const menu = /** @type {HTMLElement | null} */ (
  document.querySelector('[data-mobile-menu]')
);
const closeBtn = /** @type {HTMLButtonElement | null} */ (
  document.querySelector('[data-menu-close]')
);
const inertTargets = Array.from(
  document.querySelectorAll('main, footer, [data-back-to-top]'),
).filter((el) => el instanceof HTMLElement);

if (toggle && menu) {
  const getFocusable = () =>
    Array.from(
      menu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    );

  /** @param {boolean} open @param {{ restoreFocus?: boolean }} [opts] */
  const setMenu = (open, { restoreFocus = false } = {}) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    menu.setAttribute('aria-hidden', String(!open));
    inertTargets.forEach((el) => {
      el.inert = open;
    });
    document.documentElement.classList.toggle('menu-open', open);
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);

    if (open) {
      menu.scrollTop = 0;
      const target = closeBtn ?? getFocusable()[0];
      if (target instanceof HTMLElement) {
        target.focus({ preventScroll: true });
      }
    } else if (restoreFocus) {
      toggle.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenu(!isOpen, { restoreFocus: isOpen });
  });

  closeBtn?.addEventListener('click', () => {
    setMenu(false, { restoreFocus: true });
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (!isOpen) return;

    if (event.key === 'Escape') {
      setMenu(false, { restoreFocus: true });
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getFocusable().filter((el) => el instanceof HTMLElement);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
    }
  });
}

// Full-page scrollspy: tracks all sections and clears highlight cleanly on non-nav bands
const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
const linkByHash = new Map();
navLinks.forEach((link) => {
  const hash = link.getAttribute('href')?.split('#')[1];
  if (hash) linkByHash.set(hash, link);
});

const trackedSections = Array.from(document.querySelectorAll('main section[id], #contesti'));
if (trackedSections.length && navLinks.length) {
  let spyTick = false;
  const updateActiveNav = () => {
    spyTick = false;
    const probeY = window.scrollY + 180;
    let activeId = '';

    for (const section of trackedSections) {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= probeY) {
        activeId = section.id;
      }
    }

    // Near document bottom, always highlight #contatti if present
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
      if (linkByHash.has('contatti')) activeId = 'contatti';
    }

    navLinks.forEach((link) => {
      const isMatch = link === linkByHash.get(activeId);
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const scheduleSpy = () => {
    if (!spyTick) {
      spyTick = true;
      requestAnimationFrame(updateActiveNav);
    }
  };

  window.addEventListener('scroll', scheduleSpy, { passive: true });
  window.addEventListener('resize', scheduleSpy);
  updateActiveNav();
}
