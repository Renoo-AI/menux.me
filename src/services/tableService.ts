import { db } from '../lib/firebase/client';
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { RestaurantTable as Table } from '../lib/types';

export const tableService = {
  getTable: async (restaurantId: string, tableId: string): Promise<Table | null> => {
    const docRef = doc(db, `restaurants/${restaurantId}/tables`, tableId);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as Table;
  },

  getTables: async (restaurantId: string): Promise<Table[]> => {
    const q = collection(db, `restaurants/${restaurantId}/tables`);
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Table));
  },

  createTable: async (restaurantId: string, tableData: Partial<Table>): Promise<void> => {
    const docRef = doc(collection(db, `restaurants/${restaurantId}/tables`));
    await setDoc(docRef, { ...tableData, status: 'AVAILABLE' });
  },

  updateTable: async (restaurantId: string, tableId: string, updates: Partial<Table>): Promise<void> => {
    const docRef = doc(db, `restaurants/${restaurantId}/tables`, tableId);
    await updateDoc(docRef, updates);
  },

  deleteTable: async (restaurantId: string, tableId: string): Promise<void> => {
    const docRef = doc(db, `restaurants/${restaurantId}/tables`, tableId);
    await deleteDoc(docRef);
  }
};