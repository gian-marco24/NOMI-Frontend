import { useOrdersViewModel } from '../hooks/useOrdersViewModel'
import { OrdersHeader } from '../components/orders/OrdersHeader'
import { OrdersStats } from '../components/orders/OrdersStats'
import { OrdersFilters } from '../components/orders/OrdersFilters'
import { OrdersList } from '../components/orders/OrdersList'

export const OrdersScreen = () => {
  const {
    loading,
    filterStatus,
    setFilterStatus,
    filteredOrders,
    stats,
    statusOrder,
    getCurrentStepIndex,
    getStatusConfig
  } = useOrdersViewModel()

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header */}
      <OrdersHeader />

      {/* Contenedor principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-12">
        {loading ? (
          <div className="flex justify-center items-center py-20 bg-white rounded-xl shadow-lg">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            {/* Estadísticas */}
            <OrdersStats stats={stats} />

            {/* Filtros */}
            <OrdersFilters
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />

            {/* Lista de pedidos */}
            <OrdersList
              orders={filteredOrders}
              filterStatus={filterStatus}
              getStatusConfig={getStatusConfig}
              getCurrentStepIndex={getCurrentStepIndex}
              statusOrder={statusOrder}
            />
          </>
        )}
      </div>
    </div>
  )
}
