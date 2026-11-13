import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Check, 
  CreditCard, 
  ShieldCheck, 
  Truck, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Printer, 
  Sparkles,
  Lock,
  Wallet,
  DollarSign,
  FileText
} from 'lucide-react';

const SHIPPING_METHODS = [
  { id: 'standard', name: 'Standard Delivery', time: '3-5 Business Days', price: 0, tag: 'Included' },
  { id: 'express', name: 'Express Priority 2-Day Air', time: '2 Business Days', price: 9.99, tag: 'Fast' },
  { id: 'same_day', name: 'Ultra Priority Same-Day', time: 'Guaranteed by 8 PM', price: 19.99, tag: 'Urgent' },
];

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    discountAmount,
    baseShippingCost,
    estimatedTax,
    cartTotal,
    formatPrice,
    placeOrder,
    openOrderTracker,
    setInvoiceModalOrder,
    user
  } = useShop();

  const [step, setStep] = useState(1); // 1: Address, 2: Shipping, 3: Payment, 4: Confirmed
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  // Form States
  const [formData, setFormData] = useState({
    fullName: user?.name || 'Alex Rivera',
    email: user?.email || 'alex.rivera@example.com',
    phone: user?.phone || '+1 (555) 019-2834',
    street: user?.address?.street || '742 Evergreen Terrace',
    city: user?.address?.city || 'Springfield',
    state: user?.address?.state || 'OR',
    zip: user?.address?.zip || '97477',
  });

  const [shippingMethod, setShippingMethod] = useState(SHIPPING_METHODS[0]);
  const [paymentType, setPaymentType] = useState('card'); // 'card' | 'wallet' | 'cod'

  // Card details
  const [cardData, setCardData] = useState({
    number: '•••• •••• •••• 4242',
    name: 'Alex Rivera',
    expiry: '12/28',
    cvv: '884'
  });

  if (!isCheckoutOpen) return null;

  const handleAutofillDemo = () => {
    setFormData({
      fullName: 'Jordan Taylor',
      email: 'jordan.taylor@example.com',
      phone: '+1 (555) 439-8812',
      street: '1204 Sunset Boulevard, Suite 500',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90028',
    });
    setCardData({
      number: '4242 •••• •••• 9812',
      name: 'Jordan Taylor',
      expiry: '08/29',
      cvv: '371'
    });
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.street || !formData.city || !formData.zip) {
        alert('Please fill in all shipping address fields.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      // Simulate secure order submission
      setIsProcessing(true);
      setTimeout(() => {
        const order = placeOrder({
          shippingAddress: formData,
          shippingMethod,
          paymentMethod: paymentType === 'card' 
            ? `Credit Card (${cardData.number})` 
            : paymentType === 'wallet' 
            ? 'Apple Pay / Digital Wallet' 
            : 'Cash on Delivery (COD)'
        });
        setCompletedOrder(order);
        setIsProcessing(false);
        setStep(4);
      }, 1500);
    }
  };

  const adjustedShippingPrice = shippingMethod.price;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + adjustedShippingPrice + estimatedTax);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => {
          if (step !== 4 && !isProcessing) setIsCheckoutOpen(false);
        }} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-3xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                {step === 4 ? 'Order Confirmed!' : 'Secure Express Checkout'}
              </h2>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 256-bit Bank Grade Encryption
              </span>
            </div>
          </div>

          {step !== 4 && (
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Stepper Wizard Progress */}
        {step < 4 && (
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-100">
            <div className="flex items-center justify-between max-w-md mx-auto text-xs">
              <div className={`flex items-center gap-1.5 font-bold ${step >= 1 ? 'text-orange-600' : 'text-slate-400'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  step > 1 ? 'bg-emerald-500 text-white' : step === 1 ? 'bg-orange-500 text-white' : 'bg-slate-200'
                }`}>
                  {step > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
                </span>
                <span>Shipping</span>
              </div>

              <div className={`h-0.5 w-12 ${step >= 2 ? 'bg-orange-500' : 'bg-slate-200'}`} />

              <div className={`flex items-center gap-1.5 font-bold ${step >= 2 ? 'text-orange-600' : 'text-slate-400'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  step > 2 ? 'bg-emerald-500 text-white' : step === 2 ? 'bg-orange-500 text-white' : 'bg-slate-200'
                }`}>
                  {step > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
                </span>
                <span>Delivery</span>
              </div>

              <div className={`h-0.5 w-12 ${step >= 3 ? 'bg-orange-500' : 'bg-slate-200'}`} />

              <div className={`flex items-center gap-1.5 font-bold ${step >= 3 ? 'text-orange-600' : 'text-slate-400'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  step === 3 ? 'bg-orange-500 text-white' : 'bg-slate-200'
                }`}>
                  3
                </span>
                <span>Payment</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-4 sm:p-6 max-h-[70vh] overflow-y-auto">
          
          {/* STEP 1: Shipping Address */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Shipping & Contact Information</h3>
                <button
                  type="button"
                  onClick={handleAutofillDemo}
                  className="text-xs font-semibold text-orange-600 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Auto-fill Demo Info</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Street Address</label>
                  <input
                    type="text"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="123 Main St, Apt 4B"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="New York"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">State</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                      placeholder="NY"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Zip Code</label>
                    <input
                      type="text"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-orange-500"
                      placeholder="10001"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Delivery Method */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Select Shipping Speed</h3>
              <div className="space-y-3">
                {SHIPPING_METHODS.map((method) => {
                  const isSelected = shippingMethod.id === method.id;
                  return (
                    <div
                      key={method.id}
                      onClick={() => setShippingMethod(method)}
                      className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        isSelected 
                          ? 'border-orange-500 bg-orange-50/50 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? 'border-orange-500 bg-orange-500' : 'border-slate-300'
                        }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">{method.name}</span>
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                              {method.tag}
                            </span>
                          </div>
                          <span className="text-xs text-slate-500">{method.time}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-slate-900">
                          {method.price === 0 ? 'FREE' : formatPrice(method.price)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Payment Method */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Choose Payment Method</h3>
              
              {/* Payment Type Selector */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentType('card')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-1 ${
                    paymentType === 'card'
                      ? 'border-orange-500 bg-orange-50/50 text-orange-600 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs">Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('wallet')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-1 ${
                    paymentType === 'wallet'
                      ? 'border-orange-500 bg-orange-50/50 text-orange-600 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Wallet className="w-5 h-5" />
                  <span className="text-xs">Digital Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('cod')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-1 ${
                    paymentType === 'cod'
                      ? 'border-orange-500 bg-orange-50/50 text-orange-600 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <DollarSign className="w-5 h-5" />
                  <span className="text-xs">Pay on Delivery</span>
                </button>
              </div>

              {/* Card Form */}
              {paymentType === 'card' && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardData.number}
                      onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                      placeholder="4242 4242 4242 4242"
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-mono text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={cardData.expiry}
                        onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        placeholder="MM/YY"
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Security Code (CVV)</label>
                      <input
                        type="text"
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        placeholder="123"
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-mono text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      value={cardData.name}
                      onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>
              )}

              {paymentType === 'wallet' && (
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-2">
                  <p className="text-xs text-slate-600">
                    You can pay instantly with Apple Pay, Google Pay, or PayPal at checkout confirmation.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl text-xs font-bold">
                    <span>⚡ Instant 1-Tap Authorization Ready</span>
                  </div>
                </div>
              )}

              {paymentType === 'cod' && (
                <div className="p-4 bg-orange-50/70 rounded-2xl border border-orange-200 text-xs text-orange-800 space-y-1">
                  <span className="font-bold">Cash on Delivery Verified</span>
                  <p>Pay with cash or digital QR code directly to the courier when your package arrives at your doorstep.</p>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Order Confirmed Screen */}
          {step === 4 && completedOrder && (
            <div className="text-center py-6 space-y-5 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  Payment Authorized
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  Thank You for Your Order!
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  We've received your order and our logistics center is already packing your items.
                </p>
              </div>

              {/* Order Details Card */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-slate-400">Order ID:</span>
                    <p className="font-mono font-bold text-slate-900 text-sm">#{completedOrder.orderId}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400">Est. Delivery:</span>
                    <p className="font-bold text-slate-900">{completedOrder.estimatedDelivery}</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="font-bold text-slate-800">Delivering to:</span>
                  <p className="text-slate-600">
                    {completedOrder.shippingAddress.fullName} • {completedOrder.shippingAddress.street}, {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state} {completedOrder.shippingAddress.zip}
                  </p>
                </div>

                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-bold text-slate-900">
                  <span>Total Amount Paid</span>
                  <span className="text-orange-600">{formatPrice(completedOrder.total)}</span>
                </div>
              </div>

              {/* Post-order Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    openOrderTracker(completedOrder);
                  }}
                  className="flex-1 py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <Truck className="w-4 h-4" />
                  <span>Track My Package</span>
                </button>

                <button
                  onClick={() => {
                    setInvoiceModalOrder(completedOrder);
                  }}
                  className="py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <FileText className="w-4 h-4 text-orange-400" />
                  <span>View Tax Invoice</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="py-3 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        {step < 4 && (
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                disabled={isProcessing}
                className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <span className="text-[11px] text-slate-400 block">Total Due:</span>
                <span className="text-sm font-bold text-orange-600 font-mono">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={isProcessing}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-orange-500/25 transition-all"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <span>{step === 3 ? `Pay ${formatPrice(finalTotal)}` : 'Continue'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
