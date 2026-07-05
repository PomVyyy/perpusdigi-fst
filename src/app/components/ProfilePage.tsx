import { useState } from 'react';
import { User, Award, LogOut, Bell, Shield, HelpCircle } from 'lucide-react';
import { currentUser, borrowHistory } from './data';
import { EditProfileModal, NotificationSettingsModal, SecurityModal, FAQModal } from './SettingsModals';

interface ProfilePageProps {
  onLogout: () => void;
}

type SettingsModal = 'edit' | 'notifications' | 'security' | 'faq' | null;

export function ProfilePage({ onLogout }: ProfilePageProps) {
  const [openModal, setOpenModal] = useState<SettingsModal>(null);

  const active = borrowHistory.filter(r => r.status === 'active').length;
  const returned = borrowHistory.filter(r => r.status === 'returned').length;
  const totalFine = borrowHistory.reduce((s, r) => s + r.fine, 0);
  const initials = currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2);

  const menuItems = [
    { id: 'notifications' as SettingsModal, icon: Bell, label: 'Pengaturan Notifikasi', desc: 'Atur jenis pemberitahuan yang kamu terima' },
    { id: 'security' as SettingsModal, icon: Shield, label: 'Keamanan Akun', desc: 'Ubah password & kelola sesi aktif' },
    { id: 'faq' as SettingsModal, icon: HelpCircle, label: 'Bantuan & FAQ', desc: 'Pusat bantuan dan pertanyaan umum' },
    { id: 'edit' as SettingsModal, icon: User, label: 'Edit Profil', desc: 'Perbarui informasi akun kamu' },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 md:px-8 py-5 md:py-7">
      <div className="mb-5 md:mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Profil Saya</h1>
        <p className="text-gray-500 text-xs md:text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
          Informasi akun dan aktivitas perpustakaan
        </p>
      </div>

      <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-6">
        {/* Left col */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-3 md:mb-4 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)' }}>
              <span className="text-white font-bold text-xl md:text-2xl" style={{ fontFamily: 'Poppins, sans-serif' }}>{initials}</span>
            </div>
            <h2 className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{currentUser.name}</h2>
            <p className="text-sm text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{currentUser.nim}</p>
            <div className="flex items-center gap-1.5 mt-2 bg-blue-50 px-3 py-1.5 rounded-full">
              <Award size={12} className="text-amber-500" />
              <span className="text-xs font-semibold text-blue-700" style={{ fontFamily: 'Inter, sans-serif' }}>Pembaca Aktif</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-700 text-sm mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>Statistik Peminjaman</h3>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Dipinjam Aktif', value: active, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Sudah Dikembalikan', value: returned, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Total Pinjam', value: currentUser.totalBorrowed, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={`${bg} rounded-xl px-3 py-2.5 flex items-center justify-between`}>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className={`font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          {totalFine > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
              <p className="text-sm font-bold text-red-700" style={{ fontFamily: 'Poppins, sans-serif' }}>Denda Belum Lunas</p>
              <p className="text-xl font-bold text-red-600 mt-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Rp{totalFine.toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-red-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>Bayar di kasir perpustakaan</p>
            </div>
          )}
        </div>

        {/* Right col */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Informasi Akademik</h3>
              <button onClick={() => setOpenModal('edit')}
                className="text-xs text-blue-600 font-semibold px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}>Edit Profil</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
              {[
                ['Email', currentUser.email],
                ['Fakultas', currentUser.faculty],
                ['Program Studi', currentUser.major],
                ['Semester', `Semester ${currentUser.semester}`],
                ['NIM', currentUser.nim],
                ['Bergabung', new Date(currentUser.joinDate).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className="text-sm font-semibold text-gray-700 mt-0.5 break-all" style={{ fontFamily: 'Inter, sans-serif' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <p className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide border-b border-gray-50"
              style={{ fontFamily: 'Inter, sans-serif' }}>Pengaturan</p>
            {menuItems.map(({ id, icon: Icon, label, desc }, i, arr) => (
              <button key={label} onClick={() => setOpenModal(id)}
                className={`w-full flex items-center gap-3 px-5 py-3.5 md:py-4 text-left hover:bg-blue-50/50 transition-colors group ${i < arr.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-9 h-9 rounded-xl bg-blue-50 group-hover:bg-blue-100 transition-colors flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-700 group-hover:text-blue-700 transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                  <p className="text-xs text-gray-400 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{desc}</p>
                </div>
                <span className="text-gray-300 group-hover:text-blue-400 text-lg flex-shrink-0">›</span>
              </button>
            ))}
          </div>

          <button onClick={onLogout}
            className="flex items-center justify-center md:justify-start gap-2 px-5 py-3.5 rounded-2xl bg-red-50 border border-red-100 text-red-600 font-bold w-full md:w-fit hover:bg-red-100 transition-colors"
            style={{ fontFamily: 'Poppins, sans-serif' }}>
            <LogOut size={17} />
            Keluar dari Akun
          </button>
        </div>
      </div>

      {openModal === 'edit' && <EditProfileModal onClose={() => setOpenModal(null)} />}
      {openModal === 'notifications' && <NotificationSettingsModal onClose={() => setOpenModal(null)} />}
      {openModal === 'security' && <SecurityModal onClose={() => setOpenModal(null)} />}
      {openModal === 'faq' && <FAQModal onClose={() => setOpenModal(null)} />}
    </div>
  );
}
