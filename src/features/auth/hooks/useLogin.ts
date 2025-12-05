import { useState } from "react"
import { type LoginSchema } from "../schemas/LoginSchema"
import { helper } from "../../../infraestructure/helper"
import { useNavigate } from "react-router-dom"

export const useLogin = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | unknown | null>(null)
  const navigate = useNavigate()

  const submitLogin = async (data: LoginSchema) => {
    setLoading(true)
    setError(null)

    try {
      await helper.utils.alert.promise(
        helper.auth.login(data.email, data.password),
        {
          loading: 'Iniciando Sesión...',
          success: '¡Sesion Iniciada!, redirigiendo a perfil...',
          error: (err) => helper.utils.error.getFirebaseErrorMessage(err)
        },
        {
          successDuration: 3000,
          errorDuration: 4000
        }
      )

      setTimeout(() => {
        navigate('/profile')
      }, 4000);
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
    submitLogin
  }
}