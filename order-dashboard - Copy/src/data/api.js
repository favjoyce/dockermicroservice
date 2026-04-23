// No base URL needed — nginx proxies /api/customers/ and /api/orders/
// to the correct microservices on the Docker network.

async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`${res.status} – ${msg}`);
  }
  return res.json();
}

// ── Customers ─────────────────────────────────────────────
export const getCustomers = () =>
  request('/api/customers/');

export const createCustomer = (customer) =>
  request('/api/customers/', { method: 'POST', body: JSON.stringify(customer) });

export const getCustomerWithOrders = (id) =>
  request(`/api/customers/${id}/with-orders`);

// ── Orders ────────────────────────────────────────────────
export const getOrders = (customerId = null) =>
  request(customerId ? `/api/orders/?customerId=${customerId}` : '/api/orders/');

export const createOrder = (order) =>
  request('/api/orders/', { method: 'POST', body: JSON.stringify(order) });
