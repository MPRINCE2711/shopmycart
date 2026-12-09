import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  ArrowRight, 
  Sparkles, 
  Flame, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Headphones, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  Pause,
  Play
} from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: 'NIKE x AIR JORDAN DROP',
    headline: 'Air Jordan 1 Retro High OG "Starfish"',
    subtitle: 'The legendary high-top silhouette that redefined basketball and streetwear culture. Premium tumbled leather with encapsulated Air-Sole cushioning.',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80',
    category: 'retro',
    badge: '100% Authentic Jordan',
    cta: 'Cop Air Jordans'
  },
  {
    id: 2,
    tag: 'ADIDAS BOOST PERFORMANCE',
    headline: 'Adidas Ultraboost Light & Samba OG',
    subtitle: 'Experience 30% lighter Light BOOST energy return and the timeless low-profile Samba. Engineered for marathon miles and urban lifestyle.',
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=1000&q=80',
    category: 'running',
    badge: 'Epic Energy Return',
    cta: 'Shop Adidas Kicks'
  },
  {
    id: 3,
    tag: 'STREETWEAR GRAIL HEAT',
    headline: 'Nike Dunk Low & New Balance 9060',
    subtitle: 'From the iconic Nike Syracuse Orange Dunks to the futuristic ABZORB-cushioned 9060. Step out in the most sought-after sneakers on the planet.',
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=1000&q=80',
    category: 'streetwear',
    badge: 'Trending Worldwide',
    cta: 'Discover Grails'
  }
];

function FlashCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 19
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/15 sm:bg-white/10 sm:backdrop-blur-md text-amber-200 border border-white/10">
      <Clock className="w-3.5 h-3.5 text-orange-400 animate-spin" style={{ animationDuration: '6s' }} />
      <span>Ends in:</span>
      <span className="font-mono font-bold text-white tracking-wider">
        {String(timeLeft.hours).padStart(2, '0')}:
        {String(timeLeft.minutes).padStart(2, '0')}:
        {String(timeLeft.seconds).padStart(2, '0')}
      </span>
    </div>
  );
}

export default function HeroBanner() {
  const { setSelectedCategory, showFlashDeals } = useShop();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    SLIDES.forEach(({ image }) => {
      const preloadedImage = new Image();
      preloadedImage.src = image;
    });
  }, []);

  // Auto advance slides every 5s while the carousel is active.
  useEffect(() => {
    if (isPaused) return undefined;

    const slideTimer = setInterval(() => {
      setPreviousSlide(currentSlide);
      setCurrentSlide((currentSlide + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, [isPaused, currentSlide]);

  const active = SLIDES[currentSlide];
  const previous = previousSlide === null ? null : SLIDES[previousSlide];
  const changeSlide = (nextSlide) => {
    setPreviousSlide(currentSlide);
    setCurrentSlide(nextSlide);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      {/* Hero Showcase Card */}
      <div
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 shadow-2xl border border-orange-500/20 text-white"
      >
        
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/15 rounded-full blur-2xl sm:blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-2xl sm:blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center p-5 sm:p-10 lg:p-14 lg:min-h-[460px]">
          
          {/* Left Column: Text & CTAs */}
          <div key={active.id} className="lg:col-span-7 space-y-4 sm:space-y-6 hero-slide-content">
            
            {/* Tag & Countdown */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-500 text-white shadow-md shadow-orange-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                {active.tag}
              </span>

              {/* Live Flash Deals Timer */}
              <FlashCountdown />
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              {active.headline}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              {active.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedCategory(active.category);
                  const el = document.getElementById('products-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-95 text-white font-bold text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 group"
              >
                <span>{active.cta}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  showFlashDeals();
                  const el = document.getElementById('products-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 sm:bg-white/10 hover:bg-white/20 active:scale-95 text-white font-semibold text-sm border border-white/20 sm:backdrop-blur-sm transition-colors"
              >
                <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
                <span>View Flash Deals</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative group w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 bg-slate-900">
              {previous && (
                <img
                  key={previous.id}
                  src={previous.image}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover hero-slide-image-out"
                />
              )}
              <img
                key={active.id}
                src={active.image}
                alt={active.headline}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out hero-slide-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/95 sm:bg-white/90 sm:backdrop-blur-md rounded-2xl border border-white/40 shadow-lg text-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                    Special Offer
                  </span>
                  <p className="text-xs font-bold text-slate-800">
                    {active.badge}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs">
                  ✓
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slide Indicators & Controls */}
        <div className="absolute bottom-4 right-6 flex items-center gap-2 z-20">
          <button
            onClick={() => changeSlide((currentSlide - 1 + SLIDES.length) % SLIDES.length)}
            className="p-1.5 rounded-full bg-black/35 sm:bg-white/10 hover:bg-white/20 text-white sm:backdrop-blur-sm transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-1.5 px-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => changeSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-6 bg-orange-500' : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setIsPaused(prev => !prev)}
            className="p-1.5 rounded-full bg-black/35 sm:bg-white/10 hover:bg-white/20 text-white sm:backdrop-blur-sm transition-colors"
            aria-label={isPaused ? 'Play automatic slides' : 'Pause automatic slides'}
            aria-pressed={isPaused}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          <button
            onClick={() => changeSlide((currentSlide + 1) % SLIDES.length)}
            className="p-1.5 rounded-full bg-black/35 sm:bg-white/10 hover:bg-white/20 text-white sm:backdrop-blur-sm transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Trust Perks Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
        
        <div className="flex items-center gap-3 p-3.5 sm:p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100/70 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-orange-200 hover:-translate-y-0.5 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 flex-shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">Free Express Shipping</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">On all orders over $75</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3.5 sm:p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100/70 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-orange-200 hover:-translate-y-0.5 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">100% Secure Checkout</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">256-bit SSL encrypted</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3.5 sm:p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100/70 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-orange-200 hover:-translate-y-0.5 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 flex-shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">30-Day Easy Returns</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Money back guarantee</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3.5 sm:p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100/70 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-orange-200 hover:-translate-y-0.5 transition-all duration-300">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 flex-shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">24/7 Priority Support</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Instant live chat & help</p>
          </div>
        </div>

      </div>
    </div>
  );
}
