const toggle = /** @type {HTMLButtonElement | null} */ (
  document.querySelector('[data-menu-toggle]')
);
const menu = /** @type {HTMLElement | null} */ (
  document.querySelector('[data-mobile-menu]')
);
const closeBtn = /** @type {HTMLButtonElement | null} */ (
  document.querySelector('[data-menu-close]')
);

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

const themeToggle = /** @type {HTMLButtonElement | null} */ (
  document.querySelector('[data-theme-toggle]')
);
const root = document.documentElement;
const themeColor = /** @type {HTMLMetaElement | null} */ (
  document.querySelector('[data-theme-color]')
);
const systemColorScheme = window.matchMedia('(prefers-color-scheme: dark)');
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('medisol-theme');
} catch {
  savedTheme = null;
}

/** @param {'light' | 'dark'} theme */
const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  themeToggle?.classList.toggle('is-dark', isDark);
  themeToggle?.setAttribute('aria-pressed', String(isDark));
  themeToggle?.setAttribute('aria-label', isDark ? 'Attiva modalità chiara' : 'Attiva modalità scura');
  themeToggle?.setAttribute('title', isDark ? 'Attiva modalità chiara' : 'Attiva modalità scura');
  if (themeColor) themeColor.content = isDark ? '#071620' : '#075da8';
};

const initialTheme =
  savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : systemColorScheme.matches
      ? 'dark'
      : 'light';

applyTheme(initialTheme);

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('medisol-theme', nextTheme);
    savedTheme = nextTheme;
  } catch {
    savedTheme = nextTheme;
  }
  applyTheme(nextTheme);
});

systemColorScheme.addEventListener('change', (event) => {
  if (savedTheme !== 'dark' && savedTheme !== 'light') {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});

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
