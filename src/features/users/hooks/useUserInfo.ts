import { useState } from "react"
import { helper } from "../../../infraestructure/helper"
import { smsVerificationService } from "../../../infraestructure/services/smsVerification"
import type { UserInfoSchema } from "../schemas/UserInfoSchema"
import type { User } from "../../../infraestructure/Types/User"

export const useUserInfo = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [verificationStep, setVerificationStep] = useState<'idle' | 'pending' | 'verifying'>('idle')

  const updatePersonalInfo = async (data: UserInfoSchema, userData: User) => {
    setLoading(true)
    setError(null)

    try {
      // Si no hay teléfono o no cambió y está verificado
      if (!data.phone || (data.phone === userData.phone && userData.phoneVerified)) {
        await helper.collections.users.updatePersonalInfo(userData.uid, {
          username: data.username,
          address: data.address
        })
        
        helper.utils.alert.success('Información actualizada correctamente')
        return { success: true, needsVerification: false }
      }

      // Si el teléfono cambió o no está verificado
      if (data.phone !== userData.phone || !userData.phoneVerified) {
        setVerificationStep('pending')
        return { 
          success: false, 
          needsVerification: true,
          message: 'Debes verificar tu número de teléfono'
        }
      }

    } catch (error: unknown) {
      const errorMessage = helper.utils.error.getErrorMessage(error)
      setError(errorMessage)
      helper.utils.alert.error(errorMessage)
      return { success: false, needsVerification: false }
    } finally {
      setLoading(false)
    }
  }

  const sendVerificationCode = async (phoneNumber: string, userId: string) => {
    setLoading(true)
    setError(null)

    try {
      await helper.utils.alert.promise(
        smsVerificationService.sendVerificationCode(userId, phoneNumber),
        {
          loading: 'Enviando código...',
          success: '✅ Código enviado (revisa la alerta de desarrollo)',
          error: (err) => helper.utils.error.getFirebaseErrorMessage(err)
        }
      )

      setVerificationStep('verifying')
      return { success: true }
    } catch (error: unknown) {
      const errorMessage = helper.utils.error.getErrorMessage(error)
      setError(errorMessage)
      return { success: false }
    } finally {
      setLoading(false)
    }
  }

  const verifyCode = async (
    code: string, 
    userData: User, 
    formData: UserInfoSchema
  ) => {
    setLoading(true)
    setError(null)

    try {
      const verified = await smsVerificationService.verifyCode(userData.uid, code)

      if (!verified) {
        throw new Error('Código de verificación inválido')
      }

      await helper.collections.users.updatePersonalInfo(userData.uid, {
        username: formData.username,
        phone: formData.phone,
        phoneVerified: true,
        address: formData.address
      })

      helper.utils.alert.success('¡Información actualizada y teléfono verificado!')

      return { success: true }
    } catch (error: unknown) {
      const errorMessage = helper.utils.error.getErrorMessage(error)
      setError(errorMessage)
      helper.utils.alert.error(errorMessage)
      return { success: false }
    } finally {
      setVerificationStep('idle')
      setLoading(false)
    }
  }

  const cancelVerification = async (userId: string) => {
    try {
      await smsVerificationService.cancelVerification(userId)
    } catch (error) {
      console.error('Error al cancelar verificación:', error)
    }
    setVerificationStep('idle')
    setError(null)
  }

  return {
    loading,
    error,
    verificationStep,
    updatePersonalInfo,
    sendVerificationCode,
    verifyCode,
    cancelVerification
  }
}