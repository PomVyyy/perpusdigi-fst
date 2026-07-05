import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LayoutDashboard, BookOpen, ClipboardList, PackagePlus, User, LogOut, Star } from 'lucide-react';
import uinLogo from '../../imports/image-1.png';
import { DosenDashboardPage } from './DosenDashboardPage';
import { CatalogPage } from './CatalogPage';
import { BookDetailModal } from './BookDetailModal';
import { BorrowModal } from './BorrowModal';
import { DosenHistoryPage } from './DosenHistoryPage';
import { PengadaanPage } from './PengadaanPage';
import { DosenProfilePage } from './DosenProfilePage';
import { notifications } from './data';

type DosenNav = 'dashboard' | 'catalog' | 'history' | 'pengadaan' | 'profile';

const navItems: { id: DosenNav; icon: typeof LayoutDashboard; label: string; short: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', short: 'Beranda' },
  { id: 'catalog', icon: BookOpen, label: 'Katalog Buku', short: 'Katalog' },
  { id: 'history', icon: ClipboardList, label: 'Riwayat Pinjam', short: 'Riwayat' },
  { id: 'pengadaan', icon: PackagePlus, label: 'Pengadaan Buku', short: 'Pengadaan' },
  { id: 'profile', icon: User, label: 'Profil Saya', short: 'Profil' },
];

const pageVariants = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -12 },
};
const pageTransition = { duration: 0.2, ease: 'easeOut' as const };

interface DosenAppProps {
  onLogout: () => void;
}

export function DosenApp({ onLogout }: DosenAppProps) {
  const [navPage, setNavPage] = useState<DosenNav>('dashboard');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [borrowBookId, setBorrowBookId] = useState<string | null>(null);

  const handleBookSelect = (bookId: string) => setSelectedBookId(bookId);
  const handleBorrow = (bookId: string) => {
    setSelectedBookId(null);
    setBorrowBookId(bookId);
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f0f4fd' }}>
      {/* Sidebar — desktop only */}
      <aside className="hidden md:flex w-56 flex-shrink-0 flex-col h-screen sticky top-0"
        style={{ background: '#3d1a00' }}>
        <div className="px-5 py-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-3">
            <img src={uinLogo} alt="UIN" className="w-9 h-9 object-contain" />
            <div>
              <p className="text-white font-bold text-sm leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>PerpusDigi</p>
              <p className="text-amber-300/70 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>FST UIN Jakarta</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 rounded-lg px-2.5 py-1.5">
            <Star size={11} className="text-amber-400 fill-amber-400" />
            <span className="text-amber-300 text-xs font-bold" style={{ fontFamily: 'Inter, sans-serif' }}>Akun Dosen</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          <p className="text-amber-400/50 text-xs font-semibold px-2 mb-2 uppercase tracking-wider"
            style={{ fontFamily: 'Inter, sans-serif' }}>Menu</p>
          {navItems.map(({ id, icon: Icon, label }) => {
            const isActive = navPage === id;
            return (
              <button key={id} onClick={() => setNavPage(id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left text-sm font-medium transition-all relative ${
                  isActive ? 'bg-white/10 text-white' : 'text-amber-200/60 hover:text-amber-100 hover:bg-white/5'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}>
                {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-amber-400" />}
                <Icon size={17} />
                <span className="flex-1">{label}</span>
                {id === 'pengadaan' && !isActive && (
                  <span className="bg-amber-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5">Baru</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-5 border-t pt-3" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <button onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left text-sm font-medium text-amber-200/50 hover:text-red-300 hover:bg-red-500/10 transition-all"
            style={{ fontFamily: 'Inter, sans-serif' }}>
            <LogOut size={17} />Keluar
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {navPage === 'dashboard' && (
              <motion.div key="dashboard" className="absolute inset-0 flex overflow-hidden"
                variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                <DosenDashboardPage onBookSelect={handleBookSelect} onGoToCatalog={() => setNavPage('catalog')} />
              </motion.div>
            )}
            {navPage === 'catalog' && (
              <motion.div key="catalog" className="absolute inset-0 flex overflow-hidden"
                variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                <CatalogPage onBookSelect={handleBookSelect} isDosen />
              </motion.div>
            )}
            {navPage === 'history' && (
              <motion.div key="history" className="absolute inset-0 flex overflow-hidden"
                variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                <DosenHistoryPage />
              </motion.div>
            )}
            {navPage === 'pengadaan' && (
              <motion.div key="pengadaan" className="absolute inset-0 flex overflow-hidden"
                variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                <PengadaanPage />
              </motion.div>
            )}
            {navPage === 'profile' && (
              <motion.div key="profile" className="absolute inset-0 flex overflow-hidden"
                variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                <DosenProfilePage onLogout={onLogout} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom nav — mobile only */}
        <nav className="md:hidden flex-shrink-0 flex items-center justify-around border-t bg-white"
          style={{ height: 64, borderColor: 'rgba(0,0,0,0.08)', boxShadow: '0 -4px 20px rgba(0,0,0,0.07)' }}>
          {navItems.map(({ id, icon: Icon, short }) => {
            const isActive = navPage === id;
            return (
              <button key={id} onClick={() => setNavPage(id)}
                className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative">
                <div className="relative">
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8}
                    className={isActive ? 'text-amber-600' : 'text-gray-400'} />
                  {id === 'pengadaan' && !isActive && (
                    <span className="absolute -top-1 -right-1.5 w-2 h-2 bg-amber-500 rounded-full" />
                  )}
                </div>
                <span className="text-[10px] font-semibold"
                  style={{ fontFamily: 'Inter, sans-serif', color: isActive ? '#d97706' : '#9ca3af' }}>
                  {short}
                </span>
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {selectedBookId && (
        <BookDetailModal bookId={selectedBookId} onClose={() => setSelectedBookId(null)} onBorrow={handleBorrow} isDosen />
      )}
      {borrowBookId && (
        <BorrowModal bookId={borrowBookId} onClose={() => setBorrowBookId(null)}
          onSuccess={() => { setBorrowBookId(null); setNavPage('history'); }} isDosen />
      )}
    </div>
  );
}
