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
});
