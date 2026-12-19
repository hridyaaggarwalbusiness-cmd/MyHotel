(() => {
  'use strict';
  // Sample dishes, descriptions, rupee prices and non-vegetarian flags.
  const menu = {
    Starters: [
      ['Dahi ke Kebab', 'Hung curd, fresh ginger and a crisp golden crust', 320],
      ['Amritsari Fish', 'Carom seed batter, lime and mint chutney', 480, true],
      ['Achari Paneer Tikka', 'Pickling spices, peppers and charred cottage cheese', 360],
      ['Murgh Malai Tikka', 'Creamy chicken, cardamom and white pepper', 420, true],
      ['Palak Patta Chaat', 'Crisp spinach, yoghurt and tamarind chutney', 280],
      ['Hara Bhara Kebab', 'Garden peas, spinach and toasted cumin', 290]
    ],
    Mains: [
      ['Dal Makhani', 'Black lentils simmered with butter and tomato', 340],
      ['Laal Maas', 'Rajasthani mutton curry with Mathania chillies', 590, true],
      ['Paneer Khurchan', 'Shredded paneer, peppers and a tangy tomato masala', 390],
      ['Butter Chicken', 'Tandoori chicken, tomato gravy and kasuri methi', 490, true],
      ['Gatte ki Sabzi', 'Gram flour dumplings in spiced yoghurt curry', 320],
      ['Malai Kofta', 'Paneer dumplings in a silky cashew gravy', 410]
    ],
    'Rice & breads': [
      ['Hyderabadi Dum Biryani', 'Chicken, saffron basmati and fried onions', 480, true],
      ['Subz Pulao', 'Seasonal vegetables, fragrant rice and whole spices', 310],
      ['Jeera Rice', 'Steamed basmati with ghee and cumin', 210],
      ['Garlic Naan', 'Tandoor-baked bread finished with garlic butter', 110],
      ['Lachha Paratha', 'Flaky layers of whole wheat and ghee', 100],
      ['Bajra Roti', 'Rustic pearl millet flatbread with white butter', 90]
    ],
    Sweets: [
      ['Malpua with Rabri', 'Fennel pancakes with cardamom-scented milk', 240],
      ['Gulab Jamun', 'Warm milk dumplings in rose syrup', 180],
      ['Kesar Pista Kulfi', 'Frozen saffron milk and pistachios', 210],
      ['Moong Dal Halwa', 'Slow-roasted yellow lentils, ghee and almonds', 230]
    ],
    Drinks: [
      ['Mango Lassi', 'Ripe mango, chilled yoghurt and cardamom', 180],
      ['Jaljeera', 'Roasted cumin, mint and black salt', 130],
      ['Masala Chai', 'Black tea brewed with ginger and warm spices', 110],
      ['Shikanji', 'Fresh lime, crushed ice and a pinch of chaat masala', 140]
    ]
  };
  const menuDialog = document.querySelector('#menuDialog');
  const vegetarian = menuDialog.querySelector('input');
  const book = menuDialog.querySelector('.book');
  const stage = menuDialog.querySelector('.stage');
  const prev = menuDialog.querySelector('.previous');
  const next = menuDialog.querySelector('.next');
  const status = menuDialog.querySelector('.folio');
  const compact = matchMedia('(max-width:740px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sections = Object.keys(menu);
  // Illustrative Pexels photographs, ordered by menu section.
  const photos = ['indian-menu','menu-2474661','menu-5410401','menu-8887055','menu-230477'];
  const end = sections.length + 1;
  let page = 0;
  let turning = false;
  const emblem = '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    Array.from({length:12}, (_,i) => '<path transform="rotate(' + i*30 +
      ' 50 50)" d="M50 46 Q29 28 50 4 Q71 28 50 46Z"/>').join('') + '</svg>';

  function leaf(index, left) {
    const face = document.createElement('div');
    face.className = 'leaf ' + (left ? 'verso' : 'recto');
    if (index === 0) {
      if (!left) {
        face.classList.add('binding');
        face.innerHTML = '<div><small>Auriga Resorts</small>' + emblem +
          '<h3>The Pavilion</h3><i>Flavours of India</i><small>Open menu &nbsp; →</small></div>';
      } else face.classList.add('empty');
    } else if (index === end) {
      face.classList.add('farewell');
      face.innerHTML = left ? '<small>From our kitchen</small><h3>For the table</h3><p>Start with palak patta chaat, share a bowl of dal makhani with garlic naan, and finish with kesar pista kulfi.</p>' :
        emblem + '<h3>Thank you</h3><p>We look forward to welcoming you at The Pavilion.</p><small>Auriga Resorts</small>';
    } else {
      const title = sections[index - 1];
      face.style.setProperty('--photo', 'url("../images/' + photos[index - 1] + '.jpg")');
      if (left) {
        face.classList.add('plate');
        face.innerHTML = '<small>Chapter 0' + index + '</small><h3>' + title + '</h3>';
      } else {
        const rows = menu[title].filter(item => !vegetarian.checked || !item[3]);
        face.innerHTML = '<div class="chapter"><small>The Pavilion &nbsp; / &nbsp; 0' + index +
          '</small><h3>' + title + '</h3></div><ul>' +
          rows.map(([name, details, price, meat]) =>
            '<li><h4>' + name + '</h4><strong>₹' + price + '</strong><p>' +
            (meat ? '<b>Non-veg</b> ' : '') + details + '</p></li>').join('') +
          '</ul><small class="page-number">— &nbsp; ' + (index*2) + ' &nbsp; —</small>';
      }
    }
    return face;
  }

  function renderBook() {
    book.replaceChildren();
    if (!compact.matches) book.append(leaf(page, true));
    book.append(leaf(page, false));
    book.classList.toggle('closed', !page);
    prev.disabled = page === 0;
    next.disabled = page === end;
    status.textContent = !page ? 'Swipe left to open' : page === end ? 'Thank you' :
      sections[page - 1] + ' · ' + page + ' of ' + sections.length;
  }

  // The turning sheet carries the old right page and the new left page.
  async function flip(direction) {
    const target = page + direction;
    if (turning || target < 0 || target > end) return;
    turning = true;
    const single = compact.matches;
    if (!reduced.matches) {
      const forward = direction > 0;
      const sheet = document.createElement('div');
      sheet.className = 'sheet';
      sheet.setAttribute('aria-hidden', 'true');
      sheet.append(leaf(forward ? page : target, false));
      if (!single) sheet.append(leaf(forward ? target : page, true));
      book.replaceChildren();
      if (!single) book.append(leaf(forward ? page : target, true));
      book.append(leaf(forward ? target : page, false), sheet);
      const timing = {duration:single ? 500 : 740, easing:'cubic-bezier(.28,.06,.24,1)', direction:forward ? 'normal' : 'reverse',fill:'forwards'};
      const motion = sheet.animate([
        {transform:'rotateY(0deg)'}, {transform:'rotateY(-86deg) rotateZ(-1deg)'},
        {transform:'rotateY(' + (single ? -100 : -180) + 'deg)'}
      ], timing);
      if (!single && (!page || !target)) {
        book.animate([{transform:'translateX(-25%)'}, {transform:'translateX(0)'}],
          {...timing,fill:'none'});
      }
      await motion.finished;
    }
    page = target;
    turning = false;
    renderBook();
  }
  prev.onclick = () => flip(-1);
  next.onclick = () => flip(1);
  vegetarian.onchange = () => { if (!turning) renderBook(); };
  compact.onchange = () => { if (!turning) renderBook(); };
  menuDialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      flip(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let start;
  stage.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || turning) return;
    start = {x:e.clientX, y:e.clientY};
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointercancel = () => { start = null; };
  stage.onpointerup = e => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > Math.max(32, Math.abs(dy))) flip(dx < 0 ? 1 : -1);
    else if (Math.hypot(dx,dy) < 8) {
      const bounds = stage.getBoundingClientRect();
      flip(page && e.clientX < bounds.left + bounds.width * .42 ? -1 : 1);
    }
  };
  let wheelSum = 0, lastWheel = 0, consumed = false;
  stage.addEventListener('wheel', e => {
    if (e.ctrlKey) return;
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!horizontal && menuDialog.scrollHeight > menuDialog.clientHeight + 1 && !e.shiftKey) return;
    e.preventDefault();
    if (e.timeStamp - lastWheel > 160) {
      consumed = false;
      wheelSum = 0;
    }
    lastWheel = e.timeStamp;
    if (consumed || turning) return;
    wheelSum += (horizontal ? e.deltaX : e.deltaY) * (e.deltaMode ? 40 : 1);
    if (Math.abs(wheelSum) >= 24) {
      consumed = true;
      flip(Math.sign(wheelSum));
    }
  }, {passive:false});
  menuDialog.addEventListener('close', () => { start = null; });
  renderBook();

  const venues = {
    'The Pavilion': ['dining-pavilion', 80, 'Gather around a table indoors for regional Indian dishes. For a shared meal, try the paneer tikka followed by dal makhani and warm garlic naan.'],
    'Poolside Grill': ['dining-poolside', null, 'Choose an open-air setting by the water. Add a preferred seating area or a special occasion to your request. Outdoor seating depends on the weather.'],
    'The Grand Ballroom': ['event-ballroom', 400, 'For weddings, receptions and larger gatherings. Include space for a stage, a dance floor or a buffet in your plans. The layout affects seating capacity.'],
    'The Terrace Hall': ['event-terrace', 150, 'For intimate celebrations, conferences and family meals. Tell us whether you prefer round tables, theatre seating or a boardroom layout.']
  };
  const dateIST = () => new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Kolkata'}).format(new Date());
  function prepare(dialog, hall) {
    const form = dialog.querySelector('form');
    const success = dialog.querySelector('.venue-success');
    const {venue, guests, date, time, phone, guest} = form.elements;
    function updateVenue() {
      const [photo, capacity, description] = venues[venue.value];
      dialog.querySelector('aside img').src = 'images/' + photo + '.jpg';
      dialog.querySelector('aside h3').textContent = venue.value;
      dialog.querySelector('aside .eyebrow').textContent = capacity ? 'Up to ' + capacity + ' guests' : 'Open-air dining';
      dialog.querySelector('.venue-info').textContent = description;
      if (capacity) guests.max = capacity;
      else guests.removeAttribute('max');
    }
    function reset() {
      form.reset();
      if (hall) venue.value = hall;
      form.querySelectorAll('input').forEach(input => input.setCustomValidity(''));
      date.min = dateIST();
      success.hidden = true;
      form.hidden = false;
      updateVenue();
    }
    reset();
    venue.onchange = updateVenue;
    form.oninput = e => {
      e.target.setCustomValidity('');
      time.setCustomValidity('');
    };
    form.onsubmit = e => {
      e.preventDefault();
      const start = new Date(date.value + 'T' + time.value + '+05:30');
      time.setCustomValidity(start > new Date() ? '' : 'Choose a future date and time in India.');
      guest.setCustomValidity(guest.value.trim() ? '' : 'Enter your name.');
      const digits = phone.value.replace(/\D/g, '');
      phone.setCustomValidity(/^\+?[\d ().-]+$/.test(phone.value.trim()) && digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number.');
      if (!form.reportValidity()) return;
      const when = start.toLocaleString('en-IN', {timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'});
      success.querySelector('h3 + p').textContent = venue.value + ' · ' + when + ' IST · ' + guests.value + (guests.value === '1' ? ' guest' : ' guests');
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    };
    success.querySelector('button').onclick = () => {
      reset();
      venue.focus();
    };
    dialog.onclose = () => form.reset();
  }

  document.querySelectorAll('dialog.venue').forEach(dialog => {
    dialog.querySelector('.stay-header button').onclick = () => dialog.close();
    dialog.onclick = e => {
      if (e.target === dialog) dialog.close();
    };
  });
  document.querySelectorAll('[data-open]').forEach(button => {
    button.onclick = () => {
      const dialog = document.getElementById(button.dataset.open + 'Dialog');
      if (dialog !== menuDialog) prepare(dialog, button.dataset.hall);
      else {
        page = 0;
        renderBook();
      }
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  });
})();
