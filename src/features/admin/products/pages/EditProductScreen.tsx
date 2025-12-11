import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ButtonAnim } from "../../../shared/ui/ButtonAnim"
import { InputField } from "../../../shared/ui/InputField"
import {
  ChevronLeft,
  DollarSign,
  Package,
  Clock,
  Tag,
  FileText,
  AlertCircle
} from 'lucide-react'
import { badges, categories } from '../utils/Products'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { newProductSchema, type NewProductType } from '../schemas/NewProductSchema'
import { ImageSection } from '../components/ImageSection'
import { useEditProduct } from '../hooks/useEditProduct'

export const EditProductScreen = () => {
  const { id } = useParams()

  const { prod, isLoading, handleCancel, onSubmitProduct } = useEditProduct()

  const {
    register,
    setValue,
    formState: { errors, isDirty },
    handleSubmit,
    reset
  } = useForm<NewProductType>({
    resolver: zodResolver(newProductSchema),
    defaultValues: {
      active: false,
      badge: null
    }
  })

  useEffect(() => {
    if (prod) {
      reset({
        active: prod.active,
        badge: prod.badge,
        name: prod.name,
        description: prod.description,
        category: prod.category,
        image: prod.imageURL,
        prepTime: prod.prepTime,
        price: prod.price,
        stock: prod.stock
      })
    }
  }, [prod, reset])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-secondary flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600">Cargando producto...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header */}
      <div className="bg-linear-to-r from-primary-600 to-primary-800 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <Link
            to={`/product/${id}`}
            className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors group mb-6"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Volver al detalle</span>
          </Link>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Editar Producto</h1>
              <p className="text-primary-100 mt-1">Actualiza la información del producto</p>
            </div>
            {isDirty && (
              <div className="hidden sm:flex items-center space-x-2 bg-warning/20 text-white px-4 py-2 rounded-lg backdrop-blur-sm">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Cambios sin guardar</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contenedor principal */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-12">
        {/* Alerta de cambios en móvil */}
        {isDirty && (
          <div className="sm:hidden bg-warning/10 border-2 border-warning rounded-xl p-4 mb-6 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-warning">Cambios sin guardar</p>
              <p className="text-sm text-neutral-300">Recuerda guardar tus cambios antes de salir</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmitProduct)}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Columna izquierda - Imagen */}
            <ImageSection
              setValue={setValue}
              errors={errors}
              initialImage={prod?.imageURL}
            />

            {/* Columna derecha - Formulario */}
            <div className="lg:col-span-2 space-y-6">
              {/* Información básica */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-6">
                  Información Básica
                </h3>
                <div className="space-y-5">
                  <InputField
                    label="Nombre del Producto"
                    type="text"
                    id="name"
                    registration={register('name')}
                    error={errors.name}
                    placeholder="Ej: Desayuno Continental"
                    icon={<Tag className="w-5 h-5" />}
                  />

                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 mb-2">
                      Categoría
                    </label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none" />
                      <select
                        id="category"
                        {...register('category')}
                        className={`
                          w-full pl-11 pr-4 py-3 rounded-lg text-neutral-900 bg-white border-2 
                          transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 cursor-pointer
                          ${errors.category
                            ? 'border-error focus:border-error focus:ring-error/20'
                            : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400'
                          }
                        `}
                      >
                        <option value="">Selecciona una categoría</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    {errors.category && (
                      <div className="flex items-start mt-2 space-x-1">
                        <svg className="w-4 h-4 text-error mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <p className="text-error text-sm font-medium">{errors.category.message}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 mb-2">
                      Descripción
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 w-5 h-5 text-neutral-400 pointer-events-none" />
                      <textarea
                        id="description"
                        rows={4}
                        placeholder="Describe el producto, ingredientes, preparación..."
                        {...register('description')}
                        className={`
                          w-full pl-11 pr-4 py-3 rounded-lg text-neutral-900 placeholder:text-neutral-400 
                          bg-white border-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 resize-none
                          ${errors.description
                            ? 'border-error focus:border-error focus:ring-error/20'
                            : 'border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400'
                          }
                        `}
                      />
                    </div>
                    {errors.description && (
                      <div className="flex items-start mt-2 space-x-1">
                        <svg className="w-4 h-4 text-error mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <p className="text-error text-sm font-medium">{errors.description.message}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Precio y stock */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-6">
                  Precio e Inventario
                </h3>
                <div className="grid sm:grid-cols-2 gap-5">
                  <InputField
                    label="Precio"
                    type="number"
                    id="price"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    icon={<DollarSign className="w-5 h-5" />}
                    registration={register('price', { valueAsNumber: true })}
                    error={errors.price}
                  />

                  <InputField
                    label="Stock Disponible"
                    type="number"
                    id="stock"
                    placeholder="0"
                    min="0"
                    icon={<Package className="w-5 h-5" />}
                    registration={register('stock', { valueAsNumber: true })}
                    error={errors.stock}
                  />
                </div>
              </div>

              {/* Detalles adicionales */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-6">
                  Detalles Adicionales
                </h3>
                <div className="space-y-5">
                  <InputField
                    label="Tiempo de Preparación"
                    type="text"
                    id="prepTime"
                    placeholder="Ej: 15-20 min"
                    icon={<Clock className="w-5 h-5" />}
                    helperText="Formato: XX-XX min"
                    registration={register('prepTime')}
                    error={errors.prepTime}
                  />

                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 mb-3">
                      Badge (opcional)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {badges.map((badge) => (
                        <label
                          key={badge.value}
                          className="relative cursor-pointer"
                        >
                          <input
                            type="radio"
                            value={badge.value}
                            {...register('badge')}
                            className="peer sr-only"
                          />
                          <div className={`
                            ${badge.color} text-white px-4 py-2 rounded-lg text-center font-semibold text-sm
                            opacity-40 peer-checked:opacity-100 peer-checked:scale-105 peer-checked:shadow-lg
                            transition-all hover:opacity-70
                          `}>
                            {badge.label}
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.badge && (
                      <div className="flex items-start mt-2 space-x-1">
                        <svg className="w-4 h-4 text-error mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <p className="text-error text-sm font-medium">{errors.badge.message}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        id="active"
                        {...register('active')}
                        className="w-5 h-5 rounded border-2 border-neutral-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer transition-colors"
                      />
                      <span className="text-sm font-medium text-neutral-700">
                        Producto activo (visible en el menú)
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <ButtonAnim
                    text="Guardar Cambios"
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                  />
                  <ButtonAnim
                    text="Cancelar"
                    type="button"
                    variant="outline"
                    size="lg"
                    fullWidth
                    onClick={() => handleCancel(isDirty)}
                  />
                </div>
                {isDirty && (
                  <p className="text-sm text-neutral-500 text-center mt-3">
                    Tienes cambios sin guardar
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}