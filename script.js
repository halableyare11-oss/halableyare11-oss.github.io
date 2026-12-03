(() => {
  const langButton = document.querySelector('[data-lang-switch]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-navigation]');
  let currentLang = 'en';

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en][data-so]').forEach((element) => {
      element.textContent = element.dataset[lang];
    });
    if (langButton) {
      langButton.textContent = lang === 'en' ? 'SO' : 'EN';
      langButton.setAttribute('aria-pressed', String(lang === 'so'));
    }
  }

  langButton?.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'so' : 'en');
  });

  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
      if (menuButton) {
        menuButton.textContent = '☰';
        menuButton.setAttribute('aria-label', 'Open menu');
      }
    });
  });

  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
})();
