import type { Order } from '../../../../infraestructure/helper'
import type { ReactNode } from 'react'
import { OrdersEmptyState } from './OrdersEmptyState'
import { OrderCard } from './OrderCard'

interface StatusConfig {
  label: string
  color: string
  icon: ReactNode
}

interface OrdersListProps {
  orders: Order[]
  filterStatus: string
  getStatusConfig: (status: string) => StatusConfig
  getCurrentStepIndex: (status: string) => number
  statusOrder: string[]
}

export const OrdersList = ({ orders, filterStatus, getStatusConfig, getCurrentStepIndex, statusOrder }: OrdersListProps) => {
  if (orders.length === 0) {
    return (
      <OrdersEmptyState
        filterStatus={filterStatus}
        statusLabel={getStatusConfig(filterStatus).label}
      />
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          getStatusConfig={getStatusConfig}
          getCurrentStepIndex={getCurrentStepIndex}
          statusOrder={statusOrder}
        />
      ))}
    </div>
  )
}
