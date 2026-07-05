import { useState } from 'react';
import { Clock, CheckCircle, AlertTriangle, BookOpen } from 'lucide-react';
import { borrowHistory } from './data';

type Filter = 'semua' | 'active' | 'returned' | 'overdue';

const statusCfg = {
  active: { label: 'Aktif', bg: 'bg-blue-50', text: 'text-blue-600', icon: Clock },
  returned: { label: 'Dikembalikan', bg: 'bg-green-50', text: 'text-green-600', icon: CheckCircle },
  overdue: { label: 'Terlambat', bg: 'bg-red-50', text: 'text-red-600', icon: AlertTriangle },
};

function fmtDate(s: string) {
  return new Date(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmtShort(s: string) {
  return new Date(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

export function HistoryPage() {
  const [filter, setFilter] = useState<Filter>('semua');
  const data = filter === 'semua' ? borrowHistory : borrowHistory.filter(r => r.status === filter);
  const totalFine = borrowHistory.reduce((s, r) => s + r.fine, 0);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-4 md:px-8 pt-5 md:pt-7 pb-0">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Riwayat Peminjaman</h1>
        <p className="text-gray-500 text-xs md:text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
          Rekam jejak peminjaman buku kamu
        </p>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 mb-4">
          {[
            { label: 'Total Pinjam', value: borrowHistory.length, color: 'text-gray-700', bg: 'bg-white' },
            { label: 'Aktif', value: borrowHistory.filter(r => r.status === 'active').length, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Dikembalikan', value: borrowHistory.filter(r => r.status === 'returned').length, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Total Denda', value: totalFine > 0 ? `Rp${totalFine.toLocaleString('id-ID')}` : 'Bersih', color: totalFine > 0 ? 'text-red-600' : 'text-green-600', bg: totalFine > 0 ? 'bg-red-50' : 'bg-green-50' },
          ].map(({ label, value, color, bg }) => (
            <div key={label} className={`${bg} rounded-2xl p-3 md:p-4 border border-gray-100 shadow-sm`}>
              <p className={`text-lg md:text-2xl font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
              <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(['semua', 'active', 'returned', 'overdue'] as Filter[]).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="flex-shrink-0 px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-xs md:text-sm font-semibold transition-all"
              style={{
                background: filter === f ? 'linear-gradient(135deg, #1a56db, #0f2447)' : '#fff',
                color: filter === f ? '#fff' : '#6b7280',
                border: filter === f ? 'none' : '1px solid #e5e7eb',
                fontFamily: 'Inter, sans-serif',
              }}>
              {f === 'semua' ? 'Semua' : f === 'active' ? '🔵 Aktif' : f === 'returned' ? '✅ Selesai' : '⚠️ Terlambat'}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile: cards */}
      <div className="md:hidden px-4 py-4 flex flex-col gap-3">
        {data.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <BookOpen size={36} className="text-gray-200 mb-3" />
            <p className="text-sm text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Tidak ada data</p>
          </div>
        ) : data.map(r => {
          const cfg = statusCfg[r.status];
          const StatusIcon = cfg.icon;
          return (
            <div key={r.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-14 rounded-xl flex-shrink-0" style={{ background: r.coverGradient }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm text-gray-800 line-clamp-2 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>{r.bookTitle}</p>
                    <span className={`flex-shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>
                      <StatusIcon size={9} />{cfg.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{r.bookAuthor}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-50 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[10px] text-gray-400">Pinjam</p>
                  <p className="text-xs font-semibold text-gray-700">{fmtShort(r.borrowDate)}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Batas</p>
                  <p className="text-xs font-semibold text-gray-700">{fmtShort(r.dueDate)}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Denda</p>
                  <p className={`text-xs font-bold ${r.fine > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {r.fine > 0 ? `Rp${r.fine.toLocaleString('id-ID')}` : '—'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block px-8 py-5">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Buku', 'Tanggal Pinjam', 'Batas Kembali', 'Dikembalikan', 'Denda', 'Status'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-400">
                      <BookOpen size={32} className="mx-auto mb-2 text-gray-200" />Tidak ada data
                    </td>
                  </tr>
                ) : data.map(r => {
                  const cfg = statusCfg[r.status];
                  const StatusIcon = cfg.icon;
                  return (
                    <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-11 rounded-lg flex-shrink-0" style={{ background: r.coverGradient }} />
                          <div>
                            <p className="font-semibold text-gray-800 line-clamp-1">{r.bookTitle}</p>
                            <p className="text-xs text-gray-400">{r.bookAuthor}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{fmtDate(r.borrowDate)}</td>
                      <td className="px-5 py-4 text-gray-600">{fmtDate(r.dueDate)}</td>
                      <td className="px-5 py-4 text-gray-600">{r.returnDate ? fmtDate(r.returnDate) : '—'}</td>
                      <td className="px-5 py-4">
                        {r.fine > 0 ? <span className="text-red-600 font-semibold">Rp{r.fine.toLocaleString('id-ID')}</span>
                          : <span className="text-green-600 font-semibold">—</span>}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.text}`}>
                          <StatusIcon size={11} />{cfg.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
