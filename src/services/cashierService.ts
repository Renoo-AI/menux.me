import { db, functions } from '@/lib/firebase/client';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { Order, RestaurantTable } from '@/lib/types';

export const cashierService = {
  listenToActiveOrders: (restaurantId: string, callback: (orders: Order[]) => void) => {
    const q = query(
      collection(db, `restaurants/${restaurantId}/orders`),
      where('status', 'in', ['NEW', 'CREATED', 'ACCEPTED', 'PAID', 'AWAITING_PAYMENT']),
      orderBy('createdAt', 'desc')
    );
    return onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      callback(orders);
    });
  },

  listenToTables: (restaurantId: string, callback: (tables: RestaurantTable[]) => void) => {
    const q = query(
      collection(db, `restaurants/${restaurantId}/tables`)
    );
    return onSnapshot(q, (snapshot) => {
      const tables = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RestaurantTable));
      callback(tables);
    });
  },

  acceptOrder: async (orderId: string, restaurantId: string, tableId: string) => {
    const acceptOrderFn = httpsCallable(functions, 'acceptOrder');
    return acceptOrderFn({ orderId, restaurantId, tableId });
  },

  completeOrder: async (orderId: string, restaurantId: string, tableId: string) => {
    const completeOrderFn = httpsCallable(functions, 'completeOrder');
    return completeOrderFn({ orderId, restaurantId, tableId });
  },

  cancelOrder: async (orderId: string, reason: string, restaurantId: string, tableId: string) => {
    const cancelOrderFn = httpsCallable(functions, 'cancelOrder');
    return cancelOrderFn({ orderId, reason, restaurantId, tableId });
  }
};