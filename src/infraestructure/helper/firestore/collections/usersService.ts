import { firestoreService } from '../firestoreService';
import { Timestamp, serverTimestamp } from 'firebase/firestore';

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin' | 'employee';
  photoURL?: string;
  phone?: string;
  phoneVerified?: boolean;
  address?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export const usersService = {
  /**
   * Obtiene un usuario por ID
   */
  async getUserById(userId: string): Promise<User | null> {
    return firestoreService.getDocument<User>('users', userId);
  },

  /**
   * Crea un nuevo usuario en Firestore
   */
  async createUser(userId: string, userData: Omit<User, 'id'>): Promise<string> {
    return firestoreService.createDocument('users', userData, userId);
  },

  /**
   * Actualiza los datos de un usuario
   */
  async updateUser(userId: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<void> {
    // Agregar updatedAt automáticamente
    const dataWithTimestamp = {
      ...updates,
      updatedAt: serverTimestamp()
    };
    return firestoreService.updateDocument('users', userId, dataWithTimestamp);
  },

  /**
   * Actualiza el teléfono y estado de verificación del usuario
   */
  async updateUserPhone(
    userId: string, 
    phone: string, 
    phoneVerified: boolean
  ): Promise<void> {
    return this.updateUser(userId, {
      phone,
      phoneVerified
    });
  },

  /**
   * Marca el teléfono como verificado
   */
  async markPhoneAsVerified(userId: string): Promise<void> {
    return this.updateUser(userId, {
      phoneVerified: true
    });
  },

  /**
   * Elimina un usuario
   */
  async deleteUser(userId: string): Promise<void> {
    return firestoreService.deleteDocument('users', userId);
  },

  /**
   * Obtiene un usuario por email
   */
  async getUserByEmail(email: string): Promise<User | null> {
    const users = await firestoreService.getDocuments<User>('users', [
      firestoreService.queryHelpers.where('email', '==', email)
    ]);
    return users.length > 0 ? users[0] : null;
  },

  /**
   * Obtiene un usuario por número de teléfono
   */
  async getUserByPhone(phone: string): Promise<User | null> {
    const users = await firestoreService.getDocuments<User>('users', [
      firestoreService.queryHelpers.where('phone', '==', phone)
    ]);
    return users.length > 0 ? users[0] : null;
  },

  /**
   * Escucha cambios en tiempo real de un usuario
   */
  subscribeToUser(userId: string, callback: (user: User | null) => void): () => void {
    return firestoreService.subscribeToDocument<User>('users', userId, callback);
  },

  /**
   * Obtiene todos los usuarios con un rol específico
   */
  async getUsersByRole(role: User['role']): Promise<User[]> {
    return firestoreService.getDocuments<User>('users', [
      firestoreService.queryHelpers.where('role', '==', role)
    ]);
  },

  /**
   * Obtiene todos los usuarios con teléfonos verificados
   */
  async getUsersWithVerifiedPhone(): Promise<User[]> {
    return firestoreService.getDocuments<User>('users', [
      firestoreService.queryHelpers.where('phoneVerified', '==', true)
    ]);
  },

  /**
   * Actualiza información personal del usuario (sin email)
   */
  async updatePersonalInfo(
    userId: string,
    data: {
      username?: string;
      phone?: string;
      phoneVerified?: boolean;
      address?: string;
      photoURL?: string;
    }
  ): Promise<void> {
    return this.updateUser(userId, data);
  }
};