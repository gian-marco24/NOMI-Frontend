import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export const OrdersHeader = () => {
  return (
    <div className="bg-linear-to-r from-primary-600 to-primary-800 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <Link
          to="/profile"
          className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors group mb-6"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Volver al perfil</span>
        </Link>

        <div>
          <h1 className="text-3xl font-bold text-white">Mis Pedidos</h1>
          <p className="text-primary-100 mt-1">Historial completo de tus pedidos</p>
        </div>
      </div>
    </div>
  )
}
