import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  MessageCircle, 
  Send, 
  Mail 
} from 'lucide-react';

export default function ShareProductModal() {
  const {
    shareModalProduct,
    setShareModalProduct,
    formatPrice,
    addToast
  } = useShop();

  const [copied, setCopied] = useState(false);

  if (!shareModalProduct) return null;

  const product = shareModalProduct;
  const productUrl = `${window.location.origin}/#product-${product.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(productUrl);
    setCopied(true);
    addToast('Link Copied!', 'Product share link copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const shareText = `Check out ${product.name} on ShopMyCart for only ${formatPrice(product.price)}!`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => setShareModalProduct(null)} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-w-md w-full overflow-hidden z-10 p-6 text-center animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setShareModalProduct(null)}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center mx-auto mb-3">
          <Share2 className="w-5 h-5" />
        </div>

        <h3 className="text-lg font-black text-slate-900 dark:text-white">
          Share Product
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Send this deal to friends or scan on your mobile phone
        </p>

        {/* Product Preview Card */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-left my-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-14 h-14 rounded-xl object-cover bg-white"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {product.name}
            </h4>
            <span className="text-xs font-black text-orange-600 font-mono mt-0.5 block">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>

        {/* SVG QR Code Display */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 inline-block my-2">
          {/* Stylized QR Code SVG Representation */}
          <svg className="w-32 h-32 mx-auto text-slate-900 dark:text-white" viewBox="0 0 100 100" fill="currentColor">
            {/* Corner Markers */}
            <rect x="5" y="5" width="25" height="25" rx="3" fill="#ea580c" />
            <rect x="10" y="10" width="15" height="15" fill="white" />
            <rect x="13" y="13" width="9" height="9" fill="#ea580c" />

            <rect x="70" y="5" width="25" height="25" rx="3" fill="#ea580c" />
            <rect x="75" y="10" width="15" height="15" fill="white" />
            <rect x="78" y="13" width="9" height="9" fill="#ea580c" />

            <rect x="5" y="70" width="25" height="25" rx="3" fill="#ea580c" />
            <rect x="10" y="75" width="15" height="15" fill="white" />
            <rect x="13" y="78" width="9" height="9" fill="#ea580c" />

            {/* Pattern Dots */}
            <rect x="36" y="8" width="8" height="8" rx="1" />
            <rect x="50" y="8" width="12" height="8" rx="1" />
            <rect x="36" y="22" width="16" height="8" rx="1" />
            <rect x="8" y="38" width="16" height="8" rx="1" />
            <rect x="32" y="38" width="8" height="8" rx="1" />
            <rect x="46" y="38" width="18" height="8" rx="1" />
            <rect x="70" y="38" width="22" height="8" rx="1" />
            <rect x="8" y="52" width="12" height="8" rx="1" />
            <rect x="28" y="52" width="24" height="8" rx="1" />
            <rect x="60" y="52" width="12" height="8" rx="1" />
            <rect x="80" y="52" width="12" height="8" rx="1" />
            <rect x="38" y="70" width="14" height="8" rx="1" />
            <rect x="58" y="70" width="14" height="8" rx="1" />
            <rect x="80" y="70" width="12" height="8" rx="1" />
            <rect x="38" y="84" width="22" height="8" rx="1" />
            <rect x="68" y="84" width="24" height="8" rx="1" />
          </svg>
          <span className="text-[10px] text-slate-400 mt-2 block font-mono">Scan with camera to open</span>
        </div>

        {/* Share Buttons */}
        <div className="grid grid-cols-4 gap-2 my-4">
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + productUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 flex flex-col items-center gap-1 text-[11px] font-bold transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(productUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 flex flex-col items-center gap-1 text-[11px] font-bold transition-colors"
          >
            <Send className="w-5 h-5" />
            <span>Twitter / X</span>
          </a>

          <a
            href={`mailto:?subject=${encodeURIComponent('Great deal on ShopMyCart: ' + product.name)}&body=${encodeURIComponent(shareText + '\n\n' + productUrl)}`}
            className="p-2.5 rounded-xl bg-slate-500/10 hover:bg-slate-500/20 text-slate-600 dark:text-slate-300 flex flex-col items-center gap-1 text-[11px] font-bold transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span>Email</span>
          </a>

          <button
            onClick={handleCopyLink}
            className="p-2.5 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-600 flex flex-col items-center gap-1 text-[11px] font-bold transition-colors"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
