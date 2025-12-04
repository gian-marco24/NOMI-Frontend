
const Buffet = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-linear-to-br from-secondary-500 to-secondary-700 rounded-3xl p-12 text-white shadow-2xl">
                <div className="text-7xl mb-6 text-center">🍱</div>
                <h3 className="text-3xl font-bold mb-4 text-center">Buffet Ejecutivo</h3>
                <div className="space-y-3 text-center">
                  <p className="text-lg">✓ Entrada + Plato Principal + Postre</p>
                  <p className="text-lg">✓ Bebida incluida</p>
                  <p className="text-lg">✓ Opciones vegetarianas</p>
                  <div className="pt-4">
                    <div className="text-4xl font-bold">$18.99</div>
                    <div className="text-sm opacity-90">por persona</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-neutral-900">
                Buffet empresarial para tu oficina
              </h2>
              <p className="text-lg text-neutral-600">
                Ofrecemos servicio de buffet para eventos corporativos, reuniones y almuerzos de trabajo. Menú variado, fresco y preparado con ingredientes de calidad.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0 mt-1">✓</div>
                  <div>
                    <p className="font-semibold text-neutral-800">Menú personalizable</p>
                    <p className="text-sm text-neutral-600">Adaptamos el menú a tus preferencias y necesidades dietéticas</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0 mt-1">✓</div>
                  <div>
                    <p className="font-semibold text-neutral-800">Servicio completo</p>
                    <p className="text-sm text-neutral-600">Incluye montaje, vajilla y servicio de meseros</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0 mt-1">✓</div>
                  <div>
                    <p className="font-semibold text-neutral-800">Pedidos con anticipación</p>
                    <p className="text-sm text-neutral-600">Reserva tu buffet con 24 horas de anticipación</p>
                  </div>
                </li>
              </ul>
              <button className="cursor-pointer bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg">
                Solicitar Cotización
              </button>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Buffet