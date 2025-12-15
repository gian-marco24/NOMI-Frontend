import { Tag, Percent, Trash2 } from 'lucide-react'
import { ButtonAnim } from "../../../shared/ui/ButtonAnim"

interface CartCouponProps {
  appliedCoupon: { code: string; discount: number } | null
}

export const CartCoupon = ({ appliedCoupon }: CartCouponProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="font-bold text-neutral-900 mb-4 flex items-center space-x-2">
        <Tag className="w-5 h-5 text-primary-600" />
        <span>¿Tienes un cupón?</span>
      </h3>

      {appliedCoupon ? (
        <div className="flex items-center justify-between bg-success/10 border-2 border-success rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center">
              <Percent className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-success">Cupón aplicado</p>
              <p className="text-sm text-neutral-600">
                {appliedCoupon.code} - {appliedCoupon.discount}% de descuento
              </p>
            </div>
          </div>
          <button
            className="text-error hover:bg-error/5 p-2 rounded-lg transition-all"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Ingresa tu código"
            className="flex-1 px-4 py-3 rounded-lg border-2 border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
          />
          <ButtonAnim
            text="Aplicar"
            type="button"
            variant="outline"
            disabled
          />
        </div>
      )}
    </div>
  )
}
