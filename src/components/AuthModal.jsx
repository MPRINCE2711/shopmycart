import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  User, 
  Mail, 
  Lock, 
  Sparkles, 
  LogOut, 
  ShieldCheck, 
  MapPin, 
  Phone
} from 'lucide-react';

export default function AuthModal() {
  const {
    isAuthOpen,
    setIsAuthOpen,
    user,
    setUser,
    isLoggedIn,
    setIsLoggedIn,
    addToast
  } = useShop();

  const [mode, setMode] = useState('signin'); // 'signin' | 'register'
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  if (!isAuthOpen) return null;

  const handleDemoLogin = () => {
    setUser({
      name: 'Sarah Connor',
      email: 'sarah.c@example.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      phone: '+1 (555) 892-4141',
      address: {
        street: '400 Cyberdyne Way',
        city: 'Sunnyvale',
        state: 'CA',
        zip: '94086',
        country: 'United States'
      }
    });
    setIsLoggedIn(true);
    setIsAuthOpen(false);
    addToast('Signed In!', 'Welcome back, Sarah Connor!', 'success');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setUser({
      name: nameInput || 'Alex Rivera',
      email: emailInput || 'alex.rivera@example.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      phone: '+1 (555) 019-2834',
      address: {
        street: '742 Evergreen Terrace',
        city: 'Springfield',
        state: 'OR',
        zip: '97477',
        country: 'United States'
      }
    });
    setIsLoggedIn(true);
    setIsAuthOpen(false);
    addToast(
      mode === 'signin' ? 'Welcome Back!' : 'Account Created!', 
      `Logged in as ${nameInput || 'Alex Rivera'}`, 
      'success'
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    addToast('Signed Out', 'You have been logged out of your account.', 'info');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => setIsAuthOpen(false)} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-w-md w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                {isLoggedIn ? 'Your Account Profile' : mode === 'signin' ? 'Sign In to ShopMyCart' : 'Create an Account'}
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {isLoggedIn ? 'Manage addresses & saved details' : 'Unlock exclusive discounts & quick checkout'}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsAuthOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6">
          {isLoggedIn ? (
            /* Logged In Profile View */
            <div className="space-y-5">
              <div className="flex items-center gap-4 p-4 bg-orange-50/60 dark:bg-slate-800/80 rounded-2xl border border-orange-100 dark:border-slate-700">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-orange-500 shadow-sm"
                />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">{user.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                  <span className="inline-block mt-1 text-[10px] bg-orange-200 dark:bg-orange-950/80 text-orange-900 dark:text-orange-300 font-bold px-2 py-0.5 rounded-full">
                    ShopMyCart Gold Member
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-2.5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <Phone className="w-4 h-4 text-orange-600" />
                  <span>{user.phone}</span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-start gap-2.5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Default Shipping:</span>
                    <span>{user.address.street}, {user.address.city}, {user.address.state} {user.address.zip}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  onClick={handleDemoLogin}
                  className="flex-1 py-2.5 bg-orange-100 dark:bg-orange-950/80 hover:bg-orange-200 text-orange-800 dark:text-orange-300 font-bold text-xs rounded-xl transition-colors"
                >
                  Switch Demo User
                </button>

                <button
                  onClick={handleLogout}
                  className="py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 text-slate-600 dark:text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-200 dark:border-slate-700"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          ) : (
            /* Login & Register Forms */
            <div className="space-y-4">
              {/* Quick 1-Click Demo Login Banner */}
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/25 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>1-Click Quick Demo Sign In</span>
              </button>

              <div className="relative flex items-center justify-center my-3">
                <div className="border-t border-slate-200 dark:border-slate-700 w-full" />
                <span className="bg-white dark:bg-slate-900 px-3 text-[11px] text-slate-400 uppercase font-semibold">
                  or with email
                </span>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-3 text-xs">
                {mode === 'register' && (
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Alex Rivera"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-orange-500 text-slate-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      placeholder="alex.rivera@example.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-orange-500 text-slate-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-orange-500 text-slate-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-colors mt-2"
                >
                  {mode === 'signin' ? 'Sign In to Your Account' : 'Create Free Account'}
                </button>
              </form>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setMode(mode === 'signin' ? 'register' : 'signin')}
                  className="text-xs text-orange-600 hover:text-orange-700 font-semibold"
                >
                  {mode === 'signin' 
                    ? "Don't have an account? Sign Up free" 
                    : "Already have an account? Sign In"}
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
