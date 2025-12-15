import { useState } from 'react'
import {
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  ChefHat,
} from 'lucide-react'
import { useUserOrders } from './useUserOrders'

export const useOrdersViewModel = () => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'delivered' | 'cancelled'>('all')
  const { orders, loading } = useUserOrders()

  const filteredOrders = filterStatus === 'all'
    ? orders
    : orders.filter(order => {
      if (filterStatus === 'pending') return ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
      return order.status === filterStatus
    })

  const statusOrder = ['pending', 'confirmed', 'preparing', 'ready', 'delivered']

  const getCurrentStepIndex = (status: string) => {
    return statusOrder.indexOf(status)
  }

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: {
        label: 'Pendiente',
        color: 'bg-warning/10 text-warning border-warning/20',
        icon: <Clock className="w-4 h-4" />
      },
      confirmed: {
        label: 'Confirmado',
        color: 'bg-primary-100 text-primary-600 border-primary-200',
        icon: <CheckCircle2 className="w-4 h-4" />
      },
      preparing: {
        label: 'Preparando',
        color: 'bg-primary-100 text-primary-600 border-primary-200',
        icon: <ChefHat className="w-4 h-4" />
      },
      ready: {
        label: 'Listo',
        color: 'bg-primary-100 text-primary-600 border-primary-200',
        icon: <Package className="w-4 h-4" />
      },
      delivering: {
        label: 'En camino',
        color: 'bg-primary-100 text-primary-600 border-primary-200',
        icon: <Truck className="w-4 h-4" />
      },
      delivered: {
        label: 'Entregado',
        color: 'bg-success/10 text-success border-success/20',
        icon: <CheckCircle2 className="w-4 h-4" />
      },
      cancelled: {
        label: 'Cancelado',
        color: 'bg-error/10 text-error border-error/20',
        icon: <XCircle className="w-4 h-4" />
      }
    }
    return configs[status as keyof typeof configs] || configs.pending
  }

  const stats = [
    { label: 'Total Pedidos', value: orders.length, color: 'bg-primary-100 text-primary-600' },
    { label: 'En Proceso', value: orders.filter(o => o.status === 'pending').length, color: 'bg-warning/10 text-warning' },
    { label: 'Completados', value: orders.filter(o => o.status === 'delivered').length, color: 'bg-success/10 text-success' }
  ]

  return {
    orders,
    loading,
    filterStatus,
    setFilterStatus,
    filteredOrders,
    stats,
    statusOrder,
    getCurrentStepIndex,
    getStatusConfig
  }
}
