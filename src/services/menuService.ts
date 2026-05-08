import { db } from '../lib/firebase/client';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Category, MenuItem } from '../lib/types';

export const menuService = {
  getCategories: async (restaurantId: string): Promise<Category[]> => {
    const q = query(
      collection(db, `restaurants/${restaurantId}/categories`),
      orderBy('order', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
  },

  getMenuItems: async (restaurantId: string): Promise<MenuItem[]> => {
    const q = collection(db, `restaurants/${restaurantId}/menuItems`);
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MenuItem));
  }
};