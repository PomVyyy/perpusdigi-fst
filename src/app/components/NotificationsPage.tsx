import { useState } from 'react';
import { Bell, CheckCheck, Info, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { notifications as initialNotifs } from './data';

const typeConfig = {
  reminder: { icon: Clock, bg: 'bg-blue-50', iconColor: 'text-blue-500', dot: 'bg-blue-500' },
  success: { icon: CheckCircle, bg: 'bg-green-50', iconColor: 'text-green-500', dot: 'bg-green-500' },
  warning: { icon: AlertTriangle, bg: 'bg-amber-50', iconColor: 'text-amber-500', dot: 'bg-amber-500' },
  info: { icon: Info, bg: 'bg-purple-50', iconColor: 'text-purple-500', dot: 'bg-purple-500' },
};

export function NotificationsPage() {
  const [notifs, setNotifs] = useState(initialNotifs);
  const unread = notifs.filter(n => !n.read).length;

  return (
    <div className="flex-1 overflow-y-auto px-8 py-7">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Notifikasi</h1>
          <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
            {unread > 0 ? `${unread} belum dibaca` : 'Semua sudah dibaca'}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={() => setNotifs(notifs.map(n => ({ ...n, read: true })))}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-gray-600 hover:border-blue-300 transition-all"
            style={{ fontFamily: 'Inter, sans-serif' }}>
            <CheckCheck size={15} className="text-blue-500" />
            Tandai semua dibaca
          </button>
        )}
      </div>

      <div className="max-w-2xl flex flex-col gap-2">
        {notifs.map(n => {
          const cfg = typeConfig[n.type];
          const Icon = cfg.icon;
          return (
            <button key={n.id} onClick={() => setNotifs(notifs.map(x => x.id === n.id ? { ...x, read: true } : x))}
              className={`w-full text-left rounded-2xl p-4 flex items-start gap-4 border transition-all ${
                n.read ? 'bg-white border-gray-100' : 'bg-white border-blue-100 shadow-sm'
              }`}>
              <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${cfg.bg}`}>
                <Icon size={18} className={cfg.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <p className={`text-sm font-bold ${n.read ? 'text-gray-600' : 'text-gray-900'}`}
                    style={{ fontFamily: 'Poppins, sans-serif' }}>{n.title}</p>
                  {!n.read && <span className={`flex-shrink-0 w-2 h-2 rounded-full mt-1 ${cfg.dot}`} />}
                </div>
                <p className="text-sm text-gray-500 mt-0.5 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{n.message}</p>
                <p className="text-xs text-gray-300 mt-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>{n.time}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
