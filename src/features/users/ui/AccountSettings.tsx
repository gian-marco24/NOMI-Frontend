import { Link } from "react-router-dom"
import { 
  MapPin, 
  ChevronLeft,
  ShoppingBag,
  Heart,
  CreditCard,
  Bell,
  Shield
} from 'lucide-react'

export const AccountSettings = () => {
  const menuOptions = [
    { 
      icon: <ShoppingBag className="w-5 h-5" />, 
      title: "Mis Pedidos", 
      description: "Ver historial de pedidos",
      link: "/orders"
    },
    { 
      icon: <Heart className="w-5 h-5" />, 
      title: "Favoritos", 
      description: "Platos que te gustan",
      link: "/favorites"
    },
    { 
      icon: <MapPin className="w-5 h-5" />, 
      title: "Direcciones", 
      description: "Gestionar direcciones de entrega",
      link: "/addresses"
    },
    { 
      icon: <CreditCard className="w-5 h-5" />, 
      title: "Métodos de Pago", 
      description: "Tarjetas y pagos",
      link: "/payment-methods"
    },
    { 
      icon: <Bell className="w-5 h-5" />, 
      title: "Notificaciones", 
      description: "Preferencias de notificaciones",
      link: "/notifications"
    },
    { 
      icon: <Shield className="w-5 h-5" />, 
      title: "Seguridad", 
      description: "Contraseña y privacidad",
      link: "/security"
    }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-neutral-900 mb-6">
        Configuración de Cuenta
      </h3>
      <div className="space-y-2">
        {menuOptions.map((option, i) => (
          <Link
            key={i}
            to={option.link}
            className="flex items-center justify-between p-4 hover:bg-neutral-50 rounded-lg transition-all group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                {option.icon}
              </div>
              <div>
                <p className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                  {option.title}
                </p>
                <p className="text-sm text-neutral-500">{option.description}</p>
              </div>
            </div>
            <ChevronLeft className="w-5 h-5 text-neutral-400 rotate-180 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
  )
}