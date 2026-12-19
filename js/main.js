(() => {
  'use strict';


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

  // This demo deliberately makes no request and writes no guest data to storage.
  function setupEnquiry(form) {
    const { checkin, checkout, guestPhone, guestName, roomType } = form.elements;
    const result = form.querySelector('.enquiry-result');
    const day = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Kolkata'});
    function limitDates() {
      checkin.min = day.format(new Date());
      const next = new Date((checkin.value || checkin.min) + 'T00:00:00Z');
      next.setUTCDate(next.getUTCDate() + 1);
      checkout.min = next.toISOString().slice(0, 10);
      if (checkout.value < checkout.min) checkout.value = '';
    }
    limitDates();
    checkin.addEventListener('change', limitDates);
    form.addEventListener('input', e => {
      e.target.setCustomValidity('');
      result.hidden = true;
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      limitDates();
      const digits = guestPhone.value.replace(/\D/g, '');
      guestPhone.setCustomValidity(digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number.');
      guestName.setCustomValidity(guestName.value.trim() ? '' : 'Enter your name.');
      if (!form.reportValidity()) return;
      const room = roomType.value;
      const dates = [checkin, checkout].map(input =>
        input.valueAsDate.toLocaleDateString('en-GB', {dateStyle:'medium', timeZone:'UTC'}));
      form.reset();
      roomType.value = room;
      limitDates();
      result.textContent = '✓ Enquiry sent (demo) · ' + room + ' · ' + dates.join(' – ') +
        '. No reservation was made or details shared.';
      result.hidden = false;
      result.focus();
    });
  }

  const booking = document.getElementById('bookingForm');
  const dialog = document.getElementById('roomDialog');
  const panel = dialog.querySelector('.stay-booking');
  const enquiry = booking.cloneNode(true);
  enquiry.removeAttribute('id');
  enquiry.querySelectorAll('[id]').forEach(input => {
    enquiry.querySelector('label[for="' + input.id + '"]').htmlFor = 'stay-' + input.id;
    input.id = 'stay-' + input.id;
  });
  enquiry.elements.roomType.closest('.field').hidden = true;
  panel.append(enquiry);
  setupEnquiry(booking);
  setupEnquiry(enquiry);

  // Additional illustrative photography from Pexels, named by photo ID.
  const stays = {
    'Deluxe Room': [271639, 1454804, 'A garden view and a plush king bed make this a restful base for a short break. Start the day slowly with a book by the window, or use the complimentary Wi-Fi to catch up before heading out.'],
    'Premier Suite': [271624, 6585755, 'Settle in for a longer weekend. A separate sitting area gives you space for morning tea or a quiet conversation while the sleeping area stays private. End the evening with a long soak in the tub.'],
    'Executive Suite': [6585757, 6316062, 'Step onto your private balcony for a quiet start to the day. With 620 square feet to spread out and lounge access included, this suite suits longer visits that mix work with time to unwind.'],
    'Presidential Villa': [6585751, 6585742, 'Gather around the private dining table for a celebration at your own pace. The spacious villa gives you room to host a meal and retreat afterwards, with butler service to help arrange the details.']
  };
  const gallery = dialog.querySelector('.stay-gallery');
  const photo = gallery.querySelector('img');
  const thumbs = dialog.querySelector('.stay-thumbs');
  let current = 0;
  function showPhoto(index) {
    const items = [...thumbs.children];
    current = (index + items.length) % items.length;
    items.forEach((item, i) => item.setAttribute('aria-pressed', i === current));
    const selected = items[current];
    photo.src = selected.firstChild.src;
    photo.alt = selected.getAttribute('aria-label');
    gallery.querySelector('span').textContent = (current + 1) + ' / ' + items.length;
  }
  gallery.querySelectorAll('button').forEach((button, i) =>
    button.onclick = () => showPhoto(current + (i ? 1 : -1)));
  dialog.addEventListener('keydown', e => {
    if (e.target.closest('form')) return;
    if (e.key === 'ArrowRight') showPhoto(current + 1);
    if (e.key === 'ArrowLeft') showPhoto(current - 1);
  });
  dialog.querySelector('.stay-header button').onclick = () => dialog.close();
  dialog.onclick = e => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onclose = () => {
    enquiry.reset();
    enquiry.querySelector('.enquiry-result').hidden = true;
    enquiry.querySelectorAll('input').forEach(input => input.setCustomValidity(''));
    enquiry.elements.checkin.dispatchEvent(new Event('change'));
  };
  document.querySelectorAll('.room-card').forEach(card => {
    const title = card.querySelector('h3').textContent;
    const [interior, bathroom, description] = stays[title];
    card.onclick = () => {
      dialog.querySelector('h2').textContent = title;
      enquiry.elements.roomType.value = title;
      panel.querySelector('.room-foot').replaceChildren(panel.querySelector('h3'), card.querySelector('.room-foot div').cloneNode(true));
      const copy = document.createElement('p');
      copy.textContent = description;
      dialog.querySelector('.stay-copy').replaceChildren(card.querySelector('ul').cloneNode(true), copy);
      thumbs.replaceChildren();
      [card.querySelector('img').src, 'images/' + interior + '.jpg', 'images/' + bathroom + '.jpg'].forEach((src, i) => {
        const thumb = document.createElement('button');
        thumb.setAttribute('aria-label', title + [' overview', ' interior detail', ' bathroom'][i]);
        const image = new Image();
        image.alt = '';
        image.src = src;
        thumb.append(image);
        thumb.onclick = () => showPhoto(i);
        thumbs.append(thumb);
      });
      showPhoto(0);
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  });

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
