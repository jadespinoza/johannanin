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

  // Render only certificates explicitly listed in data/certificates.json.
  const certificateGallery = document.getElementById('certificate-gallery');
  if (certificateGallery) {
    fetch('data/certificates.json')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('No se pudo leer el catálogo.')))
      .then((data) => {
        const certificates = Array.isArray(data.certificates) ? data.certificates : [];
        if (!certificates.length) return;
        certificateGallery.replaceChildren();
        certificates.forEach((certificate) => {
          const file = typeof certificate.file === 'string' ? certificate.file : '';
          const isSafeFile = /^assets\/certificates\/[a-zA-Z0-9._-]+\.(pdf|png|jpe?g|webp)$/i.test(file) && !file.includes('..');
          if (!isSafeFile || typeof certificate.title !== 'string' || !certificate.title.trim()) return;

          const link = document.createElement('a');
          link.className = 'certificate-card';
          link.href = file;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          const icon = document.createElement('span');
          icon.className = 'certificate-file-icon';
          icon.textContent = file.toLowerCase().endsWith('.pdf') ? 'PDF' : 'IMG';
          const meta = document.createElement('span');
          meta.className = 'certificate-meta';
          const title = document.createElement('strong');
          title.textContent = certificate.title;
          const detail = document.createElement('small');
          detail.textContent = [certificate.institution, certificate.year].filter(Boolean).join(' · ') || 'Documento de formación';
          meta.append(title, detail);
          link.append(icon, meta);
          certificateGallery.append(link);
        });
        if (!certificateGallery.children.length) {
          certificateGallery.innerHTML = '<p class="certificates-empty">No hay documentos públicos disponibles en este momento.</p>';
        }
      })
      .catch(() => { /* La página y el resto de su contenido siguen disponibles. */ });
  }

})();
