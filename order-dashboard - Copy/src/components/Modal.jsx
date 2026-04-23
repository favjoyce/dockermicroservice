import React, { useEffect } from 'react';

export function Modal({ open, title, onClose, onSubmit, children }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 200,
      }}
    >
      <div style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-lg)',
        border: '0.5px solid var(--border-md)',
        padding: '1.75rem',
        width: 380, maxWidth: '90vw',
        boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
      }}>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: '1.25rem', color: 'var(--text-1)' }}>
          {title}
        </div>
        {children}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: '1.25rem' }}>
          <button onClick={onClose} style={{
            padding: '8px 16px', fontSize: 13,
            background: 'none', border: '0.5px solid var(--border-md)',
            borderRadius: 'var(--radius-sm)', color: 'var(--text-2)',
          }}>
            Cancel
          </button>
          <button onClick={onSubmit} style={{
            padding: '8px 18px', fontSize: 13, fontWeight: 500,
            background: 'var(--brand)', color: 'white',
            border: 'none', borderRadius: 'var(--radius-sm)',
          }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 12, color: 'var(--text-2)', marginBottom: 5 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '9px 11px',
  border: '0.5px solid var(--border-md)',
  borderRadius: 'var(--radius-sm)',
  fontSize: 13, fontFamily: 'var(--sans)',
  background: 'var(--surface)', color: 'var(--text-1)',
  outline: 'none',
};

export function Input(props) {
  return <input style={inputStyle} {...props} />;
}

export function Select({ children, ...props }) {
  return <select style={inputStyle} {...props}>{children}</select>;
}
