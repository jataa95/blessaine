(() => {
  // Year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  nav?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
      if (toggle) toggle.textContent = 'Menu';
    })
  );

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  let items = [];
  let index = 0;
  let lastFocus = null;

  const captionFor = (btn) => {
    const fig = btn.closest('figure');
    const cap = fig?.querySelector('figcaption');
    if (cap) {
      const title = cap.querySelector('h3')?.textContent.trim() ?? '';
      const meta = cap.querySelector('p')?.textContent.trim() ?? '';
      return [title, meta].filter(Boolean).join(' — ');
    }
    return btn.querySelector('img')?.alt ?? '';
  };

  const show = (i) => {
    index = (i + items.length) % items.length;
    const btn = items[index];
    lbImg.src = btn.dataset.full;
    lbImg.alt = btn.querySelector('img')?.alt ?? '';
    lbCap.textContent = captionFor(btn);
  };

  const open = (btn) => {
    const group = btn.closest('[data-gallery]')?.dataset.gallery;
    items = [...document.querySelectorAll(`[data-gallery="${group}"] .work-open`)];
    lastFocus = btn;
    show(items.indexOf(btn));
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  };

  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  };

  document.querySelectorAll('.work-open').forEach((btn) =>
    btn.addEventListener('click', () => open(btn))
  );
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  // Reveal on scroll
  const targets = document.querySelectorAll('.section-head, .work, .about-grid, .exhib-grid, .studio-grid figure, .commission > *, .insta > *');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach((t) => { t.classList.add('reveal'); io.observe(t); });
  }
})();
