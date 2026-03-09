import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, LogIn, Library } from 'lucide-react';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/upload');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-40 py-4 bg-white border-b border-primary/10">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-military-green text-primary">
            <BookOpen className="size-5" />
          </div>
          <h2 className="text-slate-900 text-lg font-extrabold uppercase tracking-tight">itdam iii/slw</h2>
        </Link>
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
          <Library className="size-5" />
          Back to Public Library
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-[480px] w-full bg-white rounded-xl shadow-xl border border-primary/5 overflow-hidden"
        >
          {/* Camouflage Header */}
          <div className="relative h-48 w-full bg-primary/10">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-80" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDsmHU_EZPR78-vueE-oCncLQzN46NDoIu3rwlDEI4H7mq7rDnB8K3qBxgUSxvth-ZUKk9fZKtS63D-ljom1Oyw79IGxM1T2l6YPOFd-rRda8F2ctnXsiG6yJmaYM29e7eGjHoSt1JHZZY8Cu75JVgIxm33xxamqQt3-6swv5nuQMLyNt7vM5aoFQIzzsZUa8b7kRafNQoSyRoSSM7l-d0U9062CCjHCSAqG6FtFC-waNgiYBNExb6m5RwV-Toc0ErksHIov-d5aPs')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 flex justify-center pb-4">
              <div className="rounded-full shadow-lg bg-white p-2 border-4 border-white">
                <div className="size-16 flex items-center justify-center bg-military-green rounded-full text-primary">
                  <BookOpen className="size-10" />
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 pb-10 pt-4">
            <div className="text-center mb-8">
              <h1 className="text-slate-900 text-2xl font-bold tracking-tight">Admin Portal Access</h1>
              <p className="text-slate-500 text-sm mt-2">Authenticating Siliwangi Digital Assets & Military Archives</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="flex flex-col gap-2">
                <label className="text-slate-700 text-sm font-semibold ml-1">Military ID / Username</label>
                <div className="relative flex items-center">
                  <User className="absolute left-4 size-5 text-slate-400" />
                  <input 
                    className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400" 
                    placeholder="e.g. SLW-998273" 
                    type="text"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-slate-700 text-sm font-semibold">Secure Password</label>
                  <button type="button" className="text-xs text-primary font-medium hover:underline">Forgot?</button>
                </div>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 size-5 text-slate-400" />
                  <input 
                    className="w-full pl-12 pr-12 py-3.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 px-1">
                <input 
                  className="size-4 rounded text-primary border-slate-300 focus:ring-primary" 
                  id="remember" 
                  type="checkbox" 
                />
                <label className="text-sm text-slate-600 cursor-pointer" htmlFor="remember">
                  Keep session active for secure terminal
                </label>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group"
              >
                <span>LOGIN AS ADMIN</span>
                <LogIn className="size-5 transition-transform group-hover:translate-x-1" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">
                Official Internal System — Kodam III/Siliwangi
              </p>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="py-6 text-center">
        <p className="text-slate-500 text-xs">
          © 2024 Infolahta Kodam III/Siliwangi. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
