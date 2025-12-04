import { firestoreService } from '../firestoreService';
import { Timestamp } from 'firebase/firestore';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  category: string;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
}

export const productsService = {
  /**
   * Obtiene un producto por ID
   */
  async getProductById(productId: string): Promise<Product | null> {
    return firestoreService.getDocument<Product>('products', productId);
  },

  /**
   * Obtiene todos los productos
   */
  async getAllProducts(): Promise<Product[]> {
    return firestoreService.getDocuments<Product>('products', [
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Obtiene productos por categoría
   */
  async getProductsByCategory(category: string): Promise<Product[]> {
    return firestoreService.getDocuments<Product>('products', [
      firestoreService.queryHelpers.where('category', '==', category),
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  },

  /**
   * Crea un nuevo producto
   */
  async createProduct(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    return firestoreService.createDocument('products', productData);
  },

  /**
   * Actualiza un producto
   */
  async updateProduct(productId: string, updates: Partial<Omit<Product, 'id' | 'createdAt'>>): Promise<void> {
    return firestoreService.updateDocument('products', productId, updates);
  },

  /**
   * Elimina un producto
   */
  async deleteProduct(productId: string): Promise<void> {
    return firestoreService.deleteDocument('products', productId);
  },

  /**
   * Actualiza el stock de un producto
   */
  async updateProductStock(productId: string, newStock: number): Promise<void> {
    return firestoreService.updateDocument('products', productId, { stock: newStock });
  },

  /**
   * Escucha cambios en tiempo real de un producto
   */
  subscribeToProduct(productId: string, callback: (product: Product | null) => void): () => void {
    return firestoreService.subscribeToDocument<Product>('products', productId, callback);
  },

  /**
   * Escucha cambios en tiempo real de todos los productos
   */
  subscribeToAllProducts(callback: (products: Product[]) => void): () => void {
    return firestoreService.subscribeToCollection<Product>('products', callback, [
      firestoreService.queryHelpers.orderBy('createdAt', 'desc')
    ]);
  }
};

