import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LoginPage } from './components/LoginPage';
import { Sidebar, NavPage } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { DashboardPage } from './components/DashboardPage';
import { CatalogPage } from './components/CatalogPage';
import { BookDetailModal } from './components/BookDetailModal';
import { BorrowModal } from './components/BorrowModal';
import { HistoryPage } from './components/HistoryPage';
import { NotificationsPage } from './components/NotificationsPage';
import { ProfilePage } from './components/ProfilePage';
import { AdminDashboard } from './components/AdminDashboard';
import { DosenApp } from './components/DosenApp';
import { notifications } from './components/data';

type Screen = 'login' | 'app' | 'dosen' | 'admin';

const pageVariants = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -12 },
};
const pageTransition = { duration: 0.2, ease: 'easeOut' as const };

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [navPage, setNavPage] = useState<NavPage>('dashboard');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [borrowBookId, setBorrowBookId] = useState<string | null>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogin = (role: 'student' | 'dosen' | 'admin') => {
    if (role === 'admin') setScreen('admin');
    else if (role === 'dosen') setScreen('dosen');
    else setScreen('app');
  };

  const handleBookSelect = (bookId: string) => setSelectedBookId(bookId);
  const handleBorrow = (bookId: string) => {
    setSelectedBookId(null);
    setBorrowBookId(bookId);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <AnimatePresence mode="wait">

        {screen === 'login' && (
          <motion.div key="login" className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}>
            <LoginPage onLogin={handleLogin} />
          </motion.div>
        )}

        {screen === 'admin' && (
          <motion.div key="admin" className="absolute inset-0"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}>
            <AdminDashboard onLogout={() => setScreen('login')} />
          </motion.div>
        )}

        {screen === 'dosen' && (
          <motion.div key="dosen" className="absolute inset-0"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}>
            <DosenApp onLogout={() => setScreen('login')} />
          </motion.div>
        )}

        {screen === 'app' && (
          <motion.div key="app" className="absolute inset-0 flex"
            style={{ background: '#f0f4fd' }}
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}>

            {/* Sidebar — desktop only */}
            <div className="hidden md:flex flex-shrink-0">
              <Sidebar
                activePage={navPage}
                onNavigate={setNavPage}
                onLogout={() => setScreen('login')}
                notifCount={unreadCount}
              />
            </div>

            {/* Content area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <main className="flex-1 overflow-hidden relative">
                <AnimatePresence mode="wait">
                  {navPage === 'dashboard' && (
                    <motion.div key="dashboard" className="absolute inset-0 flex overflow-hidden"
                      variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                      <DashboardPage onBookSelect={handleBookSelect} onGoToCatalog={() => setNavPage('catalog')} />
                    </motion.div>
                  )}
                  {navPage === 'catalog' && (
                    <motion.div key="catalog" className="absolute inset-0 flex overflow-hidden"
                      variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                      <CatalogPage onBookSelect={handleBookSelect} />
                    </motion.div>
                  )}
                  {navPage === 'history' && (
                    <motion.div key="history" className="absolute inset-0 flex overflow-hidden"
                      variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                      <HistoryPage />
                    </motion.div>
                  )}
                  {navPage === 'notifications' && (
                    <motion.div key="notifications" className="absolute inset-0 flex overflow-hidden"
                      variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                      <NotificationsPage />
                    </motion.div>
                  )}
                  {navPage === 'profile' && (
                    <motion.div key="profile" className="absolute inset-0 flex overflow-hidden"
                      variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
                      <ProfilePage onLogout={() => setScreen('login')} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>

              {/* Bottom nav — mobile only */}
              <div className="md:hidden flex-shrink-0">
                <BottomNav
                  activePage={navPage}
                  onNavigate={setNavPage}
                  notifCount={unreadCount}
                />
              </div>
            </div>

            {selectedBookId && (
              <BookDetailModal bookId={selectedBookId} onClose={() => setSelectedBookId(null)} onBorrow={handleBorrow} />
            )}
            {borrowBookId && (
              <BorrowModal bookId={borrowBookId} onClose={() => setBorrowBookId(null)}
                onSuccess={() => { setBorrowBookId(null); setNavPage('history'); }} />
            )}
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
