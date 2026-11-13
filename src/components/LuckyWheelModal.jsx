import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';
import { X, Sparkles, Trophy, Check, ArrowRight } from 'lucide-react';

const PRIZES = [
  { label: '25% OFF', code: 'ORANGE25', desc: '25% discount on orders over $50', color: '#ea580c' },
  { label: 'FREE SHIPPING', code: 'FREESHIP', desc: '100% Free Express delivery', color: '#f59e0b' },
  { label: '$10 OFF', code: 'WELCOME10', desc: '$10 Instant checkout credit', color: '#0f172a' },
  { label: 'VIP $50', code: 'SAVE50', desc: '$50 off on orders over $200', color: '#ea580c' },
  { label: 'FREE GIFT', code: 'ORANGE25', desc: 'Bonus mystery gift on checkout', color: '#10b981' },
  { label: '15% EXTRA', code: 'ORANGE25', desc: '15% extra coupon applied', color: '#f97316' },
];

export default function LuckyWheelModal() {
  const {
    isLuckyWheelOpen,
    setIsLuckyWheelOpen,
    applyCoupon,
    setIsCartOpen
  } = useShop();

  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winningPrize, setWinningPrize] = useState(null);

  if (!isLuckyWheelOpen) return null;

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinningPrize(null);

    // Random prize index between 0 and 5
    const prizeIndex = Math.floor(Math.random() * PRIZES.length);
    const degreesPerSegment = 360 / PRIZES.length;
    // Rotate multiple full spins (e.g. 5 full rotations = 1800 deg) + offset
    const totalRotation = rotation + 1800 + (prizeIndex * degreesPerSegment);

    setRotation(totalRotation);

    setTimeout(() => {
      const won = PRIZES[prizeIndex];
      setWinningPrize(won);
      setIsSpinning(false);

      try {
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.5 },
          colors: ['#ea580c', '#fb923c', '#f59e0b', '#10b981']
        });
      } catch {}
    }, 4000);
  };

  const handleClaim = () => {
    if (winningPrize) {
      applyCoupon(winningPrize.code);
      setIsLuckyWheelOpen(false);
      setIsCartOpen(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => {
          if (!isSpinning) setIsLuckyWheelOpen(false);
        }} 
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-orange-200 dark:border-slate-800 max-w-md w-full overflow-hidden z-10 p-6 text-center animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        {!isSpinning && (
          <button
            onClick={() => setIsLuckyWheelOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="space-y-1 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 dark:bg-orange-950/60 text-orange-600 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Daily Lucky Spin</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Spin the Orange Wheel!
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Spin to win up to 50% OFF, free delivery coupons & secret mystery gifts!
          </p>
        </div>

        {/* Wheel Container */}
        <div className="relative w-64 h-64 mx-auto my-4 flex items-center justify-center">
          {/* Top Marker Pin */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-orange-600 drop-shadow-md" />

          {/* Rotating Wheel Graphic */}
          <div
            className="w-full h-full rounded-full border-4 border-slate-900 dark:border-white shadow-2xl overflow-hidden relative"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4s cubic-bezier(0.15, 0.9, 0.25, 1)' : 'none'
            }}
          >
            {PRIZES.map((prize, idx) => {
              const angle = (360 / PRIZES.length) * idx;
              return (
                <div
                  key={idx}
                  className="absolute top-0 left-0 w-full h-full flex items-start justify-center pt-4"
                  style={{
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: '50% 50%',
                  }}
                >
                  <span 
                    className="text-[11px] font-black tracking-wider uppercase px-2 py-0.5 rounded shadow-2xs font-mono"
                    style={{ 
                      color: idx % 2 === 0 ? '#ea580c' : '#0f172a',
                      backgroundColor: idx % 2 === 0 ? '#fff7ed' : '#f1f5f9'
                    }}
                  >
                    {prize.label}
                  </span>
                </div>
              );
            })}

            {/* Subtle inner wheel radial decoration */}
            <div className="absolute inset-4 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-700 pointer-events-none" />
          </div>

          {/* Center Hub Button */}
          <div className="absolute z-10 w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-xl border-4 border-orange-500">
            <Trophy className="w-6 h-6 text-amber-400" />
          </div>
        </div>

        {/* Result Announcement */}
        {winningPrize && (
          <div className="p-4 bg-orange-50 dark:bg-slate-800 rounded-2xl border border-orange-200 dark:border-orange-500/30 my-4 animate-in fade-in duration-300">
            <span className="text-[10px] uppercase font-bold text-orange-600 tracking-wider">
              Congratulations!
            </span>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
              You Won: {winningPrize.label}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {winningPrize.desc} (Code: <strong className="text-orange-600 font-mono">{winningPrize.code}</strong>)
            </p>

            <button
              onClick={handleClaim}
              className="w-full mt-3 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Auto-Apply & Go To Cart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Spin CTA Button */}
        {!winningPrize && (
          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-95 disabled:opacity-50 text-white font-black text-sm shadow-xl shadow-orange-500/25 transition-all"
          >
            {isSpinning ? 'Spinning the Wheel...' : 'Spin The Wheel Now!'}
          </button>
        )}

      </div>
    </div>
  );
}
