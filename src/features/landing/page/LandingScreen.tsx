import { UtensilsCrossed, ChevronRight, Clock, Truck, Phone } from 'lucide-react';
import Footer from '../../shared/ui/Footer';
import Testimonials from '../ui/Testimonials';
import Dishes from '../ui/Dishes';
import Buffet from '../ui/Buffet';

export const LandingScreen = () => {
  const categories = [
    { name: 'Desayunos', image: '🥐', color: 'bg-primary-400' },
    { name: 'Almuerzos', image: '🍽️', color: 'bg-secondary-400' },
    { name: 'Cafetería', image: '☕', color: 'bg-primary-200' },
    { name: 'Postres', image: '🍰', color: 'bg-secondary-200' }
  ];

  const features = [
    { icon: <Clock className="w-8 h-8" />, title: 'Entrega Rápida', desc: 'En 30 minutos o menos' },
    { icon: <Truck className="w-8 h-8" />, title: 'Delivery Gratis', desc: 'En pedidos sobre $20' },
    { icon: <UtensilsCrossed className="w-8 h-8" />, title: 'Comida Fresca', desc: 'Preparada al momento' }
  ];

  return (
    <div className="min-h-screen bg-background-main">
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-primary-50 via-white to-secondary-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-secondary-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  🔥 Menú del Día Disponible
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 leading-tight">
                Sabor auténtico{' '}
                <span className="bg-linear-to-br from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                  entregado a tu puerta
                </span>
              </h1>
              <p className="text-xl text-neutral-600">
                Disfruta de comida casera, buffet ejecutivo y cafetería de calidad. Delivery rápido en Buenos Aires.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="cursor-pointer bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                  <span>Ver Menú</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="cursor-pointer bg-white hover:bg-neutral-50 text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all border-2 border-primary-600 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Llamar Ahora</span>
                </button>
              </div>
              
              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {features.map((feature, i) => (
                  <div key={i} className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-full mb-2">
                      {feature.icon}
                    </div>
                    <p className="text-xs font-semibold text-neutral-700">{feature.title}</p>
                    <p className="text-xs text-neutral-500">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-primary-400 to-secondary-400 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-linear-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 shadow-2xl">
                <div className="text-8xl text-center mb-4">🍽️</div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-white text-center mb-4">
                  <div className="text-3xl font-bold mb-2">30% OFF</div>
                  <div className="text-sm">En tu primer pedido</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-white">
                    <div className="text-2xl font-bold">500+</div>
                    <div className="text-sm">Platos</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-white">
                    <div className="text-2xl font-bold">15k+</div>
                    <div className="text-sm">Clientes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">¿Qué te apetece hoy?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <div key={i} className={`${cat.color} rounded-2xl p-8 text-center cursor-pointer transition-all hover:scale-105 hover:shadow-lg`}>
                <div className="text-5xl mb-4">{cat.image}</div>
                <h3 className="font-semibold text-neutral-800">{cat.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dishes />

      <Buffet />

      <Testimonials />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-primary-600 to-primary-800">
        <div className="max-w-4xl mx-auto text-center text-white">
          <UtensilsCrossed className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">¿Tienes hambre?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Descarga nuestra app y obtén 30% de descuento en tu primer pedido
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="cursor-pointer bg-white text-primary-600 hover:bg-neutral-50 px-10 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-xl">
              Pedir Ahora
            </button>
            <button className="cursor-pointer bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-lg font-bold text-lg transition-all">
              Ver Menú Completo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}