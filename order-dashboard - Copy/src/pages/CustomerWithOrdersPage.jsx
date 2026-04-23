import React from 'react';
import { OrdersTable } from '../components/OrdersTable';

const COLORS = [
  { bg: '#9FE1CB', text: '#085041' },
  { bg: '#CECBF6', text: '#3C3489' },
  { bg: '#FAC775', text: '#633806' },
  { bg: '#F5C4B3', text: '#712B13' },
];

function initials(name) {
  if (!name) return "??"; return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

export function CustomerWithOrdersPage({ customer, orders, customers, customerIndex, onBack }) {
  const color = COLORS[customerIndex % COLORS.length];
  const customerOrders = orders.filter(o => String(o.customerId) === String(customer.id));

  return (
    <>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          fontSize: 13, color: 'var(--brand-dark)',
          background: 'none', border: 'none',
          display: 'flex', alignItems: 'center', gap: 4,
          marginBottom: '1rem', padding: 0, cursor: 'pointer',
        }}
      >
        ← Back to customers
      </button>

      {/* Endpoint banner */}
      <div style={{
        background: 'var(--brand-light)',
        border: '0.5px solid var(--brand-mid)',
        borderRadius: 8, padding: '10px 14px',
        marginBottom: '1rem',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--brand-dark)' }}>
          GET /api/customers/{customer.id}/with-orders
        </span>
        <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>
          Mono response ✓
        </span>
      </div>

      {/* Customer profile card */}
      <div style={{
        background: 'var(--surface)',
        border: '0.5px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        marginBottom: '1.5rem',
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div style={{
          width: 52, height: 52, borderRadius: '50%',
          background: color.bg, color: color.text,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, fontWeight: 600, flexShrink: 0,
        }}>
          {initials(customer.name ?? customer.fullName)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-1)' }}>{customer.name ?? '—'}</div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 2 }}>{customer.email ?? '—'}</div>
          {customer.phone && (
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2, fontFamily: 'var(--mono)' }}>
              {customer.phone}
            </div>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--text-1)' }}>
            {customerOrders.length}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--mono)', textTransform: 'uppercase' }}>
            orders
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 22, fontWeight: 600, color: 'var(--text-1)' }}>
            ${customerOrders.reduce((s, o) => s + (o.quantity || 0), 0)}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--mono)', textTransform: 'uppercase' }}>
            total qty
          </div>
        </div>
      </div>

      {/* Orders table */}
      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-1)', marginBottom: '0.75rem' }}>
        Orders
      </div>
      <OrdersTable orders={customerOrders} customers={customers} showCustomer={false} />
    </>
  );
}