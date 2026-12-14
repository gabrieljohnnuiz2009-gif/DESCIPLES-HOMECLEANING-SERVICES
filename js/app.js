(() => {
  'use strict';

  const {
    business, services, areas, agents, addOns, statuses, times, demoReference,
    priceNote, areaNote, money, estimate, demoApi,
  } = window.SparkClean;
  const app = document.querySelector('#app');
  const brandName = `${business.name} ${business.descriptor}`;
  const formatMoney = value => money.format(value);
  const html = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const cityName = id => areas.find(area => area.id === id)?.name ?? '';
  const timeLabel = id => times.find(time => time.id === id)?.label ?? '';
  const dateLabel = iso => iso ? new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`)) : '';
  const nav = [
    ['/', 'Home'], ['/about', 'About Us'], ['/services', 'Cleaning Services'], ['/pricing', 'Pricing'],
    ['/service-areas', 'Service Areas'], ['/agents', 'Our Agents'], ['/booking', 'Book a Cleaning'], ['/contact', 'Contact Us'],
  ];

  const icons = {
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
    person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21v-2a4 4 0 0 1 4-4h7a4 4 0 0 1 4 4v2"/>',
    people: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2.5 20v-2.5A4.5 4.5 0 0 1 7 13h4a4.5 4.5 0 0 1 4.5 4.5V20M16 4a3.5 3.5 0 0 1 0 7m2 2a4.5 4.5 0 0 1 3.5 4.5V20"/>',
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
  const photo = (file, alt, eager = false) => `<img src="assets/${file}.webp" alt="${html(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const note = text => `<p class="note">${icon('info')}<span>${html(text)}</span></p>`;
  const statusClass = status => status.toLowerCase().replaceAll(' ', '-');
  const statusPill = status => `<span class="status-pill ${statusClass(status)}"><span></span>${html(status)}</span>`;

  function brand() {
    return `<a class="brand" href="#/" aria-label="${html(brandName)} home"><img src="assets/mark.svg" width="42" height="42" alt=""><span><strong>${html(business.name)}</strong><small>${html(business.descriptor)}</small></span></a>`;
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
        <div>${brand()}<p>Professional home cleaning for homes, condos and apartments in the Philippines.</p></div>
        <div><h2>Explore</h2><a href="#/about">About Us</a><a href="#/services">Cleaning Services</a><a href="#/pricing">Pricing Calculator</a><a href="#/service-areas">Service Areas</a></div>
        <div><h2>Bookings</h2><a href="#/booking">Book a Cleaning</a><a href="#/tracking">Track Booking</a><a href="#/agents">Our Agents</a><a href="#/contact">Contact Us</a></div>
        <div><h2>Demo access</h2><a href="#/demo/admin">Admin Dashboard Preview ${icon('external')}</a><p>All prices, profiles, reviews and booking records are examples for this prototype.</p></div>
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
      <div class="service-photo">${photo(service.photo, service.alt)}</div>
      <div class="service-content"><div class="service-top"><span class="icon-tile small">${icon(service.icon)}</span></div>
      <${titleTag}>${html(service.name)}</${titleTag}><p>${html(service.description)}</p>
      ${compact ? '' : `<p class="included-label">What’s included</p><ul class="check-list">${service.includes.map(item => `<li>${icon('check')}${html(item)}</li>`).join('')}</ul>`}
      <div class="service-bottom"><div><small>Demo price from</small><strong>${formatMoney(service.minimum)}</strong></div>${link(compact ? 'Book Service' : 'Book This Service', '/booking', 'outline', 'arrow', { service: service.id })}</div>
      </div></article>`;
  }

  const benefits = [
    { icon: 'shield', title: 'Clear cleaning checklists', text: 'See what each service covers before you submit a booking.' },
    { icon: 'tag', title: 'Upfront estimates', text: 'See the service minimum, location fee and any add-ons in one place.' },
    { icon: 'calendar', title: 'Flexible scheduling', text: 'Choose a preferred date and time so we know what works for you.' },
  ];

  function home() {
    const trust = [['shield', 'Professional Care', 'Clear cleaning checklists'], ['tag', 'Transparent Pricing', 'See your estimate upfront'], ['calendar', 'Flexible Booking', 'Pick a date and time'], ['pin', 'Metro Manila', 'Sample service coverage']];
    const steps = [['Choose your service', 'Pick the cleaning package that fits your home.'], ['Get an estimate', 'Enter your floor area, city and any extras.'], ['Request your schedule', 'Choose a date and time, then get a demo booking reference.']];
    const reviews = [
      ['Mae R.', 'Makati', 'The living room felt so much fresher. I also appreciated knowing what was included before booking.'],
      ['Paolo M.', 'Taguig', 'Seeing the estimate upfront made it easy to plan a deep clean for our condo.'],
      ['Anna C.', 'Pasig', 'It was easy to choose a schedule for our move. The checklist made it clear what to prepare.'],
    ];
    return `<section class="hero"><div class="container hero-grid">
      <div class="hero-copy"><p class="hero-label">${icon('sparkle')} PROFESSIONAL HOME CLEANING</p><h1 tabindex="-1">A Cleaner Home.<br> <span>A Better Way to Live.</span></h1>
      <p class="hero-description">Reliable, professional, and affordable home cleaning services designed to give you more time for what matters.</p>
      <div class="button-row">${link('Book a Cleaning', '/booking', 'primary', 'arrow')}${link('Explore Our Services', '/services', 'outline')}</div>
      <a class="hero-location" href="#/service-areas">${icon('pin')} Explore our Metro Manila service areas ${icon('chevron')}</a></div>
      <figure class="hero-visual">${photo('hero', 'A professional cleaner wipes down a coffee table in a bright living room', true)}<figcaption><span class="icon-tile">${icon('home')}</span><span><strong>Care for every kind of home</strong><small>Houses, condos &amp; apartments</small></span></figcaption></figure>
      </div></section>
      <div class="trust-strip"><div class="container trust-grid">${trust.map(([symbol, title, copy]) => `<div class="trust-item"><span class="icon-tile">${icon(symbol)}</span><div><strong>${title}</strong><small>${copy}</small></div></div>`).join('')}</div></div>
      <section class="section home-services"><div class="container">
        <div class="heading-row">${sectionHeading('CLEANING SERVICES', 'Find the right clean for your home.', 'From routine upkeep to a full reset, choose the amount of care your space needs.')}${link('View All Services', '/services', 'outline', 'arrow')}</div>
        <div class="card-grid three">${services.slice(0, 3).map(service => serviceCard(service, true)).join('')}</div>
      </div></section>
      <section class="section soft-section"><div class="container split-section"><div class="feature-photo">${photo('premium', 'A bright and neatly prepared bedroom with white linens')}</div><div>
        ${sectionHeading(`WHY CHOOSE ${business.name.toUpperCase()}`, 'A simpler way to take care of home.', `${brandName} helps households find a cleaning plan that fits their space, schedule and budget.`)}
        <div class="benefit-list">${benefits.map(item => `<div><span class="icon-tile">${icon(item.icon)}</span><div><h3>${item.title}</h3><p>${item.text}</p></div></div>`).join('')}</div>
        ${textLink('Get to know us', '/about')}
      </div></div></section>
      <section class="section"><div class="container"><div class="center-heading">${sectionHeading('HOW IT WORKS', 'A clean home in three steps.')}</div><ol class="steps-grid">${steps.map(([title, copy], index) => `<li><span class="step-number">${index + 1}</span><h3>${title}</h3><p>${copy}</p></li>`).join('')}</ol></div></section>
      <section class="section soft-section"><div class="container"><div class="center-heading">${sectionHeading('DEMO TESTIMONIALS', 'What a clean can feel like.', 'Fictional reviews for this website demonstration.')}</div><div class="card-grid three">${reviews.map(([name, city, quote]) => `<figure class="review-card"><span class="stars" aria-label="Sample rating of 5 out of 5">★★★★★</span><blockquote>“${quote}”</blockquote><figcaption><span class="initial">${name[0]}</span><span><strong>${name}</strong><small>${city} · Sample review</small></span></figcaption></figure>`).join('')}</div></div></section>
      ${callToAction()}`;
  }

  function about() {
    return `${pageIntro('About Us', `Meet ${brandName}, a home cleaning concept for households in the Philippines.`)}
      <section class="section"><div class="container split-section"><div>
        ${sectionHeading('OUR APPROACH', 'More time for the things that matter.', `A well-kept home takes time. ${business.name} makes it easier to choose the right cleaning service, understand what’s included, and plan your visit.`)}
        <div class="two-columns about-points"><div><h3>Our mission</h3><p>Make professional home cleaning straightforward, with clear scopes, accessible pricing and flexible booking.</p></div><div><h3>Our vision</h3><p>Be a dependable home-care partner for Philippine households at every stage of life.</p></div></div>
      </div><div class="feature-photo">${photo('hero', 'A cleaner carefully wipes down a coffee table in a condo living room')}</div></div></section>
      <section class="section soft-section"><div class="container">${sectionHeading('OUR VALUES', 'What you can expect from us.')}
        <div class="card-grid three">${[['heart','Respect for your space','We take care around personal belongings and follow the access instructions you share.'], ['shield','Care in the details','A clear checklist sets expectations before your visit and guides how each room is cleaned.'], ['message','Straightforward communication','You can review package details and an itemized estimate, then ask us about anything that needs clarification.']].map(([symbol, title, copy]) => `<article class="info-card"><span class="icon-tile">${icon(symbol)}</span><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
      </div></section>${callToAction()}`;
  }

  function servicesPage() {
    return `${pageIntro('Cleaning Services', 'Compare cleaning packages for everyday upkeep, detailed cleaning and special occasions.')}
      <section class="section"><div class="container"><div class="page-toolbar">${note(priceNote)}${link('Calculate Your Price', '/pricing', 'outline', 'calculator')}</div><div class="card-grid three">${services.map(service => serviceCard(service)).join('')}</div></div></section>${callToAction()}`;
  }

  function serviceAreas() {
    return `${pageIntro('Service Areas', 'Explore sample locations and travel fees for Metro Manila. Coverage is illustrative for this prototype.')}
      <section class="section"><div class="container"><div class="page-toolbar">${note(areaNote)}${link('Contact Us', '/contact', 'outline', 'arrow', { topic: 'Service availability' })}</div><div class="card-grid three">
      ${areas.map(area => `<article class="info-card area-card"><span class="icon-tile">${icon('pin')}</span><h2>${html(area.name)}</h2><p>${html(area.description)}</p><div class="area-bottom"><span>Demo travel fee</span><strong>${formatMoney(area.fee)}</strong></div>${textLink('Get an estimate', '/pricing', { area: area.id })}</article>`).join('')}
      </div></div></section>`;
  }

  function agentsPage() {
    return `${pageIntro('Our Agents', 'Meet the local contacts who can help with service questions and booking coordination. All profiles and contact numbers are fictional.')}
      <section class="section"><div class="container card-grid three">${agents.map(agent => {
        const agentAreas = agent.areas.map(cityName).join(' and ');
        return `<article class="agent-card"><div class="agent-photo" role="img" aria-label="Profile image placeholder">${icon('person')}</div><div class="agent-content"><p class="eyebrow">DEMO AGENT</p><h2>${html(agent.name)}</h2><p>${icon('pin')}${html(agentAreas)}</p><p>${icon('phone')}<span>${html(agent.phone)} <small>(placeholder)</small></span></p>${link('Contact Agent', '/contact', 'outline', 'arrow', { topic: `Agent inquiry – ${agent.name}` })}</div></article>`;
      }).join('')}</div></section>`;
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
  const areaOptions = () => areas.map(area => [area.id, area.name]);
  const numberValue = value => value && Number(value) > 0 && Number(value) <= 10000 ? html(Number(value)) : '';

  function quoteInputs(params, booking) {
    const service = params.get('service') || (booking ? '' : services[0].id);
    const city = params.get('area') || (booking ? '' : areas[0].id);
    const size = params.has('sqm') ? numberValue(params.get('sqm')) : booking ? '' : '40';
    return `${selectField('service', 'Cleaning Service Type', serviceOptions(), service, 'Choose a cleaning service', booking ? 'full' : '')}
      ${inputField('sqm', 'Floor Area (sqm)', `type="number" inputmode="decimal" min="0.01" max="10000" step="0.01" value="${size}" placeholder="e.g. 40" required`)}
      ${selectField('area', booking ? 'City / Municipality' : 'Service Location', areaOptions(), city, 'Choose a city')}`;
  }

  function addOnControls(params) {
    const selected = (params.get('extras') ?? '').split(',');
    return `<fieldset class="addons"><legend>Additional services <span>(optional)</span></legend>
      <div class="addons-list">${addOns.map(item => `<label><input type="checkbox" name="extras" value="${item.id}" ${selected.includes(item.id) ? 'checked' : ''}><span>${html(item.name)}</span><small>+${formatMoney(item.fee)}</small></label>`).join('')}</div>
    </fieldset>`;
  }

  const submit = (label, symbol = 'arrow', attributes = '') => `<button class="button button-primary" type="submit" ${attributes}>${label}${icon(symbol)}</button>`;

  function pricing(params) {
    return `${pageIntro('Cleaning Price Calculator', 'Choose a service, enter the size of your home, and see an estimate as you make changes.', 'Pricing')}
      <section class="section form-section"><div class="container layout-with-sidebar">
      <form id="estimate-form" class="form-card" autocomplete="off" data-quote-form>
        <div class="form-card-title"><span class="icon-tile">${icon('calculator')}</span><div><h2>Build your estimate</h2><p>Rates and fees are for demonstration.</p></div></div>
        <div class="field-grid estimate-fields">${quoteInputs(params, false)}</div>${addOnControls(params)}
      </form>
      <aside class="summary-card" aria-label="Price breakdown"><h2>Your estimate</h2><div id="quote-output" aria-live="polite"></div>
        ${note(priceNote)}<a id="estimate-book" class="button button-primary" href="#/booking">Continue to Booking${icon('arrow')}</a>
      </aside></div></section>
      <section class="section soft-section rates-section"><div class="container">${sectionHeading('ILLUSTRATIVE RATES', 'Rates and minimum charges')}
      <div class="table-wrap rate-table"><table><thead><tr><th scope="col">Cleaning service</th><th scope="col">Rate per sqm</th><th scope="col">Minimum charge</th></tr></thead><tbody>${services.map(service => `<tr><th scope="row">${html(service.name)}</th><td>${formatMoney(service.rate)}</td><td>${formatMoney(service.minimum)}</td></tr>`).join('')}</tbody></table></div></div></section>`;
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
    return `${pageIntro('Book a Cleaning', 'Choose a cleaning package and preferred schedule, then review your demo estimate before submitting.')}
      <section class="section form-section"><div class="container layout-with-sidebar booking-layout">
      <form id="booking-form" class="form-card" autocomplete="off" data-quote-form>
        ${note('Demo only. Please use fictional contact and address details.')}
        <fieldset><legend>Customer information</legend><div class="field-grid">${nameField()}${phoneField()}${emailField()}</div></fieldset>
        <fieldset><legend>Service details</legend><div class="field-grid">${quoteInputs(params, true)}
          ${inputField('address', 'Complete Service Address', 'placeholder="Unit, building or house number, street and barangay" maxlength="220" required', 'full')}
          ${inputField('date', 'Preferred Booking Date', `type="date" min="${businessToday()}" required`)}
          ${selectField('time', 'Preferred Time (PHT)', times.map(slot => [slot.id, slot.label]), '', 'Choose a time')}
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
    return { serviceId: data.get('service'), squareMeters: data.get('sqm'), areaId: data.get('area'), selectedAddOns: data.getAll('extras') };
  }

  const summaryRow = (label, value) => `<div><dt>${html(label)}</dt><dd>${html(value)}</dd></div>`;

  function updateQuote(form) {
    const input = quoteData(form);
    const result = form.elements.sqm.validity.valid ? estimate(input) : null;
    const output = document.querySelector('#quote-output');
    const isBooking = form.id === 'booking-form';
    const date = isBooking && form.elements.date.validity.valid ? form.elements.date.value : '';
    const time = isBooking ? timeLabel(form.elements.time.value) : '';
    const schedule = date || time ? [dateLabel(date), time && `${time} PHT`].filter(Boolean).join(' · ') : 'Choose a date and time';
    let markup = '';
    if (isBooking) {
      const service = services.find(item => item.id === input.serviceId);
      markup += `<dl class="booking-review">${summaryRow('Service', service?.name ?? 'Choose a service')}${summaryRow('Floor area', Number(input.squareMeters) > 0 ? `${input.squareMeters} sqm` : 'Enter floor area')}${summaryRow('City', cityName(input.areaId) || 'Choose a city')}${summaryRow('Preferred schedule', schedule)}</dl>`;
    }
    if (result) {
      markup += `<dl class="price-breakdown">${summaryRow(result.serviceCharge > result.areaCharge ? 'Minimum service charge' : 'Cleaning charge', formatMoney(result.serviceCharge))}
        ${summaryRow('Location fee', formatMoney(result.area.fee))}
        ${result.extras.length ? result.extras.map(extra => summaryRow(extra.name, formatMoney(extra.fee))).join('') : summaryRow('Add-on fees', formatMoney(0))}</dl>`;
    } else {
      markup += '<p class="quote-hint">Choose a service and city, then enter a valid floor area to see your total.</p>';
    }
    markup += `<div class="total"><span>Estimated total</span><strong>${result ? formatMoney(result.total) : '—'}</strong></div>`;
    if (output.innerHTML !== markup) output.innerHTML = markup;
    const bookingLink = document.querySelector('#estimate-book');
    if (bookingLink) {
      bookingLink.hidden = !result;
      if (result) bookingLink.href = href('/booking', { service: input.serviceId, area: input.areaId, sqm: result.size, extras: input.selectedAddOns.join(',') });
    }
  }

  function confirmation(reference) {
    const booking = demoApi.findBooking(reference);
    if (!booking) return `${pageIntro('Booking confirmation', 'Find a sample reference in the booking tracker.')}
      <section class="section"><div class="container">${link('Open Booking Tracker', '/tracking', 'primary', 'arrow')}</div></section>`;
    return `<section class="section result-section"><div class="container"><article class="result-card">
      <span class="success-mark">${icon('check')}</span><p class="eyebrow">DEMO BOOKING</p><h1 tabindex="-1">Booking request received</h1>
      <p>This booking is a demonstration and requires confirmation by the service provider.</p>
      <div class="ref-box"><span>Sample booking reference</span><strong>${html(booking.reference)}</strong></div>
      <dl class="booking-review">${summaryRow('Selected service', booking.serviceName)}${summaryRow('Estimated total', formatMoney(booking.total))}${summaryRow('Preferred booking date', dateLabel(booking.date))}${summaryRow('Preferred time', `${timeLabel(booking.time)} PHT`)}</dl>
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
      <dl class="booking-review">${summaryRow('Selected service', booking.serviceName)}${summaryRow('Preferred schedule', `${dateLabel(booking.date)} · ${timeLabel(booking.time)} PHT`)}${summaryRow('Estimated total', formatMoney(booking.total))}</dl>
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
    const topics = ['General inquiry', 'Service availability', 'Pricing question', 'Booking question', ...agents.map(agent => `Agent inquiry – ${agent.name}`)];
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
    ['areas', 'Service Areas', 'pin'], ['agents', 'Agents', 'people'],
  ];

  function adminOverview(params) {
    const bookings = demoApi.listBookings();
    const active = demoApi.findBooking(params.get('booking') ?? '') ?? bookings[0];
    const metrics = [['Total bookings', bookings.length, 'clipboard'], ['Pending', bookings.filter(item => item.status === 'Pending').length, 'clock'], ['Confirmed', bookings.filter(item => item.status === 'Confirmed').length, 'calendar'], ['Completed', bookings.filter(item => item.status === 'Completed').length, 'check']];
    return `<div class="admin-metrics">${metrics.map(([caption, value, symbol]) => `<article><span class="icon-tile small">${icon(symbol)}</span><p>${caption}</p><strong>${value}</strong></article>`).join('')}</div>
      <div class="admin-bookings"><section class="admin-card"><div class="admin-card-heading"><h2>Recent bookings</h2><p>Demonstration records</p></div><div class="table-wrap"><table><thead><tr><th scope="col">Reference</th><th scope="col">Service</th><th scope="col">Date</th><th scope="col">Status</th><th scope="col">Details</th></tr></thead><tbody>
      ${bookings.map(booking => `<tr ${booking === active ? 'class="active-row"' : ''}><th scope="row">${html(booking.reference)}</th><td>${html(booking.serviceName)}</td><td>${dateLabel(booking.date)}</td><td>${statusPill(booking.status)}</td><td><a class="text-link" href="${href('/demo/admin', { booking: booking.reference })}" ${booking === active ? 'aria-current="true"' : ''} aria-label="View ${html(booking.reference)}">View ${icon('chevron')}</a></td></tr>`).join('')}</tbody></table></div></section>
      <section class="admin-card booking-detail"><h2>Booking details</h2><p class="detail-reference">${html(active.reference)}</p><dl class="booking-review">${summaryRow('Customer', active.customer)}${summaryRow('Service', active.serviceName)}${summaryRow('Date', dateLabel(active.date))}${summaryRow('Time', `${timeLabel(active.time)} PHT`)}${summaryRow('Estimated total', formatMoney(active.total))}</dl>
        <form id="admin-status" autocomplete="off"><input type="hidden" name="reference" value="${html(active.reference)}">${selectField('status', 'Booking status', statuses.map(status => [status, status]), active.status)}${submit('Update Status', 'check')}</form>
        ${textLink('Open sample tracking', '/tracking', { ref: active.reference })}
      </section></div>`;
  }

  function adminManager(view, params) {
    const configurations = {
      services: { collection: services, singular: 'service', title: 'Services management', description: 'Edit sample descriptions shown in the public service catalog.' },
      pricing: { collection: services, singular: 'rate', title: 'Pricing management', description: 'Edit the illustrative rates and minimum charges used by the calculator.' },
      areas: { collection: areas, singular: 'area', title: 'Service area management', description: 'Edit sample coverage descriptions and travel fees.' },
      agents: { collection: agents, singular: 'agent', title: 'Agent management', description: 'Edit fictional agent names, phone placeholders and assignments.' },
    };
    const config = configurations[view];
    const selection = config.collection.find(item => item.id === params.get('edit')) ?? config.collection[0];
    const itemOption = item => `<a class="manage-item ${item === selection ? 'selected' : ''}" href="${href('/demo/admin', { view, edit: item.id })}" ${item === selection ? 'aria-current="true"' : ''}><span><strong>${html(item.name)}</strong><small>${html(detail(item))}</small></span>${icon('chevron')}</a>`;

    function detail(item) {
      if (view === 'services') return item.description;
      if (view === 'pricing') return `${formatMoney(item.rate)}/sqm · ${formatMoney(item.minimum)} minimum`;
      if (view === 'areas') return `${formatMoney(item.fee)} travel fee`;
      return item.areas.map(cityName).join(' and ');
    }

    const descriptionField = `<label class="field"><span>Public description</span><textarea name="description" rows="4" maxlength="220" required>${html(selection.description)}</textarea></label>`;
    const priceField = (name, label, value) => inputField(name, label, `type="number" min="0" max="100000" step="0.01" value="${html(value)}" required`);
    const controls = {
      services: descriptionField,
      pricing: `${priceField('rate', 'Rate per sqm (PHP)', selection.rate)}${priceField('minimum', 'Minimum charge (PHP)', selection.minimum)}`,
      areas: `${descriptionField}${priceField('fee', 'Travel fee (PHP)', selection.fee)}`,
      agents: `${inputField('agentName', 'Demo name', `value="${html(selection.name)}" maxlength="80" required`)}${inputField('agentPhone', 'Phone placeholder', `value="${html(selection.phone)}" maxlength="32" required`)}
        <fieldset class="addons"><legend>Assigned areas</legend><div class="admin-area-checks">${areas.map(area => `<label><input type="checkbox" name="agentAreas" value="${area.id}" ${selection.areas?.includes(area.id) ? 'checked' : ''}>${html(area.name)}</label>`).join('')}</div></fieldset>`,
    };
    return `<div class="admin-card-heading manager-heading"><h2>${config.title}</h2><p>${config.description}</p></div><div class="admin-manage-grid">
      <div class="admin-card manage-list">${config.collection.map(itemOption).join('')}</div>
      <section class="admin-card booking-detail"><h2>Edit ${config.singular}</h2><p class="detail-reference">${html(selection.name)}</p>
        <form id="admin-edit" data-view="${view}" autocomplete="off"><input type="hidden" name="itemId" value="${html(selection.id)}">${controls[view]}<p class="form-feedback" role="status"></p>${submit('Save Demo Changes', 'check')}</form>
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
    '/pricing': ['Pricing', pricing], '/service-areas': ['Service Areas', serviceAreas], '/agents': ['Our Agents', agentsPage],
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
    const quote = app.querySelector('[data-quote-form]');
    if (quote) updateQuote(quote);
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
    validateText(form, 'customerName', 'Enter a full name.');
    validateText(form, 'address', 'Enter a complete service address.');
    const phone = form.elements.phone.value.trim();
    const digits = phone.replace(/\D/g, '').length;
    setValidation(form.elements.phone, /^\+?[0-9 ()-]+$/.test(phone) && digits >= 7 && digits <= 15, 'Enter a valid contact number with 7 to 15 digits.');
    form.elements.date.min = businessToday();
    if (!form.reportValidity()) return;
    const input = quoteData(form);
    const quote = estimate(input);
    if (!quote) {
      document.querySelector('#booking-feedback').textContent = 'Complete the price estimate before submitting.';
      return;
    }
    const record = demoApi.createBooking({ serviceId: input.serviceId, date: form.elements.date.value, time: form.elements.time.value, quote });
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
    validateText(form, 'description', 'Enter a short description.');
    validateText(form, 'agentName', 'Enter a demo name.');
    validateText(form, 'agentPhone', 'Enter a phone placeholder.');
    if (!form.reportValidity()) return;

    if (view === 'services') demoApi.updateService(id, { description: data.get('description').trim() });
    if (view === 'pricing') demoApi.updateService(id, { rate: Number(data.get('rate')), minimum: Number(data.get('minimum')) });
    if (view === 'areas') demoApi.updateArea(id, { description: data.get('description').trim(), fee: Number(data.get('fee')) });
    if (view === 'agents') {
      const assignments = data.getAll('agentAreas');
      if (!assignments.length) {
        form.querySelector('.form-feedback').textContent = 'Select at least one assigned area.';
        form.querySelector('[name="agentAreas"]').focus();
        return;
      }
      demoApi.updateAgent(id, { name: data.get('agentName').trim(), phone: data.get('agentPhone').trim(), areas: assignments });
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
    const menu = event.target.closest('.menu-toggle');
    if (menu) setMenu(menu, menu.getAttribute('aria-expanded') !== 'true');
    if (event.target.closest('.main-nav a')) {
      const openMenu = app.querySelector('.menu-toggle[aria-expanded="true"]');
      if (openMenu) {
        setMenu(openMenu, false);
        if (event.target.closest('a').hash === location.hash) app.querySelector('h1')?.focus();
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
    const quote = field.closest('[data-quote-form]');
    if (quote && ['sqm', 'service', 'area', 'extras', 'date', 'time'].includes(field.name)) updateQuote(quote);
  }

  document.addEventListener('input', handleQuoteChange);
  document.addEventListener('change', handleQuoteChange);

  document.addEventListener('submit', event => {
    const form = event.target;
    event.preventDefault();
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
  });

  window.addEventListener('hashchange', () => {
    adminMessage = '';
    render();
  });
  render({ focus: false });
})();
