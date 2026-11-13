import React from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  FileText 
} from 'lucide-react';

export default function OrderTrackerModal() {
  const {
    isOrderTrackerOpen,
    setIsOrderTrackerOpen,
    activeTrackingOrder,
    formatPrice,
    setInvoiceModalOrder
  } = useShop();

  if (!isOrderTrackerOpen || !activeTrackingOrder) return null;

  const order = activeTrackingOrder;

  const TRACKING_STEPS = [
    { title: 'Order Placed', desc: 'Received & authorized', icon: CheckCircle2, done: true },
    { title: 'Processing', desc: 'Picked & packaged in warehouse', icon: Package, done: true },
    { title: 'Shipped & In Transit', desc: `${order.carrier} tracking active`, icon: Truck, done: order.step >= 3 },
    { title: 'Delivered', desc: `Est. by ${order.estimatedDelivery}`, icon: CheckCircle2, done: order.step >= 4 },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => setIsOrderTrackerOpen(false)} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-w-2xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                  Track Order #{order.orderId}
                </h2>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Carrier: <strong className="text-slate-700 dark:text-slate-300">{order.carrier}</strong> • Tracking #{order.trackingNumber}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOrderTrackerOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 max-h-[75vh] overflow-y-auto space-y-6">
          
          {/* Timeline Visualizer */}
          <div className="p-4 bg-orange-50/50 dark:bg-slate-800/50 rounded-2xl border border-orange-100/80 dark:border-slate-700">
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-4">
              Real-Time Shipment Progress
            </h3>

            <div className="relative space-y-6 pl-6 border-l-2 border-orange-200 dark:border-slate-700 ml-3">
              {TRACKING_STEPS.map((step, idx) => {
                const IconComponent = step.icon;
                return (
                  <div key={idx} className="relative">
                    {/* Step Icon Indicator */}
                    <div className={`absolute -left-[35px] top-0 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                      step.done 
                        ? 'bg-orange-500 border-white dark:border-slate-800 text-white shadow-sm' 
                        : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400'
                    }`}>
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>

                    <div>
                      <h4 className={`text-xs font-bold ${step.done ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Destination Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-1">
              <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-600" />
                Shipping Destination:
              </span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {order.shippingAddress?.fullName}<br />
                {order.shippingAddress?.street}<br />
                {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-1">
              <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-orange-600" />
                Delivery Information:
              </span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Estimated Delivery: <strong className="text-slate-900 dark:text-white">{order.estimatedDelivery}</strong><br />
                Method: {order.carrier}<br />
                Payment: {order.paymentMethod}
              </p>
            </div>
          </div>

          {/* Items In This Order */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Items in this shipment ({order.items?.length || 0})
            </h4>

            <div className="space-y-2.5">
              {order.items?.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover bg-slate-100 dark:bg-slate-900 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.name}</p>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Qty: {item.quantity}</span>
                      {item.colorName && <span>• Color: {item.colorName}</span>}
                      {item.size && <span>• Size: {item.size}</span>}
                    </div>
                  </div>
                  <span className="text-xs font-bold text-orange-600 font-mono">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between text-xs font-bold text-slate-900 dark:text-white">
              <span>Total Paid</span>
              <span className="text-orange-600 font-mono">{formatPrice(order.total)}</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <button
            onClick={() => {
              setInvoiceModalOrder(order);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-orange-600 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View Tax Invoice</span>
          </button>

          <button
            onClick={() => setIsOrderTrackerOpen(false)}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-sm transition-colors"
          >
            Close Tracker
          </button>
        </div>

      </div>
    </div>
  );
}
