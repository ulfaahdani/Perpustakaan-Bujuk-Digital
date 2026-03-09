import React from 'react';
import { Landmark, MapPin, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-military-green py-12 text-white mt-auto">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-primary">
                <Landmark className="size-8" />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">itdam iii/slw</h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-military-gold">Digital Library System</span>
              </div>
            </div>
            <p className="max-w-md text-sm text-slate-400 leading-relaxed">
              Sistem Informasi Perpustakaan Digital itdam iii/slw dirancang untuk mempermudah akses seluruh personel terhadap regulasi dan petunjuk teknis secara efisien dan aman.
            </p>
          </div>
          
          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-primary">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a className="hover:text-white transition-colors" href="#">Daftar Regulasi</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Buku Petunjuk Operasi</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Panduan Pengguna</a></li>
              <li><a className="hover:text-white transition-colors" href="#">Bantuan & Support</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-primary">Kontak Kami</h4>
            <div className="space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-primary shrink-0" />
                <span>Jl. Kalimantan No.14, Bandung,<br />Jawa Barat, Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="size-5 text-primary shrink-0" />
                <span>itdam3slw@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-slate-500">
          <p>© 2024 itdam iii/slw. Seluruh Hak Cipta Dilindungi. Sistem Informasi Internal.</p>
        </div>
      </div>
    </footer>
  );
};
