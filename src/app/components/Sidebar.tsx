import { LayoutDashboard, BookOpen, ClipboardList, User, LogOut, Bell } from 'lucide-react';
import uinLogo from '../../imports/image-1.png';

export type NavPage = 'dashboard' | 'catalog' | 'history' | 'profile' | 'notifications';

const navItems = [
  { id: 'dashboard' as NavPage, icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'catalog' as NavPage, icon: BookOpen, label: 'Katalog Buku' },
  { id: 'history' as NavPage, icon: ClipboardList, label: 'Riwayat Pinjam' },
  { id: 'notifications' as NavPage, icon: Bell, label: 'Notifikasi' },
  { id: 'profile' as NavPage, icon: User, label: 'Profil Saya' },
];

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onLogout: () => void;
  notifCount?: number;
}

export function Sidebar({ activePage, onNavigate, onLogout, notifCount = 0 }: SidebarProps) {
  return (
    <aside className="w-56 flex-shrink-0 flex flex-col h-screen sticky top-0"
      style={{ background: '#0f2447' }}>
      {/* Logo */}
      <div className="px-5 py-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-3">
          <img src={uinLogo} alt="UIN" className="w-9 h-9 object-contain" />
          <div>
            <p className="text-white font-bold text-sm leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>PerpusDigi</p>
            <p className="text-blue-300/70 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>FST UIN Jakarta</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        <p className="text-blue-400/50 text-xs font-semibold px-2 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>
          Menu
        </p>
        {navItems.map(({ id, icon: Icon, label }) => {
          const isActive = activePage === id;
          return (
            <button key={id} onClick={() => onNavigate(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left text-sm font-medium transition-all relative ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-blue-200/60 hover:text-blue-100 hover:bg-white/5'
              }`}
              style={{ fontFamily: 'Inter, sans-serif' }}>
              {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-blue-400" />}
              <Icon size={17} />
              <span className="flex-1">{label}</span>
              {id === 'notifications' && notifCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {notifCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5 border-t pt-3" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <button onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left text-sm font-medium text-blue-200/50 hover:text-red-300 hover:bg-red-500/10 transition-all"
          style={{ fontFamily: 'Inter, sans-serif' }}>
          <LogOut size={17} />
          Keluar
        </button>
      </div>
    </aside>
  );
}
