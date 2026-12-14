/* Editable demo catalog. The UI uses this public-demo adapter as its data boundary. */
window.SparkClean = (() => {
  const business = {
    name: 'SparkClean',
    descriptor: 'Home Services',
    phone: '+63 9XX XXX XXXX',
    email: 'hello@sparkclean.example',
    address: 'Demo office address · Metro Manila, Philippines',
    facebook: 'SparkClean Home Services · Demo profile',
    hours: 'Monday–Saturday, 8:00 AM–5:00 PM PHT',
    timeZone: 'Asia/Manila',
  };

  const services = [
    { id: 'regular', name: 'Regular Cleaning', rate: 45, minimum: 1000, photo: 'regular', alt: 'Freshly cleaned living room with a linen sofa and oak coffee table', icon: 'sparkle', description: 'An everyday reset for the spaces you use most.', includes: ['Dust reachable surfaces', 'Sweep, vacuum and mop floors', 'Wipe counters and refresh bathrooms'] },
    { id: 'general', name: 'General Cleaning', rate: 60, minimum: 1500, photo: 'general', alt: 'Clean kitchen with light oak cupboards and a bright countertop', icon: 'home', description: 'A room-by-room refresh with extra attention to kitchens and baths.', includes: ['Everything in Regular Cleaning', 'Wipe cabinet fronts and kitchen backsplash', 'Scrub sinks, toilets and showers'] },
    { id: 'deep', name: 'Deep Cleaning', rate: 85, minimum: 2500, photo: 'deep', alt: 'A cleaner wiping a bathroom basin with a blue cloth', icon: 'layers', description: 'Detailed care for buildup, corners and harder-to-reach spots.', includes: ['Everything in General Cleaning', 'Detail baseboards and door frames', 'Target kitchen grease and bathroom buildup'] },
    { id: 'premium', name: 'Premium Cleaning', rate: 120, minimum: 3500, photo: 'premium', alt: 'Bright bedroom with freshly arranged white bedding', icon: 'sparkle', description: 'A detailed whole-home clean with finishing touches.', includes: ['Everything in Deep Cleaning', 'Clean accessible interior glass', 'Change linens using a fresh set you provide'] },
    { id: 'move', name: 'Move-In / Move-Out Cleaning', rate: 95, minimum: 3000, photo: 'move', alt: 'Sunlit empty condo with clean wood floors and a moving box', icon: 'box', description: 'A clean slate for handover day or settling into a new place.', includes: ['Clean empty floors, surfaces and fixtures', 'Wipe empty cabinet and closet interiors', 'Detail kitchens and bathrooms'] },
    { id: 'post', name: 'Post-Construction Cleaning', rate: 145, minimum: 4500, photo: 'post', alt: 'Professional wet and dry vacuum in a newly renovated room', icon: 'tool', description: 'A finishing clean for a space after renovation or construction.', includes: ['Vacuum accessible surfaces and floors', 'Wipe frames, fixtures and trim', 'Remove light surface dust after debris clearance'] },
  ];

  const areas = [
    { id: 'makati', name: 'Makati', fee: 0, description: 'Sample coverage includes the central business district and nearby residential neighborhoods.' },
    { id: 'taguig', name: 'Taguig', fee: 150, description: 'Sample coverage includes Bonifacio Global City and nearby residential communities.' },
    { id: 'pasig', name: 'Pasig', fee: 150, description: 'Sample coverage includes Ortigas Center and nearby condo communities.' },
    { id: 'mandaluyong', name: 'Mandaluyong', fee: 100, description: 'Sample coverage includes Greenfield and residential areas around Shaw Boulevard.' },
    { id: 'quezon-city', name: 'Quezon City', fee: 250, description: 'Sample coverage includes Cubao, Diliman and nearby residential neighborhoods.' },
    { id: 'manila', name: 'Manila', fee: 200, description: 'Sample coverage includes Malate, Ermita and nearby residential neighborhoods.' },
  ];

  const agents = [
    { id: 'mika', name: 'Mika Santos', phone: '+63 9XX XXX 0101', areas: ['makati', 'taguig'] },
    { id: 'nico', name: 'Nico Reyes', phone: '+63 9XX XXX 0102', areas: ['pasig', 'mandaluyong'] },
    { id: 'lia', name: 'Lia Cruz', phone: '+63 9XX XXX 0103', areas: ['quezon-city', 'manila'] },
  ];

  const addOns = [
    { id: 'fridge', name: 'Inside fridge', fee: 350 },
    { id: 'oven', name: 'Inside oven', fee: 450 },
    { id: 'windows', name: 'Interior windows', fee: 500 },
  ];

  const statuses = ['Pending', 'Confirmed', 'Awaiting Payment', 'Paid', 'In Progress', 'Completed'];
  const times = [
    { id: '08:00', label: '8:00 AM' }, { id: '10:00', label: '10:00 AM' },
    { id: '13:00', label: '1:00 PM' }, { id: '15:00', label: '3:00 PM' },
  ];
  const demoReference = 'SC-DEMO-1042';
  const bookings = [
    { reference: demoReference, customer: 'Taylor A. (demo)', service: 'deep', serviceName: 'Deep Cleaning', date: '2026-12-16', time: '10:00', total: 4400, status: 'Confirmed' },
    { reference: 'SC-DEMO-1041', customer: 'Jordan B. (demo)', service: 'regular', serviceName: 'Regular Cleaning', date: '2026-12-17', time: '13:00', total: 2225, status: 'Pending' },
    { reference: 'SC-DEMO-1040', customer: 'Cameron C. (demo)', service: 'general', serviceName: 'General Cleaning', date: '2026-12-12', time: '08:00', total: 3600, status: 'Completed' },
    { reference: 'SC-DEMO-1039', customer: 'Alex D. (demo)', service: 'premium', serviceName: 'Premium Cleaning', date: '2026-12-14', time: '15:00', total: 6100, status: 'In Progress' },
  ];

  const priceNote = 'Prices shown are estimates for demonstration purposes. Final quotations are subject to confirmation by the service provider.';
  const areaNote = 'Contact us to confirm service availability in your area.';
  const money = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const newReference = () => {
    let number = 1043;
    while (bookings.some(booking => booking.reference === `SC-DEMO-${number}`)) number++;
    return `SC-DEMO-${number}`;
  };

  function estimate({ serviceId, squareMeters, areaId, selectedAddOns = [] }) {
    const service = services.find(item => item.id === serviceId);
    const area = areas.find(item => item.id === areaId);
    const size = Number(squareMeters);
    if (!service || !area || !Number.isFinite(size) || size <= 0 || size > 10000) return null;

    const extras = addOns.filter(item => selectedAddOns.includes(item.id));
    // Round once at the displayed line-item level so the summary adds up to the centavo.
    const areaHundredths = Math.round(size * 100);
    const rateInCentavos = Math.round(service.rate * 100);
    const areaCharge = Math.round(areaHundredths * rateInCentavos / 100) / 100;
    const serviceCharge = Math.max(areaCharge, service.minimum);
    const addOnFee = extras.reduce((sum, item) => sum + item.fee, 0);
    const total = Math.round((serviceCharge + area.fee + addOnFee) * 100) / 100;
    return { service, area, size, extras, areaCharge, serviceCharge, addOnFee, total };
  }

  const demoApi = {
    listBookings: () => [...bookings],
    findBooking: reference => bookings.find(booking => booking.reference === reference.trim().toUpperCase()),
    createBooking({ serviceId, date, time, quote }) {
      // The demo record deliberately excludes all contact, address and free-text inputs.
      const booking = { reference: newReference(), customer: 'Demo visitor', service: serviceId, serviceName: quote.service.name, date, time, total: quote.total, status: 'Pending' };
      bookings.unshift(booking);
      return booking;
    },
    updateStatus(reference, status) {
      const booking = this.findBooking(reference);
      if (booking && statuses.includes(status)) booking.status = status;
    },
    updateService(id, changes) { return Object.assign(services.find(service => service.id === id), changes); },
    updateArea(id, changes) { return Object.assign(areas.find(area => area.id === id), changes); },
    updateAgent(id, changes) { return Object.assign(agents.find(agent => agent.id === id), changes); },
    submitContact() { return true; },
  };

  return { business, services, areas, agents, addOns, statuses, times, demoReference, priceNote, areaNote, money, estimate, demoApi };
})();
