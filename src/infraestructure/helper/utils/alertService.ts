import toast, { type ToastPosition } from 'react-hot-toast';
import type { CSSProperties } from 'react';

/**
 * Detecta si el dispositivo es móvil
 */
const isMobile = (): boolean => {
  return window.innerWidth < 768; // Tailwind's md breakpoint
};

/**
 * Obtiene la posición adaptativa según el dispositivo
 */
const getAdaptivePosition = (defaultPosition?: ToastPosition): ToastPosition => {
  if (isMobile()) {
    return 'top-right';
  }
  return defaultPosition || 'bottom-right';
};

/**
 * Servicio de alertas usando react-hot-toast
 * Proporciona métodos para mostrar diferentes tipos de notificaciones
 * Las alertas se muestran en top-right en móviles y bottom-right en desktop
 */
export const alertService = {
  /**
   * Muestra un mensaje de éxito
   */
  success(message: string, duration = 4000, position?: ToastPosition): string {
    return toast.success(message, {
      duration,
      position: getAdaptivePosition(position),
      style: {
        background: '#10b981',
        color: '#fff',
        borderRadius: '8px',
        padding: '16px'
      },
      iconTheme: {
        primary: '#fff',
        secondary: '#10b981'
      }
    });
  },

  /**
   * Muestra un mensaje de error
   */
  error(message: string, duration = 4000, position?: ToastPosition): string {
    return toast.error(message, {
      duration,
      position: getAdaptivePosition(position),
      style: {
        background: '#ef4444',
        color: '#fff',
        borderRadius: '8px',
        padding: '16px'
      },
      iconTheme: {
        primary: '#fff',
        secondary: '#ef4444'
      }
    });
  },

  /**
   * Muestra un mensaje de información
   */
  info(message: string, duration = 4000, position?: ToastPosition): string {
    return toast(message, {
      duration,
      position: getAdaptivePosition(position),
      icon: 'ℹ️',
      style: {
        background: '#3b82f6',
        color: '#fff',
        borderRadius: '8px',
        padding: '16px'
      }
    });
  },

  /**
   * Muestra un mensaje de advertencia
   */
  warning(message: string, duration = 4000, position?: ToastPosition): string {
    return toast(message, {
      duration,
      position: getAdaptivePosition(position),
      icon: '⚠️',
      style: {
        background: '#f59e0b',
        color: '#fff',
        borderRadius: '8px',
        padding: '16px'
      }
    });
  },

  /**
   * Muestra un mensaje de carga
   */
  loading(message: string, position?: ToastPosition): string {
    return toast.loading(message, {
      position: getAdaptivePosition(position),
      style: {
        borderRadius: '8px',
        padding: '16px'
      }
    });
  },

  /**
   * Maneja una promesa mostrando estados de loading, success y error
   * @param promise - La promesa a ejecutar
   * @param messages - Mensajes para cada estado (loading, success, error)
   * @param options - Opciones adicionales de configuración
   * @returns La promesa original
   * 
   * @example
   * ```typescript
   * alertService.promise(
   *   fetchData(),
   *   {
   *     loading: 'Cargando datos...',
   *     success: 'Datos cargados correctamente',
   *     error: 'Error al cargar los datos'
   *   }
   * );
   * ```
   */
  promise<T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string | ((error: unknown) => string);
    },
    options?: {
      position?: ToastPosition;
      successDuration?: number;
      errorDuration?: number;
    }
  ): Promise<T> {
    return toast.promise(
      promise,
      {
        loading: messages.loading,
        success: messages.success,
        error: (err) => {
          // Si error es una función, la ejecuta para obtener el mensaje dinámico
          if (typeof messages.error === 'function') {
            return messages.error(err);
          }
          return messages.error;
        }
      },
      {
        position: getAdaptivePosition(options?.position),
        style: {
          borderRadius: '8px',
          padding: '16px'
        },
        success: {
          duration: options?.successDuration || 4000,
          style: {
            background: '#10b981',
            color: '#fff'
          },
          iconTheme: {
            primary: '#fff',
            secondary: '#10b981'
          }
        },
        error: {
          duration: options?.errorDuration || 4000,
          style: {
            background: '#ef4444',
            color: '#fff'
          },
          iconTheme: {
            primary: '#fff',
            secondary: '#ef4444'
          }
        },
        loading: {
          style: {
            background: '#fff',
            color: '#000'
          }
        }
      }
    );
  },

  /**
   * Actualiza un toast existente (útil para loading -> success/error)
   */
  update(
    toastId: string,
    message: string,
    type: 'success' | 'error' | 'info' | 'warning',
    duration = 4000
  ): void {
    const options = {
      duration,
      icon: type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️',
      style: {
        background:
          type === 'success'
            ? '#10b981'
            : type === 'error'
              ? '#ef4444'
              : type === 'warning'
                ? '#f59e0b'
                : '#3b82f6',
        color: '#fff',
        borderRadius: '8px',
        padding: '16px'
      }
    };

    toast.success(message, { ...options, id: toastId });
  },

  /**
   * Cierra un toast específico
   */
  dismiss(toastId?: string): void {
    toast.dismiss(toastId);
  },

  /**
   * Cierra todos los toasts
   */
  dismissAll(): void {
    toast.dismiss();
  },

  /**
   * Muestra un mensaje personalizado
   */
  custom(
    message: string,
    options?: {
      duration?: number;
      position?: ToastPosition;
      icon?: string;
      style?: CSSProperties;
    }
  ): string {
    return toast(message, {
      duration: options?.duration || 4000,
      position: getAdaptivePosition(options?.position),
      icon: options?.icon,
      style: {
        borderRadius: '8px',
        padding: '16px',
        ...options?.style
      }
    });
  }
};