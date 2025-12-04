import { useState } from "react"
import { type RegisterSchema } from "../schemas/RegisterSchema"
import { helper } from "../../../infraestructure/helper"
import { useNavigate } from "react-router-dom"

export const useRegister = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | unknown | null>(null)
  const navigate = useNavigate()

  const submitRegister = async (data: RegisterSchema) => {
    setLoading(true)
    setError(null)

    try {
      await helper.utils.alert.promise(
        helper.auth.register(data.email, data.password),
        {
          loading: 'Registrando usuario...',
          success: '¡Cuenta creada exitosamente!',
          error: (err) => helper.utils.error.getFirebaseErrorMessage(err)
        },
        {
          successDuration: 3000,
          errorDuration: 4000
        }
      )
      helper.utils.alert.info("¡Verifique la cuenta en su correo electronico!")
      setTimeout(() => {
        navigate("/login")
      }, 4000);
    } catch (error: unknown) {
      setError(helper.utils.error.getErrorMessage(error))
      // El error ya fue mostrado por toast.promise, no necesitas handleError aquí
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