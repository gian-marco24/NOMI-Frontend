import { Routes, Route } from 'react-router-dom'
import { PrivateRoutes } from './PrivateRoutes'
import { PublicRoutes } from './PublicRoutes'

import { LandingScreen } from "../features/landing/page/LandingScreen"

import { LoginScreen } from '../features/auth/pages/LoginScreen'
import { RegisterScreen } from '../features/auth/pages/RegisterScreen'

import { ProfileScreen } from '../features/users/pages/ProfileScreen'

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingScreen />} />


        <Route element={<PublicRoutes />} >
          <Route path='/login' element={<LoginScreen />} />
          <Route path='/register' element={<RegisterScreen />} />
        </Route>

        <Route element={<PrivateRoutes />} >
          <Route path='/profile' element={<ProfileScreen />} />
        </Route>
      </Routes>
    </>
  )
}
