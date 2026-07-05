import { LayoutDashboard, BookOpen, ClipboardList, Bell, User } from 'lucide-react';

export type NavPage = 'dashboard' | 'catalog' | 'history' | 'notifications' | 'profile';

const navItems = [
  { id: 'dashboard' as NavPage, icon: LayoutDashboard, label: 'Beranda' },
  { id: 'catalog' as NavPage, icon: BookOpen, label: 'Katalog' },
  { id: 'history' as NavPage, icon: ClipboardList, label: 'Riwayat' },
  { id: 'notifications' as NavPage, icon: Bell, label: 'Notif' },
  { id: 'profile' as NavPage, icon: User, label: 'Profil' },
];

interface BottomNavProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  notifCount?: number;
}

export function BottomNav({ activePage, onNavigate, notifCount = 0 }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 pb-safe border-t"
      style={{
        background: '#ffffff',
        borderColor: 'rgba(0,0,0,0.08)',
        height: '64px',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
      }}
    >
      {navItems.map(({ id, icon: Icon, label }) => {
        const isActive = activePage === id;
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative transition-all"
          >
            <div className="relative">
              <Icon
                size={22}
                className={isActive ? 'text-blue-600' : 'text-gray-400'}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              {id === 'notifications' && notifCount > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-red-500 text-white text-[9px] font-bold rounded-full min-w-[14px] h-[14px] flex items-center justify-center px-0.5">
                  {notifCount}
                </span>
              )}
            </div>
            <span
              className="text-[10px] font-semibold"
              style={{
                fontFamily: 'Inter, sans-serif',
                color: isActive ? '#1a56db' : '#9ca3af',
              }}
            >
              {label}
            </span>
            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-blue-600" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
