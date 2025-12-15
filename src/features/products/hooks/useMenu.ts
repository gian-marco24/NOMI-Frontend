import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { helper } from "../../../infraestructure/helper"
import type { Product } from "../../../infraestructure/Types/Products"
import { addToCart as addToCartAction, removeFromCart as removeFromCartAction, removeItem as removeItemAction } from "../../../infraestructure/store/cartSlice"
import type { RootState } from "../../../infraestructure/store/store"

export const useMenu = () => {
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState<Product[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const dispatch = useDispatch()
  const cartItems = useSelector((state: RootState) => state.cart.items)

  // Derive legacy cart object for backward compatibility
  const cart = cartItems.reduce((acc, item) => ({
    ...acc,
    [item.id]: item.quantity
  }), {} as { [key: string]: number })

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const productsData = await helper.collections.products.getAllProducts()
        setProducts(productsData)
      } catch (error) {
        helper.utils.alert.error('Error al cargar los productos')
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const addToCart = (productId: string) => {
    const product = products.find(p => p.id === productId)
    if (product) {
      dispatch(addToCartAction(product))
    }
  }

  const removeFromCart = (productId: string) => {
    dispatch(removeFromCartAction(productId))
  }

  const removeItem = (productId: string) => {
    dispatch(removeItemAction(productId))
  }

  const toggleFavorite = (productId: string) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return {
    addToCart,
    removeFromCart,
    removeItem,
    toggleFavorite,
    cartItemsCount,
    cartTotal,
    filteredProducts,
    loading,
    cart, // Legacy support
    cartItems,
    favorites,
    showFilters,
    searchTerm,
    selectedCategory,
    setShowFilters,
    setSearchTerm,
    setSelectedCategory
  }
}