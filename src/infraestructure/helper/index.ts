import { authService } from './auth';
import { firestoreService } from './firestore';
import {
  usersService,
  productsService,
  ordersService,
  paymentsService,
  notificationsService
} from './firestore/collections';
import { alertService, errorHandler, formatters, validators } from './utils';

/**
 * Firebase Helper - Punto de acceso único para todas las funcionalidades de Firebase
 * 
 * Uso:
 * ```ts
 * import { helper } from '@/infraestructure/helper';
 * 
 * // Autenticación
 * await helper.auth.register('email@example.com', 'password');
 * 
 * // Firestore - Genérico
 * await helper.firestore.getDocument('users', 'userId');
 * 
 * // Firestore - Colecciones específicas
 * await helper.collections.products.getAllProducts();
 * 
 * // Utilidades
 * helper.utils.alert.success('Operación exitosa');
 * ```
 */
export const helper = {
  /**
   * Servicios de autenticación
   */
  auth: authService,

  /**
   * Servicio genérico de Firestore
   */
  firestore: firestoreService,

  /**
   * Servicios específicos para cada colección
   */
  collections: {
    users: usersService,
    products: productsService,
    orders: ordersService,
    payments: paymentsService,
    notifications: notificationsService
  },

  /**
   * Utilidades (alertas, formateo, validación, manejo de errores)
   */
  utils: {
    alert: alertService,
    error: errorHandler,
    format: formatters,
    validate: validators
  }
};

// Exportaciones individuales para uso flexible
export { authService } from './auth';
export { firestoreService } from './firestore';
export * from './firestore/collections';
export * from './utils';

