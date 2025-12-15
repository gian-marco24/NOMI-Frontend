import { useRef } from 'react'
import {
  X,
  CheckCircle2,
  MapPin,
  Calendar,
  Clock,
  CreditCard,
  Phone,
  Mail,
  User
} from 'lucide-react'
import { ButtonAnim } from '../../../shared/ui/ButtonAnim'
import type { Order } from '../../../../infraestructure/helper'

interface ReceiptModalProps {
  isOpen: boolean
  onClose: () => void
  order: Order
}

export const ReceiptModal = ({ isOpen, onClose, order }: ReceiptModalProps) => {
  const receiptRef = useRef<HTMLDivElement>(null)

  if (!isOpen) return null

  const handleDownload = () => {
    // Aquí implementarías la descarga del PDF
    // Puedes usar librerías como jsPDF o html2canvas
    console.log('Descargando recibo...')
  }

  const handlePrint = () => {
    if (receiptRef.current) {
      const printContent = receiptRef.current.innerHTML
      const originalContent = document.body.innerHTML

      document.body.innerHTML = printContent
      window.print()
      document.body.innerHTML = originalContent
      window.location.reload()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-in zoom-in duration-200">
        {/* Header del modal */}
        <div className="bg-linear-to-r from-primary-600 to-primary-800 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Recibo de Compra</h2>
            <button
              onClick={onClose}
              className="cursor-pointer p-2 hover:bg-white/10 rounded-lg transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-primary-100 text-sm">Pedido {order.status === 'delivered' ? 'Entregado' : 'Procesado'}</p>
              <p className="font-bold text-xl">{order.id}</p>
            </div>
          </div>
        </div>

        {/* Contenido del recibo */}
        <div ref={receiptRef} className="p-8 overflow-y-auto max-h-[calc(90vh-250px)]">
          {/* Logo y datos de la empresa */}
          <div className="text-center mb-8 pb-6 border-b-2 border-dashed border-neutral-300">
            <div className="inline-flex items-center space-x-3 mb-3">
              <div className="text-4xl">🍽️</div>
              <h3 className="text-3xl font-bold bg-linear-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                NOMI
              </h3>
            </div>
            <p className="text-neutral-600 text-sm">Food Delivery & Buffet</p>
            <p className="text-neutral-500 text-xs">Av. Corrientes 5000, Buenos Aires, Argentina</p>
            <p className="text-neutral-500 text-xs">Tel: +54 11 1234-5678 | info@nomi.com</p>
          </div>

          {/* Información del pedido */}
          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div className="space-y-3">
              <h4 className="font-bold text-neutral-900 text-sm uppercase tracking-wide mb-3">
                Información del Pedido
              </h4>
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Fecha</p>
                  <p className="font-medium text-neutral-900">
                    {order.createdAt ? order.createdAt.toDate().toLocaleDateString('es-AR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    }) : 'Fecha no disponible'}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Hora</p>
                  <p className="font-medium text-neutral-900">
                    {order.createdAt ? order.createdAt.toDate().toLocaleTimeString('es-AR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    }) : 'Hora no disponible'}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CreditCard className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Método de Pago</p>
                  <p className="font-medium text-neutral-900">{order.paymentMethod}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-neutral-900 text-sm uppercase tracking-wide mb-3">
                Datos del Cliente
              </h4>
              <div className="flex items-start space-x-3">
                <User className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Nombre</p>
                  <p className="font-medium text-neutral-900">{order.name}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Email</p>
                  <p className="font-medium text-neutral-900 text-sm break-all">{order.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Teléfono</p>
                  <p className="font-medium text-neutral-900">{order.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dirección de entrega */}
          <div className="mb-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-neutral-500 mb-1">Dirección de Entrega</p>
                <p className="font-medium text-neutral-900">{order.address ? order.address : 'Retiro en el local'}</p>
              </div>
            </div>
          </div>

          {/* Detalle de productos */}
          <div className="mb-6">
            <h4 className="font-bold text-neutral-900 text-sm uppercase tracking-wide mb-4 pb-2 border-b border-neutral-300">
              Detalle del Pedido
            </h4>
            <div className="space-y-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-12 h-12 bg-linear-to-br from-neutral-100 to-neutral-50 rounded-lg flex items-center justify-center text-2xl shrink-0">
                      {item.imageURL}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-neutral-900">{item.name}</p>
                      <p className="text-sm text-neutral-500">
                        {item.quantity} x ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-neutral-900">
                    ${(item.quantity * item.price).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Resumen de pagos */}
          <div className="border-t-2 border-dashed border-neutral-300 pt-6 space-y-3">
            <div className="flex items-center justify-between text-neutral-600">
              <span>Subtotal</span>
              <span className="font-semibold">${order.total.toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between text-neutral-600">
              <span>Envío</span>
              <span className="text-success font-semibold">GRATIS</span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t-2 border-neutral-900">
              <span className="text-lg font-bold text-neutral-900">TOTAL</span>
              <span className="text-2xl font-bold text-primary-600">
                ${order.total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Footer con QR y mensaje */}
          <div className="mt-8 pt-6 border-t border-neutral-300">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* QR Code placeholder */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-neutral-900 rounded-lg flex items-center justify-center mb-2">
                  <div className="text-white text-xs text-center p-2">
                    QR<br />CODE
                  </div>
                </div>
                <p className="text-xs text-neutral-500">Escanea para más info</p>
              </div>

              {/* Mensaje de agradecimiento */}
              <div className="flex-1 text-center sm:text-right">
                <p className="text-lg font-bold text-neutral-900 mb-1">
                  ¡Gracias por tu compra!
                </p>
                <p className="text-sm text-neutral-600 mb-2">
                  Esperamos que disfrutes tu pedido
                </p>
                <p className="text-xs text-neutral-500">
                  Para consultas: info@nomi.com
                </p>
              </div>
            </div>
          </div>

          {/* Nota legal */}
          <div className="mt-6 p-4 bg-neutral-50 rounded-lg">
            <p className="text-xs text-neutral-500 text-center leading-relaxed">
              Este documento es un comprobante válido de compra. Conservar para futuras referencias.
              NOMI Food Delivery - CUIT: 20-12345678-9 | Responsable Inscripto
            </p>
          </div>
        </div>

        {/* Footer con acciones */}
        <div className="border-t border-neutral-200 p-6 bg-neutral-50">
          <div className="flex flex-col sm:flex-row gap-3">
            <ButtonAnim
              text="Descargar PDF"
              type="button"
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleDownload}
            />
            <ButtonAnim
              text="Imprimir"
              type="button"
              variant="outline"
              size="lg"
              fullWidth
              onClick={handlePrint}
            />
            <ButtonAnim
              text="Cerrar"
              type="button"
              variant="outline"
              size="lg"
              onClick={onClose}
            />
          </div>
        </div>
      </div>
    </div>
  )
}