import { useState, useRef } from "react"
import type { NewProductType } from "../schemas/NewProductSchema"
import { helper } from "../../../../infraestructure/helper"
import { useApi } from "../../../../infraestructure/services/useApi"
import { AxiosHeaders, type Method } from "axios"
import { useNavigate } from "react-router-dom"

export const useCreateNewProduct = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const navigate = useNavigate()

  const apiRef = useRef({
    autoFetch: false,
    params: {
      method: "POST" as Method,
      url: "/product/image",
    }
  });

  const { handleCall } = useApi<string>(apiRef);

  const uploadImage = async (imageFile: File): Promise<string> => {
    const formData = new FormData()
    formData.append("image", imageFile)

    const headers = new AxiosHeaders({ "Content-Type": "multipart/form-data" })
    const response = await handleCall({
      body: formData,
      method: "POST",
      headers: headers
    });

    if (!response.data) {
      throw new Error("No se recibió URL de la imagen")
    }

    return response.data
  }

  const createProductData = (data: NewProductType, imageURL: string) => {
    const badge = data.badge ?? 'nuevo'
    
    return {
      name: data.name,
      category: data.category,
      description: data.description,
      price: data.price,
      stock: data.stock,
      badge,
      prepTime: data.prepTime,
      active: data.active ?? true,
      imageURL,
      stats: {
        revenue: 0,
        totalSales: 0,
        views: 0
      },
      rating: 0
    }
  }

  const submitNewProduct = async (data: NewProductType) => {
    setLoading(true)
    setError(null)
    const alertID = helper.utils.alert.loading('Creando producto...')

    try {
      // Obtener URL de la imagen
      let imageURL: string

      if (data.image instanceof File) {
        helper.utils.alert.update(alertID, 'Subiendo imagen...', 'info')
        imageURL = await uploadImage(data.image)
      } else if (typeof data.image === 'string') {
        imageURL = data.image
      } else {
        throw new Error('Formato de imagen inválido')
      }

      // Crear producto
      helper.utils.alert.update(alertID, 'Guardando producto...', 'info')
      const productData = createProductData(data, imageURL)
      await helper.collections.products.createProduct(productData)

      helper.utils.alert.update(alertID, '¡Producto creado correctamente!', 'success')

      navigate('/products')
    } catch (error: unknown) {
      const errorMessage = helper.utils.error.getFirebaseErrorMessage(error)
      setError(errorMessage)
      helper.utils.alert.update(alertID, errorMessage, 'error')
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    submitNewProduct
  }
}