import { Timestamp } from 'firebase/firestore';

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: 'Desayunos' | 'Almuerzos' | 'Postres' | 'Bebidas' | 'Cafetería' | 'Snacks'
  imageURL: string
  prepTime: string
  badge: 'popular' | 'nuevo' | 'recomendado' | 'rapido'
  stock: number
  active: boolean
  rating: number
  stats: {
    totalSales: number
    revenue: number
    views: number
  }
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}