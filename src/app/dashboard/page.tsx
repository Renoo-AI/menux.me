"use client";

import { useEffect, useState } from "react";
import { useStaffSession } from "@/contexts/StaffSessionContext";
import { cashierService } from "@/services/cashierService";
import { Order, RestaurantTable } from "@/lib/types";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const { staffSession, loading } = useStaffSession();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (loading) return;
    if (!staffSession) {
      router.push("/login");
      return;
    }

    const unsubOrders = cashierService.listenToActiveOrders(
      staffSession.restaurantId,
      (newOrders) => {
        setOrders(newOrders);
        if (selectedOrder) {
          const updated = newOrders.find((o) => o.id === selectedOrder.id);
          if (updated) setSelectedOrder(updated);
          else setSelectedOrder(null);
        }
      }
    );

    const unsubTables = cashierService.listenToTables(
      staffSession.restaurantId,
      (newTables) => setTables(newTables)
    );

    return () => {
      unsubOrders();
      unsubTables();
    };
  }, [staffSession, loading, router, selectedOrder]);

  useEffect(() => {
      if (selectedOrder) {
          const updated = orders.find(o => o.id === selectedOrder.id);
          if (updated && updated.status !== selectedOrder.status) {
              setSelectedOrder(updated);
          } else if (!updated) {
              setSelectedOrder(null);
          }
      }
  }, [orders, selectedOrder]);


  const handleAccept = async (order: Order) => {
    if (!staffSession) return;
    try {
      await cashierService.acceptOrder(order.id, staffSession.restaurantId, order.tableId);
    } catch {
      alert("Error accepting order");
    }
  };

  const handleComplete = async (order: Order) => {
    if (!staffSession) return;
    try {
      await cashierService.completeOrder(order.id, staffSession.restaurantId, order.tableId);
      setSelectedOrder(null);
    } catch {
      alert("Error completing order");
    }
  };

  const handleCancel = async (order: Order) => {
    if (!staffSession) return;
    const reason = prompt("Reason for cancellation?");
    if (!reason) return;
    try {
      await cashierService.cancelOrder(order.id, reason, staffSession.restaurantId, order.tableId);
      setSelectedOrder(null);
    } catch {
      alert("Error cancelling order");
    }
  };

  const getTableStatusColor = (status: string) => {
    switch (status) {
      case "NEW_ORDER": return "bg-secondary-fixed text-on-secondary-fixed-variant border-secondary-fixed-dim";
      case "ACTIVE": return "bg-surface-container-high text-on-surface-variant ring-2 ring-primary";
      case "AWAITING_PAYMENT": return "bg-surface-container-highest text-primary";
      default: return "bg-surface-container-low border-dashed border-outline-variant opacity-70";
    }
  };

  const getOrderForTable = (tableId: string) => {
    return orders.find(o => o.tableId === tableId && ['CREATED', 'ACCEPTED', 'PAID', 'NEW'].includes(o.status));
  };

  if (loading) return <div className="p-10 text-center">Loading dashboard...</div>;
  if (!staffSession) return null;

  return (
    <div className="flex h-screen w-full bg-background text-on-surface overflow-hidden">
      <aside className="hidden md:flex flex-col w-64 h-screen py-6 gap-2 border-r border-outline-variant bg-surface-container-lowest">
        <div className="px-6 mb-10">
          <h1 className="font-display text-2xl font-bold text-primary">Menux Pro</h1>
          <p className="text-on-surface-variant text-xs uppercase tracking-widest">{staffSession.restaurantSlug}</p>
        </div>
        <nav className="flex-1 flex flex-col gap-1">
          <div className="bg-secondary-fixed text-on-secondary-fixed-variant font-bold rounded-full mx-4 p-4 flex items-center gap-4">
             <span>Dashboard</span>
          </div>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-surface shadow-sm">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl font-bold text-primary">Active Tables</span>
            <span className="px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold tracking-widest">
              {tables.filter(t => t.status !== 'EMPTY' && t.status !== 'OFFLINE').length} BUSY
            </span>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <section className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 content-start">
            {tables.map(table => {
              const activeOrder = getOrderForTable(table.id);
              const isSelected = selectedOrder?.tableId === table.id;

              return (
                <div
                  key={table.id}
                  onClick={() => activeOrder && setSelectedOrder(activeOrder)}
                  className={`rounded-[20px] p-6 cursor-pointer transition-transform active:scale-95 border ${getTableStatusColor(table.status)} ${isSelected ? 'ring-4 ring-secondary/50' : 'shadow-sm bg-white'}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className={`font-display text-xl ${table.status === 'EMPTY' ? 'text-on-surface-variant' : 'text-primary'}`}>{table.name}</h3>
                    </div>
                    {table.status !== 'EMPTY' && (
                       <span className="px-2 py-1 bg-surface-container-highest rounded-full text-xs font-bold tracking-widest">
                         {table.status.replace('_', ' ')}
                       </span>
                    )}
                  </div>
                  {activeOrder && (
                     <div className="border-t border-surface-container pt-4 mt-4">
                       <p className="text-primary font-bold text-lg">€{activeOrder.subtotal?.toFixed(2) || activeOrder.totalAmount?.toFixed(2) || 0}</p>
                     </div>
                  )}
                </div>
              );
            })}
          </section>

          {selectedOrder && (
            <aside className="w-96 bg-surface-container-lowest border-l border-outline-variant flex flex-col h-full shadow-xl">
               <div className="p-6 border-b border-surface-container flex justify-between items-center bg-surface">
                 <div>
                   <h2 className="font-display text-2xl text-primary">{selectedOrder.tableName}</h2>
                   <p className="text-xs text-on-surface-variant uppercase tracking-widest">Order #{selectedOrder.id.slice(-6)}</p>
                 </div>
                 <button onClick={() => setSelectedOrder(null)} className="text-on-surface-variant hover:text-primary">✕</button>
               </div>

               <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                 {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-surface-container border-dashed">
                      <div className="flex items-center gap-3">
                         <span className="font-bold text-primary w-6">{item.quantity}x</span>
                         <span className="text-primary">{item.name}</span>
                      </div>
                      <span className="text-primary">€{item.price.toFixed(2)}</span>
                    </div>
                 ))}
               </div>

               <div className="p-6 bg-surface border-t border-surface-container">
                  <div className="flex justify-between mb-6 font-bold text-lg text-primary">
                     <span>Total</span>
                     <span>€{selectedOrder.subtotal?.toFixed(2) || selectedOrder.totalAmount?.toFixed(2) || 0}</span>
                  </div>

                  <div className="flex flex-col gap-3">
                    {(selectedOrder.status === 'CREATED' || selectedOrder.status === 'NEW' as string) && (
                      <Button onClick={() => handleAccept(selectedOrder)} className="w-full">
                         Accept Order
                      </Button>
                    )}
                    {selectedOrder.status === 'ACCEPTED' && (
                      <Button onClick={() => handleComplete(selectedOrder)} className="w-full bg-[#E3F2E1] text-[#2E5D2A] hover:bg-[#D1E8CE]">
                         Mark Completed
                      </Button>
                    )}
                    {selectedOrder.status !== 'CLOSED' && selectedOrder.status !== 'CANCELLED' && (
                      <Button onClick={() => handleCancel(selectedOrder)} variant="ghost" className="w-full text-error hover:bg-error-container">
                         Cancel Order
                      </Button>
                    )}
                  </div>
               </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}