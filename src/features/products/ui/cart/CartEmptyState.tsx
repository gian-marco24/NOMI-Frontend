import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonAnim } from "../../../shared/ui/ButtonAnim"

export const CartEmptyState = () => {
  return (
    <div className="min-h-screen bg-background-secondary pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-neutral-400" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">
            Tu carrito está vacío
          </h2>
          <p className="text-neutral-600 mb-8">
            Agrega productos del menú para comenzar tu pedido
          </p>
          <Link to="/menu">
            <ButtonAnim
              text="Ver Menú"
              type="button"
              variant="primary"
              size="lg"
            />
          </Link>
        </div>
      </div>
    </div>
  )
}
