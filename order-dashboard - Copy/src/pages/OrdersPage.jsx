import React, { useState, useMemo } from 'react';
import { OrdersTable } from '../components/OrdersTable';
import { EndpointPill } from '../components/Badge';
import { Modal, Field, Input, Select } from '../components/Modal';

const inputStyle = {
  padding: '7px 10px',
  border: '0.5px solid var(--border-md)',
  borderRadius: 'var(--radius-sm)',
  fontSize: 13, fontFamily: 'var(--sans)',
  background: 'var(--surface)', color: 'var(--text-1)',
  outline: 'none',
};

export function OrdersPage({ orders, customers, onAdd }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch]       = useState('');
  const [form, setForm]           = useState({ customerId: '', product: '', quantity: '' });

  const filtered = useMemo(() =>
    orders.filter(o =>
      !search ||
      (o.product ?? '').toLowerCase().includes(search.toLowerCase()) ||
      String(o.id).includes(search)
    ),
  [orders, search]);

  const handleSubmit = async () => {
    if (!form.product.trim() || !form.customerId) return;
    await onAdd({
      customerId: parseInt(form.customerId),
      product:    form.product,
      quantity:   parseInt(form.quantity) || 1,
    });
    setForm({ customerId: '', product: '', quantity: '' });
    setModalOpen(false);
  };

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-1)' }}>Orders</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <EndpointPill>POST /api/orders</EndpointPill>
          <button
            onClick={() => setModalOpen(true)}
            style={{
              padding: '7px 14px', background: 'var(--brand)', color: 'white',
              border: 'none', borderRadius: 'var(--radius-sm)',
              fontSize: 13, fontWeight: 500,
            }}
          >
            + New Order
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: '1rem' }}>
        <input
          style={{ ...inputStyle, flex: 1 }}
          placeholder="Search by product or order ID…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <OrdersTable orders={filtered} customers={customers} showCustomer />

      <Modal
        open={modalOpen}
        title="New Order"
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      >
        <Field label="Customer">
          <Select value={form.customerId} onChange={e => setForm(f => ({ ...f, customerId: e.target.value }))}>
            <option value="">Select customer…</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
        </Field>
        <Field label="Product">
          <Input
            placeholder="Product name"
            value={form.product}
            onChange={e => setForm(f => ({ ...f, product: e.target.value }))}
          />
        </Field>
        <Field label="Quantity">
          <Input
            type="number" min="1" placeholder="1"
            value={form.quantity}
            onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
          />
        </Field>
      </Modal>
    </>
  );
}
