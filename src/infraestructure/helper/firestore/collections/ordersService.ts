import { firestoreService } from '../firestoreService';
import { Timestamp } from 'firebase/firestore';

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  imageURL?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  deliveryType: 'delivery' | 'pickup';
  name: string;
  email: string;
  phone: string;
  address?: string;
  apartment?: string;
  zipcode?: string;
  notes?: string;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export const ordersService = {
  /**
   * Obtiene una orden por ID
   */
  async getOrderById(orderId: string): Promise<Order | null> {
    return firestoreService.getDocument<Order>('orders', orderId);
  },

  /**
   * Obtiene todas las órdenes de un usuario
   */
  async getOrdersByUserId(userId: string): Promise<Order[]> {
    return firestoreService.getDocuments<Order>('orders', [
      firestoreService.queryHelpers.where('userId', '==', userId),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Obtiene órdenes por estado
   */
  async getOrdersByStatus(status: Order['status']): Promise<Order[]> {
    return firestoreService.getDocuments<Order>('orders', [
      firestoreService.queryHelpers.where('status', '==', status),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Obtiene todas las órdenes (para admin)
   */
  async getAllOrders(): Promise<Order[]> {
    return firestoreService.getDocuments<Order>('orders', [
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Crea una nueva orden
   */
  async createOrder(orderData: Omit<Order, 'id'>): Promise<string> {
    return firestoreService.createDocument('orders', orderData);
  },

  /**
   * Actualiza el estado de una orden
   */
  async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    return firestoreService.updateDocument('orders', orderId, { status });
  },

  /**
   * Actualiza el estado de pago de una orden
   */
  async updateOrderPaymentStatus(orderId: string, paymentStatus: Order['paymentStatus']): Promise<void> {
    return firestoreService.updateDocument('orders', orderId, { paymentStatus });
  },

  /**
   * Actualiza una orden completa
   */
  async updateOrder(orderId: string, updates: Partial<Omit<Order, 'id' | 'createdAt'>>): Promise<void> {
    return firestoreService.updateDocument('orders', orderId, updates);
  },

  /**
   * Elimina una orden
   */
  async deleteOrder(orderId: string): Promise<void> {
    return firestoreService.deleteDocument('orders', orderId);
  },

  /**
   * Escucha cambios en tiempo real de una orden
   */
  subscribeToOrder(orderId: string, callback: (order: Order | null) => void): () => void {
    return firestoreService.subscribeToDocument<Order>('orders', orderId, callback);
  },

  /**
   * Escucha cambios en tiempo real de las órdenes de un usuario
   */
  subscribeToUserOrders(userId: string, callback: (orders: Order[]) => void): () => void {
    return firestoreService.subscribeToCollection<Order>('orders', callback, [
      firestoreService.queryHelpers.where('userId', '==', userId),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Escucha cambios en tiempo real de todas las órdenes (para admin)
   */
  subscribeToAllOrders(callback: (orders: Order[]) => void): () => void {
    return firestoreService.subscribeToCollection<Order>('orders', callback, [
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  }
};

