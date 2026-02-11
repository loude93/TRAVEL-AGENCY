const now = () => new Date().toISOString();

const clients = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1-555-0101',
    created_at: now(),
    updated_at: now(),
  },
];

const packages = [
  {
    id: 1,
    name: 'Paris Explorer',
    destination: 'Paris, France',
    hotel: 'Hotel Lumiere',
    flight: 'Round-trip Economy',
    activities: 'City tour, Seine cruise',
    duration_days: 5,
    base_price: 1200,
    optional_extras: [
      { name: 'Travel insurance', price: 80 },
      { name: 'Airport lounge access', price: 45 },
    ],
    created_at: now(),
    updated_at: now(),
  },
];

const quotations = [];

module.exports = {
  clients,
  packages,
  quotations,
  now,
};
