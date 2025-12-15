import { Search, Filter } from 'lucide-react'

interface MenuHeroProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  showFilters: boolean
  setShowFilters: (show: boolean) => void
}

export const MenuHero = ({
  searchTerm,
  setSearchTerm,
  showFilters,
  setShowFilters
}: MenuHeroProps) => {
  return (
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
  )
}
