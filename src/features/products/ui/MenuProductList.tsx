import { categories } from '../utils/menuConstants'
import { MenuProductCard } from './MenuProductCard'
import type { Product } from '../../../infraestructure/Types/Products'

interface MenuProductListProps {
  filteredProducts: Product[]
  selectedCategory: string
  toggleFavorite: (id: string) => void
  favorites: string[]
  cart: Record<string, number>
  addToCart: (id: string) => void
  removeFromCart: (id: string) => void
}

export const MenuProductList = ({
  filteredProducts,
  selectedCategory,
  toggleFavorite,
  favorites,
  cart,
  addToCart,
  removeFromCart
}: MenuProductListProps) => {
  return (
    <div className="flex-1">
      {/* Contador de resultados */}
      <div className="bg-white rounded-xl shadow-lg px-6 py-4 mb-6">
        <p className="text-neutral-600">
          Mostrando <span className="font-bold text-neutral-900">{filteredProducts.length}</span> productos
          {selectedCategory !== 'all' && (
            <span> en <span className="font-bold text-primary-600">
              {categories.find(c => c.value === selectedCategory)?.label}
            </span></span>
          )}
        </p>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <MenuProductCard
            key={product.id}
            product={product}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}
      </div>

      {/* Sin resultados */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">
            No encontramos lo que buscas
          </h3>
          <p className="text-neutral-500">
            Intenta con otros términos o explora nuestras categorías
          </p>
        </div>
      )}
    </div>
  )
}
