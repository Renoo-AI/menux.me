import { db } from '../lib/firebase/client';
import { collection, query, orderBy, getDocs, limit } from 'firebase/firestore';
import { ActivityLog } from '../lib/types';

export const logService = {
  getLogs: async (restaurantId: string): Promise<ActivityLog[]> => {
    const q = query(
      collection(db, `restaurants/${restaurantId}/logs`),
      orderBy('timestamp', 'desc'),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ActivityLog));
  }
};