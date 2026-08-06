(() => {
  'use strict';

  const WHATSAPP_NUMBER = '919876543210';

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 600);
  }
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Sticky header on scroll ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
    toggleBackToTop();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- Testimonial carousel ---------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  if (track && dotsWrap) {
    const slides = Array.from(track.querySelectorAll('.testimonial-slide'));
    let active = 0;
    let timer;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Show review ${i + 1}`);
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => goTo(i, true));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function goTo(index, userTriggered) {
      slides[active].classList.remove('is-active');
      dots[active].classList.remove('is-active');
      active = (index + slides.length) % slides.length;
      slides[active].classList.add('is-active');
      dots[active].classList.add('is-active');
      if (userTriggered) restart();
    }
    function next() { goTo(active + 1); }
    function restart() {
      clearInterval(timer);
      timer = setInterval(next, 6000);
    }
    restart();
  }

  /* ---------- Gallery lightbox ---------- */
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    const images = Array.from(galleryGrid.querySelectorAll('img'));
    let current = 0;

    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close">✕</button>
      <button class="lightbox-prev" aria-label="Previous image">‹</button>
      <img alt="">
      <button class="lightbox-next" aria-label="Next image">›</button>
    `;
    document.body.appendChild(lightbox);
    const lbImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    function open(index) {
      current = index;
      render();
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    function render() {
      const img = images[current];
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
    }
    function step(delta) {
      current = (current + delta + images.length) % images.length;
      render();
    }

    images.forEach((img, i) => img.addEventListener('click', () => open(i)));
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  /* ---------- Booking form -> WhatsApp handoff ---------- */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(bookingForm);
      const checkin = data.get('checkin');
      const checkout = data.get('checkout');
      if (checkin && checkout && checkout <= checkin) {
        showToast('Check-out date must be after check-in date.');
        return;
      }
      const lines = [
        `Hi Auriga Resorts, I'd like to check availability:`,
        `Name: ${data.get('guestName')}`,
        `Phone: ${data.get('guestPhone')}`,
        `Check-in: ${checkin || '—'}`,
        `Check-out: ${checkout || '—'}`,
        `Guests: ${data.get('guests')}`,
        `Room Type: ${data.get('roomType')}`,
      ];
      const message = encodeURIComponent(lines.join('\n'));
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
      showToast('Opening WhatsApp with your enquiry…');
    });

    // Prevent picking a check-out date before check-in
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const today = new Date().toISOString().split('T')[0];
    checkinInput.min = today;
    checkoutInput.min = today;
    checkinInput.addEventListener('change', () => {
      checkoutInput.min = checkinInput.value;
    });
  }

  /* ---------- Newsletter (front-end only demo) ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thanks for subscribing to Auriga Resorts updates!');
      newsletterForm.reset();
    });
  }
})();
