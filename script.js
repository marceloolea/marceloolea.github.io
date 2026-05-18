/* ============================================================
   CV Web — Marcelo Olea
   Vanilla JS: navbar, mobile menu, smooth scroll, reveal,
   active section indicator, year in footer.
   ============================================================ */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state ---------- */
  const navbar = $('#navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const navToggle = $('#navToggle');
  const navMenu = $('#navMenu');
  const closeMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  };
  const toggleMenu = () => {
    if (!navMenu || !navToggle) return;
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  navToggle?.addEventListener('click', toggleMenu);
  $$('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Smooth scroll (offset by navbar height) ---------- */
  const navHeight = () => (navbar?.offsetHeight || 64);
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight() + 1;
      window.scrollTo({ top, behavior: 'smooth' });
      history.pushState(null, '', id);
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealables = [
    ...$$('.section-title'),
    ...$$('.about-text'),
    ...$$('.skills-card'),
    ...$$('.project-card'),
    ...$$('.timeline-item'),
    ...$$('.edu-card'),
    ...$$('.soft-card'),
    ...$$('.footer-inner > *'),
  ];
  revealables.forEach(el => el.classList.add('reveal'));

  const skillItems = $$('#skill-list-langs li');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealables.forEach(el => io.observe(el));
  skillItems.forEach(el => io.observe(el));

  /* ---------- Active section indicator ---------- */
  const sections = ['sobre-mi', 'habilidades', 'proyectos', 'experiencia', 'educacion', 'soft-skills']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const linkMap = new Map(
    $$('.nav-link').map(a => [a.getAttribute('href')?.replace('#', ''), a])
  );

  const setActive = (id) => {
    linkMap.forEach((link, key) => {
      link.classList.toggle('active', key === id);
    });
  };

  const activeIO = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActive(visible.target.id);
  }, { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });

  sections.forEach(s => activeIO.observe(s));
})();
