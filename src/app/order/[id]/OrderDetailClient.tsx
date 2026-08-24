'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Package, MapPin, CheckCircle2, Clock, Truck, XCircle } from 'lucide-react';
import { useOrderStore } from '@/lib/store/orderStore';
import { formatPrice } from '@/lib/utils/cn';
import type { Order } from '@/lib/types';

const STATUS_CONFIG: Record<string, { label: string; color: string; Icon: typeof Clock }> = {
  pending: { label: 'Pending', color: 'text-yellow-600', Icon: Clock },
  processing: { label: 'Processing', color: 'text-blue-600', Icon: Package },
  shipped: { label: 'Shipped', color: 'text-purple-600', Icon: Truck },
  delivered: { label: 'Delivered', color: 'text-green-600', Icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'text-red-600', Icon: XCircle },
};

export default function OrderDetailClient({ orderId }: { orderId: string }) {
  const { getOrderById } = useOrderStore();
  const [order, setOrder] = useState<Order | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getOrderById(orderId);
    setOrder(found);
    setLoading(false);
  }, [orderId, getOrderById]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream pt-20 flex items-center justify-center">
        <div className="text-warm-gray">Loading...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-cream pt-20 flex items-center justify-center">
        <div className="text-center">
          <Package size={48} className="mx-auto text-warm-gray/30 mb-4" />
          <p className="text-warm-gray mb-4">Order not found.</p>
          <Link href="/account" className="btn-brass px-6 py-2 rounded-lg text-sm">Back to Account</Link>
        </div>
      </div>
    );
  }

  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/account" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-brass-gold mb-6">
          <ArrowLeft size={16} /> Back to Account
        </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-dark-brown text-cream p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl font-bold">Order #{order.id}</h1>
                <p className="text-cream/60 text-sm mt-1">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <div className={`flex items-center gap-2 ${status.color} bg-white/10 px-4 py-2 rounded-lg`}>
                <status.Icon size={18} />
                <span className="text-sm font-medium">{status.label}</span>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="p-6 border-b border-warm-gray/10">
            <h2 className="font-serif text-lg font-bold mb-4">Order Status</h2>
            <div className="flex items-center justify-between">
              {[
                { key: 'pending', label: 'Order Placed', Icon: Clock },
                { key: 'processing', label: 'Processing', Icon: Package },
                { key: 'shipped', label: 'Shipped', Icon: Truck },
                { key: 'delivered', label: 'Delivered', Icon: CheckCircle2 },
              ].map((step, i) => {
                const statusOrder = ['pending', 'processing', 'shipped', 'delivered'];
                const currentIdx = statusOrder.indexOf(order.status);
                const stepIdx = statusOrder.indexOf(step.key);
                const isActive = stepIdx <= currentIdx && order.status as string !== 'cancelled';
                return (
                  <div key={step.key} className="flex items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isActive ? 'bg-brass-gold text-dark-brown' : 'bg-cream text-warm-gray/40'}`}>
                      <step.Icon size={18} />
                    </div>
                    <span className={`ml-2 text-xs ${isActive ? 'text-forge-black font-medium' : 'text-warm-gray/40'}`}>{step.label}</span>
                    {i < 3 && <div className={`flex-1 h-0.5 mx-2 ${isActive && stepIdx < currentIdx ? 'bg-brass-gold' : 'bg-warm-gray/20'}`} />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Items */}
          <div className="p-6 border-b border-warm-gray/10">
            <h2 className="font-serif text-lg font-bold mb-4">Items ({order.items.length})</h2>
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <div key={`${item.productId}-${i}`} className="flex gap-3 items-center">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img loading="lazy" src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <Link href={`/product/${item.slug}`} className="text-sm font-medium text-forge-black hover:text-saddle-brown">{item.name}</Link>
                    {item.variant && <p className="text-xs text-warm-gray">{item.variant}</p>}
                    <p className="text-xs text-warm-gray">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <p className="font-medium text-saddle-brown">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="p-6 border-b border-warm-gray/10">
            <h2 className="font-serif text-lg font-bold mb-3 flex items-center gap-2"><MapPin size={18} /> Shipping Address</h2>
            <div className="text-sm text-warm-gray">
              <p className="font-medium text-forge-black">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
              <p>{order.shippingAddress.address1}</p>
              {order.shippingAddress.address2 && <p>{order.shippingAddress.address2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Summary */}
          <div className="p-6">
            <h2 className="font-serif text-lg font-bold mb-3">Payment Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-warm-gray">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-warm-gray">Shipping</span><span>{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span></div>
              <div className="flex justify-between"><span className="text-warm-gray">Tax</span><span>{formatPrice(order.tax)}</span></div>
              <div className="border-t pt-2 flex justify-between items-baseline">
                <span className="font-serif text-lg font-bold text-forge-black">Total</span>
                <span className="font-serif text-xl font-bold text-saddle-brown">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex gap-3">
          <Link href="/shop" className="btn-brass px-6 py-3 rounded-lg text-sm flex-1 text-center">Continue Shopping</Link>
          {order.status === 'pending' && (
            <button className="btn-outline px-6 py-3 rounded-lg text-sm">Cancel Order</button>
          )}
        </div>
      </div>
    </div>
  );
}
