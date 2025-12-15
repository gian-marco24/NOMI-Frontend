import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  ChefHat,
  MapPin,
  Calendar,
  ChevronRight,
  RotateCcw,
  Download,
  Store,
  Check,
  PackageCheck
} from 'lucide-react'
import { useUserOrders } from '../hooks/useUserOrders'

export const OrdersScreen = () => {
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

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header */}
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

      {/* Contenedor principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-12">
        {loading ? (
          <div className="flex justify-center items-center py-20 bg-white rounded-xl shadow-lg">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <>
            {/* Estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-neutral-500">{stat.label}</p>
                      <p className="text-3xl font-bold text-neutral-900 mt-1">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <Package className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Filtros */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'all'
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setFilterStatus('pending')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'pending'
                    ? 'bg-warning text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                >
                  En Proceso
                </button>
                <button
                  onClick={() => setFilterStatus('delivered')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'delivered'
                    ? 'bg-success text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                >
                  Entregados
                </button>
                <button
                  onClick={() => setFilterStatus('cancelled')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${filterStatus === 'cancelled'
                    ? 'bg-error text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                >
                  Cancelados
                </button>
              </div>
            </div>

            {/* Lista de pedidos */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                  <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Package className="w-12 h-12 text-neutral-400" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    No hay pedidos
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    No tienes pedidos {filterStatus !== 'all' && `en estado "${getStatusConfig(filterStatus).label}"`}
                  </p>
                  <Link to="/menu">
                    <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all">
                      Hacer un pedido
                    </button>
                  </Link>
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const statusConfig = getStatusConfig(order.status)

                  return (
                    <div key={order.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                      {/* Header del pedido */}
                      <div className="bg-neutral-50 p-6 border-b border-neutral-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center font-bold">
                              <Package className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="font-bold text-neutral-900 text-lg">{order.id}</p>
                              <div className="flex items-center space-x-3 text-sm text-neutral-500 mt-1">
                                <span className="flex items-center space-x-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>
                                    {order.createdAt?.toDate
                                      ? order.createdAt.toDate().toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' })
                                      : 'Fecha desconocida'}
                                  </span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Clock className="w-4 h-4" />
                                  <span>
                                    {order.createdAt?.toDate
                                      ? order.createdAt.toDate().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
                                      : '--:--'}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border-2 font-semibold text-sm ${statusConfig.color}`}>
                              {statusConfig.icon}
                              <span>{statusConfig.label}</span>
                            </span>
                            <Link to={`/orders/${order.id}`}>
                              <button className="p-2 hover:bg-neutral-200 rounded-lg transition-all">
                                <ChevronRight className="w-5 h-5 text-neutral-600" />
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Contenido del pedido */}
                      <div className="p-6">
                        {/* Items */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-3">
                            Productos
                          </h4>
                          <div className="space-y-3">
                            {order.items.map((item, i) => (
                              <div key={i} className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-linear-to-br from-neutral-100 to-neutral-50 rounded-lg flex items-center justify-center text-2xl overflow-hidden">
                                  {item.imageURL ? (
                                    <img src={item.imageURL} alt={item.name} className="w-full h-full object-cover" />
                                  ) : (
                                    <Package className="w-6 h-6 text-neutral-400" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium text-neutral-900">{item.name}</p>
                                  <p className="text-sm text-neutral-500">Cantidad: {item.quantity}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tracking del pedido */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-3">
                            Estado del pedido
                          </h4>
                          <div className="flex items-center justify-between text-center">
                            {statusOrder.map((step, index) => {
                              const currentStepIndex = getCurrentStepIndex(order.status)
                              return (
                                <div key={step} className="flex flex-col items-center flex-1">
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${index <= currentStepIndex ? 'bg-primary-600 text-white' : 'bg-neutral-200 text-neutral-500'}`}>
                                    {step === 'pending' && <Clock className="w-5 h-5" />}
                                    {step === 'confirmed' && <Check className="w-5 h-5" />}
                                    {step === 'preparing' && <ChefHat className="w-5 h-5" />}
                                    {step === 'ready' && <PackageCheck className="w-5 h-5" />}
                                    {step === 'delivered' && <CheckCircle2 className="w-5 h-5" />}
                                  </div>
                                  <p className={`text-xs mt-2 ${index <= currentStepIndex ? 'text-primary-600 font-semibold' : 'text-neutral-500'}`}>
                                    {getStatusConfig(step).label}
                                  </p>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        {/* Información adicional */}
                        <div className="grid sm:grid-cols-2 gap-4 mb-6">
                          <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
                            {order.deliveryType === 'delivery' ? (
                              <>
                                <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                                <div>
                                  <p className="text-sm font-semibold text-neutral-900">Dirección de entrega</p>
                                  <p className="text-sm text-neutral-600">
                                    {order.address} {order.apartment ? `(${order.apartment})` : ''}
                                  </p>
                                </div>
                              </>
                            ) : (
                              <>
                                <Store className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                                <div>
                                  <p className="text-sm font-semibold text-neutral-900">Retiro en tienda</p>
                                  <p className="text-sm text-neutral-600">
                                    Pasa a buscar tu pedido por el local
                                  </p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Footer con total y acciones */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-neutral-200">
                          <div>
                            <p className="text-sm text-neutral-500">Total del pedido</p>
                            <p className="text-2xl font-bold text-primary-600">${order.total.toFixed(2)}</p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {order.status === 'delivered' && (
                              <>
                                <button className="cursor-pointer flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-all">
                                  <RotateCcw className="w-4 h-4" />
                                  <span>Repetir pedido</span>
                                </button>
                              </>
                            )}
                            <button className="cursor-pointer flex items-center space-x-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg font-medium transition-all">
                              <Download className="w-4 h-4" />
                              <span>Recibo</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}