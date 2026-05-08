import { db } from '../lib/firebase/client';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { Restaurant } from '../lib/types';

export const restaurantService = {
  getRestaurantBySlug: async (slug: string): Promise<Restaurant | null> => {
    const q = query(collection(db, 'restaurants'), where('slug', '==', slug));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const data = snapshot.docs[0];
    return { id: data.id, ...data.data() } as Restaurant;
  },

  getRestaurantById: async (id: string): Promise<Restaurant | null> => {
    const docRef = doc(db, 'restaurants', id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as Restaurant;
  }
};