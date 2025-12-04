import { firestoreService } from '../firestoreService';
import { Timestamp } from 'firebase/firestore';

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: Timestamp;
  type?: 'info' | 'success' | 'warning' | 'error';
}

export const notificationsService = {
  /**
   * Obtiene una notificación por ID
   */
  async getNotificationById(notificationId: string): Promise<Notification | null> {
    return firestoreService.getDocument<Notification>('notifications', notificationId);
  },

  /**
   * Obtiene todas las notificaciones de un usuario
   */
  async getNotificationsByUserId(userId: string, unreadOnly = false): Promise<Notification[]> {
    const constraints = [firestoreService.queryHelpers.where('userId', '==', userId)];
    
    if (unreadOnly) {
      constraints.push(firestoreService.queryHelpers.where('read', '==', false));
    }
    
    constraints.push(firestoreService.queryHelpers.orderBy('createdAt', 'desc'));
    
    return firestoreService.getDocuments<Notification>('notifications', constraints);
  },

  /**
   * Crea una nueva notificación
   */
  async createNotification(notificationData: Omit<Notification, 'id' | 'createdAt' | 'read'>): Promise<string> {
    return firestoreService.createDocument('notifications', {
      ...notificationData,
      read: false
    });
  },

  /**
   * Marca una notificación como leída
   */
  async markAsRead(notificationId: string): Promise<void> {
    return firestoreService.updateDocument('notifications', notificationId, { read: true });
  },

  /**
   * Marca todas las notificaciones de un usuario como leídas
   */
  async markAllAsRead(userId: string): Promise<void> {
    const notifications = await this.getNotificationsByUserId(userId, true);
    const batch = notifications.map(notif => ({
      type: 'update' as const,
      collection: 'notifications',
      id: notif.id,
      data: { read: true }
    }));
    
    if (batch.length > 0) {
      await firestoreService.batchWrite(batch);
    }
  },

  /**
   * Elimina una notificación
   */
  async deleteNotification(notificationId: string): Promise<void> {
    return firestoreService.deleteDocument('notifications', notificationId);
  },

  /**
   * Elimina todas las notificaciones leídas de un usuario
   */
  async deleteReadNotifications(userId: string): Promise<void> {
    const notifications = await this.getNotificationsByUserId(userId);
    const readNotifications = notifications.filter(notif => notif.read);
    const batch = readNotifications.map(notif => ({
      type: 'delete' as const,
      collection: 'notifications',
      id: notif.id
    }));
    
    if (batch.length > 0) {
      await firestoreService.batchWrite(batch);
    }
  },

  /**
   * Escucha cambios en tiempo real de las notificaciones de un usuario
   */
  subscribeToUserNotifications(userId: string, callback: (notifications: Notification[]) => void): () => void {
    return firestoreService.subscribeToCollection<Notification>('notifications', callback, [
      firestoreService.queryHelpers.where('userId', '==', userId),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  }
};

