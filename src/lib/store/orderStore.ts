import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, CartItem, Address } from '@/lib/types';

interface OrderState {
  orders: Order[];
  createOrder: (data: {
    items: CartItem[];
    shippingAddress: Address;
    email: string;
    paymentMethod: string;
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
  }) => string;
  getOrderById: (id: string) => Order | undefined;
  cancelOrder: (id: string) => void;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      createOrder: (data) => {
        const id = 'LF-' + Date.now().toString().slice(-8);
        const order: Order = {
          id,
          items: data.items,
          subtotal: data.subtotal,
          shipping: data.shipping,
          tax: data.tax,
          total: data.total,
          status: 'pending',
          createdAt: new Date().toISOString(),
          shippingAddress: data.shippingAddress,
        };
        set({ orders: [order, ...get().orders] });
        return id;
      },
      getOrderById: (id) => get().orders.find((o) => o.id === id),
      cancelOrder: (id) =>
        set({
          orders: get().orders.map((o) =>
            o.id === id ? { ...o, status: 'pending' as const } : o
          ),
        }),
      clearOrders: () => set({ orders: [] }),
    }),
    { name: 'lf_orders' }
  )
);
