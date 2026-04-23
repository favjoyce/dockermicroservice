import React, { useState } from 'react';
import './styles/globals.css';
import { useStore } from './hooks/useStore';
import { MetricCard } from './components/MetricCard';
import { CustomersPage } from './pages/CustomersPage';
import { OrdersPage } from './pages/OrdersPage';
import { CustomerWithOrdersPage } from './pages/CustomerWithOrdersPage';

const TABS = [
  { id: 'customers', label: 'Customers' },
  { id: 'orders',    label: 'Orders'    },
];

function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 34, height: 34, background: 'var(--brand)',
        borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2"/>
          <path d="M16 3H8M8 3v4M16 3v4"/>
          <path d="M8 12h8M8 16h5"/>
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-1)', letterSpacing: '-0.3px' }}>
          OrderService
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-2)', fontFamily: 'var(--mono)', marginTop: 1 }}>
          microservice dashboard
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { customers, orders, metrics, loading, error, addCustomer, addOrder } = useStore();
  const [activeTab, setActiveTab] = useState('customers');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 12, color: 'var(--text-2)', fontFamily: 'var(--mono)', fontSize: 13 }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83">
          <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
        </path>
      </svg>
      connecting to backend…
    </div>
  );

  if (error) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 8 }}>
      <div style={{ fontSize: 13, fontFamily: 'var(--mono)', color: '#A32D2D', background: '#FCEBEB', padding: '10px 16px', borderRadius: 8 }}>
        Error: {error}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-2)' }}>
        Make sure your Spring Boot backend is running and <code>REACT_APP_API_URL</code> is set correctly.
      </div>
    </div>
  );

  const handleViewOrders = (customer) => {
    setSelectedCustomer(customer);
  };

  const handleBack = () => {
    setSelectedCustomer(null);
    setActiveTab('customers');
  };

  const renderContent = () => {
    if (selectedCustomer) {
      const idx = customers.findIndex(c => c.id === selectedCustomer.id);
      return (
        <CustomerWithOrdersPage
          customer={selectedCustomer}
          orders={orders}
          customers={customers}
          customerIndex={idx}
          onBack={handleBack}
        />
      );
    }
    if (activeTab === 'customers') {
      return (
        <CustomersPage
          customers={customers}
          orders={orders}
          onAdd={addCustomer}
          onViewOrders={handleViewOrders}
        />
      );
    }
    return (
      <OrdersPage
        orders={orders}
        customers={customers}
        onAdd={addOrder}
      />
    );
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 3rem' }}>
      {/* Topbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.25rem 0',
        borderBottom: '0.5px solid var(--border)',
        marginBottom: '1.5rem',
      }}>
        <Logo />
        {!selectedCustomer && (
          <div style={{
            display: 'flex', gap: 4,
            background: 'var(--surface)',
            borderRadius: 8, padding: 4,
            border: '0.5px solid var(--border)',
          }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '6px 16px', fontSize: 13, fontWeight: 500,
                  borderRadius: 6, border: 'none', cursor: 'pointer',
                  transition: 'all 0.15s',
                  background: activeTab === tab.id ? 'var(--bg)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--text-1)' : 'var(--text-2)',
                  boxShadow: activeTab === tab.id ? '0 0 0 0.5px var(--border-md)' : 'none',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        gap: 12, marginBottom: '1.5rem',
      }}>
        <MetricCard label="Total Customers"  value={metrics.totalCustomers} pill="GET /api/customers" />
        <MetricCard label="Total Orders"     value={metrics.totalOrders}   pill="GET /api/orders" />
        <MetricCard label="Total Quantity"   value={metrics.totalQuantity} pill="items ordered" />
      </div>

      {/* Page content */}
      {renderContent()}
    </div>
  );
}
