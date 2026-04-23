import { useState, useEffect, useCallback } from 'react';
import * as api from '../data/api';

export function useStore() {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => {
    async function init() {
      setLoading(true);
      setError(null);
      try {
        const [custs, ords] = await Promise.all([api.getCustomers(), api.getOrders()]);
        setCustomers(custs);
        setOrders(ords);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const addCustomer = useCallback(async (customer) => {
    const newCust = await api.createCustomer(customer);
    setCustomers(prev => [...prev, newCust]);
    return newCust;
  }, []);

  const addOrder = useCallback(async (order) => {
    const newOrder = await api.createOrder(order);
    setOrders(prev => [...prev, newOrder]);
    return newOrder;
  }, []);

  const metrics = {
    totalCustomers: customers.length,
    totalOrders:    orders.length,
    totalQuantity:  orders.reduce((s, o) => s + (o.quantity || 0), 0),
  };

  return { customers, orders, loading, error, metrics, addCustomer, addOrder };
}
