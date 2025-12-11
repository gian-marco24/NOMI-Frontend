import type { Product } from "../../../../../infraestructure/Types/Products"

export const ProductStatus = ({ product }: { product: Product }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6">
    <h3 className="text-lg font-bold text-neutral-900 mb-4">Estado</h3>
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-neutral-600">Visibilidad</span>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          product.active
            ? 'bg-success/10 text-success'
            : 'bg-neutral-200 text-neutral-600'
        }`}>
          {product.active ? 'Activo' : 'Inactivo'}
        </span>
      </div>
      {product.badge && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-neutral-600">Badge</span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary-500 text-white">
            {product.badge}
          </span>
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-sm text-neutral-600">Stock</span>
        <span className={`font-bold ${
          product.stock > 10 ? 'text-success' : product.stock > 0 ? 'text-warning' : 'text-error'
        }`}>
          {product.stock} unidades
        </span>
      </div>
    </div>
  </div>
)