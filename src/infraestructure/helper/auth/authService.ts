/* eslint-disable no-useless-catch */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from 'firebase/auth';
import type { User, UserCredential, NextOrObserver } from 'firebase/auth';
import { auth } from '../../firebase/config';

/**
 * Servicio de autenticación con Firebase
 * Proporciona métodos para manejar usuarios, sesiones y autenticación
 */
export const authService = {
  /**
   * Registra un nuevo usuario con email y contraseña
   */
  async register(email: string, password: string, displayName?: string): Promise<UserCredential> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Actualizar el perfil si se proporciona un nombre
      if (displayName && userCredential.user) {
        await updateProfile(userCredential.user, { displayName });
      }

      // Enviar verificación de email
      if (userCredential.user) {
        await sendEmailVerification(userCredential.user);
      }

      return userCredential;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Inicia sesión con email y contraseña
   */
  async login(email: string, password: string): Promise<UserCredential> {
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Inicia sesión con Google
   */
  async loginWithGoogle(): Promise<UserCredential> {
    try {
      const provider = new GoogleAuthProvider();
      return await signInWithPopup(auth, provider);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Cierra la sesión del usuario actual
   */
  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtiene el usuario actual autenticado
   */
  getCurrentUser(): User | null {
    return auth.currentUser;
  },

  /**
   * Observa cambios en el estado de autenticación
   */
  onAuthStateChange(callback: NextOrObserver<User>): () => void {
    return onAuthStateChanged(auth, callback);
  },

  /**
   * Envía un email para restablecer la contraseña
   */
  async sendPasswordReset(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Actualiza la contraseña del usuario actual
   */
  async updateUserPassword(newPassword: string): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('No hay usuario autenticado');
      }
      await updatePassword(user, newPassword);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Actualiza el perfil del usuario actual
   */
  async updateUserProfile(updates: { displayName?: string; photoURL?: string }): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('No hay usuario autenticado');
      }
      await updateProfile(user, updates);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Envía email de verificación al usuario actual
   */
  async sendEmailVerificationToCurrentUser(): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('No hay usuario autenticado');
      }
      await sendEmailVerification(user);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Verifica si el usuario actual está autenticado
   */
  isAuthenticated(): boolean {
    return auth.currentUser !== null;
  },

  /**
   * Obtiene el token ID del usuario actual
   */
  async getIdToken(forceRefresh = false): Promise<string | null> {
    try {
      const user = auth.currentUser;
      if (!user) {
        return null;
      }
      return await user.getIdToken(forceRefresh);
    } catch (error) {
      throw error;
    }
  }
};

