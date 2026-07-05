import { useState } from 'react';
import { LogOut, Bell, Shield, HelpCircle, Star } from 'lucide-react';
import { currentDosen, borrowHistory } from './data';
import { NotificationSettingsModal, SecurityModal, FAQModal } from './SettingsModals';

interface DosenProfilePageProps {
  onLogout: () => void;
}

type SettingsModal = 'notifications' | 'security' | 'faq' | null;


export function DosenProfilePage({ onLogout }: DosenProfilePageProps) {
  const [openModal, setOpenModal] = useState<SettingsModal>(null);

  const active = borrowHistory.filter(r => r.status === 'active').length;
  const returned = borrowHistory.filter(r => r.status === 'returned').length;
  const initials = currentDosen.name
    .split(' ')
    .filter(n => !n.startsWith('Dr') && !n.includes('.'))
    .map(n => n[0])
    .join('')
    .slice(0, 2);

  const menuItems = [
    { id: 'notifications' as SettingsModal, icon: Bell, label: 'Pengaturan Notifikasi', desc: 'Atur jenis pemberitahuan yang Anda terima' },
    { id: 'security' as SettingsModal, icon: Shield, label: 'Keamanan Akun', desc: 'Ubah password & kelola sesi aktif' },
    { id: 'faq' as SettingsModal, icon: HelpCircle, label: 'Bantuan & FAQ', desc: 'Pusat bantuan dan pertanyaan umum' },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-8 py-7">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Profil Dosen</h1>
        <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
          Informasi akun dan keistimewaan dosen
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left col */}
        <div className="col-span-1 flex flex-col gap-4">
          {/* Avatar card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #92400e 0%, #d97706 100%)' }}>
              <span className="text-white font-bold text-2xl" style={{ fontFamily: 'Poppins, sans-serif' }}>{initials}</span>
            </div>
            <h2 className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{currentDosen.name}</h2>
            <p className="text-sm text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{currentDosen.nidn}</p>
            <div className="flex items-center gap-1.5 mt-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
              <Star size={12} className="text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-amber-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                {currentDosen.position}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-700 text-sm mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>Statistik Peminjaman</h3>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Dipinjam Aktif', value: `${active} / ${currentDosen.maxBorrow}`, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Sudah Dikembalikan', value: returned, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Total Pinjam', value: currentDosen.totalBorrowed, color: 'text-amber-600', bg: 'bg-amber-50' },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={`${bg} rounded-xl px-3 py-2.5 flex items-center justify-between`}>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className={`font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right col */}
        <div className="col-span-2 flex flex-col gap-4">
          {/* Academic info */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-700 text-sm mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Informasi Akademik</h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-8">
              {[
                ['Email', currentDosen.email],
                ['Jabatan', currentDosen.position],
                ['Departemen', currentDosen.department],
                ['Keahlian', currentDosen.expertise],
                ['Fakultas', currentDosen.faculty],
                ['Bergabung', new Date(currentDosen.joinDate).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className="text-sm font-semibold text-gray-700 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tipe Akun */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star size={14} className="text-amber-500 fill-amber-500" />
              <span className="text-sm font-semibold text-amber-800" style={{ fontFamily: 'Inter, sans-serif' }}>Akun Dosen</span>
            </div>
            <div className="flex gap-3 text-xs text-amber-700" style={{ fontFamily: 'Inter, sans-serif' }}>
              <span>Maks. <strong>{currentDosen.maxBorrow} buku</strong></span>
              <span>·</span>
              <span>Durasi <strong>{currentDosen.maxDays} hari</strong></span>
              <span>·</span>
              <span><strong>Bebas denda</strong></span>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <p className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide border-b border-gray-50"
              style={{ fontFamily: 'Inter, sans-serif' }}>Pengaturan</p>
            {menuItems.map(({ id, icon: Icon, label, desc }, i, arr) => (
              <button key={label}
                onClick={() => setOpenModal(id)}
                className={`w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-amber-50/50 transition-colors group ${i < arr.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-9 h-9 rounded-xl bg-amber-50 group-hover:bg-amber-100 transition-colors flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-700 group-hover:text-amber-700 transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>{desc}</p>
                </div>
                <span className="text-gray-300 group-hover:text-amber-400 text-lg transition-colors">›</span>
              </button>
            ))}
          </div>

          <button onClick={onLogout}
            className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-red-50 border border-red-100 text-red-600 font-bold w-fit hover:bg-red-100 transition-colors"
            style={{ fontFamily: 'Poppins, sans-serif' }}>
            <LogOut size={17} />
            Keluar dari Akun
          </button>
        </div>
      </div>

      {openModal === 'notifications' && <NotificationSettingsModal onClose={() => setOpenModal(null)} />}
      {openModal === 'security' && <SecurityModal onClose={() => setOpenModal(null)} />}
      {openModal === 'faq' && <FAQModal onClose={() => setOpenModal(null)} />}
    </div>
  );
}
