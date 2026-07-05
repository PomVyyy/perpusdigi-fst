import { CheckCircle, Clock, BookOpen, ShieldCheck } from 'lucide-react';
import { borrowHistory as dosenBorrowHistory } from './data';

const statusCfg = {
  active: { label: 'Aktif', bg: 'bg-blue-50', text: 'text-blue-600', icon: Clock },
  returned: { label: 'Dikembalikan', bg: 'bg-green-50', text: 'text-green-600', icon: CheckCircle },
  overdue: { label: 'Terlambat', bg: 'bg-red-50', text: 'text-red-600', icon: ShieldCheck },
};

function fmtDate(s: string) {
  return new Date(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function DosenHistoryPage() {
  const totalBorrowed = dosenBorrowHistory.length;
  const active = dosenBorrowHistory.filter(r => r.status === 'active').length;
  const returned = dosenBorrowHistory.filter(r => r.status === 'returned').length;

  return (
    <div className="flex-1 overflow-y-auto px-8 py-7">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Riwayat Peminjaman</h1>
        <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
          Rekam jejak peminjaman buku Anda
        </p>
      </div>

      {/* No-fine banner */}
      <div className="flex items-center gap-3 mb-5 px-4 py-3 rounded-2xl border border-green-200 bg-green-50">
        <ShieldCheck size={20} className="text-green-600 flex-shrink-0" />
        <p className="text-sm font-semibold text-green-700" style={{ fontFamily: 'Inter, sans-serif' }}>
          Akun dosen bebas denda keterlambatan — durasi peminjaman hingga 90 hari.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Dipinjam', value: totalBorrowed, color: 'text-gray-700', bg: 'bg-white' },
          { label: 'Sedang Aktif', value: active, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Dikembalikan', value: returned, color: 'text-green-600', bg: 'bg-green-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-2xl p-4 border border-gray-100 shadow-sm`}>
            <p className={`text-2xl font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {['Buku', 'Tanggal Pinjam', 'Batas Kembali', 'Dikembalikan', 'Denda', 'Status'].map(h => (
                <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {dosenBorrowHistory.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-gray-400">
                  <BookOpen size={32} className="mx-auto mb-2 text-gray-200" />
                  Tidak ada data
                </td>
              </tr>
            ) : dosenBorrowHistory.map(r => {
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
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                      <ShieldCheck size={10} />
                      Bebas
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.text}`}>
                      <StatusIcon size={11} />
                      {cfg.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
