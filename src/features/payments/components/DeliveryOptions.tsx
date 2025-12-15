import { Home, Building2 } from 'lucide-react'

interface DeliveryOptionsProps {
  deliveryType: 'delivery' | 'pickup'
  setDeliveryType: (type: 'delivery' | 'pickup') => void
  estimatedTime: string
}

export const DeliveryOptions = ({ deliveryType, setDeliveryType, estimatedTime }: DeliveryOptionsProps) => {


  // We need to show the estimated time for each option.
  // The hook provides the current estimated time for the SELECTED option.
  // For the unselected option, we might want to estimate.
  // Ideally, we should receive both estimates or calculate them here.
  // For now, let's keep the UI simple as per original design but consistent.
  // Original design had static "25-35 min" for Delivery and "15-20 min" for Pickup.
  // The User request "con este es que se calcularia el tiempo estimado".
  // Let's pass the dynamic estimate only for the *active* selection, or handle it smartly.
  // Re-reading user request: "tal como estaba CheckoutScreen pero con los datos del carrito reales"

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-neutral-900 mb-4">
        ¿Cómo deseas recibir tu pedido?
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <button
          onClick={() => setDeliveryType('delivery')}
          className={`cursor-pointer p-6 rounded-xl border-2 transition-all text-left ${deliveryType === 'delivery'
            ? 'border-primary-600 bg-primary-50'
            : 'border-neutral-300 hover:border-primary-400'
            }`}
        >
          <div className="flex items-center space-x-3 mb-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${deliveryType === 'delivery' ? 'bg-primary-600' : 'bg-neutral-200'
              }`}>
              <Home className={`w-6 h-6 ${deliveryType === 'delivery' ? 'text-white' : 'text-neutral-600'}`} />
            </div>
            <div>
              <p className="font-bold text-neutral-900">Delivery</p>
              <p className="text-sm text-neutral-600">
                {/* If selected, show dynamic. If not, maybe show "Calculated at checkout"? 
                      Or better, just show the dynamic estimate if selected, else default text?
                      Let's stick to showing the dynamic estimate if selected.
                  */}
                {deliveryType === 'delivery' ? estimatedTime : 'Ver tiempo'}
              </p>
            </div>
          </div>
          <p className="text-sm text-neutral-600">
            Recibe tu pedido en tu domicilio
          </p>
        </button>

        <button
          onClick={() => setDeliveryType('pickup')}
          className={`cursor-pointer p-6 rounded-xl border-2 transition-all text-left ${deliveryType === 'pickup'
            ? 'border-primary-600 bg-primary-50'
            : 'border-neutral-300 hover:border-primary-400'
            }`}
        >
          <div className="flex items-center space-x-3 mb-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${deliveryType === 'pickup' ? 'bg-primary-600' : 'bg-neutral-200'
              }`}>
              <Building2 className={`w-6 h-6 ${deliveryType === 'pickup' ? 'text-white' : 'text-neutral-600'}`} />
            </div>
            <div>
              <p className="font-bold text-neutral-900">Retiro</p>
              <p className="text-sm text-neutral-600">
                {deliveryType === 'pickup' ? estimatedTime : 'Ver tiempo'}
              </p>
            </div>
          </div>
          <p className="text-sm text-neutral-600">
            Retira en nuestro local
          </p>
        </button>
      </div>
    </div>
  )
}
