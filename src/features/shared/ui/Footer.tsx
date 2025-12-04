import { UtensilsCrossed, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <UtensilsCrossed className="w-6 h-6 text-primary-400" />
              <span className="text-xl font-bold text-white">NOMI</span>
            </div>
            <p className="text-sm mb-4">Comida casera y buffet ejecutivo. Delivery en Buenos Aires.</p>
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-secondary-400" />
              <span>+54 11 1234-5678</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Menú</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Desayunos</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Almuerzos</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Cafetería</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Buffet Ejecutivo</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Información</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Zonas de Delivery</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Trabaja con Nosotros</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Horarios</h4>
            <ul className="space-y-2 text-sm">
              <li>Lunes a Viernes</li>
              <li className="text-white font-medium">7:00 AM - 10:00 PM</li>
              <li className="mt-2">Sábados y Domingos</li>
              <li className="text-white font-medium">8:00 AM - 11:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 NOMI Food Delivery. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer