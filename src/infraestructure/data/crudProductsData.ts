// Datos de ejemplo de productos
export const products = [
  {
    id: 1,
    name: 'Desayuno Continental',
    category: 'Desayunos',
    price: 12.99,
    description: 'Medialunas, café, jugo de naranja y mermelada',
    image: '🥐',
    status: 'active',
    stock: 25,
    rating: 4.9,
    prepTime: '15-20 min'
  },
  {
    id: 2,
    name: 'Buffet Ejecutivo',
    category: 'Almuerzos',
    price: 18.99,
    description: 'Entrada, plato principal, postre y bebida',
    image: '🍱',
    status: 'active',
    stock: 15,
    rating: 4.8,
    prepTime: '25-30 min'
  },
  {
    id: 3,
    name: 'Café Premium',
    category: 'Cafetería',
    price: 4.50,
    description: 'Café de especialidad con leche',
    image: '☕',
    status: 'active',
    stock: 50,
    rating: 4.9,
    prepTime: '5-10 min'
  },
  {
    id: 4,
    name: 'Pastel del Día',
    category: 'Postres',
    price: 6.99,
    description: 'Pastel artesanal del día',
    image: '🍰',
    status: 'active',
    stock: 8,
    rating: 4.7,
    prepTime: '10-15 min'
  },
  {
    id: 5,
    name: 'Ensalada Caesar',
    category: 'Almuerzos',
    price: 10.99,
    description: 'Lechuga, pollo, crutones y aderezo',
    image: '🥗',
    status: 'inactive',
    stock: 0,
    rating: 4.6,
    prepTime: '10-15 min'
  },
  {
    id: 6,
    name: 'Smoothie Tropical',
    category: 'Cafetería',
    price: 5.99,
    description: 'Mango, piña, banana y yogurt',
    image: '🥤',
    status: 'active',
    stock: 30,
    rating: 4.8,
    prepTime: '5-10 min'
  }
]

export const categories = [
  { value: 'all', label: 'Todos' },
  { value: 'Desayunos', label: 'Desayunos' },
  { value: 'Almuerzos', label: 'Almuerzos' },
  { value: 'Cafetería', label: 'Cafetería' },
  { value: 'Postres', label: 'Postres' }
]