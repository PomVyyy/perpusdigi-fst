import { useState } from 'react';
import { Search, X, Star } from 'lucide-react';
import { books } from './data';

type Category = 'semua' | 'teknologi' | 'novel' | 'pendidikan' | 'sejarah' | 'sains' | 'bisnis';

interface CatalogPageProps {
  onBookSelect: (bookId: string) => void;
  isDosen?: boolean;
}

const categories: { id: Category; label: string; emoji: string }[] = [
  { id: 'semua', label: 'Semua', emoji: '📚' },
  { id: 'teknologi', label: 'Teknologi', emoji: '💻' },
  { id: 'novel', label: 'Novel', emoji: '📖' },
  { id: 'pendidikan', label: 'Pendidikan', emoji: '🎓' },
  { id: 'sejarah', label: 'Sejarah', emoji: '🏛️' },
  { id: 'sains', label: 'Sains', emoji: '🔬' },
  { id: 'bisnis', label: 'Bisnis', emoji: '📊' },
];

export function CatalogPage({ onBookSelect, isDosen = false }: CatalogPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('semua');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const results = books.filter(b => {
    const q = query.toLowerCase();
    const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    const matchCat = category === 'semua' || b.category === category;
    const matchAvail = !onlyAvailable || b.available > 0;
    return matchQ && matchCat && matchAvail;
  });

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-4 md:px-8 pt-4 md:pt-6 pb-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Katalog Buku</h1>
            <p className="text-gray-500 text-xs md:text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
              {results.length} buku ditemukan
            </p>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200 md:w-72">
            <Search size={15} className="text-gray-400 flex-shrink-0" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Cari judul atau penulis..."
              className="flex-1 text-sm text-gray-700 placeholder-gray-300 bg-transparent focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }} />
            {query && <button onClick={() => setQuery('')}><X size={14} className="text-gray-300" /></button>}
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {categories.map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)}
              className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: category === c.id ? 'linear-gradient(135deg, #1a56db, #0f2447)' : '#f3f4f6',
                color: category === c.id ? '#fff' : '#6b7280',
                fontFamily: 'Inter, sans-serif',
              }}>
              {c.emoji} {c.label}
            </button>
          ))}
          <label className="flex-shrink-0 flex items-center gap-1.5 cursor-pointer ml-2">
            <input type="checkbox" checked={onlyAvailable} onChange={e => setOnlyAvailable(e.target.checked)}
              className="w-3.5 h-3.5 rounded accent-blue-600" />
            <span className="text-xs text-gray-600 font-medium whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
              Tersedia
            </span>
          </label>
        </div>
      </div>

      {/* Grid */}
      <div className="px-4 md:px-8 py-4 md:py-6">
        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-3">🔍</div>
            <p className="font-bold text-gray-600" style={{ fontFamily: 'Poppins, sans-serif' }}>Buku tidak ditemukan</p>
            <p className="text-sm text-gray-400 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>Coba kata kunci lain</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
            {results.map(book => (
              <button key={book.id} onClick={() => onBookSelect(book.id)}
                className="bg-white rounded-2xl p-3 md:p-4 border border-gray-100 shadow-sm text-left hover:border-blue-200 hover:shadow-md transition-all group">
                <div className="w-full h-28 md:h-36 rounded-xl mb-2.5 md:mb-3" style={{ background: book.coverGradient }} />
                <p className="font-semibold text-gray-800 text-xs md:text-sm line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors"
                  style={{ fontFamily: 'Poppins, sans-serif' }}>{book.title}</p>
                <p className="text-[10px] md:text-xs text-gray-400 mt-1 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{book.author}</p>
                <div className="flex items-center justify-between mt-2 md:mt-2.5">
                  <div className="flex items-center gap-1">
                    <Star size={10} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-[10px] md:text-xs font-semibold text-gray-600">{book.rating}</span>
                  </div>
                  <span className={`text-[10px] md:text-xs font-semibold px-1.5 py-0.5 rounded-full ${book.available > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                    {book.available > 0 ? `${book.available} ada` : 'Habis'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
