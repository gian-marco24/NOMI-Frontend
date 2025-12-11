import { Link } from "react-router-dom"
import { ChevronLeft } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { newProductSchema, type NewProductType } from "../schemas/NewProductSchema"

import { ImageSection } from "../components/ImageSection"
import { BasicInfoSection } from "../components/BasicInfoSection"
import { PriceStockSection } from "../components/PriceStockSection"
import { AdditionalDetailsSection } from "../components/AdditionalDetailSection"
import { ButtonAnim } from "../../../shared/ui/ButtonAnim"
import { useCreateNewProduct } from "../hooks/useCreateNewProduct"

export const NewProductScreen = () => {
  const {
    register,
    setValue,
    formState: { errors },
    handleSubmit,
  } = useForm<NewProductType>({
    resolver: zodResolver(newProductSchema),
    defaultValues: {
      active: true,
      badge: undefined,
    },
  })

  const { submitNewProduct, loading } = useCreateNewProduct()

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header */}
      <div className="bg-linear-to-r from-primary-600 to-primary-800 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors group mb-6"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Volver a Productos</span>
          </Link>

          <div>
            <h1 className="text-3xl font-bold text-white">Crear Nuevo Producto</h1>
            <p className="text-primary-100 mt-1">Agrega un nuevo plato al menú de NOMI</p>
          </div>
        </div>
      </div>

      {/* Contenedor principal */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-12">
        <form onSubmit={handleSubmit(submitNewProduct)}>
          <div className="grid lg:grid-cols-3 gap-6">
            <ImageSection setValue={setValue} errors={errors} />

            <div className="lg:col-span-2 space-y-6">
              <BasicInfoSection register={register} errors={errors} />
              <PriceStockSection register={register} errors={errors} />
              <AdditionalDetailsSection register={register} errors={errors} setValue={setValue} />
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <ButtonAnim loading={loading} text="Crear Producto" type="submit" variant="primary" size="lg" fullWidth />
                  <Link to="/products" className="sm:w-auto w-full">
                    <ButtonAnim text="Cancelar" type="button" variant="outline" size="lg" fullWidth />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
