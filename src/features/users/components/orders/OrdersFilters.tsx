
interface OrdersFiltersProps {
  filterStatus: 'all' | 'pending' | 'delivered' | 'cancelled'
  setFilterStatus: (status: 'all' | 'pending' | 'delivered' | 'cancelled') => void
}

export const OrdersFilters = ({ filterStatus, setFilterStatus }: OrdersFiltersProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setFilterStatus('all')}
          className={`cursor-pointer px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'all'
            ? 'bg-primary-600 text-white shadow-lg'
            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
        >
          Todos
        </button>
        <button
          onClick={() => setFilterStatus('pending')}
          className={`cursor-pointer px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'pending'
            ? 'bg-warning text-white shadow-lg'
            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
        >
          En Proceso
        </button>
        <button
          onClick={() => setFilterStatus('delivered')}
          className={`cursor-pointer px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'delivered'
            ? 'bg-success text-white shadow-lg'
            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
        >
          Entregados
        </button>
        <button
          onClick={() => setFilterStatus('cancelled')}
          className={`cursor-pointer px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'cancelled'
            ? 'bg-error text-white shadow-lg'
            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
        >
          Cancelados
        </button>
      </div>
    </div>
  )
}
