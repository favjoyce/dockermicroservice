import React from 'react';

const STATUS_STYLES = {
  DELIVERED:  { bg: '#EAF3DE', color: '#27500A' },
  PROCESSING: { bg: '#FAEEDA', color: '#633806' },
  PENDING:    { bg: '#E6F1FB', color: '#0C447C' },
  CANCELLED:  { bg: '#FCEBEB', color: '#791F1F' },
};

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || { bg: '#f1efe8', color: '#6b6b67' };
  return (
    <span style={{
      display: 'inline-block',
      fontSize: 11,
      fontFamily: 'var(--mono)',
      fontWeight: 500,
      padding: '3px 8px',
      borderRadius: 4,
      background: style.bg,
      color: style.color,
      letterSpacing: '0.3px',
    }}>
      {status}
    </span>
  );
}

export function EndpointPill({ children }) {
  return (
    <span style={{
      fontSize: 11,
      fontFamily: 'var(--mono)',
      background: 'var(--accent-light)',
      color: 'var(--accent)',
      padding: '3px 9px',
      borderRadius: 4,
    }}>
      {children}
    </span>
  );
}

export function MonoId({ children }) {
  return (
    <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-3)' }}>
      {children}
    </span>
  );
}
