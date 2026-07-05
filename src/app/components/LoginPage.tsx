import { useState } from 'react';
import { Eye, EyeOff, BookOpen } from 'lucide-react';
import uinLogo from '../../imports/image-1.png';

interface LoginPageProps {
  onLogin: (role: 'student' | 'dosen' | 'admin') => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<'student' | 'dosen' | 'admin'>('student');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#f0f4fd' }}>
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 flex-col items-center justify-center px-16 relative overflow-hidden"
        style={{ background: 'linear-gradient(155deg, #0f2447 0%, #1a3a6e 60%, #1a56db 100%)' }}>
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="relative z-10 flex flex-col items-center text-center gap-6">
          <img src={uinLogo} alt="UIN Jakarta" className="w-28 h-28 object-contain drop-shadow-xl" />
          <div>
            <h1 className="text-white text-3xl font-bold leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Perpustakaan Digital
            </h1>
            <p className="text-blue-200 text-lg mt-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Fakultas Sains dan Teknologi</p>
            <p className="text-blue-200 text-lg font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>UIN Syarif Hidayatullah Jakarta</p>
          </div>
          <p className="text-blue-200/70 text-sm max-w-xs leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
            Akses koleksi buku, jurnal, dan referensi ilmiah Fakultas Sains dan Teknologi secara mudah dan cepat.
          </p>
          <div className="flex gap-6 mt-4">
            {[['1.248', 'Koleksi Buku'], ['3.421', 'Pengguna'], ['187', 'Dipinjam']].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="text-white font-bold text-xl" style={{ fontFamily: 'Poppins, sans-serif' }}>{val}</p>
                <p className="text-blue-200/60 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <img src={uinLogo} alt="UIN" className="w-10 h-10 object-contain" />
            <div>
              <p className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>Perpustakaan Digital</p>
              <p className="text-xs text-gray-500">FST UIN Jakarta</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {tab === 'login' ? 'Selamat Datang' : 'Buat Akun'}
            </h2>
            <p className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              {tab === 'login' ? 'Masuk ke akun perpustakaan kamu' : 'Daftar sebagai anggota perpustakaan'}
            </p>
          </div>

          {/* Tab */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-5">
            {(['login', 'register'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500'}`}
                style={{ fontFamily: 'Inter, sans-serif' }}>
                {t === 'login' ? 'Masuk' : 'Daftar'}
              </button>
            ))}
          </div>

          {/* Role */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            {([
              { id: 'student', label: '🎓 Mahasiswa' },
              { id: 'dosen', label: '👨‍🏫 Dosen' },
              { id: 'admin', label: '👨‍💼 Admin' },
            ] as const).map(({ id, label }) => (
              <button key={id} onClick={() => setRole(id)}
                className={`py-2.5 rounded-xl border-2 text-xs font-semibold transition-all ${role === id ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                style={{ fontFamily: 'Inter, sans-serif' }}>
                {label}
              </button>
            ))}
          </div>

          {/* Dosen privilege notice */}
          {role === 'dosen' && (
            <div className="mb-4 p-3 rounded-xl border border-amber-200 bg-amber-50 flex gap-2.5 items-start">
              <span className="text-amber-500 text-base mt-0.5">⭐</span>
              <div>
                <p className="text-xs font-bold text-amber-700" style={{ fontFamily: 'Poppins, sans-serif' }}>Akun Dosen — Akses Prioritas</p>
                <p className="text-[11px] text-amber-600 mt-0.5 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Pinjam hingga 10 buku, durasi 90 hari, bebas denda, & akses jurnal eksklusif.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {tab === 'register' && (
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Nama Lengkap</label>
                <input type="text" placeholder="Masukkan nama lengkap"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>
            )}
            {tab === 'register' && role === 'student' && (
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>NIM</label>
                <input type="text" placeholder="Contoh: 11210110034"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>
            )}
            {tab === 'register' && role === 'dosen' && (
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>NIDN</label>
                <input type="text" placeholder="Nomor Induk Dosen Nasional"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Email</label>
              <input type="email" placeholder="nama@student.uin-jkt.ac.id"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }} />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>Password</label>
                {tab === 'login' && (
                  <button type="button" className="text-xs text-blue-600 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Lupa password?</button>
                )}
              </div>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} placeholder="Masukkan password"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
                <button type="button" onClick={() => setShowPassword(s => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
            <button type="submit"
              className="w-full py-3.5 rounded-xl text-white font-bold mt-1 shadow-md transition-all active:scale-95 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)', fontFamily: 'Poppins, sans-serif' }}>
              {tab === 'login' ? 'Masuk' : 'Buat Akun'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-5" style={{ fontFamily: 'Inter, sans-serif' }}>
            {tab === 'login' ? <>Belum punya akun?{' '}<button onClick={() => setTab('register')} className="text-blue-600 font-semibold">Daftar</button></> :
              <>Sudah punya akun?{' '}<button onClick={() => setTab('login')} className="text-blue-600 font-semibold">Masuk</button></>}
          </p>
        </div>
      </div>
    </div>
  );
}
