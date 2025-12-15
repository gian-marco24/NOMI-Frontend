import { useNavigate } from 'react-router-dom'
import { Truck, Tag, MapPin, Clock } from 'lucide-react'
import { ButtonAnim } from "../../../shared/ui/ButtonAnim"

interface CartSummaryProps {
  cartTotal: number
  appliedCoupon: { code: string; discount: number } | null
  discount: number
  deliveryFee: number
  total: number
  estimatedTime: string
}

export const CartSummary = ({
  cartTotal,
  appliedCoupon,
  discount,
  deliveryFee,
  total,
  estimatedTime
}: CartSummaryProps) => {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
      <h3 className="text-lg font-bold text-neutral-900 mb-4">
        Resumen del Pedido
      </h3>

      {/* Desglose */}
      <div className="space-y-3 mb-4 pb-4 border-b border-neutral-200">
        <div className="flex items-center justify-between text-neutral-600">
          <span>Subtotal</span>
          <span className="font-semibold">${cartTotal.toFixed(2)}</span>
        </div>

        {appliedCoupon && (
          <div className="flex items-center justify-between text-success">
            <span className="flex items-center space-x-1">
              <Tag className="w-4 h-4" />
              <span>Descuento ({appliedCoupon.discount}%)</span>
            </span>
            <span className="font-semibold">-${discount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-neutral-600">
          <span className="flex items-center space-x-1">
            <Truck className="w-4 h-4" />
            <span>Envío</span>
          </span>
          <span className="font-semibold">
            {deliveryFee === 0 ? (
              <span className="text-success">GRATIS</span>
            ) : (
              `$${deliveryFee.toFixed(2)}`
            )}
          </span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-lg font-bold text-neutral-900">Total</span>
        <span className="text-2xl font-bold text-primary-600">${total.toFixed(2)}</span>
      </div>

      {/* Botón de checkout */}
      <ButtonAnim
        text="Proceder al Pago"
        type="button"
        variant="primary"
        size="lg"
        fullWidth
        onClick={() => navigate('/checkout')}
      />

      {/* Info adicional */}
      <div className="mt-6 space-y-3">
        <div className="flex items-start space-x-3 text-sm text-neutral-600">
          <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-neutral-900">Dirección de entrega</p>
            <p>Av. Corrientes 1234, Buenos Aires</p>
            <button className="cursor-pointer text-primary-600 hover:text-primary-700 font-medium mt-1">
              Cambiar dirección
            </button>
          </div>
        </div>

        <div className="flex items-start space-x-3 text-sm text-neutral-600">
          <Clock className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-neutral-900">Tiempo estimado</p>
            <p>{estimatedTime}</p>
          </div>
        </div>
      </div>

      {/* Métodos de pago aceptados */}
      <div className="mt-6 pt-6 border-t border-neutral-200">
        <p className="text-sm font-semibold text-neutral-700 mb-3">
          Métodos de pago aceptados
        </p>
        <div className="flex items-center space-x-2">
          <div className="w-12 h-8 bg-neutral-100 rounded flex items-center justify-center text-xs font-bold text-neutral-600">
            MP
          </div>
          <div className="w-12 h-8 bg-neutral-100 rounded flex items-center justify-center text-xs font-bold text-neutral-600">
            VISA
          </div>
          <div className="w-12 h-8 bg-neutral-100 rounded flex items-center justify-center text-xs font-bold text-neutral-600">
            MC
          </div>
          <div className="w-12 h-8 bg-neutral-100 rounded flex items-center justify-center text-xs font-bold text-neutral-600">
            +
          </div>
        </div>
      </div>
    </div>
  )
}
