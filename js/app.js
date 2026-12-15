(() => {
  'use strict';

  const {
    business, services, areas, areaGroups, addOns, statuses, times, demoReference,
    priceNote, areaNote, formatMoney, estimate, samplePrice, sampleSize, durations, demoApi, adminPricing,
  } = window.SparkClean;
  // Keep the adapters in this closure after the deferred scripts finish loading.
  delete window.SparkClean;
  const app = document.querySelector('#app');
  const photos = createPhotoTools();
  let photoPicker;
  const brandName = `${business.name} ${business.descriptor}`;
  const html = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const activeAreas = () => areas.filter(item => item.enabled);
  const areaName = id => areas.find(area => area.id === id)?.name ?? '';
  const timeLabel = id => times.find(time => time.id === id)?.label ?? '';
  const dateLabel = iso => iso ? new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`)) : '';
  const nav = [
    ['/', 'Home'], ['/about', 'About Us'], ['/services', 'Cleaning Services'], ['/pricing', 'Pricing'],
    ['/service-areas', 'Service Areas'], ['/booking', 'Book a Cleaning'], ['/contact', 'Contact Us'],
  ];

  const icons = {
    size: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M9 15l6-6m-5 0h5v5"/>',
    sparkle: '<path d="M12 2.5c.9 5.3 2.2 6.6 7.5 7.5-5.3.9-6.6 2.2-7.5 7.5-.9-5.3-2.2-6.6-7.5-7.5 5.3-.9 6.6-2.2 7.5-7.5ZM19 14.5v6m-3-3h6M4.5 14.5v5m-2.5-2.5h5"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    pin: '<path d="M20 10c0 4.4-8 10-8 10s-8-5.6-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    shield: '<path d="M12 22s7.5-3 7.5-9V5.5L12 2.6 4.5 5.5V13c0 6 7.5 9 7.5 9Z"/><path d="m8.8 12 2.2 2.1 4.3-4.4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M7.5 3v4m9-4v4m-13 3.5h17m-11 4.6 1.7 1.7 3.4-3.4"/>',
    tag: '<path d="M20.4 13.2 13.2 20.4a2 2 0 0 1-2.8 0L3.5 13.5v-10h10l6.9 6.9a2 2 0 0 1 0 2.8Z"/><circle cx="8" cy="8" r="1"/>',
    home: '<path d="m3 11 9-8 9 8m-16-2v11h14V9M10 20v-6h4v6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
    box: '<path d="M4 7 12 3l8 4v10l-8 4-8-4V7Zm0 0 8 4 8-4m-8 4v10M8 5l8 4"/>',
    tool: '<path d="M14 6a5 5 0 0 0-6.7 6.7l-4 4a2.2 2.2 0 0 0 3.1 3.1l4-4A5 5 0 0 0 17 9l-3 3-2-2 2-4Z"/><path d="m17 3 4 4m-1-5 2 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart: '<path d="M20.8 8.5c0 4.5-8.8 10-8.8 10s-8.8-5.5-8.8-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8.8 1.5Z"/>',
    camera: '<path d="M4 6.5h3l1.8-3h6.4l1.8 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4.2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M8 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-1.5 2a12 12 0 0 1-6.5-6.5L10 8 8 3Z"/>',
    message: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3A8.5 8.5 0 1 1 21 11.5ZM8 11.5h8m-8 3h5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2.5" width="6" height="5" rx="1"/><path d="M9 12h6m-6 4h6"/>',
    dashboard: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7m-7 5h1m5 0h1m-7 4h1m5 0h1"/>',
    external: '<path d="M13 4h7v7m-7 0 7-7m-2 10v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  };

  function icon(name, extraClass = '') {
    return `<svg class="icon ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] ?? icons.sparkle}</svg>`;
  }

  const href = (path, params = {}) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value != null)).toString();
    return `#${path}${query ? `?${query}` : ''}`;
  };
  const link = (label, path, style = 'primary', symbol = '', params) => `<a class="button button-${style}" href="${html(href(path, params))}">${html(label)}${symbol ? icon(symbol) : ''}</a>`;
  const textLink = (label, path, params) => `<a class="text-link" href="${html(href(path, params))}">${html(label)}${icon('arrow')}</a>`;
  const photo = (file, alt, eager = false) => `<img src="assets/${file}.jpg" alt="${html(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const note = text => `<p class="note">${icon('info')}<span>${html(text)}</span></p>`;
  const statusClass = status => status.toLowerCase().replaceAll(' ', '-');
  const statusPill = status => `<span class="status-pill ${statusClass(status)}"><span></span>${html(status)}</span>`;

  function brand() {
    return `<a class="brand" href="#/" aria-label="${html(brandName)} home"><img src="assets/mark.svg?v=3" width="42" height="42" alt=""><span><strong>${html(business.name)}</strong><small>${html(business.descriptor)}</small></span></a>`;
  }

  function header(path) {
    const items = nav.map(([url, name]) => `<a href="#${url}" ${path === url ? 'aria-current="page"' : ''}>${name}</a>`).join('');
    return `<header class="site-header"><div class="container nav-shell">${brand()}
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">${icon('menu')}</button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">${items}${link('Book Now', '/booking', 'primary', 'arrow')}</nav>
    </div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div>${brand()}<p>Professional cleaning for houses, condos and apartments in Bulacan.</p></div>
        <div><h2>Explore</h2><a href="#/about">About Us</a><a href="#/services">Cleaning Services</a><a href="#/pricing">Pricing Calculator</a><a href="#/service-areas">Service Areas</a></div>
        <div><h2>Bookings</h2><a href="#/booking">Book a Cleaning</a><a href="#/tracking">Track Booking</a><a href="#/contact">Contact Us</a></div>
        <div><h2>Demo access</h2><a href="#/demo/admin">Admin Dashboard Preview ${icon('external')}</a><p>All prices, reviews and booking records are examples for this prototype.</p></div>
      </div>
      <div class="footer-bottom"><span>© ${html(brandName)}</span><span>Website prototype · Philippines</span></div>
    </div></footer>`;
  }

  function pageIntro(title, description, label) {
    return `<section class="page-intro"><div class="container"><a href="#/" class="crumb">Home ${icon('chevron')}</a><span class="crumb-label">${html(label ?? title)}</span><h1 tabindex="-1">${html(title)}</h1><p>${html(description)}</p></div></section>`;
  }

  function sectionHeading(kicker, title, description) {
    return `<div class="section-heading">${kicker ? `<p class="eyebrow">${html(kicker)}</p>` : ''}<h2>${html(title)}</h2>${description ? `<p class="section-description">${html(description)}</p>` : ''}</div>`;
  }

  function callToAction(title = 'Ready for a cleaner home?', copy = 'Choose the clean you need and see an estimate before you book.') {
    return `<section class="cta-section"><div class="container cta-panel"><div><h2>${html(title)}</h2><p>${html(copy)}</p></div>${link('Book a Cleaning', '/booking', 'white', 'arrow')}</div></section>`;
  }

  function serviceCard(service, compact = false) {
    const titleTag = compact ? 'h3' : 'h2';
    return `<article class="service-card">
      <div class="service-photo service-${service.id}">${photo(service.photo, service.alt)}</div>
      <div class="service-content">
      <${titleTag}>${html(service.name)}</${titleTag}><p>${html(service.description)}</p>
      ${compact ? '' : `<p class="included-label">What’s included</p><ul class="check-list">${service.includes.map(item => `<li>${icon('check')}${html(item)}</li>`).join('')}</ul>`}
      <div class="service-bottom"><div><small>Sample · 3 hours, ${sampleSize} sqm</small><strong>From ${formatMoney(samplePrice(service.id))}</strong></div>${link(compact ? 'Book Service' : 'Book This Service', '/booking', 'outline', 'arrow', { service: service.id })}</div>
      </div></article>`;
  }

  const benefits = [
    { icon: 'shield', title: 'Clear cleaning checklists', text: 'See what each service covers before you submit a booking.' },
    { icon: 'tag', title: 'Upfront estimates', text: 'See one estimated price for your chosen package and extras.' },
    { icon: 'calendar', title: 'Flexible scheduling', text: 'Choose a preferred date and time so we know what works for you.' },
  ];

  const showcase = [
    ['home', 'A cleaning team wiping a dining table and vacuuming a sunlit living room'],
    ['care', 'Two cleaners with cloths and a spray bottle in a kitchen'],
    ['regular', 'A housekeeper smoothing the bedding in a bedroom'],
  ];

  function homeGallery() {
    return `<section class="showcase" aria-label="Cleaning photos" aria-roledescription="carousel">
      <div class="scene">
        ${showcase.map(([file, alt], index) => `<div class="scene-frame" ${index ? 'hidden' : ''}>${photo(file, alt, !index)}</div>`).join('')}
        <div class="gallery-controls">
          <div class="scene-dots" aria-hidden="true">${showcase.map((_, i) => `<i class="${i ? '' : 'current'}"></i>`).join('')}</div>
          <span class="sr-only" aria-live="polite" aria-atomic="true">Photo 1 of ${showcase.length}</span>
          <button type="button" data-step="-1" aria-label="Previous photo">${icon('chevron')}</button>
          <button type="button" data-step="1" aria-label="Next photo">${icon('chevron')}</button>
        </div>
      </div>
      <svg class="shines" viewBox="0 0 96 96" aria-hidden="true"><path d="M48 5Q50 40 81 42Q50 45 48 80Q45 45 14 42Q45 40 48 5Z"/><path d="M79 58Q80 74 94 75Q80 76 79 92Q78 76 64 75Q78 74 79 58Z"/><path d="M15 13Q16 24 26 25Q16 26 15 37Q14 26 4 25Q14 24 15 13Z"/></svg>
    </section>`;
  }

  function setupGallery(gallery) {
    const scene = gallery.querySelector('.scene');
    const frames = [...scene.querySelectorAll('.scene-frame')];
    const dots = scene.querySelectorAll('.scene-dots i');
    const caption = scene.querySelector('[aria-live]');
    let index = 0;
    function change(step) {
      frames[index].hidden = true;
      dots[index].classList.remove('current');
      index = (index + step + frames.length) % frames.length;
      frames[index].hidden = false;
      dots[index].classList.add('current');
      caption.textContent = `Photo ${index + 1} of ${frames.length}. ${showcase[index][1]}`;
    }
    scene.addEventListener('click', event => {
      const control = event.target.closest('[data-step]');
      if (control) change(Number(control.dataset.step));
    });
    scene.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        change(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    let start;
    scene.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch' && event.isPrimary && !event.target.closest('button')) start = event.clientX;
    });
    scene.addEventListener('pointercancel', () => { start = null; });
    scene.addEventListener('pointerup', event => {
      if (start == null || !event.isPrimary) return;
      const dx = event.clientX - start;
      if (Math.abs(dx) > 44) change(dx > 0 ? -1 : 1);
      start = null;
    });
  }

  function quickEstimate() {
    const choices = (items, name) => `<select name="${name}" required>${items.map(([id, label]) => option(id, label)).join('')}</select>${icon('down')}`;
    return `<form id="quick-estimate" class="container quick-estimate" aria-label="Quick estimate">
      <label>${icon('sparkle')}<span>Cleaning service</span>${choices(serviceOptions(), 'service')}</label>
      <label>${icon('pin')}<span>Location in Bulacan</span>${choices([['', 'Select city or town'], ...activeAreas().map(area => [area.id, area.name])], 'area')}</label>
      <label>${icon('size')}<span>Floor area</span><input name="sqm" type="number" inputmode="decimal" value="${sampleSize}" min="0.01" max="10000" step="0.01" required><small>sqm</small></label>
      <label>${icon('clock')}<span>Duration</span>${choices(durations.map(hours => [hours, `${hours} hours`]), 'duration')}</label>
      ${submit('Get Estimate', 'arrow')}
    </form>`;
  }

  function home() {
    const coverage = areaGroups.map(group => {
      const count = group.items.filter(item => item.enabled).length;
      const label = group.label.toLowerCase();
      return `${count} ${count === 1 ? label.replace(/ies$/, 'y') : label}`;
    }).join(' and ');
    const steps = [['Choose your service', 'Compare what each package covers, from regular upkeep to a deep clean.'], ['Check the price', 'Select your town, floor area and duration to see an estimate.'], ['Pick a schedule', 'Choose a date and time. Add photos of any areas that need extra attention.']];
    const reviews = [
      ['Mae R.', 'Malolos City', 'The living room felt so much fresher. I also appreciated knowing what was included before booking.'],
      ['Paolo M.', 'Meycauayan City', 'Seeing the estimate upfront made it easy to plan a deep clean for our condo.'],
      ['Anna C.', 'Baliwag City', 'It was easy to choose a schedule for our move. The checklist made it clear what to prepare.'],
    ];
    return `<section class="hero"><div class="container hero-grid">
      <div class="hero-copy">
        <a class="hero-label" href="#/service-areas">${icon('pin')} Serving Bulacan only ${icon('chevron')}</a>
        <h1 tabindex="-1">A cleaner home.<br> <span>More time <em>for you.<svg viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 17Q80 -2 210 5Q225 7 213 12Q102 8 9 24Q3 24 3 17Z"/></svg></em></span></h1>
        <p class="hero-description">From regular upkeep to deep cleaning, find the right service for your house, condo or apartment in Bulacan.</p>
        <div class="button-row">${link('Book a Cleaning', '/booking', 'primary', 'arrow')}${link('Explore Services', '/services', 'outline')}</div>
      </div>
      ${homeGallery()}
      </div>${quickEstimate()}</section>
      <section class="section home-services"><div class="container">
        <div class="heading-row">${sectionHeading('OUR SERVICES', 'Cleaning for every need') }${textLink('View all services', '/services')}</div>
        <div class="card-grid three">${services.slice(0, 3).map(service => serviceCard(service, true)).join('')}</div>
      </div></section>
      <section class="section soft-section"><div class="container split-section"><div class="feature-photo">${photo('care', showcase[1][1])}</div><div>
        ${sectionHeading(`WHY CHOOSE ${business.name.toUpperCase()}`, 'Care that fits your home', `We serve ${coverage} in Bulacan. Tell us which rooms need attention and choose a three- or six-hour visit.`)}
        <div class="benefit-list">${benefits.map(item => `<div><span class="icon-tile">${icon(item.icon)}</span><div><h3>${item.title}</h3><p>${item.text}</p></div></div>`).join('')}</div>
        ${textLink('Get to know us', '/about')}
      </div></div></section>
      <section class="section"><div class="container"><div class="center-heading">${sectionHeading('HOW IT WORKS', 'A clean home in three steps')}</div><ol class="steps-grid">${steps.map(([title, copy], index) => `<li><span class="step-number">${index + 1}</span><h3>${title}</h3><p>${copy}</p></li>`).join('')}</ol></div></section>
      <section class="section soft-section"><div class="container"><div class="center-heading">${sectionHeading('DEMO TESTIMONIALS', 'What a clean can feel like', 'Fictional reviews for this website demonstration.')}</div><div class="card-grid three">${reviews.map(([name, city, quote]) => `<figure class="review-card"><span class="stars" aria-label="Sample rating of 5 out of 5">★★★★★</span><blockquote>“${quote}”</blockquote><figcaption><span class="initial">${name[0]}</span><span><strong>${name}</strong><small>${city} · Sample review</small></span></figcaption></figure>`).join('')}</div></div></section>
      ${callToAction()}`;
  }

  function about() {
    return `${pageIntro('About Us', `Meet ${brandName}, a home cleaning service for households in Bulacan.`)}
      <section class="section"><div class="container split-section"><div>
        ${sectionHeading('OUR APPROACH', 'More time for the things that matter.', `A well-kept home takes time. ${business.name} makes it easier to choose the right cleaning service, understand what’s included, and plan your visit.`)}
        <div class="two-columns about-points"><div><h3>Our mission</h3><p>Make professional home cleaning straightforward, with clear scopes, accessible pricing and flexible booking.</p></div><div><h3>Our vision</h3><p>Be a dependable home-care partner for Bulacan households at every stage of life.</p></div></div>
      </div><div class="feature-photo team-photo">${photo('team', 'A group in blue cleaning aprons with a vacuum, mop and cleaning supplies', true)}</div></div></section>
      <section class="section soft-section"><div class="container">${sectionHeading('OUR VALUES', 'What you can expect from us.')}
        <div class="card-grid three">${[['heart','Respect for your space','We take care around personal belongings and follow the access instructions you share.'], ['shield','Care in the details','A clear checklist sets expectations before your visit and guides how each room is cleaned.'], ['message','Straightforward communication','You can review package details and your estimated package price, then ask us about anything that needs clarification.']].map(([symbol, title, copy]) => `<article class="info-card"><span class="icon-tile">${icon(symbol)}</span><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
      </div></section>${callToAction()}`;
  }

  function servicesPage() {
    return `${pageIntro('Cleaning Services', 'Compare cleaning packages for everyday upkeep, detailed cleaning and special occasions.')}
      <section class="section"><div class="container"><div class="page-toolbar">${note(priceNote)}${link('Calculate Your Price', '/pricing', 'outline', 'calculator')}</div><div class="card-grid three">${services.map(service => serviceCard(service)).join('')}</div></div></section>${callToAction()}`;
  }

  function serviceAreas() {
    const groups = areaGroups.filter(group => group.items.some(item => item.enabled)).map(group => `<section class="area-group">
      <h2>${group.label}</h2><div class="area-grid">
        ${group.items.filter(area => area.enabled).map(area => `<a class="area-card" href="${href('/pricing', { area: area.id })}">
          <span class="icon-tile small">${icon('pin')}</span>
          <span><strong>${html(area.name)}</strong><small>Get an estimate</small>
            ${area.description ? `<small>${html(area.description)}</small>` : ''}</span>
          ${icon('arrow')}
        </a>`).join('')}
      </div></section>`).join('');
    return `${pageIntro('Service Areas', 'We serve Bulacan only. Select your city or municipality to estimate the price of your cleaning package.')}
      <div class="container area-directory">
        ${groups}
        <div class="page-toolbar">${note(areaNote)}${link('Contact Us', '/contact', 'outline', 'arrow', { topic: 'Service availability' })}</div>
      </div>`;
  }

  function option(value, label, selectedValue) {
    return `<option value="${html(value)}"${value === selectedValue ? ' selected' : ''}>${html(label)}</option>`;
  }

  function selectField(name, label, options, selected, placeholder = '', extraClass = '') {
    return `<label class="field ${extraClass}"><span>${label}</span><select name="${name}" required>${placeholder ? option('', placeholder, selected) : ''}${options.map(([id, title]) => option(id, title, selected)).join('')}</select></label>`;
  }

  function inputField(name, label, attributes = '', extraClass = '') {
    return `<label class="field ${extraClass}"><span>${label}</span><input name="${name}" ${attributes}></label>`;
  }

  function textArea(name, label, placeholder = '', required = false) {
    return `<label class="field full"><span>${label}</span><textarea name="${name}" placeholder="${html(placeholder)}" ${required ? 'required' : ''} rows="4" maxlength="1200"></textarea></label>`;
  }

  const serviceOptions = () => services.map(service => [service.id, service.name]);
  function areaField(selected, booking) {
    const groups = areaGroups.map(group => {
      const options = group.items.filter(area => area.enabled).map(area => option(area.id, area.name, selected));
      return options.length ? `<optgroup label="${group.label}">${options.join('')}</optgroup>` : '';
    }).join('');
    return `<label class="field"><span>${booking ? 'City / Municipality' : 'Service Location'} <small>(Bulacan)</small></span>
      <select name="area" required>${option('', 'Select a city or municipality', selected)}${groups}</select></label>`;
  }
  const numberValue = value => value && Number(value) > 0 && Number(value) <= 10000 ? html(Number(value)) : '';

  function quoteInputs(params, booking) {
    const service = params.get('service') || (booking ? '' : services[0].id);
    const areaId = params.get('area') || (booking ? '' : activeAreas()[0].id);
    const hours = params.get('duration') ?? String(durations[0]);
    const size = params.has('sqm') ? numberValue(params.get('sqm')) : booking ? '' : String(sampleSize);
    return `${selectField('service', 'Cleaning Service Type', serviceOptions(), service, 'Choose a cleaning service')}
      ${selectField('duration', 'Cleaning Duration', durations.map(hours => [String(hours), `${hours} hours`]), hours)}
      ${inputField('sqm', 'Floor Area (sqm)', `type="number" inputmode="decimal" min="0.01" max="10000" step="0.01" value="${size}" placeholder="e.g. 40" required`)}
      ${areaField(areaId, booking)}`;
  }

  function addOnControls(params) {
    const selected = (params.get('extras') ?? '').split(',');
    return `<fieldset class="addons"><legend>Additional services <span>(optional)</span></legend>
      <div class="addons-list">${addOns.map(item => `<label><input type="checkbox" name="extras" value="${item.id}" ${selected.includes(item.id) ? 'checked' : ''}><span>${html(item.name)}</span></label>`).join('')}</div>
    </fieldset>`;
  }

  const submit = (label, symbol = 'arrow', attributes = '') => `<button class="button button-primary" type="submit" ${attributes}>${label}${icon(symbol)}</button>`;

  function pricing(params) {
    return `${pageIntro('Cleaning Price Calculator', 'Choose a service and duration, then enter your floor area and location in Bulacan.', 'Pricing')}
      <section class="section form-section"><div class="container layout-with-sidebar">
      <form id="estimate-form" class="form-card" autocomplete="off" data-quote-form>
        <div class="form-card-title"><span class="icon-tile">${icon('calculator')}</span><div><h2>Build your estimate</h2><p>Try different options to see your sample package price.</p></div></div>
        <div class="field-grid estimate-fields">${quoteInputs(params, false)}</div>${addOnControls(params)}
      </form>
      <aside class="summary-card package-summary" aria-label="Package estimate"><h2>Your package</h2><div id="quote-output" aria-live="polite"></div>
        ${note(priceNote)}<a id="estimate-book" class="button button-primary" href="#/booking">Continue to Booking${icon('arrow')}</a>
        ${textLink('Compare cleaning services', '/services')}
      </aside></div></section>`;
  }

  function businessToday() {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: business.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts();
    const get = type => parts.find(part => part.type === type).value;
    return `${get('year')}-${get('month')}-${get('day')}`;
  }

  const phoneField = () => inputField('phone', 'Contact Number', 'type="tel" inputmode="tel" placeholder="e.g. 0917 000 0000" maxlength="25" required');
  const nameField = () => inputField('customerName', 'Full Name', 'placeholder="e.g. Juan Dela Cruz" maxlength="100" required');
  const emailField = () => inputField('email', 'Email Address <small>(optional)</small>', 'type="email" placeholder="name@example.com" maxlength="160"');

  function bookingPage(params) {
    return `${pageIntro('Book a Cleaning', 'Choose a service and a date for your home in Bulacan. You can also attach photos to show the team what needs cleaning.')}
      <section class="section form-section"><div class="container layout-with-sidebar booking-layout">
      <form id="booking-form" class="form-card" autocomplete="off" data-quote-form>
        ${note('Demo only. Please use fictional contact and address details.')}
        <fieldset><legend>Customer information</legend><div class="field-grid">${nameField()}${phoneField()}${emailField()}</div></fieldset>
        <fieldset><legend>Service details</legend><div class="field-grid">${quoteInputs(params, true)}
          ${inputField('address', 'Complete Service Address', 'placeholder="Unit, building or house number, street and barangay" maxlength="220" required', 'full')}
          ${inputField('date', 'Preferred Booking Date', `type="date" min="${businessToday()}" required`)}
          ${selectField('time', 'Preferred Time (PHT)', times.map(slot => [slot.id, slot.label]), '', 'Choose a time')}
          ${photos.pickerMarkup(icon('camera'))}
          ${textArea('instructions', 'Additional Instructions <small>(optional)</small>', 'Anything the cleaning team should know?')}
        </div></fieldset>${addOnControls(params)}
      </form>
      <aside class="summary-card" aria-label="Booking summary"><h2>Booking summary</h2><div id="quote-output" aria-live="polite"></div>${note(priceNote)}
        <p class="form-feedback" id="booking-feedback" role="status"></p>${submit('Submit Booking', 'arrow', 'form="booking-form"')}
        <a href="#/tracking" class="text-link">Track an existing demo booking${icon('arrow')}</a></aside>
      </div></section>`;
  }

  function quoteData(form) {
    const data = new FormData(form);
    return {
      serviceId: data.get('service'), squareMeters: data.get('sqm'), duration: data.get('duration'),
      areaId: data.get('area'), selectedAddOns: data.getAll('extras'),
    };
  }

  const summaryRow = (label, value) => `<div><dt>${html(label)}</dt><dd>${html(value)}</dd></div>`;

  function photoRow(count) {
    return count ? summaryRow('Cleaning photos', `${count} attached`) : '';
  }

  function packageRows({ serviceName, size, duration, location, extras }) {
    return [
      summaryRow('Service', serviceName || 'Choose a service'),
      summaryRow('Floor area', size ? `${size} sqm` : 'Enter floor area'),
      summaryRow('Duration', `${duration} hours`),
      summaryRow('Location', location || 'Choose a location in Bulacan'),
      extras.length ? summaryRow('Add-ons', extras.join(', ')) : '',
    ].join('');
  }

  function updateQuote(form) {
    const input = quoteData(form);
    const validSize = form.elements.sqm.validity.valid;
    const result = validSize ? estimate(input) : null;
    const output = document.querySelector('#quote-output');
    const isBooking = form.id === 'booking-form';
    const selection = result ?? {
      serviceName: services.find(item => item.id === input.serviceId)?.name,
      size: validSize && input.squareMeters, duration: input.duration,
      location: areaName(input.areaId),
      extras: addOns.filter(item => input.selectedAddOns.includes(item.id)).map(item => item.name),
    };
    let rows = packageRows(selection);
    if (isBooking) {
      const { date, time, address } = form.elements;
      rows += summaryRow('Service address', address.value.trim() || 'Enter your address');
      rows += summaryRow('Preferred date', date.validity.valid && date.value ? dateLabel(date.value) : 'Choose a date');
      rows += summaryRow('Preferred time', time.value ? `${timeLabel(time.value)} PHT` : 'Choose a time');
      rows += photoRow(photoPicker.count);
    }
    output.innerHTML = `<dl class="booking-review">${rows}</dl>
      <div class="total"><span>Estimated package price</span><strong>${result ? formatMoney(result.total) : '—'}</strong></div>`;
    const bookingLink = document.querySelector('#estimate-book');
    if (bookingLink) {
      bookingLink.hidden = !result;
      if (result) {
        bookingLink.href = href('/booking', {
          service: input.serviceId, area: input.areaId, sqm: result.size,
          duration: result.duration, extras: input.selectedAddOns.join(','),
        });
      }
    }
  }

  function bookedPackage(booking) {
    return `<dl class="booking-review">
      ${packageRows(booking)}
      ${summaryRow('Preferred date', dateLabel(booking.date))}
      ${summaryRow('Preferred time', `${timeLabel(booking.time)} PHT`)}
      ${photoRow(photos.countFor(booking.reference))}
      ${summaryRow('Estimated package price', formatMoney(booking.total))}
    </dl>`;
  }

  function confirmation(reference) {
    const booking = demoApi.findBooking(reference);
    if (!booking) return `${pageIntro('Booking confirmation', 'Find a sample reference in the booking tracker.')}
      <section class="section"><div class="container">${link('Open Booking Tracker', '/tracking', 'primary', 'arrow')}</div></section>`;
    return `<section class="section result-section"><div class="container"><article class="result-card">
      <span class="success-mark">${icon('check')}</span><p class="eyebrow">DEMO BOOKING</p><h1 tabindex="-1">Booking request received</h1>
      <p>This is a demo booking. The service provider confirms the schedule and final quotation separately.</p>
      <div class="ref-box"><span>Sample booking reference</span><strong>${html(booking.reference)}</strong></div>
      ${bookedPackage(booking)}
      <div class="button-row">${link('Track Demo Booking', '/tracking', 'primary', 'arrow', { ref: booking.reference })}${link('Back to Home', '/', 'outline')}</div>
      </article></div></section>`;
  }

  function trackingResult(reference) {
    if (!reference) return `<div class="empty-panel">${icon('clipboard')}<h2>Look up a booking</h2><p>Enter a demo reference to see booking details and the status timeline.</p></div>`;
    const booking = demoApi.findBooking(reference);
    if (!booking) return `<div class="empty-panel">${icon('search')}<h2>Reference not found</h2><p>Check the reference or try the sample booking.</p></div>`;
    const currentIndex = statuses.indexOf(booking.status);
    const steps = statuses.map((status, index) => {
      const state = index === currentIndex ? 'current' : index < currentIndex ? 'done' : 'future';
      return `<li class="timeline-step ${state}" ${state === 'current' ? 'aria-current="step"' : ''}><span class="timeline-dot">${state === 'done' ? icon('check') : index + 1}</span><div><strong>${status}</strong><small>${state === 'current' ? 'Current demo status' : state === 'done' ? 'Demo step finished' : 'Upcoming demo step'}</small></div></li>`;
    }).join('');
    return `<div class="tracking-header"><div><p class="eyebrow">DEMONSTRATION DATA</p><h2>${html(booking.reference)}</h2></div>${statusPill(booking.status)}</div>
      ${bookedPackage(booking)}
      <h3>Status timeline</h3><ol class="timeline">${steps}</ol>`;
  }

  function tracking(params) {
    const reference = params.get('ref') ?? '';
    return `${pageIntro('Track Booking', 'Use a demonstration reference to see an example of how a cleaning booking progresses.')}
      <section class="section form-section"><div class="container layout-with-sidebar tracking-layout"><form id="tracking-form" class="form-card" autocomplete="off">
        <div class="form-card-title"><span class="icon-tile">${icon('search')}</span><div><h2>Find your booking</h2><p>Demo records only</p></div></div>
        ${inputField('reference', 'Booking Reference', `value="${html(reference)}" placeholder="${demoReference}" maxlength="32" required`)}
        <div class="form-actions">${submit('Track Booking', 'search')}</div>
        <div class="demo-example"><span>Want to try it?</span><button type="button" class="text-link" data-sample-reference>Use ${demoReference}${icon('arrow')}</button></div>
      </form><div class="summary-card tracking-result" id="tracking-result" aria-live="polite">${trackingResult(reference)}</div></div></section>`;
  }

  function contact(params) {
    const requested = params.get('topic') ?? '';
    const topics = ['General inquiry', 'Service availability', 'Pricing question', 'Booking question'];
    const details = [['phone', 'Contact number', business.phone], ['mail', 'Email address', business.email], ['pin', 'Business address', business.address], ['message', 'Facebook page', business.facebook], ['clock', 'Business hours (sample)', business.hours]];
    return `${pageIntro('Contact Us', 'Ask about a cleaning package, confirm a service area or get help with a booking.')}
      <section class="section form-section"><div class="container layout-with-sidebar contact-layout">
      <form id="contact-form" class="form-card" autocomplete="off"><div class="form-card-title"><span class="icon-tile">${icon('message')}</span><div><h2>Send a message</h2><p>Demo form. Please use fictional information.</p></div></div>
        <div class="field-grid">${nameField()}${emailField()}${selectField('topic', 'Topic', topics.map(topic => [topic, topic]), topics.includes(requested) ? requested : topics[0], '', 'full')}${textArea('message', 'Message', 'How can we help?', true)}</div>
        <div class="form-actions"><p class="form-feedback" role="status"></p>${submit('Submit Demo Message')}</div>
      </form><aside class="summary-card contact-details"><h2>Contact details</h2><p>Editable demo contact information</p><dl>${details.map(([symbol, title, value]) => `<div><span class="icon-tile small">${icon(symbol)}</span><div><dt>${title}</dt><dd>${html(value)}</dd></div></div>`).join('')}</dl></aside>
      </div></section>`;
  }

  const adminTabs = [
    ['overview', 'Overview', 'dashboard'], ['services', 'Services', 'sparkle'], ['pricing', 'Pricing', 'calculator'],
    ['areas', 'Service Areas', 'pin'],
  ];

  function adminOverview(params) {
    const bookings = demoApi.listBookings();
    const active = demoApi.findBooking(params.get('booking') ?? '') ?? bookings[0];
    const metrics = [['Total bookings', bookings.length, 'clipboard'], ['Pending', bookings.filter(item => item.status === 'Pending').length, 'clock'], ['Confirmed', bookings.filter(item => item.status === 'Confirmed').length, 'calendar'], ['Completed', bookings.filter(item => item.status === 'Completed').length, 'check']];
    return `<div class="admin-metrics">${metrics.map(([caption, value, symbol]) => `<article><span class="icon-tile small">${icon(symbol)}</span><p>${caption}</p><strong>${value}</strong></article>`).join('')}</div>
      <div class="admin-bookings"><section class="admin-card"><div class="admin-card-heading"><h2>Recent bookings</h2><p>Demonstration records</p></div><div class="table-wrap"><table><thead><tr><th scope="col">Reference</th><th scope="col">Service</th><th scope="col">Date</th><th scope="col">Status</th><th scope="col">Details</th></tr></thead><tbody>
      ${bookings.map(booking => `<tr ${booking === active ? 'class="active-row"' : ''}><th scope="row">${html(booking.reference)}</th><td>${html(booking.serviceName)}</td><td>${dateLabel(booking.date)}</td><td>${statusPill(booking.status)}</td><td><a class="text-link" href="${href('/demo/admin', { booking: booking.reference })}" ${booking === active ? 'aria-current="true"' : ''} aria-label="View ${html(booking.reference)}">View ${icon('chevron')}</a></td></tr>`).join('')}</tbody></table></div></section>
      <section class="admin-card booking-detail"><h2>Booking details</h2><p class="detail-reference">${html(active.reference)}</p>
        <dl class="booking-review">
          ${summaryRow('Customer', active.customer)}
          ${packageRows(active)}
          ${summaryRow('Date', dateLabel(active.date))}
          ${summaryRow('Time', `${timeLabel(active.time)} PHT`)}
        </dl>
        <section class="booking-costs"><h3>Internal booking costs</h3>
          ${costBreakdown(adminPricing.costsFor(active.reference))}
        </section>
        ${photos.adminGallery(active.reference)}
        <form id="admin-status" autocomplete="off"><input type="hidden" name="reference" value="${html(active.reference)}">${selectField('status', 'Booking status', statuses.map(status => [status, status]), active.status)}${submit('Update Status', 'check')}</form>
        ${textLink('Open sample tracking', '/tracking', { ref: active.reference })}
      </section></div>`;
  }

  function costBreakdown(costs) {
    return `<dl class="booking-review cost-breakdown">
      ${summaryRow('Assigned staff', costs.staff)}
      ${summaryRow('Total labor', formatMoney(costs.labor))}
      ${summaryRow('Transportation', formatMoney(costs.transportation))}
      ${summaryRow('Cleaning supplies', formatMoney(costs.supplies))}
      ${summaryRow('Other expenses', formatMoney(costs.other))}
      ${summaryRow('Total internal cost', formatMoney(costs.internal))}
      ${summaryRow('Estimated business profit', formatMoney(costs.profit))}
      ${summaryRow('Customer package price', formatMoney(costs.total))}
    </dl>`;
  }

  function moneyField(name, label, value, min = 0) {
    return inputField(name, label, `type="number" min="${min}" max="1000000" step="0.01" inputmode="decimal" value="${html(value)}" required`);
  }

  function pricingManager() {
    const settings = adminPricing.getRules();
    const params = new URLSearchParams();
    const prices = services.map(service => {
      const plan = settings.packages[service.id];
      const packageFields = durations.map(hours => {
        const quote = adminPricing.standardPackage(settings, service.id, hours);
        return inputField(`price-${service.id}-${hours}`, `${hours}-hour price`,
          `type="number" step="0.01" inputmode="decimal" min="${quote.internal}" value="${quote.total}" data-package="${service.id}" data-hours="${hours}" required`);
      }).join('');
      return `<fieldset class="package-row"><legend>${html(service.name)}</legend><div class="package-inputs">
        ${moneyField(`rate-${service.id}`, 'Supplies / sqm', plan.perSqm)}
        ${moneyField(`profit-${service.id}`, 'Target profit', plan.profit)}
        ${packageFields}
      </div></fieldset>`;
    }).join('');

    return `<form id="admin-pricing" class="pricing-workspace" autocomplete="off">
      <div class="rule-groups">
        <section class="admin-card rule-panel">
          <h2>Staffing &amp; expenses</h2>
          <p>Internal demo settings in Philippine pesos. Each visit includes the transport minimum once.</p>
          <div class="field-grid">
            ${moneyField('salary', 'Salary per staff member', settings.salary)}
            ${moneyField('transport', 'Minimum transportation', settings.transport, adminPricing.minimumTransport)}
            ${durations.map(hours => inputField(`staff-${hours}`, `Staff for ${hours} hours`,
              `type="number" min="1" max="100" step="1" value="${settings.staff[hours]}" required`)).join('')}
            ${moneyField('supplies', 'Base cleaning supplies', settings.supplies)}
            ${moneyField('other', 'Other operating expenses', settings.other)}
          </div>
          ${textLink('Manage location adjustments', '/demo/admin', { view: 'areas' })}
        </section>
        <section class="admin-card rule-panel">
          <h2>Service packages</h2>
          <p>Prices cover ${sampleSize} sqm with the standard transport allowance. Edit either price or the shared profit target to update both durations.</p>
          ${prices}
        </section>
        <section class="admin-card rule-panel">
          <h2>Add-on expenses</h2><p>Selected add-ons increase other operating expenses.</p>
          <div class="addon-expenses">${addOns.map(item => moneyField(`expense-${item.id}`, html(item.name), settings.addOns[item.id])).join('')}</div>
        </section>
      </div>
      <aside class="admin-card rule-panel cost-preview">
        <h2>Internal cost preview</h2><p>Try a booking with the current inputs.</p>
        <div class="field-grid">${quoteInputs(params, false)}</div>
        <details><summary>Preview with add-ons</summary>${addOnControls(params)}</details>
        <div id="cost-preview" aria-live="polite"></div>
        <p class="form-feedback" role="status"></p>
        ${submit('Save Pricing Settings', 'check')}
      </aside>
    </form>`;
  }

  function readPricingRules(form) {
    const number = name => form.elements.namedItem(name).valueAsNumber;
    const settings = {
      salary: number('salary'), transport: number('transport'), supplies: number('supplies'), other: number('other'),
      staff: {}, packages: {}, addOns: {},
    };
    for (const hours of durations) settings.staff[hours] = number(`staff-${hours}`);
    for (const service of services) {
      settings.packages[service.id] = {
        perSqm: number(`rate-${service.id}`),
        profit: number(`profit-${service.id}`),
      };
    }
    for (const item of addOns) settings.addOns[item.id] = number(`expense-${item.id}`);
    return settings;
  }

  function updatePricingPreview(form, changed) {
    const settings = readPricingRules(form);
    const output = form.querySelector('#cost-preview');
    const feedback = form.querySelector('.form-feedback');
    feedback.textContent = '';

    // The two editable standard prices are alternate ways to set the same profit target.
    const serviceId = changed?.dataset.package;
    if (serviceId) {
      const reference = adminPricing.standardPackage(settings, serviceId, Number(changed.dataset.hours));
      const profit = Math.round((changed.valueAsNumber - reference.internal) * 100) / 100;
      if (profit >= 0 && profit <= 1000000 && changed.validity.valid) {
        form.elements.namedItem(`profit-${serviceId}`).value = profit;
        settings.packages[serviceId].profit = profit;
      } else {
        output.innerHTML = '';
        feedback.textContent = `Enter a package price of at least ${formatMoney(reference.internal)} and a target profit up to ₱1,000,000.`;
        return;
      }
    }

    if (!adminPricing.validRules(settings)) {
      output.innerHTML = '';
      feedback.textContent = 'Use valid costs, at least one staff member and a minimum of ₱500 for transportation.';
      return;
    }

    for (const field of form.querySelectorAll('[data-package]')) {
      const quote = adminPricing.standardPackage(settings, field.dataset.package, Number(field.dataset.hours));
      field.min = quote.internal;
      field.max = Math.round((quote.internal + 1000000) * 100) / 100;
      if (field !== changed) field.value = quote.total;
    }
    const costs = adminPricing.preview(quoteData(form), settings);
    output.innerHTML = costs ? costBreakdown(costs) : '<p>Choose a valid sample booking to preview its costs.</p>';
  }

  function savePricing(form) {
    if (!form.reportValidity()) return;
    const settings = readPricingRules(form);
    const feedback = form.querySelector('.form-feedback');
    if (!adminPricing.saveRules(settings)) {
      feedback.textContent = 'Review the costs and staff counts before saving.';
      return;
    }
    feedback.textContent = 'Pricing saved for new estimates in this tab.';
  }

  function areaControls(selection) {
    const adjustment = adminPricing.area(selection.id);
    const minimum = adminPricing.getRules().transport;
    const sources = [['sample', 'Sample value'], ['grab', 'Grab estimate'], ['indrive', 'inDrive estimate']];
    return `<label class="availability"><input name="enabled" type="checkbox" ${selection.enabled ? 'checked' : ''}> Open for bookings</label>
      ${selectField('source', 'Fare reference', sources, adjustment.source || 'sample')}
      ${inputField('fare', 'Full fare estimate (PHP) <small>(optional)</small>',
        `type="number" inputmode="decimal" min="0" max="1000000" step="0.01" placeholder="Enter quoted total" value="${html(adjustment.fare)}"`)}
      ${moneyField('extra', 'Additional transportation (PHP)', adjustment.extra)}
      <p class="rule-help">Enter a sample fare to calculate the amount above ${formatMoney(minimum)}, or edit the additional amount directly.</p>
      <div class="transport-total">Internal transportation <strong id="transport-total">${formatMoney(minimum + adjustment.extra)}</strong></div>
      <label class="field"><span>Public coverage note <small>(optional)</small></span>
        <textarea name="description" rows="3" maxlength="150">${html(selection.description)}</textarea>
      </label>`;
  }

  function adminManager(view, params) {
    if (view === 'pricing') return pricingManager();
    const configurations = {
      services: { collection: services, singular: 'service', title: 'Services management', description: 'Edit sample descriptions shown in the public service catalog.' },
      areas: { collection: areas, singular: 'area', title: 'Service area management', description: 'Manage availability and internal transportation for Bulacan. All adjustments are examples.' },
    };
    const config = configurations[view];
    const selection = config.collection.find(item => item.id === params.get('edit')) ?? config.collection[0];
    const itemOption = item => `<a class="manage-item ${item === selection ? 'selected' : ''}" href="${href('/demo/admin', { view, edit: item.id })}" ${item === selection ? 'aria-current="true"' : ''}><span><strong>${html(item.name)}</strong><small>${html(detail(item))}</small></span>${icon('chevron')}</a>`;

    function detail(item) {
      if (view === 'services') return item.description;
      const extra = adminPricing.area(item.id).extra;
      return item.enabled ? `${formatMoney(extra)} additional transportation` : 'Bookings paused';
    }

    const controls = view === 'areas' ? areaControls(selection) :
      `<label class="field"><span>Public description</span><textarea name="description" rows="4" maxlength="220" required>${html(selection.description)}</textarea></label>`;
    return `<div class="admin-card-heading manager-heading"><h2>${config.title}</h2><p>${config.description}</p></div><div class="admin-manage-grid">
      <div class="admin-card manage-list">${config.collection.map(itemOption).join('')}</div>
      <section class="admin-card booking-detail"><h2>Edit ${config.singular}</h2><p class="detail-reference">${html(selection.name)}</p>
        <form id="admin-edit" data-view="${view}" autocomplete="off"><input type="hidden" name="itemId" value="${html(selection.id)}">${controls}<p class="form-feedback" role="status"></p>${submit('Save Demo Changes', 'check')}</form>
      </section></div>`;
  }

  let adminMessage = '';

  function admin(params) {
    const view = adminTabs.some(([id]) => id === params.get('view')) ? params.get('view') : 'overview';
    return `<div class="admin-shell"><header class="admin-header"><div class="container">${brand()}${link('Back to Website', '/', 'outline', 'external')}</div></header>
      <main class="admin-main container" id="main-content" tabindex="-1"><aside class="admin-nav"><p class="eyebrow">DEMO WORKSPACE</p><nav aria-label="Admin navigation">
        ${adminTabs.map(([id, title, symbol]) => `<a href="${href('/demo/admin', { view: id === 'overview' ? '' : id })}" ${id === view ? 'aria-current="page"' : ''}>${icon(symbol)}${title}</a>`).join('')}</nav></aside>
      <div class="admin-content"><div class="admin-title"><p class="eyebrow">ADMIN PREVIEW</p><h1 tabindex="-1">${view === 'overview' ? 'Booking dashboard' : html(adminTabs.find(([id]) => id === view)[1])}</h1><p>Mock data and settings for this browser session. Reloading resets the demo.</p></div>
      <div id="admin-feedback" class="admin-feedback" role="status" ${adminMessage ? '' : 'hidden'}>${html(adminMessage)}</div>
      ${view === 'overview' ? adminOverview(params) : adminManager(view, params)}</div></main></div>`;
  }

  const routes = {
    '/': ['Home', home], '/about': ['About Us', about], '/services': ['Cleaning Services', servicesPage],
    '/pricing': ['Pricing', pricing], '/service-areas': ['Service Areas', serviceAreas],
    '/booking': ['Book a Cleaning', bookingPage], '/confirmation': ['Booking Confirmation', params => confirmation(params.get('ref') ?? '')],
    '/tracking': ['Track Booking', tracking], '/contact': ['Contact Us', contact],
  };

  function routeState() {
    const fragment = location.hash.slice(1) || '/';
    const queryPosition = fragment.indexOf('?');
    const path = queryPosition < 0 ? fragment : fragment.slice(0, queryPosition);
    return { path: path.replace(/\/$/, '') || '/', params: new URLSearchParams(queryPosition < 0 ? '' : fragment.slice(queryPosition + 1)) };
  }

  function render({ focus = true, preserveScroll = false } = {}) {
    photoPicker?.discard();
    photoPicker = null;
    const { path, params } = routeState();
    if (path === '/demo/admin') {
      app.innerHTML = admin(params);
      document.title = `Demo Admin | ${brandName}`;
    } else {
      const [title, view] = Object.hasOwn(routes, path) ? routes[path] : ['Page Not Found', () => `${pageIntro('Page not found', 'This page is unavailable in the prototype.')}
        <section class="section"><div class="container">${link('Back to Home', '/', 'primary', 'arrow')}</div></section>`];
      app.innerHTML = `${header(path)}<main id="main-content" tabindex="-1">${view(params)}</main>${footer()}`;
      document.title = path === '/' ? `${brandName} | Professional Home Cleaning` : `${title} | ${brandName}`;
    }
    const gallery = app.querySelector('.showcase');
    if (gallery) setupGallery(gallery);
    const quote = app.querySelector('[data-quote-form]');
    if (quote?.id === 'booking-form') photoPicker = photos.mount(quote, () => updateQuote(quote));
    if (quote) updateQuote(quote);
    const pricingForm = app.querySelector('#admin-pricing');
    if (pricingForm) updatePricingPreview(pricingForm);
    const selectedItem = app.querySelector('.manage-item.selected');
    if (selectedItem) selectedItem.scrollIntoView({ block: 'nearest' });
    if (!preserveScroll) window.scrollTo(0, 0);
    if (focus) app.querySelector('h1')?.focus({ preventScroll: true });
  }

  function setMenu(menu, expanded) {
    menu.setAttribute('aria-expanded', String(expanded));
    menu.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
    menu.innerHTML = icon(expanded ? 'close' : 'menu');
  }

  function showTracking(form, reference) {
    const normalized = reference.trim().toUpperCase();
    form.elements.reference.value = normalized;
    if (/^SC-DEMO-\d+$/.test(normalized)) history.replaceState(null, '', href('/tracking', { ref: normalized }));
    else history.replaceState(null, '', '#/tracking');
    document.querySelector('#tracking-result').innerHTML = trackingResult(normalized);
  }

  function setValidation(field, valid, error) {
    if (!field) return;
    field.setCustomValidity(valid ? '' : error);
  }

  function validateText(form, name, error) {
    const field = form.elements.namedItem(name);
    if (field) setValidation(field, Boolean(field.value.trim()), error);
  }

  function handleBooking(form) {
    if (photoPicker.busy) return;
    validateText(form, 'customerName', 'Enter a full name.');
    validateText(form, 'address', 'Enter a complete service address.');
    const phone = form.elements.phone.value.trim();
    const digits = phone.replace(/\D/g, '').length;
    setValidation(form.elements.phone, /^\+?[0-9 ()-]+$/.test(phone) && digits >= 7 && digits <= 15, 'Enter a valid contact number with 7 to 15 digits.');
    form.elements.date.min = businessToday();
    if (!form.reportValidity()) return;
    const input = quoteData(form);
    const record = demoApi.createBooking(input, form.elements.date.value, form.elements.time.value);
    if (!record) {
      document.querySelector('#booking-feedback').textContent = 'Complete the price estimate before submitting.';
      return;
    }
    photoPicker.attach(record.reference);
    form.reset();
    location.hash = href('/confirmation', { ref: record.reference });
  }

  function handleContact(form) {
    validateText(form, 'customerName', 'Enter a full name.');
    validateText(form, 'message', 'Enter a message.');
    if (!form.reportValidity()) return;
    const topic = form.elements.topic.value;
    if (demoApi.submitContact()) {
      form.reset();
      form.elements.topic.value = topic;
      form.querySelector('.form-feedback').textContent = 'Demo message accepted. This form simulates a submission.';
    }
  }

  function handleAdminEdit(form) {
    const data = new FormData(form);
    const id = data.get('itemId');
    const view = form.dataset.view;
    if (view === 'services') validateText(form, 'description', 'Enter a short description.');
    if (!form.reportValidity()) return;

    if (view === 'services') demoApi.updateService(id, { description: data.get('description').trim() });
    if (view === 'areas') {
      const saved = adminPricing.updateArea(id, {
        description: data.get('description').trim(), enabled: data.has('enabled'),
        extra: Number(data.get('extra')), source: data.get('source'),
        fare: data.get('fare') === '' ? null : Number(data.get('fare')),
      });
      if (!saved) {
        form.querySelector('.form-feedback').textContent = 'Keep at least one service location open and check the adjustment.';
        return;
      }
    }
    adminMessage = 'Demo changes saved for this session.';
    render({ focus: false, preserveScroll: true });
    document.querySelector('#admin-edit button[type="submit"]').focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    if (event.target.closest('.skip-link')) {
      event.preventDefault();
      app.querySelector('main')?.focus();
    }
    const photoButton = event.target.closest('.photo-view');
    if (photoButton) photos.openViewer(photoButton);
    const menu = event.target.closest('.menu-toggle');
    if (menu) {
      setMenu(menu, menu.getAttribute('aria-expanded') !== 'true');
      return;
    }
    if (event.target.closest('.main-nav a') || !event.target.closest('.site-header')) {
      const openMenu = app.querySelector('.menu-toggle[aria-expanded="true"]');
      if (openMenu) {
        setMenu(openMenu, false);
        if (event.target.closest('a')?.hash === location.hash) app.querySelector('h1')?.focus();
      }
    }
    if (event.target.closest('[data-sample-reference]')) showTracking(document.querySelector('#tracking-form'), demoReference);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const menu = app.querySelector('.menu-toggle[aria-expanded="true"]');
    if (menu) {
      setMenu(menu, false);
      menu.focus();
    }
  });

  function handleQuoteChange(event) {
    const field = event.target;
    field.setCustomValidity?.('');
    if (field.form?.id === 'admin-pricing') updatePricingPreview(field.form, field);
    if (field.form?.id === 'admin-edit' && ['fare', 'extra'].includes(field.name)) {
      const { fare, extra } = field.form.elements;
      const minimum = adminPricing.getRules().transport;
      if (field === fare) {
        extra.value = fare.value === '' ? 0 : adminPricing.additionalTransport(fare.valueAsNumber, minimum);
      } else {
        fare.value = '';
      }
      const valid = fare.validity.valid && extra.validity.valid;
      document.querySelector('#transport-total').textContent = valid ? formatMoney(minimum + extra.valueAsNumber) : '—';
    }
    const quote = field.closest('[data-quote-form]');
    if (quote && ['sqm', 'service', 'duration', 'area', 'extras', 'date', 'time', 'address'].includes(field.name)) updateQuote(quote);
  }

  document.addEventListener('input', handleQuoteChange);
  document.addEventListener('change', handleQuoteChange);

  document.addEventListener('submit', event => {
    const form = event.target;
    event.preventDefault();
    if (form.id === 'quick-estimate') {
      location.hash = href('/pricing', Object.fromEntries(new FormData(form)));
      return;
    }
    if (form.id === 'booking-form') handleBooking(form);
    if (form.id === 'contact-form') handleContact(form);
    if (form.id === 'tracking-form') showTracking(form, form.elements.reference.value);
    if (form.id === 'admin-status') {
      const { reference, status } = form.elements;
      const selectedReference = reference.value;
      demoApi.updateStatus(selectedReference, status.value);
      history.replaceState(null, '', href('/demo/admin', { booking: selectedReference }));
      adminMessage = 'Demo status updated.';
      render({ focus: false, preserveScroll: true });
      document.querySelector('#admin-status button[type="submit"]').focus({ preventScroll: true });
    }
    if (form.id === 'admin-edit') handleAdminEdit(form);
    if (form.id === 'admin-pricing') savePricing(form);
  });

  // Keep the picker in this script so a missing photo script cannot block booking.
  // Only in-memory previews are retained. Original files never enter booking records.
  function createPhotoTools() {
    const maxCount = 5;
    const maxMB = 10;
    const formats = ['image/jpeg', 'image/png', 'image/webp'];
    const submitted = new Map();

    async function makePreview(file) {
      // Re-encode only the visible pixels, without original filenames or camera metadata.
      const image = await createImageBitmap(file);
      try {
        const scale = Math.min(1, 1440 / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext('2d');
        context.fillStyle = 'white';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.86));
        return URL.createObjectURL(blob);
      } finally {
        image.close();
      }
    }

    function gallery(urls, editable = false) {
      return urls.map((url, index) => `<div class="photo-item">
        <button type="button" class="photo-view" aria-label="Enlarge cleaning photo ${index + 1}">
          <img src="${url}" alt="Area to clean, photo ${index + 1}">
        </button>
        ${editable ? `<button type="button" class="photo-remove" data-remove-photo="${index}" aria-label="Remove photo ${index + 1}">×</button>` : ''}
      </div>`).join('');
    }

    function openViewer(button) {
      const thumbnail = button.querySelector('img');
      const viewer = document.createElement('dialog');
      viewer.className = 'photo-dialog';
      viewer.setAttribute('aria-label', thumbnail.alt);
      viewer.innerHTML = `<div><strong>${thumbnail.alt}</strong><button type="button" aria-label="Close photo">×</button></div>`;
      viewer.append(thumbnail.cloneNode());
      button.closest('main').append(viewer);
      viewer.addEventListener('click', event => {
        if (event.target === viewer || event.target.closest('button')) viewer.close();
      });
      viewer.addEventListener('close', () => viewer.remove(), { once: true });
      viewer.showModal();
    }

    function pickerMarkup(cameraIcon) {
      return `<div class="photo-field full">
        <div class="photo-heading"><span>Photos of areas to clean <small>(optional)</small></span>
          <span class="photo-count" role="status">0 of ${maxCount}</span>
        </div>
        <label class="photo-picker">
          <input type="file" name="photos" accept="${formats.join(',')}" multiple aria-label="Add photos of areas to clean" aria-describedby="photo-limits photo-hint">
          <span class="icon-tile">${cameraIcon}</span>
          <span><strong>Choose photos</strong><small id="photo-limits">JPG, PNG or WebP · Up to ${maxMB} MB each</small></span>
        </label>
        <div class="photo-grid"></div>
        <p class="photo-error" role="alert"></p>
        <p id="photo-hint">For this demo, use sample photos. Previews stay in this tab and clear on reload.</p>
      </div>`;
    }

    function mount(form, onChange) {
      const input = form.elements.photos;
      const submit = document.querySelector('[form="booking-form"]');
      const counter = form.querySelector('.photo-count');
      const grid = form.querySelector('.photo-grid');
      const message = form.querySelector('.photo-error');
      const selected = [];
      let busy = false;

      function refresh() {
        counter.textContent = busy ? 'Preparing…' : `${selected.length} of ${maxCount}`;
        input.disabled = busy || selected.length === maxCount;
        input.closest('label').hidden = selected.length === maxCount;
        submit.disabled = busy;
        grid.innerHTML = gallery(selected.map(item => item.url), true);
        onChange();
      }

      input.addEventListener('change', async () => {
        const files = [...input.files];
        input.value = '';
        if (!files.length || busy) return;
        busy = true;
        message.textContent = '';
        refresh();
        const errors = new Set();
        try {
          // Decode one image at a time to limit peak memory on phones.
          for (const file of files) {
            if (!form.isConnected) break;
            if (selected.length >= maxCount) {
              errors.add(`Up to ${maxCount} photos fit in a booking. Remove one to add another.`);
              break;
            }
            if (!formats.includes(file.type)) {
              errors.add('Choose JPG, PNG or WebP images.');
              continue;
            }
            if (file.size > maxMB * 1024 * 1024) {
              errors.add(`Each photo must be ${maxMB} MB or smaller.`);
              continue;
            }
            const key = `${file.name}/${file.size}/${file.lastModified}`;
            if (selected.some(item => item.key === key)) {
              errors.add('A duplicate photo was skipped.');
              continue;
            }
            try {
              const url = await makePreview(file);
              if (form.isConnected) selected.push({ key, url });
              else URL.revokeObjectURL(url);
            } catch {
              errors.add('One of the images could not be opened. Try another photo.');
            }
          }
        } finally {
          busy = false;
          if (form.isConnected) {
            message.textContent = [...errors].join(' ');
            refresh();
          }
        }
      });

      grid.addEventListener('click', event => {
        const remove = event.target.closest('[data-remove-photo]');
        if (!remove) return;
        const index = Number(remove.dataset.removePhoto);
        const [removed] = selected.splice(index, 1);
        URL.revokeObjectURL(removed.url);
        message.textContent = '';
        refresh();
        const buttons = grid.querySelectorAll('.photo-remove');
        (buttons[index] || buttons[index - 1] || input).focus();
      });

      return {
        get count() { return selected.length; },
        get busy() { return busy; },
        attach(reference) {
          if (selected.length) submitted.set(reference, selected.map(item => item.url));
          selected.length = 0;
        },
        discard() {
          for (const item of selected) URL.revokeObjectURL(item.url);
          selected.length = 0;
        },
      };
    }

    function adminGallery(reference) {
      const urls = submitted.get(reference);
      if (!urls?.length) return '';
      return `<section class="booking-photos">
        <h3>Areas to clean (${urls.length})</h3>
        <div class="photo-grid">${gallery(urls)}</div>
        <small>Select a photo to enlarge it.</small>
      </section>`;
    }

    return {
      pickerMarkup, mount, openViewer, adminGallery,
      countFor: reference => submitted.get(reference)?.length ?? 0,
    };
  }

  window.addEventListener('hashchange', () => {
    adminMessage = '';
    render();
  });
  render({ focus: false });
})();
