import { firestoreService } from '../firestoreService';
import { Timestamp } from 'firebase/firestore';

export interface Payment {
  id: string;
  orderId: string;
  userId: string;
  provider: 'stripe' | 'coinbase';
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: Timestamp;
  transactionId?: string;
}

export const paymentsService = {
  /**
   * Obtiene un pago por ID
   */
  async getPaymentById(paymentId: string): Promise<Payment | null> {
    return firestoreService.getDocument<Payment>('payments', paymentId);
  },

  /**
   * Obtiene todos los pagos de un usuario
   */
  async getPaymentsByUserId(userId: string): Promise<Payment[]> {
    return firestoreService.getDocuments<Payment>('payments', [
      firestoreService.queryHelpers.where('userId', '==', userId),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Obtiene pagos por orden
   */
  async getPaymentsByOrderId(orderId: string): Promise<Payment[]> {
    return firestoreService.getDocuments<Payment>('payments', [
      firestoreService.queryHelpers.where('orderId', '==', orderId),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Obtiene pagos por estado
   */
  async getPaymentsByStatus(status: Payment['status']): Promise<Payment[]> {
    return firestoreService.getDocuments<Payment>('payments', [
      firestoreService.queryHelpers.where('status', '==', status),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Crea un nuevo pago
   */
  async createPayment(paymentData: Omit<Payment, 'id' | 'createdAt'>): Promise<string> {
    return firestoreService.createDocument('payments', paymentData);
  },

  /**
   * Actualiza el estado de un pago
   */
  async updatePaymentStatus(paymentId: string, status: Payment['status']): Promise<void> {
    return firestoreService.updateDocument('payments', paymentId, { status });
  },

  /**
   * Actualiza un pago completo
   */
  async updatePayment(paymentId: string, updates: Partial<Omit<Payment, 'id' | 'createdAt'>>): Promise<void> {
    return firestoreService.updateDocument('payments', paymentId, updates);
  },

  /**
   * Elimina un pago
   */
  async deletePayment(paymentId: string): Promise<void> {
    return firestoreService.deleteDocument('payments', paymentId);
  },

  /**
   * Escucha cambios en tiempo real de un pago
   */
  subscribeToPayment(paymentId: string, callback: (payment: Payment | null) => void): () => void {
    return firestoreService.subscribeToDocument<Payment>('payments', paymentId, callback);
  }
};

