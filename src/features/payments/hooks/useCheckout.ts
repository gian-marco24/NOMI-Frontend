import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../../infraestructure/store/store'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { CheckoutFormData } from '../schemas/checkoutSchema'
import { checkoutSchema } from '../schemas/checkoutSchema'
import { useOrder } from './useOrder'
import { clearCart } from '../../../infraestructure/store/cartSlice'
import { helper } from '../../../infraestructure/helper'
import { useAuth } from '../../../infraestructure/context'

export const useCheckout = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [step, setStep] = useState<'delivery' | 'payment'>('delivery')
  const [selectedPayment, setSelectedPayment] = useState<string>('')
  const { user } = useAuth()

  // React Hook Form
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors }
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      deliveryType: 'delivery',
      name: '',
      email: '',
      phone: '',
      address: '',
      apartment: '',
      zipcode: '',
      notes: ''
    }
  })

  // Watch deliveryType to update state and calculations
  const deliveryType = watch('deliveryType')
  // Sync form value when UI changes
  const setDeliveryType = (type: 'delivery' | 'pickup') => {
    setValue('deliveryType', type)
  }

  const cartItems = useAppSelector((state) => state.cart.items)
  const { createOrder, loading } = useOrder()

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const discount = 0
  const total = subtotal - discount

  const getEstimatedTime = () => {
    // Helper to parse "MM-MM min" or "MM min" -> returns [min, max]
    const parseTime = (timeStr: string): [number, number] => {
      const numbers = timeStr.match(/\d+/g)?.map(Number) || [0, 0]
      if (numbers.length === 0) return [0, 0]
      if (numbers.length === 1) return [numbers[0], numbers[0]]
      return [numbers[0], numbers[1]]
    }

    // Default time if no items
    if (cartItems.length === 0) return '0 min'

    // Find max base time from items
    let maxMin = 0
    let maxMax = 0

    cartItems.forEach(item => {
      const [min, max] = parseTime(item.prepTime || "15-20 min")
      if (min > maxMin) maxMin = min
      if (max > maxMax) maxMax = max
    })

    if (deliveryType === 'delivery') {
      // Add 10-20 min for delivery
      maxMin += 10
      maxMax += 20
    }

    return `${maxMin}-${maxMax} min`
  }

  const handleContinue = async () => {
    if (step === 'delivery') {
      // Validate step 1 fields
      const valid = await trigger(['name', 'email', 'phone', 'address', 'zipcode'])

      if (valid) {
        setStep('payment')
      }
    } else {
      // Final submit
      handleSubmit(handlePayment)()
    }
  }

  const handlePayment = async (data: CheckoutFormData) => {
    if (!selectedPayment) {
      helper.utils.alert.error('Selecciona un método de pago')
      return
    }
    const alertID = helper.utils.alert.loading('Procesando pedido...')
    try {
      const orderId = await createOrder({
        ...data,
        userId: user?.uid as string, // Fallback for guest checkout if allowed
        items: cartItems.map(item => ({
          productId: item.id, // Changed from id to productId to match OrderItem interface
          name: item.name, // Assuming OrderItem in ordersService has name/price or we need to adjust
          price: item.price,
          quantity: item.quantity,
          // imageURL: item.imageURL // Check if OrderItem has imageURL
        })),
        total,
        status: 'pending',
        paymentStatus: 'paid',
        paymentMethod: selectedPayment, // Ensure this field exists in Order
      })

      dispatch(clearCart())
      helper.utils.alert.update(alertID, '¡Pedido realizado con éxito!', 'success')
      navigate('/order-confirmation', { state: { orderId } })
    } catch (error) {
      console.error(error)
      helper.utils.alert.update(alertID, 'Hubo un error al procesar tu pedido', 'error')
    }
  }

  return {
    step,
    setStep,
    selectedPayment,
    setSelectedPayment,
    deliveryType,
    setDeliveryType,
    orderData: {
      items: cartItems,
      subtotal,
      discount,
      total,
      delivery: 0,
    },
    estimatedTime: getEstimatedTime(),
    handleContinue,
    register,
    errors,
    loading
  }
}
