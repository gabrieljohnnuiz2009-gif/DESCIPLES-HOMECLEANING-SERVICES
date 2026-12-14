/* Public catalog and in-memory demo adapters. All money inputs are in PHP. */
window.SparkClean = (() => {
  const business = {
    name: 'Disciples',
    descriptor: 'Home Cleaning Services',
    phone: '+63 9XX XXX XXXX',
    email: 'hello@disciples.example',
    address: 'Demo office address · Bulacan, Philippines',
    facebook: 'Disciples Home Cleaning Services · Demo profile',
    hours: 'Monday–Saturday, 8:00 AM–5:00 PM PHT',
    timeZone: 'Asia/Manila',
  };

  const services = [
    { id: 'regular', name: 'Regular Cleaning', photo: 'regular', alt: 'Freshly cleaned living room with a linen sofa and oak coffee table', icon: 'sparkle', description: 'An everyday reset for the spaces you use most.', includes: ['Dust reachable surfaces', 'Sweep, vacuum and mop floors', 'Wipe counters and refresh bathrooms'] },
    { id: 'general', name: 'General Cleaning', photo: 'general', alt: 'Clean kitchen with light oak cupboards and a bright countertop', icon: 'home', description: 'A room-by-room refresh with extra attention to kitchens and baths.', includes: ['Everything in Regular Cleaning', 'Wipe cabinet fronts and kitchen backsplash', 'Scrub sinks, toilets and showers'] },
    { id: 'deep', name: 'Deep Cleaning', photo: 'deep', alt: 'A cleaner wiping a bathroom basin with a blue cloth', icon: 'layers', description: 'Detailed care for buildup, corners and harder-to-reach spots.', includes: ['Everything in General Cleaning', 'Detail baseboards and door frames', 'Target kitchen grease and bathroom buildup'] },
    { id: 'premium', name: 'Premium Cleaning', photo: 'premium', alt: 'Bright bedroom with freshly arranged white bedding', icon: 'sparkle', description: 'A detailed whole-home clean with finishing touches.', includes: ['Everything in Deep Cleaning', 'Clean accessible interior glass', 'Change linens using a fresh set you provide'] },
    { id: 'move', name: 'Move-In / Move-Out Cleaning', photo: 'move', alt: 'Sunlit empty condo with clean wood floors and a moving box', icon: 'box', description: 'A clean slate for handover day or settling into a new place.', includes: ['Clean empty floors, surfaces and fixtures', 'Wipe empty cabinet and closet interiors', 'Detail kitchens and bathrooms'] },
    { id: 'post', name: 'Post-Construction Cleaning', photo: 'post', alt: 'Professional wet and dry vacuum in a newly renovated room', icon: 'tool', description: 'A finishing clean for a space after renovation or construction.', includes: ['Vacuum accessible surfaces and floors', 'Wipe frames, fixtures and trim', 'Remove light surface dust after debris clearance'] },
  ];

  // Sample amounts above the transport minimum. Only the admin views these adjustments.
  const areaGroups = [
    {
      label: 'Cities',
      items: [
        { id: 'baliwag', name: 'Baliwag City', extra: 0 },
        { id: 'malolos', name: 'Malolos City', extra: 0 },
        { id: 'meycauayan', name: 'Meycauayan City', extra: 150 },
        { id: 'san-jose-del-monte', name: 'San Jose del Monte City', extra: 200 },
      ],
    },
    {
      label: 'Municipalities',
      items: [
        { id: 'angat', name: 'Angat', extra: 150 },
        { id: 'balagtas', name: 'Balagtas', extra: 100 },
        { id: 'bocaue', name: 'Bocaue', extra: 100 },
        { id: 'bulakan', name: 'Bulakan', extra: 100 },
        { id: 'bustos', name: 'Bustos', extra: 100 },
        { id: 'calumpit', name: 'Calumpit', extra: 100 },
        { id: 'drt', name: 'Doña Remedios Trinidad', extra: 250 },
        { id: 'guiguinto', name: 'Guiguinto', extra: 100 },
        { id: 'hagonoy', name: 'Hagonoy', extra: 150 },
        { id: 'marilao', name: 'Marilao', extra: 150 },
        { id: 'norzagaray', name: 'Norzagaray', extra: 200 },
        { id: 'obando', name: 'Obando', extra: 200 },
        { id: 'pandi', name: 'Pandi', extra: 150 },
        { id: 'paombong', name: 'Paombong', extra: 100 },
        { id: 'plaridel', name: 'Plaridel', extra: 100 },
        { id: 'pulilan', name: 'Pulilan', extra: 100 },
        { id: 'san-ildefonso', name: 'San Ildefonso', extra: 150 },
        { id: 'san-miguel', name: 'San Miguel', extra: 200 },
        { id: 'san-rafael', name: 'San Rafael', extra: 100 },
        { id: 'santa-maria', name: 'Santa Maria', extra: 150 },
      ],
    },
  ];
  const allAreas = areaGroups.flatMap(group => group.items);
  const areas = allAreas.map(({ id, name }) => ({ id, name, enabled: true }));
  const publicGroups = areaGroups.map(group => ({
    label: group.label,
    items: group.items.map(item => areas.find(area => area.id === item.id)),
  }));
  const addOns = [
    { id: 'fridge', name: 'Inside fridge' },
    { id: 'oven', name: 'Inside oven' },
    { id: 'windows', name: 'Interior windows' },
  ];
  const durations = [3, 6];
  const sampleSize = 40;
  const minimumTransport = 500;

  // Sample costs and profit targets. Each package has a flat profit per booking.
  let rules = {
    salary: 600,
    staff: { 3: 1, 6: 2 },
    transport: minimumTransport,
    supplies: 100,
    other: 100,
    packages: {
      regular: { perSqm: 5, profit: 300 },
      general: { perSqm: 7.5, profit: 600 },
      deep: { perSqm: 12.5, profit: 1000 },
      premium: { perSqm: 20, profit: 1500 },
      move: { perSqm: 15, profit: 1200 },
      post: { perSqm: 25, profit: 1800 },
    },
    addOns: { fridge: 350, oven: 450, windows: 500 },
  };

  const statuses = ['Pending', 'Confirmed', 'Awaiting Payment', 'Paid', 'In Progress', 'Completed'];
  const times = [
    { id: '08:00', label: '8:00 AM' }, { id: '10:00', label: '10:00 AM' },
    { id: '13:00', label: '1:00 PM' }, { id: '15:00', label: '3:00 PM' },
  ];
  const demoReference = 'SC-DEMO-1042';
  const bookings = [];
  const bookingCosts = new Map();
  const priceNote = 'Your estimated package price already includes the necessary service and transportation expenses. Final pricing is subject to confirmation.';
  const areaNote = 'Contact us to confirm service availability in your area.';
  const pesos = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });
  const withCentavos = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });
  const formatMoney = amount => Number.isInteger(amount) ? pesos.format(amount) : withCentavos.format(amount);
  const newReference = () => {
    let number = 1043;
    while (bookings.some(booking => booking.reference === `SC-DEMO-${number}`)) number++;
    return `SC-DEMO-${number}`;
  };

  const cents = amount => Math.round(amount * 100);
  const validMoney = amount => Number.isFinite(amount) && amount >= 0 && amount <= 1000000 && cents(amount) / 100 === amount;

  function validRules(settings) {
    const amounts = [settings.salary, settings.transport, settings.supplies, settings.other];
    for (const { id } of services) {
      const service = settings.packages[id];
      amounts.push(service.perSqm, service.profit);
    }
    for (const { id } of addOns) amounts.push(settings.addOns[id]);
    return amounts.every(validMoney) && settings.transport >= minimumTransport &&
      durations.every(hours => Number.isInteger(settings.staff[hours]) && settings.staff[hours] >= 1 && settings.staff[hours] <= 100);
  }

  function calculateCosts(settings, serviceId, duration, size, extraTransport, extras) {
    const plan = settings.packages[serviceId];
    const staff = settings.staff[duration];
    // Calculate in centavos and round the size-dependent component only once.
    const labor = staff * cents(settings.salary);
    const transportation = cents(settings.transport) + cents(extraTransport);
    const supplies = cents(settings.supplies) + Math.round(Math.round(size * 100) * cents(plan.perSqm) / 100);
    const other = extras.reduce((sum, item) => sum + cents(settings.addOns[item.id]), cents(settings.other));
    const internal = labor + transportation + supplies + other;
    const profit = Math.max(0, cents(plan.profit));
    return {
      staff, salary: settings.salary, labor: labor / 100, transportation: transportation / 100,
      supplies: supplies / 100, other: other / 100, internal: internal / 100,
      profit: profit / 100, total: (internal + profit) / 100,
    };
  }

  function additionalTransport(fare, minimum) {
    return Math.max(0, cents(fare) - cents(minimum)) / 100;
  }

  function transportFor(id, minimum) {
    const area = allAreas.find(item => item.id === id);
    return area.fare == null ? area.extra : additionalTransport(area.fare, minimum);
  }

  function quoteFor({ serviceId, squareMeters, duration = 3, areaId, selectedAddOns = [] }, settings) {
    const service = services.find(item => item.id === serviceId);
    const area = areas.find(item => item.id === areaId && item.enabled);
    const hours = Number(duration);
    const size = Number(squareMeters);
    if (!service || !area || !durations.includes(hours) || !Number.isFinite(size) ||
        size < 0.01 || size > 10000 || Math.round(size * 100) / 100 !== size) return null;
    const extras = addOns.filter(item => selectedAddOns.includes(item.id));
    const adjustment = transportFor(area.id, settings.transport);
    const costs = calculateCosts(settings, serviceId, hours, size, adjustment, extras);
    const quote = { serviceId, serviceName: service.name, areaId, location: area.name, size, duration: hours,
      extras: extras.map(item => item.name), total: costs.total };
    return { quote, costs };
  }

  function estimate(input) {
    return quoteFor(input, rules)?.quote ?? null;
  }

  function samplePrice(serviceId) {
    const available = areas.filter(item => item.enabled);
    const totals = available.map(area => estimate({ serviceId, areaId: area.id, squareMeters: sampleSize, duration: 3 }).total);
    return Math.min(...totals);
  }

  function recordBooking(reference, customer, input, date, time, status) {
    const result = quoteFor(input, rules);
    if (!result) return null;
    // Snapshot monetary amounts when the request is made. Future edits only affect new quotes.
    const booking = { reference, customer, ...result.quote, date, time, status };
    bookingCosts.set(reference, result.costs);
    bookings.unshift(booking);
    return booking;
  }

  const samples = [
    ['SC-DEMO-1039', 'Alex D.', 'premium', 'plaridel', 60, 6, '2026-12-14', '15:00', 'In Progress'],
    ['SC-DEMO-1040', 'Cameron C.', 'general', 'malolos', 60, 3, '2026-12-12', '08:00', 'Completed'],
    ['SC-DEMO-1041', 'Jordan B.', 'regular', 'san-jose-del-monte', 45, 3, '2026-12-17', '13:00', 'Pending'],
    [demoReference, 'Taylor A.', 'deep', 'meycauayan', 50, 6, '2026-12-16', '10:00', 'Confirmed'],
  ];
  for (const [reference, name, serviceId, areaId, squareMeters, duration, date, time, status] of samples) {
    recordBooking(reference, `${name} (demo)`, { serviceId, areaId, squareMeters, duration }, date, time, status);
  }

  const adminPricing = {
    minimumTransport,
    validRules,
    getRules: () => structuredClone(rules),
    saveRules(settings) {
      if (!validRules(settings)) return false;
      rules = structuredClone(settings);
      return true;
    },
    costsFor: reference => bookingCosts.get(reference),
    preview: (input, settings) => quoteFor(input, settings)?.costs,
    standardPackage: (settings, serviceId, duration) => calculateCosts(settings, serviceId, duration, sampleSize, 0, []),
    additionalTransport,
    area(id) {
      const item = allAreas.find(area => area.id === id);
      return { extra: transportFor(id, rules.transport), source: item.source, fare: item.fare };
    },
    updateArea(id, { enabled, description, extra, source, fare = null }) {
      const current = areas.find(area => area.id === id);
      if (!current || !validMoney(extra) || !['sample', 'grab', 'indrive'].includes(source)) return false;
      if (fare != null && !validMoney(fare)) return false;
      if (!enabled && !areas.some(area => area.enabled && area.id !== id)) return false;
      Object.assign(current, { enabled, description });
      Object.assign(allAreas.find(area => area.id === id), { extra, source, fare });
      return true;
    },
  };

  const demoApi = {
    listBookings: () => [...bookings],
    findBooking: reference => bookings.find(booking => booking.reference === reference.trim().toUpperCase()),
    createBooking(input, date, time) {
      return recordBooking(newReference(), 'Demo visitor', input, date, time, 'Pending');
    },
    updateStatus(reference, status) {
      const booking = this.findBooking(reference);
      if (booking && statuses.includes(status)) booking.status = status;
    },
    updateService(id, changes) { return Object.assign(services.find(service => service.id === id), changes); },
    submitContact() { return true; },
  };

  return {
    business, services, areas, areaGroups: publicGroups, addOns, durations, sampleSize, statuses, times,
    demoReference, priceNote, areaNote, formatMoney, estimate, samplePrice, demoApi, adminPricing,
  };
})();
