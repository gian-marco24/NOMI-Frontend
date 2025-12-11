import { helper } from "../../../../../infraestructure/helper"
import type { Product } from "../../../../../infraestructure/Types/Products"
import { Calendar } from "lucide-react"

export const SystemInfo = ({ product }: { product: Product }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6">
    <h3 className="text-lg font-bold text-neutral-900 mb-4">Información del Sistema</h3>
    <div className="space-y-3">
      {product.createdAt && (
        <div className="flex items-start space-x-3">
          <Calendar className="w-5 h-5 text-neutral-400 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-neutral-700">Creado</p>
            <p className="text-sm text-neutral-500">
              {helper.utils.format.formatDate(product.createdAt, 'es-AR')}
            </p>
          </div>
        </div>
      )}
      {product.updatedAt && (
        <div className="flex items-start space-x-3">
          <Calendar className="w-5 h-5 text-neutral-400 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-neutral-700">Última actualización</p>
            <p className="text-sm text-neutral-500">
              {helper.utils.format.formatDate(product.updatedAt, 'es-AR')}
            </p>
          </div>
        </div>
      )}
    </div>
  </div>
)