import { Clock } from 'lucide-react'
import { ButtonAnim } from "../../shared/ui/ButtonAnim"

interface OrderData {
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  delivery: number;
  discount: number;
  total: number;
}

interface OrderSummaryProps {
  orderData: OrderData
  step: 'delivery' | 'payment'
  selectedPayment: string
  handleContinue: () => void
  setStep: (step: 'delivery' | 'payment') => void

  estimatedTime: string
}

export const OrderSummary = ({
  orderData,
  step,
  selectedPayment,
  handleContinue,
  setStep,

  estimatedTime
}: OrderSummaryProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
      <h3 className="text-lg font-bold text-neutral-900 mb-4">
        Resumen del Pedido
      </h3>

      {/* Items */}
      <div className="space-y-3 mb-4 pb-4 border-b border-neutral-200">
        {orderData.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <span className="text-neutral-600">
              {item.quantity}x {item.name}
            </span>
            <span className="font-semibold text-neutral-900">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
        {orderData.items.length === 0 && (
          <p className="text-sm text-neutral-500 italic">No hay items en el carrito</p>
        )}
      </div>

      {/* Totales */}
      <div className="space-y-2 mb-4 pb-4 border-b border-neutral-200">
        <div className="flex items-center justify-between text-neutral-600">
          <span>Subtotal</span>
          <span className="font-semibold">${orderData.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-success">
          <span>Descuento</span>
          <span className="font-semibold">-${orderData.discount.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600">
          <span>Envío</span>
          <span className="font-semibold text-success">GRATIS</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-lg font-bold text-neutral-900">Total</span>
        <span className="text-2xl font-bold text-primary-600">
          ${orderData.total.toFixed(2)}
        </span>
      </div>

      {/* Tiempo estimado */}
      <div className="bg-primary-50 rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-3">
          <Clock className="w-5 h-5 text-primary-600" />
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              Tiempo estimado
            </p>
            <p className="text-sm text-neutral-600">
              {estimatedTime}
            </p>
          </div>
        </div>
      </div>

      {/* Botón de acción */}
      <ButtonAnim
        text={step === 'delivery' ? 'Continuar al Pago' : 'Confirmar Pedido'}
        type="button"
        variant="primary"
        size="lg"
        fullWidth
        onClick={handleContinue}
        disabled={(step === 'payment' && !selectedPayment) || orderData.items.length === 0}
      />

      {step === 'payment' && (
        <button
          onClick={() => setStep('delivery')}
          className="cursor-pointer w-full mt-3 text-primary-600 hover:text-primary-700 font-medium text-sm"
        >
          Volver a información de entrega
        </button>
      )}
    </div>
  )
}
