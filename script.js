(() => {
  const langButton = document.querySelector('[data-lang-switch]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-navigation]');
  const supportedLanguages = ['en', 'so'];
  const savedLanguage = localStorage.getItem('halable-language');

  function detectLanguage() {
    const browserLanguages = [
      ...(navigator.languages || []),
      navigator.language || ''
    ].map((language) => language.toLowerCase());

    // Somali-speaking browsers see Somali. All other browsers use English
    // until additional translations are added to the website.
    const preferred = browserLanguages.find((language) =>
      supportedLanguages.some((supported) =>
        language === supported || language.startsWith(`${supported}-`)
      )
    );

    return preferred ? preferred.split('-')[0] : 'en';
  }

  let currentLang = supportedLanguages.includes(savedLanguage)
    ? savedLanguage
    : detectLanguage();

  function setLanguage(lang) {
    if (!supportedLanguages.includes(lang)) return;

    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-en][data-so]').forEach((element) => {
      const translation = element.dataset[lang];
      if (translation !== undefined) {
        element.textContent = translation;
      }
    });

    if (langButton) {
      langButton.textContent = lang === 'en' ? 'SO' : 'EN';
      langButton.setAttribute('aria-pressed', String(lang === 'so'));
      langButton.setAttribute(
        'aria-label',
        lang === 'en' ? 'Switch website language to Somali' : 'Switch website language to English'
      );
    }

    try {
      localStorage.setItem('halable-language', lang);
    } catch (error) {
      // Language switching still works if browser storage is unavailable.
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

  // Apply the detected or previously selected language as soon as the page loads.
  setLanguage(currentLang);
})();
