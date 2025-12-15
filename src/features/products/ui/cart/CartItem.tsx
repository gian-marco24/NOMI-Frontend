import { Minus, Plus, Trash2, Clock } from 'lucide-react'
import { isImageUrl } from '../../utils/isImageUrl'
import type { CartItem as CartItemType } from '../../../../infraestructure/store/cartSlice'

interface CartItemProps {
  item: CartItemType
  addToCart: (id: string) => void
  removeFromCart: (id: string) => void
  removeItem: (id: string) => void
}

export const CartItem = ({ item, addToCart, removeFromCart, removeItem }: CartItemProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
      <div className="flex items-start gap-4">
        {/* Imagen */}
        <div className="w-20 h-20 bg-linear-to-br from-neutral-100 to-neutral-50 rounded-lg flex items-center justify-center text-4xl shrink-0">
          {isImageUrl(item.imageURL) ? (
            <img
              src={item.imageURL}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-8xl">
              {item.imageURL}
            </div>
          )}
        </div>

        {/* Información */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-neutral-900">{item.name}</h3>
              <p className="text-sm text-neutral-500">{item.category}</p>
              <div className="flex items-center space-x-1 text-xs text-neutral-500 mt-1">
                <Clock className="w-3 h-3" />
                <span>{item.prepTime || '0 min'}</span>
              </div>
            </div>
            <p className="text-xl font-bold text-primary-600 shrink-0">
              ${item.price}
            </p>
          </div>

          {/* Controles */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => removeFromCart(item.id)}
                className="cursor-pointer w-8 h-8 bg-neutral-100 hover:bg-neutral-200 rounded-lg flex items-center justify-center transition-all"
              >
                <Minus className="w-4 h-4 text-neutral-600" />
              </button>
              <span className="w-12 text-center font-bold text-neutral-900">
                {item.quantity}
              </span>
              <button
                onClick={() => addToCart(item.id)}
                className="cursor-pointer w-8 h-8 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center justify-center transition-all"
              >
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className="cursor-pointer flex items-center space-x-2 text-error hover:bg-error/5 px-3 py-2 rounded-lg transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-sm font-medium">Eliminar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
