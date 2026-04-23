import React, { useState } from 'react';
import { CustomerCard } from '../components/CustomerCard';
import { EndpointPill } from '../components/Badge';
import { Modal, Field, Input } from '../components/Modal';

export function CustomersPage({ customers, orders, onAdd, onViewOrders }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim()) return;
    await onAdd(form);
    setForm({ name: '', email: '', phone: '' });
    setModalOpen(false);
  };

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-1)' }}>Customers</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <EndpointPill>POST /api/customers</EndpointPill>
          <button
            onClick={() => setModalOpen(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', background: 'var(--brand)', color: 'white',
              border: 'none', borderRadius: 'var(--radius-sm)',
              fontSize: 13, fontWeight: 500,
            }}
          >
            + New Customer
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 12,
      }}>
        {customers.map((c, i) => (
          <CustomerCard
            key={c.id}
            customer={c}
            index={i}
            orderCount={orders.filter(o => o.customerId === c.id).length}
            onClick={() => onViewOrders(c)}
          />
        ))}
      </div>

      <Modal
        open={modalOpen}
        title="New Customer"
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      >
        <Field label="Full Name">
          <Input
            placeholder="e.g. Ada Lovelace"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
        </Field>
        <Field label="Email">
          <Input
            type="email"
            placeholder="ada@example.com"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          />
        </Field>
        <Field label="Phone (optional)">
          <Input
            placeholder="+1 555 000 0000"
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          />
        </Field>
      </Modal>
    </>
  );
}
