import { useState } from 'react';
import {
  BookOpen, Users, Clock, AlertTriangle, Plus, Pencil, Trash2,
  Search, TrendingUp, BarChart3, LogOut, X, Check, ChevronUp,
  ChevronDown, Package, AlertCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { adminStats, books as initialBooks, recentBorrows, Book } from './data';
import uinLogo from '../../imports/image-1.png';

const chartData = [
  { month: 'Jul', pinjam: 142 },
  { month: 'Ags', pinjam: 168 },
  { month: 'Sep', pinjam: 201 },
  { month: 'Okt', pinjam: 189 },
  { month: 'Nov', pinjam: 234 },
  { month: 'Des', pinjam: 187 },
];

const statusCfg: Record<string, { bg: string; text: string; label: string }> = {
  active: { bg: 'bg-blue-50', text: 'text-blue-600', label: 'Aktif' },
  returned: { bg: 'bg-green-50', text: 'text-green-600', label: 'Selesai' },
  overdue: { bg: 'bg-red-50', text: 'text-red-600', label: 'Terlambat' },
};

const categoryOptions = ['teknologi', 'novel', 'pendidikan', 'sejarah', 'sains', 'bisnis'];
const coverOptions = [
  { label: 'Hijau Teal', value: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)' },
  { label: 'Biru Indigo', value: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)' },
  { label: 'Ungu', value: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)' },
  { label: 'Merah', value: 'linear-gradient(135deg, #dc2626 0%, #9f1239 100%)' },
  { label: 'Amber', value: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)' },
  { label: 'Cyan', value: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)' },
  { label: 'Slate', value: 'linear-gradient(135deg, #475569 0%, #1e293b 100%)' },
  { label: 'Teal Hijau', value: 'linear-gradient(135deg, #16a34a 0%, #0d9488 100%)' },
];

const emptyBook: Omit<Book, 'id'> = {
  title: '', author: '', category: 'teknologi', year: new Date().getFullYear(),
  isbn: '', pages: 0, available: 1, total: 1, rating: 4.0,
  description: '', coverGradient: coverOptions[0].value, coverAccent: '#34d399', publisher: '',
};

/* ─── BOOK FORM MODAL ────────────────────────────────────── */
function BookFormModal({
  book, onClose, onSave,
}: {
  book?: Book;
  onClose: () => void;
  onSave: (data: Omit<Book, 'id'> & { id?: string }) => void;
}) {
  const isEdit = !!book;
  const [form, setForm] = useState<Omit<Book, 'id'> & { id?: string }>(
    book ? { ...book } : { ...emptyBook }
  );
  const [saved, setSaved] = useState(false);

  const set = (key: keyof typeof form, val: string | number) =>
    setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => { onSave(form); onClose(); }, 800);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl flex flex-col overflow-hidden" style={{ maxHeight: '90vh' }}>
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-5 flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #0f2447 0%, #1a56db 100%)' }}>
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <BookOpen size={18} className="text-white" />
          </div>
          <h2 className="text-white font-bold text-lg flex-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {isEdit ? 'Edit Buku' : 'Tambah Buku Baru'}
          </h2>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
            <X size={16} className="text-white" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Cover preview */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-22 rounded-xl shadow-md flex items-center justify-center flex-shrink-0"
                style={{ background: form.coverGradient, minHeight: '88px' }}>
                <BookOpen size={24} className="text-white/70" />
              </div>
              <div className="flex-1">
                <label className="block text-xs font-semibold text-gray-500 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Warna Sampul</label>
                <div className="flex gap-2 flex-wrap">
                  {coverOptions.map(opt => (
                    <button key={opt.value} type="button"
                      onClick={() => set('coverGradient', opt.value)}
                      className={`w-7 h-7 rounded-lg border-2 transition-all ${form.coverGradient === opt.value ? 'border-blue-500 scale-110' : 'border-transparent'}`}
                      style={{ background: opt.value }}
                      title={opt.label} />
                  ))}
                </div>
              </div>
            </div>

            {/* Fields grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Judul Buku *</label>
                <input required value={form.title} onChange={e => set('title', e.target.value)}
                  placeholder="Masukkan judul buku"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Penulis *</label>
                <input required value={form.author} onChange={e => set('author', e.target.value)}
                  placeholder="Nama penulis"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Penerbit *</label>
                <input required value={form.publisher} onChange={e => set('publisher', e.target.value)}
                  placeholder="Nama penerbit"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Kategori</label>
                <select value={form.category} onChange={e => set('category', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-blue-400 transition-all capitalize"
                  style={{ fontFamily: 'Inter, sans-serif' }}>
                  {categoryOptions.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>ISBN</label>
                <input value={form.isbn} onChange={e => set('isbn', e.target.value)}
                  placeholder="978-xxx-xxx-xxx-x"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Tahun Terbit</label>
                <input type="number" value={form.year} onChange={e => set('year', +e.target.value)}
                  min={1900} max={new Date().getFullYear()}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Jumlah Halaman</label>
                <input type="number" value={form.pages} onChange={e => set('pages', +e.target.value)} min={1}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Total Eksemplar</label>
                <input type="number" value={form.total} onChange={e => { const v = +e.target.value; set('total', v); if (form.available > v) set('available', v); }} min={1}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Tersedia Sekarang</label>
                <input type="number" value={form.available} onChange={e => set('available', Math.min(+e.target.value, form.total))} min={0} max={form.total}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-semibold text-gray-500 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Deskripsi</label>
                <textarea value={form.description} onChange={e => set('description', e.target.value)}
                  placeholder="Deskripsi singkat isi buku..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                  style={{ fontFamily: 'Inter, sans-serif' }} />
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Batal
              </button>
              <button type="submit"
                className="flex-1 py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-all"
                style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)', fontFamily: 'Poppins, sans-serif' }}>
                {saved ? <><Check size={16} /> Tersimpan!</> : isEdit ? <><Check size={16} /> Simpan Perubahan</> : <><Plus size={16} /> Tambah Buku</>}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── STOCK MODAL ────────────────────────────────────────── */
function StockModal({ book, onClose, onSave }: { book: Book; onClose: () => void; onSave: (id: string, available: number, total: number) => void }) {
  const [total, setTotal] = useState(book.total);
  const [available, setAvailable] = useState(book.available);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => { onSave(book.id, available, total); onClose(); }, 800);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-5"
          style={{ background: 'linear-gradient(135deg, #0f2447 0%, #1a56db 100%)' }}>
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <Package size={18} className="text-white" />
          </div>
          <h2 className="text-white font-bold flex-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Kelola Ketersediaan</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
            <X size={16} className="text-white" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {/* Book info */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-3">
            <div className="w-10 h-14 rounded-lg flex-shrink-0" style={{ background: book.coverGradient }} />
            <div>
              <p className="font-bold text-gray-800 text-sm line-clamp-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{book.title}</p>
              <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>{book.author}</p>
            </div>
          </div>

          {/* Total eksemplar */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Total Eksemplar
            </label>
            <div className="flex items-center gap-3">
              <button onClick={() => { const v = Math.max(1, total - 1); setTotal(v); if (available > v) setAvailable(v); }}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <ChevronDown size={18} className="text-gray-600" />
              </button>
              <div className="flex-1 text-center">
                <span className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{total}</span>
                <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>buku</p>
              </div>
              <button onClick={() => setTotal(t => t + 1)}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors text-white"
                style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)' }}>
                <ChevronUp size={18} />
              </button>
            </div>
          </div>

          {/* Tersedia */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Tersedia Sekarang <span className="text-gray-400 font-normal">(maks. {total})</span>
            </label>
            <div className="flex items-center gap-3">
              <button onClick={() => setAvailable(a => Math.max(0, a - 1))}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <ChevronDown size={18} className="text-gray-600" />
              </button>
              <div className="flex-1 text-center">
                <span className={`text-3xl font-bold ${available > 0 ? 'text-green-600' : 'text-red-500'}`}
                  style={{ fontFamily: 'Poppins, sans-serif' }}>{available}</span>
                <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>tersedia</p>
              </div>
              <button onClick={() => setAvailable(a => Math.min(total, a + 1))}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors text-white"
                style={{ background: available < total ? 'linear-gradient(135deg, #16a34a, #15803d)' : '#d1d5db' }}>
                <ChevronUp size={18} />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>
              <span>Dipinjam: {total - available}</span>
              <span>Tersedia: {available}/{total}</span>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-300"
                style={{ width: `${(available / Math.max(total, 1)) * 100}%`, background: available > 0 ? 'linear-gradient(90deg, #16a34a, #4ade80)' : '#ef4444' }} />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontFamily: 'Inter, sans-serif' }}>Batal</button>
            <button onClick={handleSave}
              className="flex-1 py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-all"
              style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)', fontFamily: 'Poppins, sans-serif' }}>
              {saved ? <><Check size={15} /> Tersimpan!</> : 'Simpan'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── DELETE CONFIRM ─────────────────────────────────────── */
function DeleteConfirmModal({ book, onClose, onConfirm }: { book: Book; onClose: () => void; onConfirm: () => void }) {
  const [loading, setLoading] = useState(false);
  const handle = () => { setLoading(true); setTimeout(() => { onConfirm(); onClose(); }, 700); };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center">
          <AlertCircle size={36} className="text-red-500" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>Hapus Buku?</h3>
          <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
            Buku <strong>"{book.title}"</strong> akan dihapus permanen dari sistem. Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>
        <div className="flex gap-3 w-full mt-1">
          <button onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}>Batal</button>
          <button onClick={handle}
            className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            style={{ fontFamily: 'Poppins, sans-serif' }}>
            {loading ? <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <><Trash2 size={15} /> Hapus</>}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── SIMPLE BAR CHART (no recharts) ────────────────────── */
function SimpleBarChart({ data }: { data: { month: string; pinjam: number }[] }) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; value: number; month: string } | null>(null);
  const max = Math.max(...data.map(d => d.pinjam));
  const height = 140;
  const barW = 32;
  const gap = 16;
  const paddingLeft = 36;
  const paddingBottom = 24;
  const chartH = height - paddingBottom;
  const totalW = data.length * (barW + gap) - gap + paddingLeft;

  return (
    <div className="relative w-full overflow-x-auto">
      <svg width="100%" viewBox={`0 0 ${totalW} ${height}`} style={{ minWidth: totalW }}>
        {/* Y-axis grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = chartH - ratio * chartH;
          const val = Math.round(ratio * max);
          return (
            <g key={`grid-${ratio}`}>
              <line x1={paddingLeft} y1={y} x2={totalW} y2={y} stroke="#f3f4f6" strokeWidth={1} />
              <text x={paddingLeft - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#9ca3af"
                style={{ fontFamily: 'Inter, sans-serif' }}>{val}</text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const barH = (d.pinjam / max) * chartH;
          const x = paddingLeft + i * (barW + gap);
          const y = chartH - barH;
          const rx = 5;
          return (
            <g key={`bar-${i}`}
              onMouseEnter={e => setTooltip({ x: x + barW / 2, y, value: d.pinjam, month: d.month })}
              onMouseLeave={() => setTooltip(null)}
              style={{ cursor: 'pointer' }}>
              <rect x={x} y={chartH} width={barW} height={0} fill="transparent" />
              <rect x={x} y={y} width={barW} height={barH}
                rx={rx} ry={rx}
                fill={tooltip?.month === d.month ? '#0f2447' : '#1a56db'}
                style={{ transition: 'fill 0.15s' }} />
              <text x={x + barW / 2} y={chartH + 16} textAnchor="middle" fontSize={11} fill="#9ca3af"
                style={{ fontFamily: 'Inter, sans-serif' }}>{d.month}</text>
            </g>
          );
        })}

        {/* Tooltip */}
        {tooltip && (
          <g>
            <rect x={tooltip.x - 28} y={tooltip.y - 30} width={56} height={22} rx={6} fill="#0f2447" />
            <text x={tooltip.x} y={tooltip.y - 15} textAnchor="middle" fontSize={11} fill="white" fontWeight="bold"
              style={{ fontFamily: 'Inter, sans-serif' }}>{tooltip.value}</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ─── MAIN ADMIN DASHBOARD ───────────────────────────────── */
type Tab = 'dashboard' | 'books' | 'borrows';

interface AdminDashboardProps { onLogout: () => void; }

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState(initialBooks);
  const [categoryFilter, setCategoryFilter] = useState<string>('semua');

  const [showAdd, setShowAdd] = useState(false);
  const [editBook, setEditBook] = useState<Book | null>(null);
  const [deleteBook, setDeleteBook] = useState<Book | null>(null);
  const [stockBook, setStockBook] = useState<Book | null>(null);

  const filtered = books.filter(b => {
    const q = query.toLowerCase();
    const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.publisher.toLowerCase().includes(q);
    const matchCat = categoryFilter === 'semua' || b.category === categoryFilter;
    return matchQ && matchCat;
  });

  const handleAddBook = (data: Omit<Book, 'id'> & { id?: string }) => {
    const newBook: Book = { ...data, id: `b${Date.now()}` } as Book;
    setBooks(prev => [newBook, ...prev]);
  };

  const handleEditBook = (data: Omit<Book, 'id'> & { id?: string }) => {
    setBooks(prev => prev.map(b => b.id === data.id ? { ...b, ...data } as Book : b));
  };

  const handleStockUpdate = (id: string, available: number, total: number) => {
    setBooks(prev => prev.map(b => b.id === id ? { ...b, available, total } : b));
  };

  const availableCount = books.reduce((s, b) => s + b.available, 0);
  const borrowedCount = books.reduce((s, b) => s + (b.total - b.available), 0);

  return (
    <div className="min-h-screen flex" style={{ background: '#f0f4fd' }}>
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col h-screen sticky top-0" style={{ background: '#0f2447' }}>
        <div className="px-5 py-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-3">
            <img src={uinLogo} alt="UIN" className="w-9 h-9 object-contain" />
            <div>
              <p className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>PerpusDigi</p>
              <p className="text-blue-300/60 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          <p className="text-blue-400/50 text-xs font-semibold px-2 mb-2 uppercase tracking-wider" style={{ fontFamily: 'Inter, sans-serif' }}>Menu</p>
          {([
            { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
            { id: 'books', icon: BookOpen, label: 'Kelola Buku' },
            { id: 'borrows', icon: Clock, label: 'Peminjaman' },
          ] as const).map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left text-sm font-medium transition-all relative ${tab === id ? 'bg-white/10 text-white' : 'text-blue-200/60 hover:text-blue-100 hover:bg-white/5'}`}
              style={{ fontFamily: 'Inter, sans-serif' }}>
              {tab === id && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-blue-400" />}
              <Icon size={17} />{label}
            </button>
          ))}
        </nav>
        <div className="px-3 pb-5 pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <button onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left text-sm text-blue-200/50 hover:text-red-300 hover:bg-red-500/10 transition-all"
            style={{ fontFamily: 'Inter, sans-serif' }}>
            <LogOut size={17} />Keluar
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div className="bg-white border-b border-gray-100 px-7 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="font-bold text-gray-800 text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {tab === 'dashboard' ? 'Dashboard' : tab === 'books' ? 'Kelola Buku' : 'Data Peminjaman'}
            </h1>
            <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Perpustakaan Digital FST UIN Jakarta</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md" style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)' }}>
              <span className="text-white text-sm font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>A</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>Admin</p>
              <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>admin@uin-jkt.ac.id</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6">
          <AnimatePresence mode="wait">

            {/* ── DASHBOARD TAB ── */}
            {tab === 'dashboard' && (
              <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="grid grid-cols-4 gap-3 mb-5">
                  {[
                    { label: 'Total Buku', value: adminStats.totalBooks.toLocaleString(), icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50', trend: `+${adminStats.booksAddedThisMonth} bln ini` },
                    { label: 'Total Pengguna', value: adminStats.totalUsers.toLocaleString(), icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', trend: `+${adminStats.newUsersThisMonth} bln ini` },
                    { label: 'Dipinjam', value: adminStats.activeBorrows, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Aktif sekarang' },
                    { label: 'Terlambat', value: adminStats.overdueBooks, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', trend: 'Perlu tindakan' },
                  ].map(({ label, value, icon: Icon, color, bg, trend }) => (
                    <div key={label} className="bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm flex items-center gap-3">
                      <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon size={15} className={color} />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-lg font-bold leading-tight ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
                        <p className="text-xs text-gray-500 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                          <TrendingUp size={9} className="text-green-400 flex-shrink-0" />{trend}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {/* Chart */}
                  <div className="col-span-2 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                    <p className="text-sm font-bold text-gray-700 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>Statistik Peminjaman (6 Bulan)</p>
                    <SimpleBarChart data={chartData} />
                  </div>

                  {/* Right column */}
                  <div className="flex flex-col gap-3">
                    {/* Stok */}
                    <div className="bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2.5" style={{ fontFamily: 'Inter, sans-serif' }}>Stok Koleksi</p>
                      <div className="flex gap-2">
                        <div className="flex-1 bg-green-50 rounded-lg px-3 py-2 text-center">
                          <p className="font-bold text-green-600 text-base leading-none" style={{ fontFamily: 'Poppins, sans-serif' }}>{availableCount}</p>
                          <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>Tersedia</p>
                        </div>
                        <div className="flex-1 bg-blue-50 rounded-lg px-3 py-2 text-center">
                          <p className="font-bold text-blue-600 text-base leading-none" style={{ fontFamily: 'Poppins, sans-serif' }}>{borrowedCount}</p>
                          <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>Dipinjam</p>
                        </div>
                      </div>
                    </div>

                    {/* Recent borrows */}
                    <div className="bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm flex-1">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2.5" style={{ fontFamily: 'Inter, sans-serif' }}>Peminjaman Terbaru</p>
                      <div className="flex flex-col gap-2">
                        {recentBorrows.slice(0, 4).map(r => {
                          const cfg = statusCfg[r.status];
                          return (
                            <div key={r.id} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-0.5"
                                style={{ background: r.status === 'active' ? '#1a56db' : r.status === 'returned' ? '#16a34a' : '#dc2626' }} />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-gray-700 truncate leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>{r.user}</p>
                                <p className="text-xs text-gray-400 truncate leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>{r.book}</p>
                              </div>
                              <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md flex-shrink-0 ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── BOOKS TAB ── */}
            {tab === 'books' && (
              <motion.div key="books" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Toolbar */}
                <div className="flex items-center gap-3 mb-5 flex-wrap">
                  <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 border border-gray-200 shadow-sm flex-1 min-w-52">
                    <Search size={15} className="text-gray-400" />
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari judul, penulis, penerbit..."
                      className="text-sm flex-1 focus:outline-none text-gray-700 placeholder-gray-300 bg-transparent"
                      style={{ fontFamily: 'Inter, sans-serif' }} />
                    {query && <button onClick={() => setQuery('')}><X size={14} className="text-gray-300" /></button>}
                  </div>

                  <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-blue-400 shadow-sm capitalize"
                    style={{ fontFamily: 'Inter, sans-serif' }}>
                    <option value="semua">Semua Kategori</option>
                    {categoryOptions.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                  </select>

                  <button onClick={() => setShowAdd(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-bold shadow-md hover:opacity-90 transition-all"
                    style={{ background: 'linear-gradient(135deg, #1a56db, #0f2447)', fontFamily: 'Inter, sans-serif' }}>
                    <Plus size={16} /> Tambah Buku
                  </button>
                </div>

                {/* Summary row */}
                <div className="grid grid-cols-4 gap-3 mb-5">
                  {[
                    { label: 'Total Judul', value: books.length, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Tersedia', value: availableCount, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Dipinjam', value: borrowedCount, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Habis Stok', value: books.filter(b => b.available === 0).length, color: 'text-red-600', bg: 'bg-red-50' },
                  ].map(({ label, value, color, bg }) => (
                    <div key={label} className={`${bg} rounded-2xl p-4 border border-white`}>
                      <p className={`text-xl font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
                      <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                    </div>
                  ))}
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-gray-50 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {filtered.length} buku{query ? ` untuk "${query}"` : ''}
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                      <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                          {['Buku', 'Kategori', 'Tahun', 'Halaman', 'Stok', 'Rating', 'Aksi'].map(h => (
                            <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                          <tr><td colSpan={7} className="text-center py-12 text-gray-400">
                            <Search size={28} className="mx-auto mb-2 text-gray-200" />
                            Tidak ada buku yang sesuai
                          </td></tr>
                        ) : filtered.map(book => (
                          <tr key={book.id} className="hover:bg-gray-50/60 transition-colors">
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-11 rounded-lg flex-shrink-0 shadow-sm" style={{ background: book.coverGradient }} />
                                <div>
                                  <p className="font-semibold text-gray-800 max-w-[180px] truncate">{book.title}</p>
                                  <p className="text-xs text-gray-400">{book.author} · {book.publisher}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="capitalize text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-semibold">{book.category}</span>
                            </td>
                            <td className="px-5 py-3.5 text-gray-500">{book.year}</td>
                            <td className="px-5 py-3.5 text-gray-500">{book.pages} hal</td>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-2">
                                <div className="w-14 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                  <div className="h-full rounded-full transition-all"
                                    style={{ width: `${(book.available / book.total) * 100}%`, background: book.available > 0 ? '#16a34a' : '#ef4444' }} />
                                </div>
                                <span className={`font-semibold text-xs ${book.available > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                  {book.available}/{book.total}
                                </span>
                              </div>
                            </td>
                            <td className="px-5 py-3.5 text-gray-600">⭐ {book.rating}</td>
                            <td className="px-5 py-3.5">
                              <div className="flex gap-1.5">
                                <button onClick={() => setStockBook(book)} title="Kelola Stok"
                                  className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center hover:bg-green-100 transition-colors">
                                  <Package size={13} className="text-green-600" />
                                </button>
                                <button onClick={() => setEditBook(book)} title="Edit Buku"
                                  className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center hover:bg-blue-100 transition-colors">
                                  <Pencil size={13} className="text-blue-600" />
                                </button>
                                <button onClick={() => setDeleteBook(book)} title="Hapus Buku"
                                  className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors">
                                  <Trash2 size={13} className="text-red-500" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── BORROWS TAB ── */}
            {tab === 'borrows' && (
              <motion.div key="borrows" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="grid grid-cols-3 gap-4 mb-5">
                  {[
                    { label: 'Total Peminjaman', value: recentBorrows.length, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Masih Aktif', value: recentBorrows.filter(r => r.status === 'active').length, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Terlambat', value: recentBorrows.filter(r => r.status === 'overdue').length, color: 'text-red-600', bg: 'bg-red-50' },
                  ].map(({ label, value, color, bg }) => (
                    <div key={label} className={`${bg} rounded-2xl p-5 border border-white shadow-sm`}>
                      <p className={`text-2xl font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
                      <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-gray-50">
                    <h3 className="font-bold text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Data Peminjaman</h3>
                  </div>
                  <table className="w-full text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {['Mahasiswa', 'Buku', 'Tgl Pinjam', 'Batas Kembali', 'Status', 'Verifikasi'].map(h => (
                          <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {recentBorrows.map(r => {
                        const cfg = statusCfg[r.status];
                        return (
                          <tr key={r.id} className="hover:bg-gray-50/60 transition-colors">
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-gray-800">{r.user}</p>
                              <p className="text-xs text-gray-400">{r.nim}</p>
                              <a href={`mailto:${r.email}`}
                                className="text-xs text-blue-500 hover:text-blue-700 hover:underline transition-colors"
                                style={{ fontFamily: 'Inter, sans-serif' }}>
                                {r.email}
                              </a>
                            </td>
                            <td className="px-5 py-3.5 text-gray-600 max-w-[200px]"><p className="truncate">{r.book}</p></td>
                            <td className="px-5 py-3.5 text-gray-500">{r.borrowDate}</td>
                            <td className="px-5 py-3.5 text-gray-500">{r.dueDate}</td>
                            <td className="px-5 py-3.5">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              {r.status === 'active' && (
                                <button className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors">
                                  <Check size={13} /> Tandai Kembali
                                </button>
                              )}
                              {r.status === 'overdue' && (
                                <button className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                                  <AlertTriangle size={13} /> Tagih Denda
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showAdd && <BookFormModal onClose={() => setShowAdd(false)} onSave={handleAddBook} />}
        {editBook && <BookFormModal book={editBook} onClose={() => setEditBook(null)} onSave={handleEditBook} />}
        {stockBook && <StockModal book={stockBook} onClose={() => setStockBook(null)} onSave={handleStockUpdate} />}
        {deleteBook && <DeleteConfirmModal book={deleteBook} onClose={() => setDeleteBook(null)} onConfirm={() => setBooks(prev => prev.filter(b => b.id !== deleteBook.id))} />}
      </AnimatePresence>
    </div>
  );
}
