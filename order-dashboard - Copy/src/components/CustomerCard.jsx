import React from 'react';

const COLORS = [
  { bg: '#9FE1CB', text: '#085041' },
  { bg: '#CECBF6', text: '#3C3489' },
  { bg: '#FAC775', text: '#633806' },
  { bg: '#F5C4B3', text: '#712B13' },
];

function initials(name) {
  if (!name) return '??';
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

// Resolve field name variations from different backends
function getName(c) {
  return c.name ?? c.fullName ?? c.full_name ?? c.firstName
    ? (c.name ?? c.fullName ?? c.full_name ?? `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim())
    : '—';
}

function getEmail(c) {
  return c.email ?? c.emailAddress ?? c.email_address ?? '—';
}

export function CustomerCard({ customer, orderCount, index, onClick }) {
  const color = COLORS[index % COLORS.length];
  const name  = getName(customer);
  const email = getEmail(customer);

  // Log first card so you can see real field names from your backend
  if (index === 0) console.log('[CustomerCard] customer from backend:', customer);

  return (
    <div
      onClick={onClick}
      style={{
        background: 'var(--surface)',
        border: '0.5px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1rem',
        cursor: 'pointer',
        transition: 'border-color 0.15s, transform 0.1s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--brand)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: color.bg, color: color.text,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, flexShrink: 0,
        }}>
          {initials(name)}
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-1)' }}>{name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 1 }}>{email}</div>
        </div>
      </div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: 10, borderTop: '0.5px solid var(--border)',
      }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-3)' }}>
          #C{String(customer.id ?? '?').padStart(3, '0')}
        </span>
        <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--brand-dark)' }}>
          {orderCount} order{orderCount !== 1 ? 's' : ''} →
        </span>
      </div>
    </div>
  );
}