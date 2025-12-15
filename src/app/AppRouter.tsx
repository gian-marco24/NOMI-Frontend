import { Routes, Route } from 'react-router-dom'
import { PrivateRoutes } from './PrivateRoutes'
import { PublicRoutes } from './PublicRoutes'
import { AdminRoutes } from './AdminRoutes'

import { LandingScreen } from "../features/landing/page/LandingScreen"
import { MenuScreen } from '../features/products/pages/MenuScreen'
import { CartScreen } from '../features/products/pages/CartScreen'

import { LoginScreen } from '../features/auth/pages/LoginScreen'
import { RegisterScreen } from '../features/auth/pages/RegisterScreen'

import { ProfileScreen } from '../features/users/pages/ProfileScreen'
import { CheckoutScreen } from '../features/payments/pages/CheckoutScreen'
import { OrderConfirmation } from '../features/payments/pages/OrderConfirmation'
import { OrdersScreen } from '../features/users/pages/OrdersScreen'

import { ProductsScreen } from '../features/admin/products/pages/ProductsScreen'
import { NewProductScreen } from '../features/admin/products/pages/NewProductScreen'
import { ProductDetailScreen } from '../features/admin/products/pages/ProductDetailScreen'
import { EditProductScreen } from '../features/admin/products/pages/EditProductScreen'

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingScreen />} />
        <Route path='/menu' element={<MenuScreen />} />
        <Route path='/cart' element={<CartScreen />} />

        <Route element={<PublicRoutes />} >
          <Route path='/login' element={<LoginScreen />} />
          <Route path='/register' element={<RegisterScreen />} />
        </Route>

        <Route element={<PrivateRoutes />} >
          <Route path='/profile' element={<ProfileScreen />} />
          <Route path='/checkout' element={<CheckoutScreen />} />
          <Route path='/order-confirmation' element={<OrderConfirmation />} />
          <Route path='/orders' element={<OrdersScreen />} />
        </Route>

        <Route element={<AdminRoutes />} >
          <Route path='/products' element={<ProductsScreen />} />
          <Route path='/product/new' element={<NewProductScreen />} />
          <Route path='/product/:id' element={<ProductDetailScreen />} />
          <Route path='/product/:id/edit' element={<EditProductScreen />} />
        </Route>
      </Routes>
    </>
  )
}
