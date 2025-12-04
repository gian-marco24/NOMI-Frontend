import { Timestamp } from 'firebase/firestore';

/**
 * Utilidades para formatear datos
 */
export const formatters = {
  /**
   * Formatea una fecha de Firestore a string legible
   */
  formatDate(date: Date | Timestamp | null | undefined, locale = 'es-ES'): string {
    if (!date) return '';
    
    const dateObj = date instanceof Timestamp ? date.toDate() : date;
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(dateObj);
  },

  /**
   * Formatea una fecha con hora
   */
  formatDateTime(date: Date | Timestamp | null | undefined, locale = 'es-ES'): string {
    if (!date) return '';
    
    const dateObj = date instanceof Timestamp ? date.toDate() : date;
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(dateObj);
  },

  /**
   * Formatea un número como moneda
   */
  formatCurrency(amount: number, currency = 'USD', locale = 'es-ES'): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency
    }).format(amount);
  },

  /**
   * Formatea un número con separadores de miles
   */
  formatNumber(number: number, locale = 'es-ES'): string {
    return new Intl.NumberFormat(locale).format(number);
  },

  /**
   * Formatea un texto truncándolo si es muy largo
   */
  truncateText(text: string, maxLength: number, suffix = '...'): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - suffix.length) + suffix;
  },

  /**
   * Convierte una fecha de Firestore a Date
   */
  timestampToDate(timestamp: Timestamp): Date {
    return timestamp.toDate();
  },

  /**
   * Convierte una Date a Timestamp de Firestore
   */
  dateToTimestamp(date: Date): Timestamp {
    return Timestamp.fromDate(date);
  },

  /**
   * Obtiene tiempo relativo (hace X minutos, hace X horas, etc.)
   */
  getRelativeTime(date: Date | Timestamp | null | undefined, locale = 'es-ES'): string {
    if (!date) return '';
    
    const dateObj = date instanceof Timestamp ? date.toDate() : date;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'hace unos segundos';
    if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `hace ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
    }
    if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `hace ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    }
    if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `hace ${days} ${days === 1 ? 'día' : 'días'}`;
    }
    
    return this.formatDate(date, locale);
  }
};

