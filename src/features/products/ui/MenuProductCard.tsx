import { Heart, Star, Clock, Minus, Plus } from 'lucide-react'
import { isImageUrl } from '../utils/isImageUrl'
import type { Product } from '../../../infraestructure/Types/Products'

interface MenuProductCardProps {
  product: Product
  toggleFavorite: (id: string) => void
  favorites: string[]
  cart: Record<string, number>
  addToCart: (id: string) => void
  removeFromCart: (id: string) => void
}

export const MenuProductCard = ({
  product,
  toggleFavorite,
  favorites,
  cart,
  addToCart,
  removeFromCart
}: MenuProductCardProps) => {
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
    >
      {/* Imagen */}
      <div className="relative h-64 bg-linear-to-br from-neutral-100 to-neutral-50">
        {product.badge && (
          <span className="absolute top-3 left-3 bg-secondary-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggleFavorite(product.id)}
          className="cursor-pointer absolute top-3 right-3 w-10 h-10 bg-white hover:bg-neutral-50 rounded-full flex items-center justify-center shadow-lg transition-all"
        >
          <Heart
            className={`w-5 h-5 transition-all ${favorites.includes(product.id)
              ? 'fill-error text-error'
              : 'text-neutral-400'
              }`}
          />
        </button>
        {isImageUrl(product.imageURL) ? (
          <img
            src={product.imageURL}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-8xl">
            {product.imageURL}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-lg font-bold text-neutral-900 mb-1 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-neutral-600 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Rating y tiempo */}
        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <span className="font-semibold text-neutral-900">{product.rating}</span>
            <span className="text-neutral-500">({product.stats.views})</span>
          </div>
          <div className="flex items-center space-x-1 text-neutral-500">
            <Clock className="w-4 h-4" />
            <span>{product.prepTime}</span>
          </div>
        </div>

        {/* Precio y carrito */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              ${product.price}
            </span>
          </div>

          {cart[product.id] ? (
            <div className="flex items-center space-x-2 bg-primary-50 rounded-lg p-1">
              <button
                onClick={() => removeFromCart(product.id)}
                className="cursor-pointer w-8 h-8 bg-white hover:bg-neutral-100 rounded-lg flex items-center justify-center transition-all"
              >
                <Minus className="w-4 h-4 text-primary-600" />
              </button>
              <span className="w-8 text-center font-bold text-primary-600">
                {cart[product.id]}
              </span>
              <button
                onClick={() => addToCart(product.id)}
                className="cursor-pointer w-8 h-8 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center justify-center transition-all"
              >
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product.id)}
              className="cursor-pointer flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
