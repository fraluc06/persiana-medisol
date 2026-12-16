document.querySelectorAll('[data-technical-tabs]').forEach((component) => {
  const tabs = /** @type {HTMLButtonElement[]} */ (
    Array.from(component.querySelectorAll('[role="tab"]'))
  );
  const panels = /** @type {HTMLElement[]} */ (
    Array.from(component.querySelectorAll('[role="tabpanel"]'))
  );

  /**
   * @param {HTMLButtonElement} activeTab
   * @param {boolean} [moveFocus=false]
   */
  const activateTab = (activeTab, moveFocus = false) => {
    const nextIndex = tabs.indexOf(activeTab);
    const previousIndex = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
    if (previousIndex !== -1 && previousIndex !== nextIndex) {
      /** @type {HTMLElement} */ (component).dataset.direction =
        nextIndex > previousIndex ? 'forward' : 'backward';
    }
    tabs.forEach((tab, index) => {
      const active = tab === activeTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
    if (moveFocus) activeTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== undefined) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  /* Panel 05 (tagli): the thumbnail buttons in the copy column swap the
     drawing, title, description and specs of the selected profile. */
  const pad = (/** @type {number} */ n) => String(n).padStart(2, '0');

  component.querySelectorAll('.technical-panel--profiles').forEach((panel) => {
    const thumbs = Array.from(panel.querySelectorAll('[data-profile-thumb]'));
    const images = Array.from(panel.querySelectorAll('[data-profile-image]'));
    const copies = Array.from(panel.querySelectorAll('[data-profile-copy]'));
    const counter = panel.querySelector('[data-profile-counter]');

    if (thumbs.length < 2 || images.length !== thumbs.length || copies.length !== thumbs.length) return;

    /** @param {number} index */
    const showProfile = (index) => {
      images.forEach((el, i) => {
        /** @type {HTMLElement} */ (el).hidden = i !== index;
      });
      copies.forEach((el, i) => {
        /** @type {HTMLElement} */ (el).hidden = i !== index;
      });
      thumbs.forEach((thumb, i) => {
        const active = i === index;
        thumb.classList.toggle('is-active', active);
        thumb.setAttribute('aria-pressed', String(active));
      });
      if (counter) counter.textContent = `${pad(index + 1)} / ${pad(images.length)}`;
    };

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener('click', () => showProfile(index));
    });

    showProfile(0);
  });
});
