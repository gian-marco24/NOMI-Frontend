import { FirebaseError } from 'firebase/app';
import { alertService } from './alertService';

/**
 * Maneja errores de Firebase y muestra mensajes amigables al usuario
 */
export const errorHandler = {
  /**
   * Obtiene un mensaje de error amigable desde un error de Firebase
   */
  getFirebaseErrorMessage(error: unknown): string {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          return 'Este correo electrónico ya está registrado';
        case 'auth/invalid-email':
          return 'El correo electrónico no es válido';
        case 'auth/weak-password':
          return 'La contraseña es demasiado débil';
        case 'auth/user-not-found':
          return 'No existe una cuenta con este correo electrónico';
        case 'auth/wrong-password':
          return 'La contraseña es incorrecta';
        case 'auth/invalid-credential':
          return 'El Correo o la contraseña son incorrectos';
        case 'auth/too-many-requests':
          return 'Demasiados intentos fallidos. Intenta de nuevo más tarde';
        case 'auth/network-request-failed':
          return 'Error de conexión. Verifica tu internet';
        case 'auth/popup-closed-by-user':
          return 'La ventana de autenticación fue cerrada';
        case 'auth/cancelled-popup-request':
          return 'La solicitud de autenticación fue cancelada';
        case 'auth/unauthorized-domain':
          return 'Este dominio no está autorizado';
        case 'permission-denied':
          return 'No tienes permisos para realizar esta acción';
        case 'not-found':
          return 'El recurso solicitado no fue encontrado';
        case 'unavailable':
          return 'El servicio no está disponible en este momento';
        case 'deadline-exceeded':
          return 'La operación tardó demasiado tiempo';
        case 'already-exists':
          return 'Este recurso ya existe';
        default:
          return error.message || 'Ocurrió un error inesperado';
      }
    }

    if (error instanceof Error) {
      return error.message;
    }

    return 'Ocurrió un error inesperado';
  },

  /**
   * Maneja un error y muestra una alerta al usuario
   */
  handleError(error: unknown, customMessage?: string): void {
    const message = customMessage || this.getFirebaseErrorMessage(error);
    alertService.error(message);
    console.error('Error:', error);
  },

  /**
   * Maneja un error y retorna el mensaje sin mostrar alerta
   */
  getErrorMessage(error: unknown, customMessage?: string): string {
    return customMessage || this.getFirebaseErrorMessage(error);
  }
};

