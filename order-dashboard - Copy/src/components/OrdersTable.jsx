import React from 'react';
import { MonoId } from './Badge';

const thStyle = {
  padding: '10px 14px', textAlign: 'left',
  fontSize: 11, fontFamily: 'var(--mono)', fontWeight: 500,
  color: 'var(--text-2)', textTransform: 'uppercase',
  letterSpacing: '0.5px',
  borderBottom: '0.5px solid var(--border)',
  whiteSpace: 'nowrap',
};

const tdStyle = {
  padding: '11px 14px',
  borderBottom: '0.5px solid var(--border)',
  color: 'var(--text-1)',
  fontSize: 13,
};

export function OrdersTable({ orders, customers, showCustomer = true }) {
  const getCustomer = (id) => customers.find(c => c.id === id);

  return (
    <div style={{
      background: 'var(--surface)',
      border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead style={{ background: 'var(--bg)' }}>
          <tr>
            <th style={thStyle}>Order ID</th>
            {showCustomer && <th style={thStyle}>Customer</th>}
            <th style={thStyle}>Product</th>
            <th style={thStyle}>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td
                colSpan={showCustomer ? 4 : 3}
                style={{ ...tdStyle, textAlign: 'center', color: 'var(--text-2)', padding: '2rem', borderBottom: 'none' }}
              >
                No orders found
              </td>
            </tr>
          ) : (
            orders.map((order, i) => {
              const customer = getCustomer(order.customerId);
              const isLast = i === orders.length - 1;
              const border = isLast ? 'none' : '0.5px solid var(--border)';
              return (
                <tr
                  key={order.id}
                  style={{ transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ ...tdStyle, borderBottom: border }}>
                    <MonoId>#{order.id}</MonoId>
                  </td>
                  {showCustomer && (
                    <td style={{ ...tdStyle, borderBottom: border }}>
                      {customer?.name || '—'}
                    </td>
                  )}
                  <td style={{ ...tdStyle, borderBottom: border }}>
                    {order.product ?? '—'}
                  </td>
                  <td style={{ ...tdStyle, fontFamily: 'var(--mono)', borderBottom: border }}>
                    {order.quantity ?? '—'}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
