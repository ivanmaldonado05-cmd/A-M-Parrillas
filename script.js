/* ============================================================
   A&N Parrillas — interactions
   ============================================================ */
(function () {
  'use strict';

  // ---- Company WhatsApp number (international format, no + or spaces) ----
  // 0984 836063 (Paraguay) -> +595 984 836063
  var WHATSAPP_NUMBER = '595984836063';

  // ---- Year in footer ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Sticky header shadow on scroll ----
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile nav toggle ----
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  function closeNav() {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  }
  navToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.classList.contains('nav-link')) closeNav();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  // ---- Reveal-on-scroll ----
  var revealEls = document.querySelectorAll(
    '.section-head, .nosotros-photo, .nosotros-text, .dish, .quote-form, .instagram-inner'
  );
  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealEls.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // ---- Quote form -> WhatsApp ----
  var form = document.getElementById('quoteForm');
  var errorEl = document.getElementById('formError');

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function formatDate(iso) {
    if (!iso) return '';
    var parts = iso.split('-'); // yyyy-mm-dd
    if (parts.length !== 3) return iso;
    return parts[2] + '/' + parts[1] + '/' + parts[0]; // dd/mm/yyyy
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorEl.textContent = '';

    var nombre   = val('nombre');
    var personas = val('personas');
    var fecha    = val('fecha');
    var duracion = val('duracion');
    var lugar    = val('lugar');
    var comida   = val('comida');
    var mensaje  = val('mensaje');

    // Basic validation on required fields
    var missing = [];
    if (!nombre)   missing.push('nombre');
    if (!personas) missing.push('cantidad de personas');
    if (!fecha)    missing.push('fecha');
    if (!lugar)    missing.push('lugar');

    if (missing.length) {
      errorEl.textContent = 'Por favor completá: ' + missing.join(', ') + '.';
      var firstMissing = document.getElementById(
        missing[0] === 'cantidad de personas' ? 'personas' : missing[0]
      );
      if (firstMissing) firstMissing.focus();
      return;
    }

    // Build the WhatsApp message
    var lines = [
      '¡Hola A&M Parrillas! Quiero solicitar un presupuesto para mi evento:',
      '',
      '• Nombre: ' + nombre,
      '• Cantidad de personas: ' + personas,
      '• Fecha: ' + formatDate(fecha),
    ];
    if (duracion) lines.push('• Duración: ' + duracion);
    lines.push('• Lugar: ' + lugar);
    if (comida)  lines.push('• Comida: ' + comida);
    if (mensaje) { lines.push(''); lines.push('Comentarios: ' + mensaje); }
    lines.push('');
    lines.push('¡Gracias!');

    var text = encodeURIComponent(lines.join('\n'));
    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;

    window.open(url, '_blank', 'noopener');
  });
})();
