import React from 'react';

export function MetricCard({ label, value, pill }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '1rem 1.1rem',
    }}>
      <div style={{
        fontSize: 11,
        fontFamily: 'var(--mono)',
        color: 'var(--text-2)',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: 6,
      }}>
        {label}
      </div>
      <div style={{ fontSize: 26, fontWeight: 600, color: 'var(--text-1)', lineHeight: 1 }}>
        {value}
      </div>
      {pill && (
        <div style={{
          display: 'inline-block',
          fontSize: 10,
          fontFamily: 'var(--mono)',
          marginTop: 6,
          color: 'var(--brand-dark)',
          background: 'var(--brand-light)',
          padding: '2px 7px',
          borderRadius: 4,
        }}>
          {pill}
        </div>
      )}
    </div>
  );
}
