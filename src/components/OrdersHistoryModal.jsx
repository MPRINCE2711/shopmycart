import React from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  PackageCheck, 
  Truck, 
  Calendar, 
  FileText, 
  ShoppingBag
} from 'lucide-react';

export default function OrdersHistoryModal() {
  const {
    isOrdersHistoryOpen,
    setIsOrdersHistoryOpen,
    orders,
    openOrderTracker,
    formatPrice,
    setInvoiceModalOrder
  } = useShop();

  if (!isOrdersHistoryOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => setIsOrdersHistoryOpen(false)} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-w-2xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                Order History & Purchases
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {orders.length} past orders placed with ShopMyCart
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsOrdersHistoryOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 max-h-[70vh] overflow-y-auto space-y-4">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div 
                key={order.orderId}
                className="p-4 bg-slate-50 dark:bg-slate-800/60 hover:bg-orange-50/40 dark:hover:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-orange-200 transition-all space-y-3"
              >
                {/* Order Top Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">#{order.orderId}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">Placed on {order.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      order.status === 'Delivered'
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300'
                    }`}>
                      {order.status}
                    </span>

                    {/* Tax Invoice Button */}
                    <button
                      onClick={() => {
                        setInvoiceModalOrder(order);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-orange-600 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-2.5 py-1 rounded-lg transition-colors shadow-2xs"
                      title="View Official Tax Invoice"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Invoice</span>
                    </button>

                    {/* Track Button */}
                    <button
                      onClick={() => {
                        setIsOrdersHistoryOpen(false);
                        openOrderTracker(order);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 bg-white dark:bg-slate-700 border border-orange-200 dark:border-orange-500/40 px-2.5 py-1 rounded-lg transition-colors shadow-2xs"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track</span>
                    </button>
                  </div>
                </div>

                {/* Items Thumbnails row */}
                <div className="flex items-center gap-2 overflow-x-auto py-1">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-white dark:bg-slate-700 p-1.5 rounded-xl border border-slate-200 dark:border-slate-600 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                      />
                      <div className="text-[11px] pr-2">
                        <p className="font-semibold text-slate-800 dark:text-slate-200 max-w-[130px] truncate">{item.name}</p>
                        <span className="text-slate-400">Qty: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Total Paid */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-500 dark:text-slate-400">
                    Payment via {order.paymentMethod}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-slate-500 dark:text-slate-400">Total:</span>
                    <span className="font-black text-slate-900 dark:text-white text-sm font-mono">{formatPrice(order.total)}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-3xl bg-orange-50 dark:bg-slate-800 text-orange-500 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">No orders placed yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                Once you complete a purchase, you can track packages and download invoices right here.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
