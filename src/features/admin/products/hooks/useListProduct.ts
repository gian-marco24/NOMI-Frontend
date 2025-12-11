import { useState } from 'react'
import { helper } from '../../../../infraestructure/helper'

export const useListProduct = () => {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [product, setProduct] = useState({
    id: '',
    name: ''
  })

  const isImageUrl = (str: string): boolean => {
    const trimmed = str?.trim() || ''
    return trimmed.startsWith('http') ||
      trimmed.startsWith('/') ||
      trimmed.startsWith('data:image') ||
      trimmed.includes('.')  // Para detectar extensiones como .jpg, .png
  }

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    if (!id) return;

    try {
      await helper.collections.products.deleteProduct(id);
      helper.utils.alert.success("Producto eliminado correctamente");
      window.location.reload()
    } catch (error) {
      helper.utils.alert.error("Error al eliminar el producto");
      console.error(error)
    } finally {
      setShowDeleteModal(false);
      setIsDeleting(false)
    }
  };

  return {
    showDeleteModal,
    setShowDeleteModal,
    isDeleting,
    setIsDeleting,
    handleDelete,
    isImageUrl,
    setProduct,
    product
  }
}