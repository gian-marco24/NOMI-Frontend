import { describe, it, expect } from 'vitest';
import { registerSchema } from './RegisterSchema';

describe('registerSchema Validation', () => {
  describe('Password Matching', () => {
    it('should validate matching passwords', () => {
      // Arrange
      const validData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(validData);

      // Assert
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validData);
      }
    });

    it('should reject non-matching passwords', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'differentpassword',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues).toHaveLength(1);
        expect(result.error.issues[0].path).toContain('confirmPassword');
        expect(result.error.issues[0].message).toBe('Las contraseñas no coinciden');
      }
    });

    it('should validate when passwords are identical but complex', () => {
      // Arrange
      const validData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'ComplexP@ssw0rd!123',
        confirmPassword: 'ComplexP@ssw0rd!123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(validData);

      // Assert
      expect(result.success).toBe(true);
    });
  });

  describe('Username Validation', () => {
    it('should accept valid username with minimum length', () => {
      // Arrange
      const validData = {
        username: 'abc', // Exactly 3 characters
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(validData);

      // Assert
      expect(result.success).toBe(true);
    });

    it('should reject username that is too short', () => {
      // Arrange
      const invalidData = {
        username: 'ab', // Only 2 characters
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const usernameError = result.error.issues.find((issue) =>
          issue.path.includes('username')
        );
        expect(usernameError?.message).toBe('Al menos 3 caracteres');
      }
    });

    it('should reject username that is too long', () => {
      // Arrange
      const invalidData = {
        username: 'a'.repeat(31), // 31 characters
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const usernameError = result.error.issues.find((issue) =>
          issue.path.includes('username')
        );
        expect(usernameError?.message).toBe('Hasta 30 caracteres');
      }
    });
  });

  describe('Email Validation', () => {
    it('should accept valid email format', () => {
      // Arrange
      const validData = {
        username: 'testuser',
        email: 'valid.email@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(validData);

      // Assert
      expect(result.success).toBe(true);
    });

    it('should reject invalid email format', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: 'invalid-email',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const emailError = result.error.issues.find((issue) =>
          issue.path.includes('email')
        );
        expect(emailError?.message).toBe('Formato de correo no válido');
      }
    });

    it('should reject empty email', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: '',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const emailError = result.error.issues.find((issue) =>
          issue.path.includes('email')
        );
        expect(emailError?.message).toBe('El correo es obligatorio');
      }
    });
  });

  describe('Password Validation', () => {
    it('should accept password with minimum length', () => {
      // Arrange
      const validData = {
        username: 'testuser',
        email: 'test@example.com',
        password: '123456', // Exactly 6 characters
        confirmPassword: '123456',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(validData);

      // Assert
      expect(result.success).toBe(true);
    });

    it('should reject password that is too short', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: 'test@example.com',
        password: '12345', // Only 5 characters
        confirmPassword: '12345',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const passwordError = result.error.issues.find((issue) =>
          issue.path.includes('password')
        );
        expect(passwordError?.message).toBe('Mínimo de 6 caracteres');
      }
    });

    it('should reject password that is too long', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'a'.repeat(31), // 31 characters
        confirmPassword: 'a'.repeat(31),
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const passwordError = result.error.issues.find((issue) =>
          issue.path.includes('password')
        );
        expect(passwordError?.message).toBe('Máximo de 30 caracteres');
      }
    });

    it('should reject empty confirm password', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: '',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const confirmPasswordError = result.error.issues.find((issue) =>
          issue.path.includes('confirmPassword')
        );
        expect(confirmPasswordError).toBeDefined();
      }
    });
  });

  describe('Terms Validation', () => {
    it('should accept when terms are accepted', () => {
      // Arrange
      const validData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: true,
      };

      // Act
      const result = registerSchema.safeParse(validData);

      // Assert
      expect(result.success).toBe(true);
    });

    it('should reject when terms are not accepted', () => {
      // Arrange
      const invalidData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        terms: false,
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        const termsError = result.error.issues.find((issue) =>
          issue.path.includes('terms')
        );
        expect(termsError?.message).toBe('Debes aceptar los términos');
      }
    });
  });

  describe('Complete Form Validation', () => {
    it('should reject completely empty form', () => {
      // Arrange
      const invalidData = {};

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.length).toBeGreaterThan(0);
      }
    });

    it('should report multiple validation errors', () => {
      // Arrange
      const invalidData = {
        username: 'ab', // Too short
        email: 'invalid', // Invalid format
        password: '123', // Too short
        confirmPassword: '456', // Doesn't match and too short
        terms: false, // Not accepted
      };

      // Act
      const result = registerSchema.safeParse(invalidData);

      // Assert
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.length).toBeGreaterThanOrEqual(4);
      }
    });
  });
});
