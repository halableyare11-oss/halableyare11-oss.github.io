document.addEventListener('DOMContentLoaded', () => {
  const languageButtons = document.querySelectorAll('[data-lang-switch]');
  const translatable = document.querySelectorAll('[data-en], [data-so]');
  function setLanguage(language) {
    const lang = language === 'so' ? 'so' : 'en';
    document.documentElement.lang = lang;
    translatable.forEach((element) => {
      const value = element.getAttribute(`data-${lang}`);
      if (value !== null) element.textContent = value;
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.langSwitch === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    languageButtons.forEach((button) => {
      button.textContent = lang === 'so' ? 'EN' : 'SO';
    });
    try { localStorage.setItem('halable-language', lang); } catch (_) {}
  }
  languageButtons.forEach((button) => button.addEventListener('click', () => {
    const current = document.documentElement.lang || 'en';
    setLanguage(current === 'en' ? 'so' : 'en');
  }));
  let saved = 'en';
  try { saved = localStorage.getItem('halable-language') || 'en'; } catch (_) {}
  setLanguage(saved);

  const menuButton = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-navigation]');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      navigation.classList.toggle('open', !open);
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }
  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();
});
