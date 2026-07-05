import { X, Star, BookOpen, Calendar, Hash, User, Heart } from 'lucide-react';
import { useState } from 'react';
import { books } from './data';

interface BookDetailModalProps {
  bookId: string;
  onClose: () => void;
  onBorrow: (bookId: string) => void;
  isDosen?: boolean;
}

const categoryLabels: Record<string, string> = {
  teknologi: '💻 Teknologi',
  novel: '📖 Novel',
  pendidikan: '🎓 Pendidikan',
  sejarah: '🏛️ Sejarah',
  sains: '🔬 Sains',
  bisnis: '📊 Bisnis',
};

export function BookDetailModal({ bookId, onClose, onBorrow, isDosen = false }: BookDetailModalProps) {
  const book = books.find(b => b.id === bookId);
  const [saved, setSaved] = useState(false);

  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top */}
        <div className="relative h-32 flex-shrink-0" style={{ background: book.coverGradient }}>
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 12px)' }} />
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <X size={16} className="text-white" />
          </button>
          <button onClick={() => setSaved(s => !s)}
            className="absolute top-4 right-14 w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Heart size={16} className={saved ? 'fill-white text-white' : 'text-white'} />
          </button>
        </div>

        {/* Content */}
        <div className="flex overflow-hidden flex-1">
          {/* Left: cover */}
          <div className="w-44 flex-shrink-0 px-5 -mt-12 flex flex-col items-center">
            <div className="w-28 h-40 rounded-2xl shadow-xl flex items-center justify-center"
              style={{ background: book.coverGradient, border: '3px solid white' }}>
              <BookOpen size={32} className="text-white/80" />
            </div>
            <div className="mt-3 text-center">
              <div className="flex items-center gap-1 justify-center">
                <Star size={13} className="text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-gray-700 text-sm">{book.rating}</span>
              </div>
              <span className="text-xs px-2 py-1 rounded-full mt-1 inline-block font-semibold"
                style={{ background: book.available > 0 ? '#dcfce7' : '#fee2e2', color: book.available > 0 ? '#16a34a' : '#dc2626' }}>
                {book.available > 0 ? `${book.available}/${book.total} tersedia` : 'Tidak tersedia'}
              </span>
            </div>
          </div>

          {/* Right: info */}
          <div className="flex-1 overflow-y-auto py-4 pr-6 pl-2">
            <h2 className="text-xl font-bold text-gray-900 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>{book.title}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <User size={13} className="text-blue-500" />
              <p className="text-sm text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>{book.author}</p>
              <span className="text-gray-200">·</span>
              <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-semibold">{categoryLabels[book.category]}</span>
            </div>

            {/* Meta grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 py-3 border-t border-b border-gray-100">
              {[
                { icon: Calendar, label: 'Tahun', value: book.year },
                { icon: Hash, label: 'Halaman', value: `${book.pages} hal` },
                { icon: BookOpen, label: 'Penerbit', value: book.publisher },
                { icon: Hash, label: 'ISBN', value: book.isbn },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={13} className="text-blue-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                    <p className="text-sm font-semibold text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mt-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Deskripsi</p>
              <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>{book.description}</p>
            </div>

            {/* Button */}
            <button
              onClick={() => book.available > 0 && onBorrow(book.id)}
              disabled={book.available === 0}
              className={`mt-5 w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                book.available > 0 ? 'text-white shadow-md hover:opacity-90 active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              style={{
                background: book.available > 0 ? 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)' : undefined,
                fontFamily: 'Poppins, sans-serif',
              }}>
              <BookOpen size={16} />
              {book.available > 0 ? 'Pinjam Buku Ini' : 'Tidak Tersedia'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
