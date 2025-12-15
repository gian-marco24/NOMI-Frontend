import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

interface MenuFloatingCartProps {
  cartItemsCount: number
  cartTotal: number
}

export const MenuFloatingCart = ({
  cartItemsCount,
  cartTotal
}: MenuFloatingCartProps) => {
  if (cartItemsCount === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
      <div className="bg-linear-to-r from-primary-600 to-primary-800 rounded-2xl shadow-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-primary-100">Total del pedido</p>
            <p className="text-3xl font-bold">${cartTotal.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-primary-100">Items</p>
            <p className="text-2xl font-bold">{cartItemsCount}</p>
          </div>
        </div>
        <Link to='/cart' className="cursor-pointer w-full bg-white hover:bg-neutral-50 text-primary-600 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2">
          <ShoppingBag className="w-5 h-5" />
          <span>Ver Carrito y Pagar</span>
        </Link>
      </div>
    </div>
  )
}
