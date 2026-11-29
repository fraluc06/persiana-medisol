const toggle = /** @type {HTMLButtonElement | null} */ (
  document.querySelector('[data-menu-toggle]')
);
const menu = /** @type {HTMLElement | null} */ (
  document.querySelector('[data-mobile-menu]')
);

if (toggle && menu) {
  /** @param {boolean} open */
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setMenu(false);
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
let savedTheme = localStorage.getItem('medisol-theme');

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
