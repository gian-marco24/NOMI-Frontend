import { useState } from 'react'
import { 
  Search, 
  ShoppingBag,
  Heart,
  Star,
  Clock,
  Filter,
  X,
  Plus,
  Minus,
  ChevronRight
} from 'lucide-react'

export const MenuScreen = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [cart, setCart] = useState<{[key: number]: number}>({})
  const [favorites, setFavorites] = useState<number[]>([])
  const [showFilters, setShowFilters] = useState(false)

  // Datos de productos
  const products = [
    {
      id: 1,
      name: 'Desayuno Continental',
      category: 'Desayunos',
      price: 12.99,
      description: 'Medialunas recién horneadas, café premium, jugo de naranja natural y mermeladas artesanales',
      image: '🥐',
      rating: 4.9,
      reviews: 124,
      prepTime: '15-20 min',
      badge: 'Popular'
    },
    {
      id: 2,
      name: 'Buffet Ejecutivo',
      category: 'Almuerzos',
      price: 18.99,
      description: 'Entrada del día, plato principal a elegir, postre casero y bebida incluida',
      image: '🍱',
      rating: 4.8,
      reviews: 98,
      prepTime: '25-30 min',
      badge: 'Recomendado'
    },
    {
      id: 3,
      name: 'Café Premium',
      category: 'Cafetería',
      price: 4.50,
      description: 'Café de especialidad preparado por baristas expertos con leche a elección',
      image: '☕',
      rating: 4.9,
      reviews: 156,
      prepTime: '5-10 min',
      badge: 'Rápido'
    },
    {
      id: 4,
      name: 'Pastel del Día',
      category: 'Postres',
      price: 6.99,
      description: 'Pastel artesanal preparado diariamente con ingredientes frescos',
      image: '🍰',
      rating: 4.7,
      reviews: 89,
      prepTime: '10-15 min',
      badge: 'Nuevo'
    },
    {
      id: 5,
      name: 'Ensalada Caesar',
      category: 'Almuerzos',
      price: 10.99,
      description: 'Lechuga romana, pollo grillado, crutones caseros y aderezo especial',
      image: '🥗',
      rating: 4.6,
      reviews: 67,
      prepTime: '10-15 min'
    },
    {
      id: 6,
      name: 'Smoothie Tropical',
      category: 'Cafetería',
      price: 5.99,
      description: 'Mango, piña, banana, yogurt natural y miel',
      image: '🥤',
      rating: 4.8,
      reviews: 112,
      prepTime: '5-10 min'
    },
    {
      id: 7,
      name: 'Hamburguesa Gourmet',
      category: 'Almuerzos',
      price: 14.99,
      description: 'Carne 100% vacuna, queso cheddar, tomate, lechuga, cebolla caramelizada y papas fritas',
      image: '🍔',
      rating: 4.9,
      reviews: 143,
      prepTime: '20-25 min',
      badge: 'Popular'
    },
    {
      id: 8,
      name: 'Tostadas Francesas',
      category: 'Desayunos',
      price: 9.99,
      description: 'Pan brioche, canela, miel de maple, frutas frescas y crema batida',
      image: '🍞',
      rating: 4.7,
      reviews: 78,
      prepTime: '15-20 min'
    }
  ]

  const categories = [
    { value: 'all', label: 'Todo', emoji: '🍽️' },
    { value: 'Desayunos', label: 'Desayunos', emoji: '🥐' },
    { value: 'Almuerzos', label: 'Almuerzos', emoji: '🍱' },
    { value: 'Cafetería', label: 'Cafetería', emoji: '☕' },
    { value: 'Postres', label: 'Postres', emoji: '🍰' }
  ]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (productId: number) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }))
  }

  const removeFromCart = (productId: number) => {
    setCart(prev => {
      const newCart = { ...prev }
      if (newCart[productId] > 1) {
        newCart[productId]--
      } else {
        delete newCart[productId]
      }
      return newCart
    })
  }

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const cartItemsCount = Object.values(cart).reduce((sum, count) => sum + count, 0)
  const cartTotal = Object.entries(cart).reduce((sum, [id, count]) => {
    const product = products.find(p => p.id === Number(id))
    return sum + (product?.price || 0) * count
  }, 0)

  return (
    <div className="min-h-screen bg-background-secondary pb-24">
      {/* Hero banner */}
      <div className="bg-linear-to-r from-primary-600 to-primary-800 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-8">
            <h1 className="text-5xl font-bold mb-3">Nuestro Menú</h1>
            <p className="text-primary-100 text-xl">
              Platos preparados con amor y los mejores ingredientes
            </p>
          </div>

          {/* Barra de búsqueda en hero */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar en el menú..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white w-full pl-14 pr-4 py-4 rounded-xl border-0 shadow-2xl text-lg focus:ring-4 focus:ring-white/20 focus:outline-none transition-all"
              />
              {/* Botón filtros móvil */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="flex gap-6">
          {/* Sidebar de categorías - Desktop */}
          <aside className={`
            lg:block lg:w-64 shrink-0
            ${showFilters ? 'fixed inset-0 z-50 bg-black/50' : 'hidden'}
          `}>
            <div className={`
              bg-white rounded-xl shadow-lg p-6 h-fit
              ${showFilters ? 'absolute right-0 top-0 bottom-0 w-80 rounded-none' : ''}
            `}>
              {showFilters && (
                <div className="flex items-center justify-between mb-6 lg:hidden">
                  <h3 className="text-lg font-bold text-neutral-900">Filtros</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-2 hover:bg-neutral-100 rounded-lg transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              <h3 className="text-lg font-bold text-neutral-900 mb-4 hidden lg:block">
                Categorías
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => {
                      setSelectedCategory(category.value)
                      setShowFilters(false)
                    }}
                    className={`
                      w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all cursor-pointer font-medium
                      ${selectedCategory === category.value
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                      }
                    `}
                  >
                    <span className="text-2xl">{category.emoji}</span>
                    <span className="flex-1 text-left">{category.label}</span>
                    {selectedCategory === category.value && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>

              {/* Promoción */}
              <div className="mt-6 p-4 bg-linear-to-br from-secondary-500 to-secondary-600 rounded-xl text-white">
                <p className="font-bold mb-1">🎉 ¡Oferta!</p>
                <p className="text-sm text-secondary-100">
                  30% OFF en tu primer pedido
                </p>
              </div>
            </div>
          </aside>

          {/* Grid de productos */}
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
                <div 
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
                >
                  {/* Imagen */}
                  <div className="relative bg-linear-to-br from-neutral-100 to-neutral-50 p-8">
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
                        className={`w-5 h-5 transition-all ${
                          favorites.includes(product.id)
                            ? 'fill-error text-error'
                            : 'text-neutral-400'
                        }`}
                      />
                    </button>
                    <div className="text-7xl text-center group-hover:scale-110 transition-transform">
                      {product.image}
                    </div>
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
                        <span className="text-neutral-500">({product.reviews})</span>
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
        </div>
      </div>

      {/* Carrito flotante */}
      {cartItemsCount > 0 && (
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
            <button className="w-full bg-white hover:bg-neutral-50 text-primary-600 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Ver Carrito y Pagar</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}