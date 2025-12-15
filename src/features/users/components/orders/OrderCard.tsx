import { Link } from 'react-router-dom'
import {
  ChevronRight,
  Package,
  Calendar,
  Clock,
  Check,
  ChefHat,
  PackageCheck,
  CheckCircle2,
  MapPin,
  Store,
  RotateCcw,
  Download
} from 'lucide-react'
import type { Order } from '../../../../infraestructure/helper'
import { type ReactNode, useState } from 'react'
import { ReceiptModal } from './OrderModal'

interface StatusConfig {
  label: string
  color: string
  icon: ReactNode
}

interface OrderCardProps {
  order: Order
  getStatusConfig: (status: string) => StatusConfig
  getCurrentStepIndex: (status: string) => number
  statusOrder: string[]
}

export const OrderCard = ({ order, getStatusConfig, getCurrentStepIndex, statusOrder }: OrderCardProps) => {
  const statusConfig = getStatusConfig(order.status)
  const [openModal, setOpenModal] = useState(false)

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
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
              <button className="cursor-pointer p-2 hover:bg-neutral-200 rounded-lg transition-all">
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
            <button onClick={() => setOpenModal(true)} className="cursor-pointer flex items-center space-x-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-4 py-2 rounded-lg font-medium transition-all">
              <Download className="w-4 h-4" />
              <span>Recibo</span>
            </button>
          </div>
        </div>
      </div>
      <ReceiptModal
        order={order}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </div>
  )
}
