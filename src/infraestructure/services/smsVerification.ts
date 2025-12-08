import { doc, setDoc, getDoc, deleteDoc, Timestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

interface VerificationData {
  code: string
  phoneNumber: string
  expiresAt: Timestamp
  verified: boolean
  attempts: number
  createdAt: Timestamp
}

export class SMSVerificationService {
  private readonly MAX_ATTEMPTS = 3
  private readonly CODE_EXPIRY_MINUTES = 15

  private generateCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  /**
   * Envía código de verificación
   * En desarrollo muestra alert, en producción usa Twilio/otro servicio
   */
  async sendVerificationCode(userId: string, phoneNumber: string): Promise<void> {
    const code = this.generateCode()
    const now = Timestamp.now()
    const expiresAt = Timestamp.fromMillis(
      now.toMillis() + this.CODE_EXPIRY_MINUTES * 60 * 1000
    )

    // Guardar código en Firestore
    const verificationData: VerificationData = {
      code,
      phoneNumber,
      expiresAt,
      verified: false,
      attempts: 0,
      createdAt: now
    }

    await setDoc(doc(db, 'phone_verifications', userId), verificationData)

    // ⚠️ SOLO PARA DESARROLLO - Elimina esto en producción
    if (import.meta.env.VITE_NODE_ENV === 'development') {
      console.log(`🔐 Código de verificación para ${phoneNumber}: ${code}`)
      alert(`DESARROLLO - Tu código de verificación es: ${code}`)
    } else {
      // TODO: Integrar servicio SMS real (Twilio, etc.)
      // await this.sendSMSWithTwilio(phoneNumber, code)
      throw new Error('Servicio SMS no configurado para producción')
    }
  }

  /**
   * Verifica el código ingresado por el usuario
   */
  async verifyCode(userId: string, code: string): Promise<boolean> {
    const verificationRef = doc(db, 'phone_verifications', userId)
    const verificationDoc = await getDoc(verificationRef)

    if (!verificationDoc.exists()) {
      throw new Error('No se encontró una verificación pendiente')
    }

    const data = verificationDoc.data() as VerificationData
    const now = Timestamp.now()

    // Verificar si ya se verificó
    if (data.verified) {
      throw new Error('Este código ya fue utilizado')
    }

    // Verificar expiración
    if (data.expiresAt.toMillis() < now.toMillis()) {
      await deleteDoc(verificationRef)
      throw new Error('El código ha expirado. Solicita uno nuevo.')
    }

    // Verificar intentos máximos
    if (data.attempts >= this.MAX_ATTEMPTS) {
      await deleteDoc(verificationRef)
      throw new Error('Has excedido el número máximo de intentos. Solicita un nuevo código.')
    }

    // Incrementar intentos
    await setDoc(verificationRef, { 
      attempts: data.attempts + 1 
    }, { merge: true })

    // Verificar código
    if (data.code !== code) {
      const remainingAttempts = this.MAX_ATTEMPTS - (data.attempts + 1)
      if (remainingAttempts > 0) {
        throw new Error(`Código incorrecto. Te quedan ${remainingAttempts} intentos.`)
      } else {
        await deleteDoc(verificationRef)
        throw new Error('Código incorrecto. Has excedido el número máximo de intentos.')
      }
    }

    // Código correcto - limpiar verificación
    await deleteDoc(verificationRef)
    return true
  }

  /**
   * Cancela una verificación pendiente
   */
  async cancelVerification(userId: string): Promise<void> {
    await deleteDoc(doc(db, 'phone_verifications', userId))
  }

  /**
   * Verifica si hay una verificación pendiente
   */
  async hasPendingVerification(userId: string): Promise<boolean> {
    const verificationDoc = await getDoc(doc(db, 'phone_verifications', userId))
    
    if (!verificationDoc.exists()) {
      return false
    }

    const data = verificationDoc.data() as VerificationData
    const now = Timestamp.now()

    // Si expiró, limpiar y retornar false
    if (data.expiresAt.toMillis() < now.toMillis()) {
      await deleteDoc(doc(db, 'phone_verifications', userId))
      return false
    }

    return !data.verified
  }

  // TODO: Implementar para producción
  // private async sendSMSWithTwilio(phoneNumber: string, code: string): Promise<void> {
  //   // Implementación con Twilio u otro servicio
  // }
}

export const smsVerificationService = new SMSVerificationService()