import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Flame, X } from 'lucide-react';

const NOTIFICATIONS = [
  { user: 'Marcus from Chicago', item: 'Nike Air Jordan 1 Retro High (US 10)', time: '2 mins ago', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=200&q=80' },
  { user: 'Emma from Austin', item: 'Adidas Samba OG Classic Leather (US 8.5)', time: '4 mins ago', image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=200&q=80' },
  { user: 'Noah from Seattle', item: 'Nike Dunk Low Retro "Panda" (US 9.5)', time: 'Just now', image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=200&q=80' },
  { user: 'Sophia from Miami', item: 'New Balance 9060 Rain Cloud (US 8)', time: '6 mins ago', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=200&q=80' },
  { user: 'David from New York', item: 'Nike Air Force 1 \'07 Triple White (US 11)', time: '8 mins ago', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=200&q=80' }
];

export default function SocialProofTicker() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || typeof window === 'undefined' || !window.matchMedia('(min-width: 768px)').matches) {
      return;
    }

    let swapTimer;
    // Show initial notification after 4s
    const firstTimer = setTimeout(() => {
      setVisible(true);
    }, 4000);

    // Periodic loop: visible for 5s, hidden for 10s
    const interval = setInterval(() => {
      setVisible(false);
      swapTimer = setTimeout(() => {
        setCurrentIdx(prev => (prev + 1) % NOTIFICATIONS.length);
        setVisible(true);
      }, 10000);
    }, 15000);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(swapTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed || !visible) return null;

  const current = NOTIFICATIONS[currentIdx];

  return (
    <div className="fixed bottom-20 left-6 z-40 max-w-xs animate-in slide-in-from-left duration-300 hidden md:block">
      <div className="flex items-center gap-3 p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-xl border border-orange-200/80 dark:border-slate-800 text-xs">
        <img
          src={current.image}
          alt={current.item}
          className="w-12 h-12 rounded-xl object-cover bg-slate-100 flex-shrink-0 border border-slate-200 dark:border-slate-700"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-[10px] font-bold text-orange-600">
            <Flame className="w-3 h-3 fill-orange-500 text-orange-500" />
            <span>Verified Purchase</span>
          </div>
          <p className="font-semibold text-slate-900 dark:text-white truncate">
            {current.user}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            bought {current.item} ({current.time})
          </p>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          title="Dismiss alerts"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
