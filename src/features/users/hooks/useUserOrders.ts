import { useState, useEffect } from 'react'
import { helper } from '../../../infraestructure/helper'
import type { Order } from '../../../infraestructure/helper/firestore/collections/ordersService'
import { useAuth } from '../../../infraestructure/context'

export const useUserOrders = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true) // Solo loading si hay usuario

  useEffect(() => {
    if (!user) return

    const unsubscribe = helper.collections.orders.subscribeToUserOrders(
      user.uid,
      (fetchedOrders) => {
        console.log(fetchedOrders)
        setOrders(fetchedOrders)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [user])

  return { orders, loading }
}