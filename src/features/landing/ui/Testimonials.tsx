import { Star } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">Lo que dicen nuestros clientes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'María González', role: 'Cliente frecuente', comment: 'La comida es deliciosa y siempre llega caliente. El buffet ejecutivo es perfecto para el almuerzo.', rating: 5 },
              { name: 'Carlos Rodríguez', role: 'Empresa Tech', comment: 'Contratamos el servicio de buffet para nuestra oficina. Excelente calidad y servicio impecable.', rating: 5 },
              { name: 'Ana Martínez', role: 'Emprendedora', comment: 'Los desayunos son increíbles. Perfectos para comenzar el día con energía. Muy recomendado.', rating: 5 }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-warning fill-warning" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-4">"{testimonial.comment}"</p>
                <div>
                  <p className="font-semibold text-neutral-900">{testimonial.name}</p>
                  <p className="text-sm text-neutral-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Testimonials