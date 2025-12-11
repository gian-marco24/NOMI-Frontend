import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { helper } from "../../../../infraestructure/helper";
import type { Product } from "../../../../infraestructure/Types/Products";

export const useProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [prod, setProd] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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

  // -------- Delete handler ----------
  const handleDelete = async () => {
    if (!id || !prod) return;

    try {
      setIsDeleting(true);
      await helper.collections.products.deleteProduct(id);
      helper.utils.alert.success("Producto eliminado correctamente");
      navigate("/products");
    } catch (error) {
      helper.utils.alert.error("Error al eliminar el producto");
      console.error(error);
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  return {
    prod,
    isLoading,
    isDeleting,
    showDeleteModal,
    setShowDeleteModal,
    handleDelete,
    id,
  };
};
