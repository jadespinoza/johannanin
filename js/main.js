(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const menuButton = document.getElementById('mobile-menu-button');
  const nav = document.getElementById('main-nav');
  const year = document.getElementById('current-year');
  const whatsappCard = document.getElementById('whatsapp-card');

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    try { localStorage.setItem('johanna-theme', theme); } catch (_) { /* La página sigue funcionando sin almacenamiento. */ }
    const nextLabel = theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
    themeButton?.setAttribute('aria-label', nextLabel);
    themeButton?.setAttribute('title', nextLabel);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101b25' : '#f4f7fb');
  };

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('johanna-theme'); } catch (_) { /* Ignorar bloqueo de almacenamiento. */ }
  const systemPrefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  setTheme(savedTheme || (systemPrefersDark ? 'dark' : 'light'));

  themeButton?.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Abrir menú');
    });
  });

  if (year) year.textContent = String(new Date().getFullYear());

  const whatsapp = window.JOHANNA_SITE_CONFIG?.whatsapp;
  if (whatsappCard && whatsapp?.enabled && whatsapp.url) {
    const link = document.createElement('a');
    link.className = 'whatsapp-pending whatsapp-enabled';
    link.href = whatsapp.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Abrir ${whatsapp.label || 'WhatsApp'}`);
    link.innerHTML = '<span class="whatsapp-mark" aria-hidden="true">◔</span><span><strong></strong><small>Conecta a través del canal de WhatsApp.</small></span><span class="social-arrow" aria-hidden="true">↗</span>';
    link.querySelector('strong').textContent = whatsapp.label || 'WhatsApp';
    whatsappCard.replaceWith(link);
  }
})();
