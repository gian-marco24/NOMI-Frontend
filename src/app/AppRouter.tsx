import { Routes, Route } from 'react-router-dom'
import { LandingScreen } from "../features/landing/page/LandingScreen"
import { LoginScreen } from '../features/auth/pages/LoginScreen'
import { RegisterScreen } from '../features/auth/pages/RegisterScreen'

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingScreen />} />
        <Route path='/login' element={<LoginScreen />} />
        <Route path='/register' element={<RegisterScreen />} />
      </Routes>
    </>
  )
}
