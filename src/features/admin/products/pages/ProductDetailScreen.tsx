import { Link } from 'react-router-dom'
import { ButtonAnim } from '../../../shared/ui/ButtonAnim'
import {
  ChevronLeft,
  Star,
  Clock,
  Package,
  DollarSign,
  Tag,
  TrendingUp,
  Eye,
  ShoppingBag,
  Loader2
} from 'lucide-react'
import { useProductDetail } from '../hooks/useProductDetail'
import { DeleteModal } from '../ui/productDetails/DeleteModal'
import { DetailItem } from '../ui/productDetails/DetailItem'
import { SystemInfo } from '../ui/productDetails/SystemInfo'
import { ProductStatus } from '../ui/productDetails/ProductStatus'
import { ProductImage } from '../ui/productDetails/ProductImage'
import { StatCard } from '../ui/productDetails/StatCard'
import { ProductHeader } from '../ui/productDetails/ProductHeader'

export const ProductDetailScreen = () => {
  const {
    prod,
    id,
    isLoading,
    isDeleting,
    showDeleteModal,
    setShowDeleteModal,
    handleDelete,
  } = useProductDetail()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-secondary flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-neutral-600">Cargando producto...</p>
        </div>
      </div>
    )
  }

  if (!prod) {
    return (
      <div className="min-h-screen bg-background-secondary flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-bold text-neutral-900 mb-2">Producto no encontrado</p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Volver a Productos</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-secondary">
      <ProductHeader 
        id={id} 
        isDeleting={isDeleting} 
        onDelete={() => setShowDeleteModal(true)} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-12">
        {/* Estadísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <StatCard
            label="Ventas Totales"
            value={prod.stats?.totalSales ?? 0}
            icon={ShoppingBag}
            iconBg="bg-primary-100"
            iconColor="text-primary-600"
          />
          <StatCard
            label="Ingresos"
            value={`$${(prod.stats?.revenue ?? 0).toFixed(2)}`}
            icon={TrendingUp}
            iconBg="bg-success/10"
            iconColor="text-success"
          />
          <StatCard
            label="Vistas"
            value={prod.stats?.views ?? 0}
            icon={Eye}
            iconBg="bg-secondary-100"
            iconColor="text-secondary-600"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Columna izquierda - Imagen y estado */}
          <div className="lg:col-span-1 space-y-6">
            <ProductImage imageURL={prod.imageURL} name={prod.name} />
            <ProductStatus product={prod} />
            <SystemInfo product={prod} />
          </div>

          {/* Columna derecha - Información del producto */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-neutral-900 mb-6">Información del Producto</h3>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold text-neutral-500 uppercase tracking-wide">
                    Nombre
                  </label>
                  <p className="text-2xl font-bold text-neutral-900 mt-1">{prod.name}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-neutral-500 uppercase tracking-wide flex items-center space-x-2">
                    <Tag className="w-4 h-4" />
                    <span>Categoría</span>
                  </label>
                  <p className="text-lg text-neutral-700 mt-1">{prod.category}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-neutral-500 uppercase tracking-wide">
                    Descripción
                  </label>
                  <p className="text-neutral-700 mt-2 leading-relaxed">{prod.description}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200">
                  <div className="flex items-start space-x-3 p-4 bg-neutral-50 rounded-lg">
                    <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center shrink-0">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500">Precio</p>
                      <p className="text-2xl font-bold text-primary-600">${prod.price.toFixed(2)}</p>
                    </div>
                  </div>

                  <DetailItem
                    icon={Clock}
                    iconBg="bg-warning/10"
                    iconColor="text-warning"
                    label="Tiempo de preparación"
                    value={prod.prepTime}
                  />
                  <DetailItem
                    icon={Package}
                    iconBg="bg-success/10"
                    iconColor="text-success"
                    label="Stock disponible"
                    value={`${prod.stock} unidades`}
                  />
                  <DetailItem
                    icon={Star}
                    iconBg="bg-warning/10"
                    iconColor="text-warning"
                    label="Calificación"
                    value={prod.rating?.toFixed(1)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-neutral-900 mb-4">Acciones Rápidas</h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to={`/product/${id}/edit`} className="flex-1">
                  <ButtonAnim
                    text="Editar Producto"
                    type="button"
                    variant="primary"
                    size="lg"
                    fullWidth
                  />
                </Link>
                <ButtonAnim
                  text="Eliminar"
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1 text-error! border-error! hover:bg-error/5!"
                  onClick={() => setShowDeleteModal(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <DeleteModal
          productName={prod.name}
          isDeleting={isDeleting}
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}