import {
  Edit2,
  Trash2,
  Eye,
  Clock,
  Star
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../../../../infraestructure/Types/Products'
import { DeleteModal } from './productDetails/DeleteModal'
import { useListProduct } from '../hooks/useListProduct'

interface ProductListProps {
  viewMode: 'grid' | 'list'
  filteredProducts: Product[]
}

export const ProductsList = ({ viewMode, filteredProducts }: ProductListProps) => {
  const { isImageUrl, handleDelete, setShowDeleteModal, showDeleteModal, isDeleting, setProduct, product } = useListProduct()

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {viewMode === 'grid' ? (
        // Vista en cuadrícula
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border-2 border-neutral-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-primary-300 transition-all group"
            >
              {/* Imagen del producto */}
              <div className="relative w-full h-64 bg-linear-to-br from-neutral-100 to-neutral-50 overflow-hidden">
                <div className="absolute top-3 right-3 z-10 flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.active
                    ? 'bg-success/10 text-success'
                    : 'bg-neutral-200 text-neutral-600'
                    }`}>
                    {product.active ? 'Activo' : 'Inactivo'}
                  </span>
                </div>

                {isImageUrl(product.imageURL) ? (
                  <img
                    src={product.imageURL}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl">
                    {product.imageURL}
                  </div>
                )}
              </div>

              {/* Información */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-500">{product.category}</p>
                  </div>
                </div>

                <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Detalles */}
                <div className="flex items-center justify-between mb-3 text-sm">
                  <div className="flex items-center space-x-1 text-neutral-500">
                    <Clock className="w-4 h-4" />
                    <span>{product.prepTime}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-warning">
                    <Star className="w-4 h-4 fill-warning" />
                  </div>
                </div>

                {/* Precio y stock */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary-600">
                    ${product.price}
                  </span>
                  <span className={`text-sm font-medium ${product.stock > 10 ? 'text-success' : product.stock > 0 ? 'text-warning' : 'text-error'
                    }`}>
                    Stock: {product.stock}
                  </span>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 flex items-center justify-center space-x-2 bg-primary-50 hover:bg-primary-100 text-primary-600 px-4 py-2 rounded-lg transition-all font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Ver</span>
                  </Link>
                  <Link
                    to={`/product/${product.id}/edit`}
                    className="flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-700 p-2 rounded-lg transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Link>
                  <button onClick={() => { setProduct(product); setShowDeleteModal(true) }} className="cursor-pointer flex items-center justify-center bg-error/10 hover:bg-error/20 text-error p-2 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Vista en lista
        <div className="divide-y divide-neutral-200">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="p-6 hover:bg-neutral-50 transition-all group"
            >
              <div className="flex items-center gap-6">
                {/* Imagen */}
                <div className="w-20 h-20 bg-linear-to-br from-neutral-100 to-neutral-50 rounded-xl overflow-hidden shrink-0">
                  {isImageUrl(product.imageURL) ? (
                    <img
                      src={product.imageURL}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      {product.imageURL}
                    </div>
                  )}
                </div>

                {/* Información */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-neutral-500">{product.category}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${product.active
                      ? 'bg-success/10 text-success'
                      : 'bg-neutral-200 text-neutral-600'
                      }`}>
                      {product.active ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>

                  <p className="text-sm text-neutral-600 mb-3 line-clamp-1">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center space-x-1 text-neutral-500">
                      <Clock className="w-4 h-4" />
                      <span>{product.prepTime}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-warning">
                      <Star className="w-4 h-4 fill-warning" />
                    </div>
                    <span className={`font-medium ${product.stock > 10 ? 'text-success' : product.stock > 0 ? 'text-warning' : 'text-error'
                      }`}>
                      Stock: {product.stock}
                    </span>
                    <span className="text-2xl font-bold text-primary-600 ml-auto">
                      ${product.price}
                    </span>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={`/product/${product.id}`}
                    className="flex items-center justify-center bg-primary-50 hover:bg-primary-100 text-primary-600 p-2 rounded-lg transition-all"
                  >
                    <Eye className="w-5 h-5" />
                  </Link>
                  <Link
                    to={`/product/${product.id}/edit`}
                    className="flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-700 p-2 rounded-lg transition-all"
                  >
                    <Edit2 className="w-5 h-5" />
                  </Link>
                  <button onClick={() => { setProduct(product); setShowDeleteModal(true) }} className="cursor-pointer flex items-center justify-center bg-error/10 hover:bg-error/20 text-error p-2 rounded-lg transition-all">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showDeleteModal && (
        <DeleteModal
          productName={product.name}
          isDeleting={isDeleting}
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={() => handleDelete(product.id)}
        />
      )}

      {/* Sin resultados */}
      {filteredProducts.length === 0 && (
        <div className="p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-neutral-900 mb-2">
            No se encontraron productos
          </h3>
          <p className="text-neutral-500">
            Intenta con otros términos de búsqueda o filtros
          </p>
        </div>
      )}
    </div>
  )
}
