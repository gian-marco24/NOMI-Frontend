import { 
  RecaptchaVerifier, 
  signInWithPhoneNumber, 
  type ConfirmationResult
} from 'firebase/auth'
import { auth } from '../firebase/config'

export class PhoneVerificationService {
  private recaptchaVerifier: RecaptchaVerifier | null = null
  private confirmationResult: ConfirmationResult | null = null

  /**
   * Inicializa el reCAPTCHA (llamar antes de enviar el código)
   */
  initRecaptcha(buttonId: string): void {
    if (!this.recaptchaVerifier) {
      this.recaptchaVerifier = new RecaptchaVerifier(auth, buttonId, {
        size: 'invisible',
        callback: () => {
          console.log('reCAPTCHA resuelto')
        }
      })
    }
  }

  /**
   * Envía el código de verificación al número de teléfono
   */
  async sendVerificationCode(phoneNumber: string): Promise<void> {
    if (!this.recaptchaVerifier) {
      throw new Error('reCAPTCHA no inicializado')
    }

    const user = auth.currentUser
    if (!user) {
      throw new Error('Usuario no autenticado')
    }

    // Formato internacional requerido: +549111234567
    const formattedPhone = phoneNumber.startsWith('+') 
      ? phoneNumber 
      : `+54${phoneNumber.replace(/\D/g, '')}`

    this.confirmationResult = await signInWithPhoneNumber(
      auth,
      formattedPhone,
      this.recaptchaVerifier
    )
  }

  /**
   * Verifica el código ingresado por el usuario
   */
  async verifyCode(code: string): Promise<boolean> {
    if (!this.confirmationResult) {
      throw new Error('No hay confirmación pendiente')
    }

    try {
      await this.confirmationResult.confirm(code)
      return true
    } catch (error) {
      console.error('Error al verificar código:', error)
      return false
    }
  }

  /**
   * Limpia los recursos
   */
  cleanup(): void {
    if (this.recaptchaVerifier) {
      this.recaptchaVerifier.clear()
      this.recaptchaVerifier = null
    }
    this.confirmationResult = null
  }
}

export const phoneVerificationService = new PhoneVerificationService()