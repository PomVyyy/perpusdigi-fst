import { useState } from 'react';
import { X, Bell, Shield, HelpCircle, User, Eye, EyeOff, ChevronDown, ChevronUp, Check, Save } from 'lucide-react';
import { currentUser } from './data';

interface ModalShellProps {
  title: string;
  icon: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}

function ModalShell({ title, icon, onClose, children, wide }: ModalShellProps) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden ${wide ? 'w-full max-w-2xl' : 'w-full max-w-md'}`}
        style={{ maxHeight: '90vh' }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100 flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #0f2447 0%, #1a56db 100%)' }}>
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white flex-shrink-0">
            {icon}
          </div>
          <h2 className="text-white font-bold text-lg flex-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
            <X size={16} className="text-white" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─── EDIT PROFIL ─────────────────────────────────────────── */
export function EditProfileModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    nim: currentUser.nim,
    phone: '0812-3456-7890',
    major: currentUser.major,
    faculty: currentUser.faculty,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1200);
  };

  const fields = [
    { key: 'name', label: 'Nama Lengkap', type: 'text', placeholder: 'Nama lengkap' },
    { key: 'nim', label: 'NIM', type: 'text', placeholder: 'Nomor Induk Mahasiswa' },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'email@mhs.uinjkt.ac.id' },
    { key: 'phone', label: 'No. Telepon', type: 'tel', placeholder: '08xx-xxxx-xxxx' },
    { key: 'major', label: 'Program Studi', type: 'text', placeholder: 'Program studi' },
    { key: 'faculty', label: 'Fakultas', type: 'text', placeholder: 'Fakultas' },
  ] as const;

  return (
    <ModalShell title="Edit Profil" icon={<User size={18} />} onClose={onClose} wide>
      <form onSubmit={handleSave} className="p-6 flex flex-col gap-4">
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-2">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
            style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)' }}>
            <span className="text-white text-xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>RF</span>
          </div>
          <div>
            <p className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{form.name}</p>
            <p className="text-sm text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Semester {currentUser.semester} · {form.major}</p>
            <button type="button" className="text-xs text-blue-600 font-semibold mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              Ganti Foto Profil
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f.key} className={f.key === 'name' || f.key === 'email' ? 'col-span-2' : ''}>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>{f.label}</label>
              <input
                type={f.type}
                value={form[f.key]}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                placeholder={f.placeholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-2">
          <button type="button" onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}>
            Batal
          </button>
          <button type="submit"
            className="flex-1 py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-all"
            style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)', fontFamily: 'Poppins, sans-serif' }}>
            {saved ? <><Check size={16} /> Tersimpan!</> : <><Save size={16} /> Simpan Perubahan</>}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

/* ─── PENGATURAN NOTIFIKASI ───────────────────────────────── */
interface Toggle { id: string; label: string; desc: string; on: boolean }

export function NotificationSettingsModal({ onClose }: { onClose: () => void }) {
  const [toggles, setToggles] = useState<Toggle[]>([
    { id: 'email_reminder', label: 'Email Pengingat Pengembalian', desc: 'Kirim email H-3 sebelum batas pengembalian', on: true },
    { id: 'email_overdue', label: 'Email Keterlambatan', desc: 'Kirim email jika buku terlambat dikembalikan', on: true },
    { id: 'email_available', label: 'Email Buku Tersedia', desc: 'Notifikasi saat buku yang diinginkan tersedia', on: false },
    { id: 'push_reminder', label: 'Notifikasi Pengingat', desc: 'Pengingat langsung di aplikasi', on: true },
    { id: 'push_promo', label: 'Info Koleksi Baru', desc: 'Beritahu saat ada koleksi buku baru', on: true },
    { id: 'push_fine', label: 'Notifikasi Denda', desc: 'Pemberitahuan jika ada denda aktif', on: true },
  ]);

  const toggle = (id: string) => setToggles(prev => prev.map(t => t.id === id ? { ...t, on: !t.on } : t));
  const [saved, setSaved] = useState(false);

  return (
    <ModalShell title="Pengaturan Notifikasi" icon={<Bell size={18} />} onClose={onClose}>
      <div className="p-6 flex flex-col gap-3">
        <p className="text-sm text-gray-500 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
          Atur jenis pemberitahuan yang ingin kamu terima dari PerpusDigi.
        </p>

        {[
          { group: 'Email', ids: ['email_reminder', 'email_overdue', 'email_available'] },
          { group: 'Aplikasi', ids: ['push_reminder', 'push_promo', 'push_fine'] },
        ].map(({ group, ids }) => (
          <div key={group}>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              {group}
            </p>
            <div className="flex flex-col gap-2">
              {toggles.filter(t => ids.includes(t.id)).map(t => (
                <div key={t.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3 gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>{t.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{t.desc}</p>
                  </div>
                  <button
                    onClick={() => toggle(t.id)}
                    className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${t.on ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${t.on ? 'translate-x-5' : ''}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={() => { setSaved(true); setTimeout(onClose, 1000); }}
          className="mt-3 w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-all"
          style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)', fontFamily: 'Poppins, sans-serif' }}>
          {saved ? <><Check size={16} /> Tersimpan!</> : 'Simpan Pengaturan'}
        </button>
      </div>
    </ModalShell>
  );
}

/* ─── KEAMANAN AKUN ───────────────────────────────────────── */
export function SecurityModal({ onClose }: { onClose: () => void }) {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirm) {
      setError('Password baru tidak cocok!');
      return;
    }
    if (passwords.newPass.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }
    setError('');
    setSaved(true);
    setTimeout(onClose, 1200);
  };

  const sessions = [
    { device: 'Chrome · Windows 11', location: 'Jakarta, Indonesia', time: 'Aktif sekarang', current: true },
    { device: 'Firefox · MacOS', location: 'Tangerang, Indonesia', time: '2 hari lalu', current: false },
  ];

  return (
    <ModalShell title="Keamanan Akun" icon={<Shield size={18} />} onClose={onClose} wide>
      <div className="p-6 flex flex-col gap-6">
        {/* Change password */}
        <div>
          <h3 className="font-bold text-gray-700 mb-3 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Ubah Password</h3>
          <form onSubmit={handleSave} className="flex flex-col gap-3">
            {[
              { key: 'current', label: 'Password Saat Ini', show: showCurrent, toggle: () => setShowCurrent(s => !s) },
              { key: 'newPass', label: 'Password Baru', show: showNew, toggle: () => setShowNew(s => !s) },
              { key: 'confirm', label: 'Konfirmasi Password Baru', show: showConfirm, toggle: () => setShowConfirm(s => !s) },
            ].map(({ key, label, show, toggle }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</label>
                <div className="relative">
                  <input
                    type={show ? 'text' : 'password'}
                    value={passwords[key as keyof typeof passwords]}
                    onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 pr-11 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  />
                  <button type="button" onClick={toggle} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            ))}

            {error && (
              <p className="text-xs text-red-500 font-medium bg-red-50 px-3 py-2 rounded-lg" style={{ fontFamily: 'Inter, sans-serif' }}>{error}</p>
            )}

            <div className="bg-blue-50 rounded-xl px-4 py-3 text-xs text-blue-700" style={{ fontFamily: 'Inter, sans-serif' }}>
              Password harus minimal <strong>8 karakter</strong>, mengandung huruf besar, angka, dan simbol.
            </div>

            <button type="submit"
              className="w-full py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-all"
              style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)', fontFamily: 'Poppins, sans-serif' }}>
              {saved ? <><Check size={16} /> Password Diperbarui!</> : 'Perbarui Password'}
            </button>
          </form>
        </div>

        {/* Active sessions */}
        <div>
          <h3 className="font-bold text-gray-700 mb-3 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Sesi Aktif</h3>
          <div className="flex flex-col gap-2">
            {sessions.map((s, i) => (
              <div key={i} className={`flex items-center justify-between rounded-xl px-4 py-3 ${s.current ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
                <div>
                  <p className="text-sm font-semibold text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>{s.device}</p>
                  <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{s.location} · {s.time}</p>
                </div>
                {s.current
                  ? <span className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded-full font-semibold">Ini kamu</span>
                  : <button className="text-xs text-red-500 font-semibold hover:underline" style={{ fontFamily: 'Inter, sans-serif' }}>Keluarkan</button>
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* ─── BANTUAN & FAQ ───────────────────────────────────────── */
const faqs = [
  { q: 'Berapa lama batas waktu peminjaman buku?', a: 'Batas peminjaman adalah 7 hari kerja. Dapat diperpanjang 1 kali selama tidak ada peminjam lain yang menunggu.' },
  { q: 'Berapa denda keterlambatan pengembalian?', a: 'Denda keterlambatan sebesar Rp2.000 per hari per buku. Denda dibayarkan di kasir perpustakaan lantai 1.' },
  { q: 'Bagaimana cara meminjam buku?', a: 'Cari buku di Katalog, klik tombol "Pinjam Buku Ini", pilih durasi, lalu konfirmasi. Setelah itu tunjukkan konfirmasi di loket perpustakaan untuk mengambil buku.' },
  { q: 'Berapa maksimum buku yang bisa dipinjam?', a: 'Setiap mahasiswa dapat meminjam maksimal 3 buku secara bersamaan.' },
  { q: 'Apakah bisa perpanjang peminjaman?', a: 'Ya, perpanjangan dapat dilakukan melalui menu Riwayat Pinjaman, klik tombol "Perpanjang" pada buku yang aktif. Perpanjangan hanya bisa 1 kali.' },
  { q: 'Bagaimana jika buku yang dicari tidak tersedia?', a: 'Kamu dapat menambahkan buku ke daftar tunggu. Sistem akan mengirimkan notifikasi otomatis saat buku tersedia kembali.' },
  { q: 'Kemana menghubungi jika ada masalah?', a: 'Hubungi petugas perpustakaan di lantai 1 Gedung Sains & Teknologi, atau email ke perpustakaan@uinjkt.ac.id pada hari kerja pukul 08.00–16.00 WIB.' },
];

export function FAQModal({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ModalShell title="Bantuan & FAQ" icon={<HelpCircle size={18} />} onClose={onClose} wide>
      <div className="p-6 flex flex-col gap-3">
        <p className="text-sm text-gray-500 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          Temukan jawaban atas pertanyaan yang sering ditanyakan tentang layanan perpustakaan.
        </p>

        {faqs.map((faq, i) => (
          <button
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full text-left bg-gray-50 hover:bg-blue-50 rounded-2xl overflow-hidden transition-colors border border-transparent hover:border-blue-100"
          >
            <div className="flex items-center justify-between px-4 py-3.5 gap-3">
              <p className={`text-sm font-semibold flex-1 text-left ${open === i ? 'text-blue-700' : 'text-gray-700'}`}
                style={{ fontFamily: 'Inter, sans-serif' }}>{faq.q}</p>
              {open === i
                ? <ChevronUp size={16} className="text-blue-500 flex-shrink-0" />
                : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />}
            </div>
            {open === i && (
              <div className="px-4 pb-4 border-t border-blue-100 pt-3">
                <p className="text-sm text-gray-600 leading-relaxed text-left" style={{ fontFamily: 'Inter, sans-serif' }}>{faq.a}</p>
              </div>
            )}
          </button>
        ))}

        {/* Contact */}
        <div className="mt-2 rounded-2xl p-4 border border-blue-100"
          style={{ background: 'linear-gradient(135deg, #f0f4fd, #e8eeff)' }}>
          <p className="text-sm font-bold text-gray-700 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>Masih butuh bantuan?</p>
          <div className="flex flex-col gap-1 text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            <p>📧 perpustakaan@uinjkt.ac.id</p>
            <p>📍 Lantai 1, Gedung FST, UIN Syarif Hidayatullah Jakarta</p>
            <p>🕐 Senin–Jumat, 08.00–16.00 WIB</p>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
