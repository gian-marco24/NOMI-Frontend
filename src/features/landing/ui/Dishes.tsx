import { ChevronRight, Star, Clock } from 'lucide-react';

const Dishes = () => {
  const featuredDishes = [
    { name: 'Desayuno Continental', price: '$12.99', rating: 4.9, image: '🥐', tag: 'Popular', time: '15-20 min' },
    { name: 'Buffet Ejecutivo', price: '$18.99', rating: 4.8, image: '🍱', tag: 'Recomendado', time: '25-30 min' },
    { name: 'Café Premium', price: '$4.50', rating: 4.9, image: '☕', tag: 'Rápido', time: '5-10 min' },
    { name: 'Pastel del Día', price: '$6.99', rating: 4.7, image: '🍰', tag: 'Nuevo', time: '10-15 min' }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-neutral-900">Lo Más Pedido</h2>
          <button className="cursor-pointer text-primary-600 hover:text-primary-700 font-semibold flex items-center space-x-1">
            <span>Ver Todo el Menú</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDishes.map((dish, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:transform hover:-translate-y-2">
              <div className="relative bg-linear-to-br from-neutral-100 to-neutral-50 p-8">
                <span className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {dish.tag}
                </span>
                <div className="text-6xl text-center">{dish.image}</div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-neutral-900 mb-2">{dish.name}</h3>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-warning fill-warning" />
                    <span className="text-sm text-neutral-600">{dish.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-neutral-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs">{dish.time}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">{dish.price}</span>
                  <button className="cursor-pointer bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm">
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Dishes