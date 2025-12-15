import { CreditCard, Wallet, Smartphone, Shield, CheckCircle2, Lock } from 'lucide-react'
import { InputField } from '../../shared/ui/InputField'

interface PaymentMethodsProps {
  selectedPayment: string
  setSelectedPayment: (payment: string) => void
}

export const PaymentMethods = ({ selectedPayment, setSelectedPayment }: PaymentMethodsProps) => {
  const paymentMethods = [
    {
      id: 'mercadopago',
      name: 'Mercado Pago',
      description: 'Paga con tu cuenta de Mercado Pago',
      icon: <Wallet className="w-6 h-6" />,
      color: 'bg-[#009EE3]',
      popular: true
    },
    {
      id: 'credit-card',
      name: 'Tarjeta de Crédito/Débito',
      description: 'Visa, Mastercard, American Express',
      icon: <CreditCard className="w-6 h-6" />,
      color: 'bg-primary-600',
      popular: true
    },
    {
      id: 'stripe',
      name: 'Stripe',
      description: 'Pago seguro con Stripe',
      icon: <Shield className="w-6 h-6" />,
      color: 'bg-[#635BFF]',
      popular: false
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Paga con tu cuenta PayPal',
      icon: <Wallet className="w-6 h-6" />,
      color: 'bg-[#0070BA]',
      popular: false
    },
    {
      id: 'cash',
      name: 'Efectivo',
      description: 'Paga en efectivo al recibir',
      icon: <Smartphone className="w-6 h-6" />,
      color: 'bg-success',
      popular: false
    }
  ]

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center space-x-2">
          <CreditCard className="w-6 h-6 text-primary-600" />
          <span>Método de Pago</span>
        </h2>

        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedPayment(method.id)}
              className={`cursor-pointer w-full p-4 rounded-xl border-2 transition-all text-left ${selectedPayment === method.id
                ? 'border-primary-600 bg-primary-50'
                : 'border-neutral-300 hover:border-primary-400'
                }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 ${method.color} rounded-lg flex items-center justify-center text-white shrink-0`}>
                  {method.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="font-bold text-neutral-900">{method.name}</p>
                    {method.popular && (
                      <span className="bg-secondary-500 text-white px-2 py-0.5 rounded text-xs font-semibold">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-600">{method.description}</p>
                </div>
                {selectedPayment === method.id && (
                  <CheckCircle2 className="w-6 h-6 text-primary-600 shrink-0" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Formulario de tarjeta si se selecciona */}
      {selectedPayment === 'credit-card' && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-neutral-900 mb-4">
            Datos de la Tarjeta
          </h3>
          <div className="space-y-4">
            <InputField
              label="Número de Tarjeta"
              type="text"
              id="card-number"
              placeholder="1234 5678 9012 3456"
              icon={<CreditCard className="w-5 h-5" />}
            />
            <InputField
              label="Nombre en la Tarjeta"
              type="text"
              id="card-name"
              placeholder="Juan Pérez"
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <InputField
                label="Vencimiento"
                type="text"
                id="expiry"
                placeholder="MM/AA"
              />
              <InputField
                label="CVV"
                type="text"
                id="cvv"
                placeholder="123"
                icon={<Lock className="w-5 h-5" />}
              />
            </div>
          </div>
        </div>
      )}

      {/* Seguridad */}
      <div className="bg-linear-to-r from-primary-50 to-secondary-50 rounded-xl p-4 border-2 border-primary-200">
        <div className="flex items-start space-x-3">
          <Shield className="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-neutral-900">Pago 100% Seguro</p>
            <p className="text-sm text-neutral-600">
              Tus datos están protegidos con encriptación de última generación
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
