import { Link } from 'react-router-dom'
import { ButtonAnim } from "../../shared/ui/ButtonAnim"
import { InputField } from "../../shared/ui/InputField"
import { UtensilsCrossed, Mail, Lock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { loginSchema, type LoginSchema } from '../schemas/LoginSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLogin } from '../hooks/useLogin'

export const LoginScreen = () => {
  const { register, formState: { errors }, handleSubmit } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema)
  })

  const { submitLogin, loading, error } = useLogin()

  return (
    <div className="min-h-screen bg-linear-to-br from-primary-100 via-white to-secondary-100 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4 shadow-lg">
              <UtensilsCrossed className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">
              ¡Bienvenido de vuelta!
            </h2>
            <p className="text-neutral-600">
              Inicia sesión para continuar con tus pedidos
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form className="space-y-6" onSubmit={handleSubmit(submitLogin)}>
              <InputField
                label="Correo Electrónico"
                type="text"
                id="email"
                registration={register('email')}
                error={errors.email}
                placeholder="tucorreo@gmail.com"
                icon={<Mail className="w-5 h-5" />}
              />

              <div>
                <InputField
                  label="Contraseña"
                  type="password"
                  id="password"
                  registration={register('password')}
                  error={errors.password}
                  placeholder="********"
                  icon={<Lock className="w-5 h-5" />}
                />

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="remember"
                      {...register('remind')}
                      className="w-4 h-4 rounded border-2 border-neutral-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer transition-colors"
                    />
                    <label htmlFor="remember" className="text-sm text-neutral-600 cursor-pointer">
                      Recordarme
                    </label>
                  </div>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
              </div>

              {error as string && <p className="text-sm text-error text-center">{error as string}</p>}

              <div className="pt-2">
                <ButtonAnim
                  text="Iniciar Sesión"
                  loading={loading}
                  type="submit"
                  fullWidth
                  size="lg"
                  variant="primary"
                />
              </div>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-neutral-500">o continúa con</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <ButtonAnim
                type="button"
                text='Google'
                size='sm'
                variant='secondary'
              />
            </div>
          </div>

          <p className="text-center mt-6 text-neutral-600">
            ¿No tienes una cuenta?{' '}
            <Link
              to="/register"
              className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              Regístrate gratis
            </Link>
          </p>

          <div className="mt-8 p-6 bg-linear-to-r from-primary-600 to-primary-800 rounded-xl shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🎉</span>
                </div>
              </div>
              <div className="flex-1 text-white">
                <p className="font-bold text-lg">¡Oferta especial!</p>
                <p className="text-sm text-primary-100">
                  30% de descuento en tu primer pedido
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}