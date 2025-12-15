import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, Truck } from 'lucide-react'
import { useMenu } from '../hooks/useMenu'
import { CartEmptyState } from '../ui/cart/CartEmptyState'
import { CartItem } from '../ui/cart/CartItem'
import { CartCoupon } from '../ui/cart/CartCoupon'
import { CartSummary } from '../ui/cart/CartSummary'
import { calculateEstimatedTime } from '../utils/timeUtils'

export const CartScreen = () => {
  const { cartItems, addToCart, removeFromCart, removeItem, cartTotal } = useMenu()

  const [appliedCoupon] = useState<{ code: string; discount: number } | null>(null)

  // Cálculos
  const deliveryFee = cartTotal >= 20 ? 0 : 3.99
  const discount = appliedCoupon ? (cartTotal * appliedCoupon.discount / 100) : 0
  const total = cartTotal + deliveryFee - discount

  const estimatedTime = useMemo(() => {
    const prepTimes = cartItems.map(item => item.prepTime || '');
    return calculateEstimatedTime(prepTimes);
  }, [cartItems]);

  if (cartItems.length === 0) {
    return <CartEmptyState />
  }

  return (
    <div className="min-h-screen bg-background-secondary pt-24 pb-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          to="/menu"
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-primary-600 transition-colors group mb-4"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Seguir comprando</span>
        </Link>
        <h1 className="text-3xl font-bold text-neutral-900">Mi Carrito</h1>
        <p className="text-neutral-600 mt-1">{cartItems.length} {cartItems.length === 1 ? 'producto' : 'productos'} en tu carrito</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Columna izquierda - Items del carrito */}
          <div className="lg:col-span-2 space-y-4">
            {/* Banner de envío gratis */}
            {cartTotal < 20 && (
              <div className="bg-linear-to-r from-primary-50 to-secondary-50 border-2 border-primary-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <Truck className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-900">
                      ¡Estás cerca del envío gratis!
                    </p>
                    <p className="text-sm text-neutral-600">
                      Agrega ${(20 - cartTotal).toFixed(2)} más para obtener envío gratis
                    </p>
                    <div className="mt-2 w-full bg-white rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-linear-to-r from-primary-500 to-secondary-500 h-full transition-all"
                        style={{ width: `${(cartTotal / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Lista de productos */}
            <div className="space-y-3">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  addToCart={addToCart}
                  removeFromCart={removeFromCart}
                  removeItem={removeItem}
                />
              ))}
            </div>

            {/* Cupón de descuento */}
            <CartCoupon appliedCoupon={appliedCoupon} />
          </div>

          {/* Columna derecha - Resumen */}
          <div className="lg:col-span-1">
            <CartSummary
              cartTotal={cartTotal}
              appliedCoupon={appliedCoupon}
              discount={discount}
              deliveryFee={deliveryFee}
              total={total}
              estimatedTime={estimatedTime}
            />
          </div>
        </div>
      </div>
    </div>
  )
}