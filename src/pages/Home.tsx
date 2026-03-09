import React from 'react';
import { 
  ArrowRight, 
  Eye, 
  Target, 
  Users, 
  Truck, 
  Globe, 
  CreditCard, 
  Package, 
  BarChart3, 
  ClipboardCheck,
  Book,
  Download,
  Search
} from 'lucide-react';
import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const categories = [
  { id: 'intel', name: 'Intel', icon: Eye },
  { id: 'ops', name: 'Ops', icon: Target },
  { id: 'pers', name: 'Pers', icon: Users },
  { id: 'log', name: 'Log', icon: Truck },
  { id: 'ter', name: 'Ter', icon: Globe },
  { id: 'verku', name: 'Verku', icon: CreditCard },
  { id: 'vermat', name: 'Vermat', icon: Package },
  { id: 'renproggar', name: 'Renproggar', icon: BarChart3 },
  { id: 'audit', name: 'Audit', icon: ClipboardCheck },
];

const featuredBooks = [
  {
    id: 1,
    title: 'Pedoman Operasi Gabungan TNI',
    category: 'Ops',
    tag: 'Bujuk TNI AD',
    icon: Book
  },
  {
    id: 2,
    title: 'Manajemen Karir Prajurit Perwira',
    category: 'Pers',
    tag: 'Peraturan Kasad',
    icon: ClipboardCheck
  },
  {
    id: 3,
    title: 'Sistem Informasi Pergudangan Material',
    category: 'Log',
    tag: 'Juklak',
    icon: Package
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-military-green px-6 py-20 lg:py-32">
          <div className="absolute inset-0 opacity-20 hero-grid"></div>
          <div className="relative mx-auto max-w-5xl text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Portal Resmi Institusi</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl uppercase"
            >
              selamat datang di<br />
              <span className="text-military-gold">Perpustakaan Buku Petunjuk</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-slate-300"
            >
              Pusat Koleksi Bujuk Itdam III/Slw
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <button className="w-full sm:w-auto rounded-lg bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-military-green hover:bg-white transition-all shadow-lg shadow-primary/20">
                Mulai Membaca
              </button>
              <button className="w-full sm:w-auto rounded-lg border border-slate-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white hover:bg-white/10 transition-all">
                Pelajari Selengkapnya
              </button>
            </motion.div>
          </div>
        </section>

        {/* Search Bar */}
        <div className="mx-auto -mt-8 max-w-4xl px-6 relative z-10">
          <div className="rounded-xl bg-white p-4 shadow-2xl shadow-black/10 border border-slate-100">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <Book className="size-5" />
                </span>
                <input 
                  className="w-full rounded-lg border-slate-200 bg-transparent py-3 pl-12 text-sm focus:border-primary focus:ring-primary outline-none" 
                  placeholder="Masukkan kata kunci judul buku atau nomor regulasi..." 
                  type="text"
                />
              </div>
              <button className="rounded-lg bg-military-green px-8 py-3 text-sm font-bold text-white hover:bg-primary transition-colors flex items-center justify-center gap-2">
                <Search className="size-4" />
                Cari Sekarang
              </button>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black text-military-green">Direktori Bidang</h2>
              <div className="mt-2 h-1.5 w-20 rounded-full bg-military-gold"></div>
            </div>
            <a className="hidden sm:flex items-center gap-2 text-sm font-bold text-primary hover:underline" href="#">
              Lihat Semua Bidang
              <ArrowRight className="size-4" />
            </a>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-8">
            {categories.map((cat) => (
              <div 
                key={cat.id}
                className="group relative flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm border border-slate-50 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 cursor-pointer"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-military-green group-hover:bg-primary group-hover:text-white transition-colors">
                  <cat.icon className="size-8" />
                </div>
                <h3 className="text-xl font-bold text-military-green uppercase tracking-wider">{cat.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Resources */}
        <section className="bg-slate-50 py-20 border-y border-slate-100">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-black text-military-green">Paling Banyak Dibaca</h2>
              <button className="text-sm font-bold text-slate-500 hover:text-primary transition-colors">Lihat Koleksi Populer</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBooks.map((book) => (
                <div key={book.id} className="flex gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="h-32 w-24 flex-shrink-0 bg-military-green rounded-lg flex flex-col items-center justify-center text-primary/50 overflow-hidden relative p-2">
                    <book.icon className="size-10 mb-1" />
                    <div className="absolute bottom-2 left-0 right-0 text-[8px] text-center font-bold text-white uppercase tracking-tighter px-1">
                      {book.tag}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <span className="text-[10px] font-bold text-military-gold uppercase">{book.category}</span>
                      <h4 className="mt-1 text-sm font-bold text-slate-800 line-clamp-2">{book.title}</h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                        <Download className="size-3" /> Unduh
                      </button>
                      <button className="text-xs font-bold text-slate-400 flex items-center gap-1 hover:text-military-green transition-colors">
                        <Eye className="size-3" /> Baca
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
