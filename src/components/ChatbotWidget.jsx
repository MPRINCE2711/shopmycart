import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  ShoppingBag, 
  Bot, 
  User, 
  ExternalLink 
} from 'lucide-react';

export default function ChatbotWidget() {
  const {
    isChatbotOpen,
    setIsChatbotOpen,
    chatMessages,
    sendChatMessage,
    addToCart,
    formatPrice,
    setQuickViewProduct
  } = useShop();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isChatbotOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatbotOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    sendChatMessage(inputVal);
    setInputVal('');
  };

  const QUICK_QUESTIONS = [
    '🔥 What are your best discounts today?',
    '🎧 Recommend wireless headphones',
    '👟 Show trending sneakers',
    '🚚 What is your return policy?'
  ];

  return (
    <>
      {/* Floating Chat Trigger Button in Bottom-Right */}
      {!isChatbotOpen && (
        <div className="fixed bottom-6 right-6 z-40 animate-in slide-in-from-bottom duration-300">
          <button
            onClick={() => setIsChatbotOpen(true)}
            className="flex items-center gap-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-95 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl shadow-orange-500/40 border-2 border-white/40 transition-all group"
          >
            <div className="relative">
              <Bot className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
            </div>
            <span className="text-xs font-bold hidden sm:inline">Ask ShopBot AI</span>
          </button>
        </div>
      )}

      {/* Chat Window Panel */}
      {isChatbotOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[520px] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black leading-tight flex items-center gap-1.5">
                  <span>ShopBot Orange</span>
                  <span className="bg-emerald-400 text-slate-900 text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                    AI Online
                  </span>
                </h3>
                <span className="text-[11px] text-orange-100">Live shopping concierge</span>
              </div>
            </div>

            <button
              onClick={() => setIsChatbotOpen(false)}
              className="p-1.5 rounded-xl hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-slate-50 dark:bg-slate-950/60">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-orange-500 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-xs border border-slate-200/80 dark:border-slate-700 rounded-tl-none'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Render Recommended Product Cards inside Chat bubble */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-2.5 space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                      {msg.products.map(prod => (
                        <div
                          key={prod.id}
                          className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700"
                        >
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-10 h-10 rounded-lg object-cover bg-white"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-bold truncate text-slate-900 dark:text-white">
                              {prod.name}
                            </p>
                            <span className="text-[11px] font-bold text-orange-600 font-mono">
                              {formatPrice(prod.price)}
                            </span>
                          </div>
                          <button
                            onClick={() => addToCart(prod)}
                            className="p-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white"
                            title="Add to Cart"
                          >
                            <ShoppingBag className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Chips */}
          <div className="p-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => sendChatMessage(q)}
                className="text-[10px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-orange-50 hover:text-orange-600 whitespace-nowrap transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Ask anything about products, sizes, coupons..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-sm flex items-center justify-center transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
