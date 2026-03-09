import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, User, BookOpen } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar = ({ isAdmin = false }: { isAdmin?: boolean }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-military-green text-primary">
              <BookOpen className="size-6" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl font-black uppercase tracking-tight text-military-green">itdam iii/slw</h2>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-military-gold">Digital Library</span>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            {isAdmin ? (
              <>
                <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Home</Link>
                <Link to="/library" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Library</Link>
                <Link to="/upload" className="text-sm font-semibold text-primary">Upload</Link>
                <Link to="/settings" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Settings</Link>
              </>
            ) : (
              <>
                <Link to="/" className="text-sm font-semibold text-military-green hover:text-primary transition-colors">Beranda</Link>
                <Link to="#" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Kategori</Link>
                <Link to="#" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Koleksi</Link>
                <Link to="#" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Tentang</Link>
                <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Admin Login</Link>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {!isAdmin && (
            <div className="hidden lg:block relative group">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search className="size-4" />
              </span>
              <input 
                className="h-10 w-64 rounded-lg border-none bg-slate-100 pl-10 text-sm focus:ring-2 focus:ring-primary outline-none" 
                placeholder="Cari buku petunjuk..." 
                type="text"
              />
            </div>
          )}
          
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
            <Bell className="size-5" />
          </button>
          
          {isAdmin ? (
            <div className="flex items-center gap-3">
               <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all">
                <span className="text-sm font-bold">Logout</span>
              </button>
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 overflow-hidden">
                <User className="size-5 text-military-green" />
              </div>
            </div>
          ) : (
            <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-military-green text-white hover:bg-military-green/90 transition-colors">
              <User className="size-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
