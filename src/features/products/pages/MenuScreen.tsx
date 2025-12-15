import { useMenu } from '../hooks/useMenu'
import { MenuHero } from '../ui/MenuHero'
import { MenuSidebar } from '../ui/MenuSidebar'
import { MenuProductList } from '../ui/MenuProductList'
import { MenuFloatingCart } from '../ui/MenuFloatingCart'

export const MenuScreen = () => {
  const {
    addToCart,
    removeFromCart,
    toggleFavorite,
    cartItemsCount,
    cartTotal,
    filteredProducts,
    searchTerm,
    selectedCategory,
    cart,
    favorites,
    showFilters,
    setShowFilters,
    setSearchTerm,
    setSelectedCategory
  } = useMenu()

  return (
    <div className="min-h-screen bg-background-secondary pb-24">
      {/* Hero banner */}
      <MenuHero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
      />

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="flex gap-6">
          {/* Sidebar de categorías */}
          <MenuSidebar
            showFilters={showFilters}
            setShowFilters={setShowFilters}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          {/* Grid de productos */}
          <MenuProductList
            filteredProducts={filteredProducts}
            selectedCategory={selectedCategory}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        </div>
      </div>

      {/* Carrito flotante */}
      <MenuFloatingCart
        cartItemsCount={cartItemsCount}
        cartTotal={cartTotal}
      />
    </div>
  )
}
