import { Search, BookOpen, Clock, Star, ChevronRight, TrendingUp } from 'lucide-react';
import { books, currentUser, borrowHistory } from './data';

interface DashboardPageProps {
  onBookSelect: (bookId: string) => void;
  onGoToCatalog: () => void;
}

export function DashboardPage({ onBookSelect, onGoToCatalog }: DashboardPageProps) {
  const popular = [...books].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const active = borrowHistory.filter(r => r.status === 'active');
  const initials = currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Mobile header banner */}
      <div className="md:hidden px-4 pt-10 pb-5"
        style={{ background: 'linear-gradient(160deg, #0f2447 0%, #1a56db 100%)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-blue-200 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
              Perpustakaan Digital FST UIN Jakarta
            </p>
            <h1 className="text-white text-xl font-bold mt-0.5" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Halo, {currentUser.name.split(' ')[0]}! 👋
            </h1>
          </div>
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)' }}>
            <span className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{initials}</span>
          </div>
        </div>
        <button onClick={onGoToCatalog}
          className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 border border-white/20"
          style={{ background: 'rgba(255,255,255,0.12)' }}>
          <Search size={15} className="text-blue-200" />
          <span className="text-blue-200/80 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>Cari buku...</span>
        </button>
      </div>

      {/* Desktop header */}
      <div className="hidden md:flex items-center justify-between px-8 pt-7 pb-0 mb-7">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Selamat Datang, {currentUser.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
            Perpustakaan Digital Fakultas Sains dan Teknologi
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-2.5 border border-gray-100 shadow-sm w-64">
          <Search size={16} className="text-gray-400" />
          <button onClick={onGoToCatalog} className="flex-1 text-sm text-gray-400 text-left" style={{ fontFamily: 'Inter, sans-serif' }}>
            Cari buku...
          </button>
        </div>
      </div>

      <div className="px-4 md:px-8 pb-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-4 md:mt-0 mb-6 md:mb-7">
          {[
            { label: 'Sedang Dipinjam', value: currentUser.activeBorrows, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Total Dipinjam', value: currentUser.totalBorrowed, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Total Koleksi', value: '1.248', icon: BookOpen, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Batas Kembali', value: active[0] ? new Date(active[0].dueDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '—', icon: Clock, color: 'text-red-500', bg: 'bg-red-50' },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="bg-white rounded-2xl p-4 md:p-5 border border-gray-100 shadow-sm">
              <div className={`w-9 h-9 md:w-10 md:h-10 ${bg} rounded-xl flex items-center justify-center mb-2.5 md:mb-3`}>
                <Icon size={17} className={color} />
              </div>
              <p className="text-xl md:text-2xl font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
              <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Active borrows — mobile only, shown before books */}
        {active.length > 0 && (
          <div className="md:hidden mb-6">
            <h2 className="font-bold text-gray-800 text-base mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>Pinjaman Aktif</h2>
            <div className="flex flex-col gap-2.5">
              {active.map(r => {
                const days = Math.max(0, Math.ceil((new Date(r.dueDate).getTime() - Date.now()) / 86400000));
                return (
                  <div key={r.id} className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm flex items-center gap-3">
                    <div className="w-10 h-14 rounded-xl flex-shrink-0" style={{ background: r.coverGradient }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-gray-800 line-clamp-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{r.bookTitle}</p>
                      <p className="text-xs text-gray-400 mt-0.5 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{r.bookAuthor}</p>
                      <div className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-lg ${days <= 3 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        <Clock size={10} />
                        Kembali {days} hari lagi
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Popular books */}
        <div className="md:grid md:grid-cols-3 md:gap-6">
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="font-bold text-gray-800 text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>Buku Populer</h2>
              <button onClick={onGoToCatalog} className="flex items-center gap-1 text-sm text-blue-600 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Lihat semua <ChevronRight size={14} />
              </button>
            </div>

            {/* Mobile: horizontal scroll */}
            <div className="md:hidden flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {popular.map(book => (
                <button key={book.id} onClick={() => onBookSelect(book.id)}
                  className="flex-shrink-0 w-32 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm text-left">
                  <div className="w-full h-24 rounded-xl mb-2" style={{ background: book.coverGradient }} />
                  <p className="font-semibold text-gray-800 text-xs line-clamp-2 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>{book.title}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{book.author}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <div className="flex items-center gap-1">
                      <Star size={9} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-semibold text-gray-600">{book.rating}</span>
                    </div>
                    <span className={`text-[10px] font-semibold ${book.available > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {book.available > 0 ? 'Ada' : 'Habis'}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Desktop: 3-col grid */}
            <div className="hidden md:grid grid-cols-3 gap-4">
              {popular.map(book => (
                <button key={book.id} onClick={() => onBookSelect(book.id)}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-left hover:border-blue-200 hover:shadow-md transition-all group">
                  <div className="w-full h-28 rounded-xl mb-3" style={{ background: book.coverGradient }} />
                  <p className="font-semibold text-gray-800 text-sm line-clamp-1 leading-tight group-hover:text-blue-600 transition-colors" style={{ fontFamily: 'Poppins, sans-serif' }}>{book.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{book.author}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-semibold text-gray-600">{book.rating}</span>
                    </div>
                    <span className={`text-xs font-semibold ${book.available > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {book.available > 0 ? 'Tersedia' : 'Habis'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right col — desktop only */}
          <div className="hidden md:block">
            <h2 className="font-bold text-gray-800 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Pinjaman Aktif</h2>
            {active.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
                <BookOpen size={32} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Belum ada pinjaman aktif</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {active.map(r => {
                  const days = Math.max(0, Math.ceil((new Date(r.dueDate).getTime() - Date.now()) / 86400000));
                  return (
                    <div key={r.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-14 rounded-lg flex-shrink-0" style={{ background: r.coverGradient }} />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-gray-800 line-clamp-2 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>{r.bookTitle}</p>
                          <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{r.bookAuthor}</p>
                          <div className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-lg ${days <= 3 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                            <Clock size={11} />
                            Kembali {days} hari lagi
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="mt-4 rounded-2xl p-4 border border-blue-100"
              style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)' }}>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{initials}</span>
              </div>
              <p className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{currentUser.name}</p>
              <p className="text-blue-200 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>{currentUser.nim}</p>
              <p className="text-blue-200 text-xs mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{currentUser.major}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
