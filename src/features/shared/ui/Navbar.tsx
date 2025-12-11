import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { UtensilsCrossed, Search, User, Heart, Menu, X, MapPin } from 'lucide-react';
import { useAuth } from '../../../infraestructure/context';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { user } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <UtensilsCrossed className="w-8 h-8 text-primary-600" />
                <span className="text-2xl font-bold bg-linear-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">NOMI</span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <Link to="/" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Inicio</Link>
                <Link to="/menu" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Productos</Link>
                {user ? (
                  <Link to="/profile" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Perfil</Link>
                ) : (
                  <div className='space-x-6'>
                    <Link to="/login" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Iniciar Sesion</Link>
                    <Link to="/register" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Registrarse</Link>
                  </div>
                )}
                {user?.role == 'admin' && (
                  <Link to="/products" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">Gestion</Link>
                )}
              </nav>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-neutral-600">
                <MapPin className="w-4 h-4 text-secondary-500" />
                <span className="text-sm font-medium">Buenos Aires</span>
              </div>
              <button className="cursor-pointer p-2 hover:bg-neutral-100 rounded-full transition-colors">
                <Search className="w-5 h-5 text-neutral-600" />
              </button>
              <button className="cursor-pointer p-2 hover:bg-neutral-100 rounded-full transition-colors">
                <Heart className="w-5 h-5 text-neutral-600" />
              </button>
              <Link to="/profile" className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                <User className="w-5 h-5 text-neutral-600" />
              </Link>
              <button className="relative cursor-pointer bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                Mi Pedido
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-secondary-500 text-white text-xs rounded-full flex items-center justify-center">2</span>
              </button>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div >

        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="px-4 py-4 space-y-3">
              <Link onClick={() => setMenuOpen(false)} to="/" className="block py-2 text-neutral-700 hover:text-primary-600">Inicio</Link>
              <Link onClick={() => setMenuOpen(false)} to="/products" className="block py-2 text-neutral-700 hover:text-primary-600">Productos</Link>
              {user ? (
                <Link onClick={() => setMenuOpen(false)} to="/profile" className="block py-2 text-neutral-700 hover:text-primary-600">Perfil</Link>
              ) : (
                <div className='space-y-3'>
                  <Link onClick={() => setMenuOpen(false)} to="/login" className="block py-2 text-neutral-700 hover:text-primary-600">Iniciar Sesion</Link>
                  <Link onClick={() => setMenuOpen(false)} to="/register" className="block py-2 text-neutral-700 hover:text-primary-600">Registrarse</Link>
                </div>
              )}
              {user?.role == 'admin' && (
                  <Link onClick={() => setMenuOpen(false)} to="/products" className="block py-2 text-neutral-700 hover:text-primary-600">Gestion</Link>
                )}
            </nav>
          </div>
        )
        }
      </header >
    </>
  )
}

export default Navbar