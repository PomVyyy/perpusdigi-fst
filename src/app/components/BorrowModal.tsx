import { useState } from 'react';
import { X, Calendar, CheckCircle, BookOpen, AlertCircle } from 'lucide-react';
import { books, currentUser } from './data';

interface BorrowModalProps {
  bookId: string;
  onClose: () => void;
  onSuccess: () => void;
  isDosen?: boolean;
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function fmt(d: Date) {
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function BorrowModal({ bookId, onClose, onSuccess, isDosen = false }: BorrowModalProps) {
  const book = books.find(b => b.id === bookId);
  const durations = isDosen ? [30, 60, 90] : [3, 7, 14];
  const [duration, setDuration] = useState(isDosen ? 30 : 7);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (!book) return null;

  const today = new Date();
  const dueDate = addDays(today, duration);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1400);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-6"
      onClick={e => !done && e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {done ? (
          <div className="p-8 flex flex-col items-center text-center gap-4">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle size={44} className="text-green-600" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>Peminjaman Berhasil! 🎉</h3>
              <p className="text-gray-500 text-sm mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                Ambil buku di perpustakaan dengan menunjukkan konfirmasi ini
              </p>
            </div>
            <div className="w-full bg-gray-50 rounded-2xl p-4 text-left space-y-2">
              {[
                ['Buku', book.title],
                ['Peminjam', currentUser.name],
                ['NIM', currentUser.nim],
                ['Tgl Pinjam', fmt(today)],
                ['Batas Kembali', fmt(dueDate)],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between">
                  <span className="text-sm text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>{l}</span>
                  <span className="text-sm font-semibold text-gray-700 text-right" style={{ fontFamily: 'Inter, sans-serif' }}>{v}</span>
                </div>
              ))}
            </div>
            <button onClick={onSuccess}
              className="w-full py-3 rounded-xl text-white font-bold shadow-md"
              style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)', fontFamily: 'Poppins, sans-serif' }}>
              Selesai
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>Konfirmasi Peminjaman</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                <X size={16} className="text-gray-500" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              {/* Book */}
              <div className="flex items-center gap-4 bg-gray-50 rounded-2xl p-4">
                <div className="w-14 h-20 rounded-xl shadow-md flex-shrink-0" style={{ background: book.coverGradient }} />
                <div>
                  <p className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{book.title}</p>
                  <p className="text-sm text-gray-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{book.author}</p>
                  <p className="text-xs text-green-600 font-semibold mt-1.5 bg-green-50 px-2 py-0.5 rounded-lg inline-block">
                    {book.available} tersedia
                  </p>
                </div>
              </div>

              {/* Duration */}
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Durasi Peminjaman</p>
                <div className="flex gap-2">
                  {durations.map(d => (
                    <button key={d} onClick={() => setDuration(d)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                        duration === d ? 'text-white shadow-md' : 'bg-gray-100 text-gray-500'
                      }`}
                      style={{
                        background: duration === d
                          ? isDosen ? 'linear-gradient(135deg, #92400e, #d97706)' : 'linear-gradient(135deg, #1a56db, #0f2447)'
                          : undefined,
                        fontFamily: 'Inter, sans-serif',
                      }}>
                      {d} hari
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="bg-blue-50 rounded-2xl p-4 flex items-center justify-around">
                <div className="text-center">
                  <div className="flex items-center gap-1.5 justify-center mb-1">
                    <Calendar size={13} className="text-blue-500" />
                    <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Tanggal Pinjam</p>
                  </div>
                  <p className="font-bold text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{fmt(today)}</p>
                </div>
                <div className="h-8 w-px bg-blue-200" />
                <div className="text-center">
                  <div className="flex items-center gap-1.5 justify-center mb-1">
                    <Calendar size={13} className="text-blue-500" />
                    <p className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>Batas Kembali</p>
                  </div>
                  <p className="font-bold text-gray-700 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{fmt(dueDate)}</p>
                </div>
              </div>

              {/* Warning / privilege note */}
              {isDosen ? (
                <div className="flex items-start gap-2 bg-green-50 rounded-xl p-3 border border-green-200">
                  <CheckCircle size={15} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-green-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Akun dosen <strong>bebas denda</strong> keterlambatan. Bisa diperpanjang kapan saja.
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-2 bg-amber-50 rounded-xl p-3">
                  <AlertCircle size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Denda keterlambatan <strong>Rp2.000/hari</strong>. Kembalikan tepat waktu.
                  </p>
                </div>
              )}

              <button onClick={handleConfirm} disabled={loading}
                className="w-full py-3.5 rounded-xl text-white font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)', fontFamily: 'Poppins, sans-serif' }}>
                {loading ? <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : (
                  <><CheckCircle size={17} /> Konfirmasi</>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
