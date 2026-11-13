import React from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Printer, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  Building2, 
  ShoppingBag 
} from 'lucide-react';

export default function InvoiceModal() {
  const {
    invoiceModalOrder,
    setInvoiceModalOrder,
    formatPrice,
    addToast
  } = useShop();

  if (!invoiceModalOrder) return null;

  const order = invoiceModalOrder;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const textContent = `
=====================================================
          SHOPMYCART - OFFICIAL TAX INVOICE
=====================================================
Invoice No: INV-${order.orderId}
Date: ${order.date}
Payment Status: PAID (${order.paymentMethod})
Tracking No: ${order.trackingNumber} (${order.carrier})

BILL TO:
${order.shippingAddress?.fullName || 'Valued Customer'}
${order.shippingAddress?.street || ''}
${order.shippingAddress?.city || ''}, ${order.shippingAddress?.state || ''} ${order.shippingAddress?.zip || ''}
Phone: ${order.shippingAddress?.phone || 'N/A'}
Email: ${order.shippingAddress?.email || 'N/A'}

ITEMS:
${(order.items || []).map((it, idx) => `${idx + 1}. ${it.name} x${it.quantity} - $${(it.price * it.quantity).toFixed(2)}`).join('\n')}

SUMMARY:
Subtotal:          $${(order.subtotal || 0).toFixed(2)}
Discount:         -$${(order.discount || 0).toFixed(2)}
Shipping:          $${(order.shipping || 0).toFixed(2)}
Estimated Tax:     $${(order.tax || 0).toFixed(2)}
-----------------------------------------------------
TOTAL AMOUNT PAID: $${(order.total || 0).toFixed(2)}
=====================================================
Thank you for shopping with ShopMyCart!
support@shopmycart.com | https://shopmycart.com
`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice-${order.orderId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    addToast('Invoice Downloaded', `Saved Invoice-${order.orderId}.txt`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => setInvoiceModalOrder(null)} 
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header Actions (Not printed) */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60 print:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Commercial Tax Invoice
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Official proof of purchase & warranty documentation
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
              title="Print Invoice or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-xs"
              title="Download text receipt"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={() => setInvoiceModalOrder(null)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Container */}
        <div id="invoice-printable" className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 text-slate-900 dark:text-white">
          
          {/* Header Row: Company Info & Invoice ID */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-sm">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  Shop<span className="text-orange-600">MyCart</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                ShopMyCart Commerce Technologies Inc.<br />
                100 Innovation Blvd, Suite 400<br />
                San Francisco, CA 94105, USA<br />
                GST / VAT ID: <strong className="font-mono text-slate-700 dark:text-slate-300">US-88492019-TAX</strong>
              </p>
            </div>

            <div className="sm:text-right">
              <span className="inline-block px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded-lg text-xs font-bold uppercase tracking-wider mb-1.5">
                Paid in Full
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">
                #{order.orderId}
              </h2>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 space-y-0.5">
                <p>Invoice Date: <strong className="text-slate-800 dark:text-slate-200">{order.date}</strong></p>
                <p>Tracking: <strong className="font-mono text-slate-800 dark:text-slate-200">{order.trackingNumber}</strong></p>
                <p>Carrier: {order.carrier}</p>
              </div>
            </div>
          </div>

          {/* Customer & Shipping Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">
                Billed & Shipped To:
              </span>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {order.shippingAddress?.fullName || 'Alex Rivera'}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {order.shippingAddress?.street || '742 Evergreen Terrace'}<br />
                {order.shippingAddress?.city || 'Springfield'}, {order.shippingAddress?.state || 'OR'} {order.shippingAddress?.zip || '97477'}
              </p>
              <p className="text-slate-500 pt-1">
                Contact: {order.shippingAddress?.phone || '+1 (555) 019-2834'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">
                Payment Verification:
              </span>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {order.paymentMethod || 'Credit Card (•••• 4242)'}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Payment Status: <strong className="text-emerald-600 dark:text-emerald-400">Authorized & Captured</strong><br />
                Currency: USD ($)<br />
                Estimated Delivery: {order.estimatedDelivery}
              </p>
              <div className="flex items-center gap-1.5 text-slate-500 pt-1 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>PCI-DSS Level 1 Secure Processing</span>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="py-2.5 px-3">Item Description</th>
                  <th className="py-2.5 px-3 text-center">Qty</th>
                  <th className="py-2.5 px-3 text-right">Unit Price</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(order.items || []).map((it, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={it.image}
                          alt={it.name}
                          className="w-10 h-10 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white leading-snug">{it.name}</p>
                          <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                            {it.colorName && <span>Color: {it.colorName}</span>}
                            {it.size && <span>• Size: {it.size}</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-slate-700 dark:text-slate-300">
                      {it.quantity}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700 dark:text-slate-300">
                      {formatPrice(it.price)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {formatPrice(it.price * it.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Breakdown */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t-2 border-slate-200 dark:border-slate-800 text-xs">
            <div className="space-y-2 max-w-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200 block">Terms & Returns:</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Eligible for free return or exchange within 30 days of receipt in original packaging. 2-Year Limited Manufacturer Warranty covered.
              </p>
            </div>

            <div className="w-full sm:w-64 space-y-2">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{formatPrice(order.subtotal || 0)}</span>
              </div>

              {order.discount > 0 && (
                <div className="flex justify-between text-orange-600 font-semibold">
                  <span>Discount Applied:</span>
                  <span className="font-mono">-{formatPrice(order.discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping & Handling:</span>
                <span className="font-mono">{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span>
              </div>

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Estimated Sales Tax (8%):</span>
                <span className="font-mono">{formatPrice(order.tax || 0)}</span>
              </div>

              <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 text-base font-black text-slate-900 dark:text-white">
                <span>Total Amount:</span>
                <span className="text-orange-600 font-mono">{formatPrice(order.total || 0)}</span>
              </div>
            </div>
          </div>

          {/* Verification Watermark Stamp */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>Electronically generated invoice • No physical signature required</span>
            <span className="font-mono">Verified by ShopMyCart Cryptographic Key</span>
          </div>

        </div>

      </div>
    </div>
  );
}
