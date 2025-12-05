import { useState } from "react"
import { type RegisterSchema } from "../schemas/RegisterSchema"
import { helper } from "../../../infraestructure/helper"
import { useNavigate } from "react-router-dom"
import type { User } from "../../../infraestructure/helper"

export const useRegister = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | unknown | null>(null)
  const navigate = useNavigate()

  const submitRegister = async (data: RegisterSchema) => {
    setLoading(true)
    setError(null)

    try {
      const userCredential = await helper.utils.alert.promise(
        helper.auth.register(data.email, data.password),
        {
          loading: 'Creando tu cuenta...',
          success: '¡Cuenta creada!',
          error: (err) => helper.utils.error.getFirebaseErrorMessage(err)
        },
        {
          successDuration: 3000,
          errorDuration: 4000
        }
      )
      const userID = userCredential.user.uid

      const userData: Omit<User, 'id'> = {
        username: data.username,
        email: data.email,
        role: "user"
      }
      await helper.utils.alert.promise(
        helper.collections.users.createUser(userID, userData),
        {
          loading: 'Guardando tu información...',
          success: '¡Perfil configurado!',
          error: 'Error al guardar datos del usuario'
        },
        {
          successDuration: 3000
        }
      )

      helper.utils.alert.info(
        "📧 Te enviamos un correo de verificación. Revisa tu bandeja de entrada.",
        5000,
        'top-center'
      )
      setTimeout(() => {
        navigate("/login")
      }, 4000)
    } catch (error: unknown) {
      setError(helper.utils.error.getErrorMessage(error))
      console.error("Error en registro:", error)
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    submitRegister
  }
}