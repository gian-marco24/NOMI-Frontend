import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'

interface OrdersEmptyStateProps {
  filterStatus: string
  statusLabel: string
}

export const OrdersEmptyState = ({ filterStatus, statusLabel }: OrdersEmptyStateProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-12 text-center">
      <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Package className="w-12 h-12 text-neutral-400" />
      </div>
      <h3 className="text-xl font-bold text-neutral-900 mb-2">
        No hay pedidos
      </h3>
      <p className="text-neutral-600 mb-6">
        No tienes pedidos {filterStatus !== 'all' && `en estado "${statusLabel}"`}
      </p>
      <Link to="/menu">
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
          Hacer un pedido
        </button>
      </Link>
    </div>
  )
}
