import { Link } from 'react-router-dom'
import { ButtonAnim } from "../../shared/ui/ButtonAnim"
import { InputField } from "../../shared/ui/InputField"
import { UtensilsCrossed, Mail, Lock, User } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterSchema } from '../schemas/RegisterSchema'
import { useRegister } from '../hooks/useRegister'

export const RegisterScreen = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema)
  })

  const { loading, submitRegister, error } = useRegister()

  return (
    <div className="min-h-screen bg-linear-to-br from-primary-100 via-white to-secondary-100 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4 shadow-lg">
              <UtensilsCrossed className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">
              Crear Cuenta en{' '}
              <span className="bg-linear-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                NOMI
              </span>
            </h2>
            <p className="text-neutral-600">
              Ingresa tus datos para comenzar a disfrutar
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form className="space-y-6" onSubmit={handleSubmit(submitRegister)}>
              <InputField
                label="Nombre de Usuario"
                type="text"
                id="username"
                placeholder="Usuario123"
                registration={register('username')}
                error={errors.username}
                icon={<User className="w-5 h-5" />}
              />

              <InputField
                label="Correo Electrónico"
                type="text"
                id="email"
                placeholder="tucorreo@gmail.com"
                registration={register("email")}
                error={errors.email}
                icon={<Mail className="w-5 h-5" />}
              />

              <InputField
                label="Contraseña"
                type="password"
                id="password"
                placeholder="********"
                registration={register("password")}
                error={errors.password}
                icon={<Lock className="w-5 h-5" />}
                helperText="Debe tener al menos 6 caracteres"
              />

              <InputField
                label="Confirmar Contraseña"
                type="password"
                id="confirm-password"
                placeholder="********"
                registration={register("confirmPassword")}
                error={errors.confirmPassword}
                icon={<Lock className="w-5 h-5" />}
              />

              <div className="flex items-start space-x-3 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  {...register('terms')} // Agrega esto si lo necesitas
                  className="w-5 h-5 mt-0.5 rounded border-2 border-neutral-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer transition-colors"
                />
                <label htmlFor="terms" className="text-sm text-neutral-600 cursor-pointer leading-relaxed">
                  Acepto los{' '}
                  <Link to="/terms" className="text-primary-600 hover:text-primary-700 font-medium underline decoration-1 underline-offset-2">
                    términos y condiciones
                  </Link>{' '}
                  y la{' '}
                  <Link to="/privacy" className="text-primary-600 hover:text-primary-700 font-medium underline decoration-1 underline-offset-2">
                    política de privacidad
                  </Link>
                </label>
              </div>

              {error as string && <p className="text-sm text-error text-center">{error as string}</p>}

              <div className="pt-2">
                <ButtonAnim
                  text="Crear mi cuenta"
                  loading={loading}
                  type="submit"
                  fullWidth
                  size="lg"
                  variant='primary'
                />
              </div>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-neutral-500">o continúa con</span>
              </div>
            </div>

            {/* Botones de redes sociales */}
            <div className="grid grid-cols-1 gap-3">
              <ButtonAnim
                type="button"
                text='Google'
                size='sm'
                variant='secondary'
              />
            </div>
          </div>

          {/* Link de login */}
          <p className="text-center mt-6 text-neutral-600">
            ¿Ya tienes una cuenta?{' '}
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              Inicia Sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}