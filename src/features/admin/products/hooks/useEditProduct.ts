import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { helper } from "../../../../infraestructure/helper";
import type { Product } from "../../../../infraestructure/Types/Products";
import type { NewProductType } from "../schemas/NewProductSchema";
import { useApi } from "../../../../infraestructure/services/useApi";
import { AxiosHeaders, type Method } from "axios";

export const useEditProduct = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [prod, setProd] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Api reference for image upload
  const apiRef = useRef({
    autoFetch: false,
    params: {
      method: "POST" as Method,
      url: "/product/image",
    }
  });

  const { handleCall } = useApi<string>(apiRef);

  // -------- Fetch product ----------
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        helper.utils.alert.error("ID de producto no válido", 2000);
        navigate("/products");
        return;
      }

      try {
        setIsLoading(true);
        const productData = await helper.collections.products.getProductById(id);

        if (!productData) {
          helper.utils.alert.error("Producto no encontrado", 2000);
          navigate("/products");
          return;
        }

        setProd(productData);
      } catch (error) {
        helper.utils.alert.error("Error al cargar el producto");
        console.error(error);
        navigate("/products");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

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

  const onSubmitProduct = async (data: NewProductType) => {
    if (!id) return;

    const alertID = helper.utils.alert.loading('Actualizando producto...')

    try {
      let imageURL: string = prod?.imageURL || '';

      // Solo subir si es un archivo
      if (data.image instanceof File) {
        helper.utils.alert.update(alertID, 'Subiendo nueva imagen...', 'info')
        imageURL = await uploadImage(data.image)
      } else if (typeof data.image === 'string') {
        // Si es string (emoji o url), usamos ese valor
        imageURL = data.image
      }

      helper.utils.alert.update(alertID, 'Guardando cambios...', 'info')
      const badge = data.badge ?? 'nuevo'
      const updates: Partial<Product> = {
        name: data.name,
        category: data.category,
        description: data.description,
        price: data.price,
        stock: data.stock,
        badge,
        prepTime: data.prepTime,
        active: data.active,
        imageURL: imageURL
      }

      await helper.collections.products.updateProduct(id, updates)

      helper.utils.alert.update(alertID, '¡Producto actualizado!', 'success')
      navigate(`/product/${id}`)
    } catch (error) {
      const errorMessage = helper.utils.error.getFirebaseErrorMessage(error)
      helper.utils.alert.update(alertID, errorMessage, 'error')
    }
  }

  const handleCancel = (isDirty: boolean) => {
    if (isDirty) {
      const confirm = window.confirm('¿Descartar los cambios realizados?')
      if (confirm) {
        navigate(`/product/${id}`)
      }
    } else {
      navigate(`/product/${id}`)
    }
  }

  return {
    prod,
    isLoading,
    onSubmitProduct,
    handleCancel
  }
}