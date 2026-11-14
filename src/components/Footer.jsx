import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  ShoppingBag, 
  Send, 
  ShieldCheck, 
  Check, 
  LoaderCircle
} from 'lucide-react';

export default function Footer() {
  const { setSelectedCategory, addToast } = useShop();
  const [emailInput, setEmailInput] = useState('');
  const [consent, setConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (isSubmitting || !emailInput.trim()) return;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput.trim(), consent })
      });
      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json') ? await response.json() : null;

      if (!response.ok || !result) {
        throw new Error(result?.error || 'Email service is unavailable. Deploy the site with the configured Resend API.');
      }

      setSubscribed(true);
      addToast(
        'Email accepted',
        'Check your inbox and Spam/Promotions for WELCOME20. If it is missing, verify the sender domain and check Resend delivery logs.',
        'success'
      );
      setEmailInput('');
      setConsent(false);
    } catch (error) {
      addToast('Email not sent', error.message || 'Could not reach the email service. Please try again.', 'warning');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-16">
      
      {/* Newsletter Strip */}
      <div className="border-b border-slate-800/80 bg-gradient-to-r from-slate-900 via-orange-950/40 to-slate-900 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Get 20% Off Your Next Order
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Join with your email and we’ll send you a 20% welcome offer code.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:w-auto max-w-md space-y-3">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email address..."
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  setSubscribed(false);
                }}
                required
                disabled={isSubmitting}
                className="min-w-0 flex-1 px-4 py-3 bg-slate-900/90 border border-slate-700 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSubmitting || !consent}
                className="px-5 py-3 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-orange-500/25 flex items-center gap-1.5 transition-all flex-shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="w-4 h-4 animate-spin" />
                    <span>Sending</span>
                  </>
                ) : subscribed ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Sent</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
            <label className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                disabled={isSubmitting}
                className="mt-0.5 accent-orange-500"
              />
              <span>
                Email me the 20% welcome offer code.
              </span>
            </label>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-md shadow-orange-500/25">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">
                Shop<span className="text-orange-500">MyCart</span>
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              ShopMyCart is the premier destination for 100% authentic sneakers and grails from Nike, Adidas, Air Jordan, New Balance, Puma, and Asics. Every pair is authenticated, packed with care, and shipped via express logistics.
            </p>

            <div className="flex items-center gap-2 text-xs text-orange-400">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Verified Authentic Sneakers Guarantee</span>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Sneaker Silhouettes
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'running', name: 'Running & Marathon' },
                { id: 'streetwear', name: 'Streetwear & Lifestyle' },
                { id: 'basketball', name: 'Basketball & Court' },
                { id: 'retro', name: 'Retro & Classics' },
                { id: 'training', name: 'Training & Gym' }
              ].map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      const el = document.getElementById('products-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-orange-400 transition-colors capitalize text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#products-section" className="hover:text-orange-400 transition-colors">Track Your Order</a></li>
              <li><a href="#products-section" className="hover:text-orange-400 transition-colors">Shipping & Delivery Rates</a></li>
              <li><a href="#products-section" className="hover:text-orange-400 transition-colors">30-Day Easy Returns</a></li>
              <li><a href="#products-section" className="hover:text-orange-400 transition-colors">Warranty & Authenticity</a></li>
              <li><a href="#products-section" className="hover:text-orange-400 transition-colors">Help Center & FAQ</a></li>
            </ul>
          </div>

          {/* Payment & Trust */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Payment Methods
            </h4>
            <p className="text-xs text-slate-400">
              We support all major payment networks with instant fraud prevention:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay', 'Google Pay', 'Cash on Delivery'].map((m) => (
                <span
                  key={m}
                  className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 mt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ShopMyCart Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Built with modern React & Tailwind CSS with</span>
            <span className="text-orange-500 font-bold">Orange Theme</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
