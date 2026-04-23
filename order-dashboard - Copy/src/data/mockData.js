export const mockCustomers = [
  { id: 1, name: 'Amara Nwosu',      email: 'amara@example.com',  phone: '+234 801 234 5678' },
  { id: 2, name: 'Tunde Balogun',    email: 'tunde@example.com',  phone: '+234 802 345 6789' },
  { id: 3, name: 'Chidi Okafor',     email: 'chidi@example.com',  phone: '+234 803 456 7890' },
  { id: 4, name: 'Fatima Al-Hassan', email: 'fatima@example.com', phone: '+234 804 567 8901' },
];

export const mockOrders = [
  { id: 101, customerId: 1, product: 'MacBook Pro M3',     amount: 2499, status: 'DELIVERED',  date: '2025-03-10' },
  { id: 102, customerId: 1, product: 'USB-C Hub',           amount: 49,   status: 'DELIVERED',  date: '2025-03-15' },
  { id: 103, customerId: 2, product: 'AirPods Pro',         amount: 249,  status: 'PROCESSING', date: '2025-04-01' },
  { id: 104, customerId: 3, product: 'Mechanical Keyboard', amount: 129,  status: 'PENDING',    date: '2025-04-03' },
  { id: 105, customerId: 4, product: 'Monitor 4K',          amount: 399,  status: 'PROCESSING', date: '2025-04-04' },
  { id: 106, customerId: 2, product: 'Phone Stand',         amount: 29,   status: 'CANCELLED',  date: '2025-04-05' },
];
