import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  UploadCloud, 
  BarChart2, 
  Share2,
  ChevronRight,
  ShieldCheck,
  Info,
  CloudUpload
} from 'lucide-react';
import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';

const sidebarLinks = [
  { name: 'Dashboard', icon: LayoutDashboard, active: false },
  { name: 'Documents', icon: FileText, active: false },
  { name: 'Upload Document', icon: UploadCloud, active: true },
  { name: 'Reports', icon: BarChart2, active: false },
  { name: 'Shared Files', icon: Share2, active: false },
];

export default function AdminUpload() {
  return (
    <div className="min-h-screen flex flex-col bg-background-light">
      <Navbar isAdmin />
      
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="w-full md:w-64 p-6 border-r border-primary/10 bg-white/50 hidden md:block">
          <div className="flex flex-col gap-2">
            {sidebarLinks.map((link) => (
              <button 
                key={link.name}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                  link.active 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'hover:bg-primary/10 text-slate-600'
                }`}
              >
                <link.icon className="size-5" />
                <span className={`text-sm ${link.active ? 'font-bold' : 'font-medium'}`}>{link.name}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Library</Link>
            <ChevronRight className="size-4" />
            <span className="text-slate-900">Upload New Document</span>
          </nav>

          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">Upload New Document</h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider border border-red-200 w-fit">
                <ShieldCheck className="size-4" />
                Admin Mode
              </span>
            </div>
            <p className="text-slate-600 mt-2">Add a new document to the Siliwangi digital library. Fill in the details below accurately.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-primary/10 rounded-xl shadow-sm p-6 md:p-8"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2 text-slate-700">Document Title</label>
                  <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-3 px-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                    placeholder="Enter full document title" 
                    type="text" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">Category</label>
                  <select className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-3 px-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none">
                    <option disabled selected value="">Select category</option>
                    <option value="intel">Intel</option>
                    <option value="ops">Ops</option>
                    <option value="pers">Pers</option>
                    <option value="log">Log</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">Document Number</label>
                  <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-3 px-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                    placeholder="e.g. SK/001/III/2024" 
                    type="text" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">Year</label>
                  <input 
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-3 px-4 outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                    placeholder="2024" 
                    type="number" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700">Security Classification</label>
                  <div className="flex gap-6 h-12 items-center">
                    {['Biasa', 'Rahasia', 'Sangat Rahasia'].map((label) => (
                      <label key={label} className="flex items-center gap-2 cursor-pointer group">
                        <input name="security" type="radio" className="size-4 text-primary focus:ring-primary border-slate-300" />
                        <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-4 text-slate-700">File Attachment</label>
                <button type="button" className="w-full mb-4 flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 transition-all shadow-sm group">
                  <svg className="size-6" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 6h14l15 26h-14z" fill="#FFC107"></path>
                    <path d="m31 6-7 12-7-12z" fill="#2196F3"></path>
                    <path d="M31 32H1l7-12h30z" fill="#4CAF50"></path>
                    <path d="M17 6 1 32l7 12h30z" fill="#1976D2"></path>
                  </svg>
                  <span className="text-lg font-bold text-slate-700">Select from Google Drive</span>
                </button>

                <div className="border-2 border-dashed border-primary/30 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors p-12 flex flex-col items-center justify-center text-center cursor-pointer group">
                  <div className="size-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative">
                    <CloudUpload className="size-8 text-primary" />
                    <div className="absolute -right-2 -bottom-2 bg-white rounded-full p-1 shadow-md">
                      <svg className="size-5" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 6h14l15 26h-14z" fill="#FFC107"></path>
                        <path d="m31 6-7 12-7-12z" fill="#2196F3"></path>
                        <path d="M31 32H1l7-12h30z" fill="#4CAF50"></path>
                        <path d="M17 6 1 32l7 12h30z" fill="#1976D2"></path>
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-1">Click to upload, drag and drop, or sync from Drive</h3>
                  <p className="text-sm text-slate-500">Supports GDrive import, PDF, DOCX, or XLSX (MAX. 50MB)</p>
                  <input className="hidden" type="file" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-4 pt-6 border-t border-slate-100">
                <button type="button" className="w-full sm:w-auto px-8 py-3 rounded-lg border border-slate-200 font-semibold hover:bg-slate-50 transition-all">
                  Cancel
                </button>
                <button type="submit" className="w-full sm:w-auto px-10 py-3 rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                  Save Document
                </button>
              </div>
            </form>
          </motion.div>

          {/* Important Note */}
          <div className="mt-8 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex gap-4">
            <Info className="size-6 text-yellow-600 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-yellow-700">Important Note</h4>
              <p className="text-xs text-yellow-800/80 mt-1 leading-relaxed">
                Ensure that all classified documents are uploaded using the secure encrypted channel. Any breach of protocol will be reported to the digital security division.
              </p>
            </div>
          </div>
        </main>
      </div>

      <footer className="mt-auto py-8 border-t border-primary/10 px-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 ITDAM III/SLW Digital Repository System</p>
          <div className="flex gap-6">
            <a className="hover:text-primary transition-colors" href="#">Usage Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Data Protection</a>
            <a className="hover:text-primary transition-colors" href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
