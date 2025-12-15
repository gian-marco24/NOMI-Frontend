import { useState } from 'react';
import { helper } from '../../../infraestructure/helper';
import type { Order } from '../../../infraestructure/helper/firestore/collections/ordersService';

export const useOrder = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createOrder = async (data: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    try {
      // Mocking DB save for now if Firebase not fully configured, 
      // but user asked for "guardar la compra".
      // Assuming firebaseConfig exists as referenced in typical projects or I should check.
      // If db is not real, I will just simulate.
      // But let's try to use real Firestore logic.

      await helper.collections.orders.createOrder(data)
    } catch (err) {
      console.error("Error creating order:", err);
      setError('Error al procesar el pedido. Intenta nuevamente.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createOrder, loading, error };
};
