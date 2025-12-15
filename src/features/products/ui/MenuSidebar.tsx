import { X, ChevronRight } from 'lucide-react'
import { categories } from '../utils/menuConstants'

interface MenuSidebarProps {
  showFilters: boolean
  setShowFilters: (show: boolean) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
}

export const MenuSidebar = ({
  showFilters,
  setShowFilters,
  selectedCategory,
  setSelectedCategory
}: MenuSidebarProps) => {
  return (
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
  )
}
