/**
 * Utilidades para validación de datos
 */
export const validators = {
  /**
   * Valida un email
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Valida una contraseña (mínimo 6 caracteres)
   */
  isValidPassword(password: string, minLength = 6): boolean {
    return password.length >= minLength;
  },

  /**
   * Valida un número de teléfono básico
   */
  isValidPhone(phone: string): boolean {
    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
    return phoneRegex.test(phone);
  },

  /**
   * Valida una URL
   */
  isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Valida que un valor no esté vacío
   */
  isNotEmpty(value: string | null | undefined): boolean {
    return value !== null && value !== undefined && value.trim().length > 0;
  },

  /**
   * Valida que un número sea positivo
   */
  isPositiveNumber(value: number): boolean {
    return typeof value === 'number' && value > 0 && !isNaN(value);
  }
};

