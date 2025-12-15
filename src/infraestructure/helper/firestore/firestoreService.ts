/* eslint-disable no-useless-catch */
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  QueryConstraint,
  type DocumentData,
  QueryDocumentSnapshot,
  onSnapshot,
  addDoc,
  writeBatch,
  Timestamp
} from 'firebase/firestore';
import { db } from '../../firebase/config';

export interface BaseEntity {
  id: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  [key: string]: any;
}

/**
 * Servicio de Firestore con Firebase
 * Proporciona métodos genéricos y específicos para manejar datos en Firestore
 */
export const firestoreService = {
  /**
   * Obtiene un documento por ID de una colección
   */
  async getDocument<T extends BaseEntity = BaseEntity>(collectionName: string, documentId: string): Promise<T | null> {
    try {
      const docRef = doc(db, collectionName, documentId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as T;
      }
      return null;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtiene todos los documentos de una colección
   */
  async getDocuments<T extends BaseEntity = BaseEntity>(
    collectionName: string,
    constraints: QueryConstraint[] = []
  ): Promise<T[]> {
    try {
      const collectionRef = collection(db, collectionName);
      const q = query(collectionRef, ...constraints);
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })) as T[];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Crea un nuevo documento en una colección
   */
  async createDocument<T extends BaseEntity = BaseEntity>(
    collectionName: string,
    data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>,
    documentId?: string
  ): Promise<string> {
    try {
      if (documentId) {
        const docRef = doc(db, collectionName, documentId);
        await setDoc(docRef, {
          ...data,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
        return documentId;
      } else {
        const collectionRef = collection(db, collectionName);
        const docRef = await addDoc(collectionRef, {
          ...data,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
        return docRef.id;
      }
    } catch (error) {
      throw error;
    }
  },

  /**
   * Actualiza un documento existente
   */
  async updateDocument<T extends BaseEntity = BaseEntity>(
    collectionName: string,
    documentId: string,
    data: Partial<T>
  ): Promise<void> {
    try {
      const docRef = doc(db, collectionName, documentId);
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Elimina un documento
   */
  async deleteDocument(collectionName: string, documentId: string): Promise<void> {
    try {
      const docRef = doc(db, collectionName, documentId);
      await deleteDoc(docRef);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Escucha cambios en tiempo real de un documento
   */
  subscribeToDocument<T = DocumentData>(
    collectionName: string,
    documentId: string,
    callback: (data: T | null) => void
  ): () => void {
    const docRef = doc(db, collectionName, documentId);

    return onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          callback({ id: docSnap.id, ...docSnap.data() } as T);
        } else {
          callback(null);
        }
      },
      (error) => {
        console.error('Error en suscripción a documento:', error);
        callback(null);
      }
    );
  },

  /**
   * Escucha cambios en tiempo real de una colección
   */
  subscribeToCollection<T = DocumentData>(
    collectionName: string,
    callback: (data: T[]) => void,
    constraints: QueryConstraint[] = []
  ): () => void {
    const collectionRef = collection(db, collectionName);
    const q = query(collectionRef, ...constraints);

    return onSnapshot(
      q,
      (querySnapshot) => {
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        })) as T[];
        callback(data);
      },
      (error) => {
        console.error('Error en suscripción a colección:', error);
        callback([]);
      }
    );
  },

  /**
   * Realiza múltiples operaciones en batch
   */
  async batchWrite(operations: Array<{
    type: 'create' | 'update' | 'delete';
    collection: string;
    id: string;
    data?: DocumentData;
  }>): Promise<void> {
    try {
      const batch = writeBatch(db);

      operations.forEach((op) => {
        const docRef = doc(db, op.collection, op.id);

        switch (op.type) {
          case 'create':
            if (op.data) {
              batch.set(docRef, {
                ...op.data,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now()
              });
            }
            break;
          case 'update':
            if (op.data) {
              batch.update(docRef, {
                ...op.data,
                updatedAt: Timestamp.now()
              });
            }
            break;
          case 'delete':
            batch.delete(docRef);
            break;
        }
      });

      await batch.commit();
    } catch (error) {
      throw error;
    }
  },

  /**
   * Helper para crear queries comunes
   */
  queryHelpers: {
    where: (field: string, operator: '<' | '<=' | '==' | '!=' | '>=' | '>', value: any) =>
      where(field, operator, value),
    orderBy: (field: string, direction: 'asc' | 'desc' = 'asc') => orderBy(field, direction),
    limit: (count: number) => limit(count),
    startAfter: (snapshot: QueryDocumentSnapshot) => startAfter(snapshot)
  }
};

