const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');

if (toggle && menu) {
  const label = toggle.querySelector('.sr-only');

  const setMenuOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.classList.toggle('open', isOpen);

    if (label) {
      label.textContent = isOpen ? 'Fechar menu' : 'Abrir menu';
    }
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}
