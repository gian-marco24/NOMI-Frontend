import { useState } from "react"
import type { SetStateAction, Dispatch } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ButtonAnim } from "../../shared/ui/ButtonAnim"
import { InputField } from "../../shared/ui/InputField"
import { User, Mail, Phone, MapPin, Shield } from 'lucide-react'
import type { User as UserType } from "../../../infraestructure/Types/User"
import { userInfoSchema, type UserInfoSchema } from "../schemas/UserInfoSchema"
import { useUserInfo } from "../hooks/useUserInfo"

interface EditUserInfoProps {
  userData: UserType
  setIsEditing: Dispatch<SetStateAction<boolean>>
}

export const EditUserInfo = ({ userData, setIsEditing }: EditUserInfoProps) => {
  const [verificationCode, setVerificationCode] = useState('')
  const [formDataTemp, setFormDataTemp] = useState<UserInfoSchema | null>(null)
  
  const { 
    loading, 
    error,
    verificationStep,
    updatePersonalInfo,
    sendVerificationCode,
    verifyCode,
    cancelVerification
  } = useUserInfo()

  const { register, handleSubmit, formState: { errors } } = useForm<UserInfoSchema>({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      username: userData.username ?? '',
      phone: userData.phone ?? '',
      address: userData.address ?? ''
    }
  })

  const onSubmit = async (data: UserInfoSchema) => {
    const result = await updatePersonalInfo(data, userData)
  
    if (result?.needsVerification) {
      setFormDataTemp(data)
      await sendVerificationCode(data.phone!, userData.uid)
    } else if (result?.success) {
      setIsEditing(false)
    }
  }
  
  const handleCancelVerification = () => {
    cancelVerification(userData.uid)
    setFormDataTemp(null)
    setVerificationCode('')
  }

  const handleVerifyCode = async () => {
    if (!formDataTemp || !verificationCode) {
      console.log('Faltan datos:', { formDataTemp, verificationCode }) // Debug
      return
    }

    const result = await verifyCode(verificationCode, userData, formDataTemp)
    if (result.success) {
      setIsEditing(false)
    }
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-neutral-900 mb-6">
          Editar Información Personal
        </h3>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            label="Nombre Completo"
            type="text"
            id="username"
            placeholder="Tu nombre"
            registration={register('username')}
            error={errors.username}
            icon={<User className="w-5 h-5" />}
          />

          <div className="w-full">
            <label className="block text-sm font-semibold text-neutral-700 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                <Mail className="w-5 h-5" />
              </div>
              <div className="w-full rounded-lg py-3 pl-11 pr-4 text-neutral-600 bg-neutral-50 border-2 border-neutral-200 cursor-not-allowed">
                {userData.email}
              </div>
            </div>
            <p className="text-xs text-neutral-500 mt-1">
              El email no puede ser modificado
            </p>
          </div>

          <div>
            <InputField
              label="Teléfono (opcional)"
              type="tel"
              id="phone"
              placeholder="+54 11 1234-5678"
              registration={register('phone')}
              error={errors.phone}
              icon={<Phone className="w-5 h-5" />}
            />
            {userData.phoneVerified && userData.phone && (
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Teléfono verificado
              </p>
            )}
          </div>

          <InputField
            label="Dirección (opcional)"
            type="text"
            id="address"
            placeholder="Tu dirección"
            registration={register('address')}
            error={errors.address}
            icon={<MapPin className="w-5 h-5" />}
          />

          <div className="flex gap-3 pt-4">
            <ButtonAnim
              text="Guardar Cambios"
              loading={loading && verificationStep === 'idle'}
              type="submit"
              variant="primary"
              fullWidth
            />
            <ButtonAnim
              text="Cancelar"
              type="button"
              variant="outline"
              fullWidth
              onClick={() => setIsEditing(false)}
            />
          </div>
        </form>

        {/* Contenedor invisible para reCAPTCHA */}
        <div id="recaptcha-container"></div>
      </div>

      {/* Modal de Verificación de Teléfono */}
      {verificationStep === 'verifying' && formDataTemp?.phone && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                Verificar Teléfono
              </h3>
              <p className="text-neutral-600 text-sm">
                Ingresa el código de 6 dígitos que enviamos a{' '}
                <span className="font-semibold">{formDataTemp.phone}</span>
              </p>
            </div>

            <div className="space-y-4">
              <InputField
                label="Código de Verificación"
                type="text"
                id="verification-code"
                placeholder="000000"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                maxLength={6}
              />

              <div className="flex gap-3">
                <ButtonAnim
                  text="Verificar"
                  loading={loading}
                  type="button"
                  variant="primary"
                  fullWidth
                  onClick={handleVerifyCode}
                  disabled={verificationCode.length !== 6}
                />
                <ButtonAnim
                  text="Cancelar"
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={handleCancelVerification}
                />
              </div>

              <button
                type="button"
                className="cursor-pointer w-full text-sm text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                onClick={() => {
                  if (formDataTemp.phone) {
                    sendVerificationCode(formDataTemp.phone, userData.uid)
                  }
                }}
                disabled={loading}
              >
                Reenviar código
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}