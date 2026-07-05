import { useState } from 'react';
import { Plus, CheckCircle, Clock, XCircle, BookOpen, X } from 'lucide-react';
import { pengadaanRequests, PengadaanRequest } from './data';

const statusCfg = {
  approved: { label: 'Disetujui', bg: 'bg-green-50', text: 'text-green-600', icon: CheckCircle },
  pending: { label: 'Menunggu', bg: 'bg-amber-50', text: 'text-amber-600', icon: Clock },
  rejected: { label: 'Ditolak', bg: 'bg-red-50', text: 'text-red-600', icon: XCircle },
};

function fmtDate(s: string) {
  return new Date(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function NewRequestModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (r: Partial<PengadaanRequest>) => void }) {
  const [form, setForm] = useState({ title: '', author: '', publisher: '', reason: '', qty: '1' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...form, qty: parseInt(form.qty) });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(15,36,71,0.5)' }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>Ajukan Pengadaan Buku</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
          {[
            { key: 'title', label: 'Judul Buku', placeholder: 'Masukkan judul buku' },
            { key: 'author', label: 'Penulis', placeholder: 'Nama penulis' },
            { key: 'publisher', label: 'Penerbit', placeholder: 'Nama penerbit' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</label>
              <input
                type="text"
                placeholder={placeholder}
                value={(form as any)[key]}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Jumlah Eksemplar</label>
            <input
              type="number"
              min={1}
              max={20}
              value={form.qty}
              onChange={e => setForm(f => ({ ...f, qty: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1.5" style={{ fontFamily: 'Inter, sans-serif' }}>Alasan Pengadaan</label>
            <textarea
              rows={3}
              placeholder="Jelaskan kebutuhan dan alasan pengadaan buku ini..."
              value={form.reason}
              onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}>
              Batal
            </button>
            <button type="submit"
              className="flex-1 py-3 rounded-xl text-white font-bold text-sm shadow-md transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)', fontFamily: 'Poppins, sans-serif' }}>
              Ajukan Pengadaan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function PengadaanPage() {
  const [requests, setRequests] = useState<PengadaanRequest[]>(pengadaanRequests);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (data: Partial<PengadaanRequest>) => {
    const newReq: PengadaanRequest = {
      id: `p${Date.now()}`,
      title: data.title || '',
      author: data.author || '',
      publisher: data.publisher || '',
      reason: data.reason || '',
      status: 'pending',
      submittedDate: new Date().toISOString().split('T')[0],
      qty: data.qty || 1,
    };
    setRequests(r => [newReq, ...r]);
  };

  const counts = {
    total: requests.length,
    approved: requests.filter(r => r.status === 'approved').length,
    pending: requests.filter(r => r.status === 'pending').length,
    rejected: requests.filter(r => r.status === 'rejected').length,
  };

  return (
    <div className="flex-1 overflow-y-auto px-8 py-7">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>Pengadaan Buku</h1>
          <p className="text-gray-500 text-sm mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
            Ajukan permintaan penambahan koleksi perpustakaan
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md transition-all hover:opacity-90 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #1a56db 0%, #0f2447 100%)', fontFamily: 'Poppins, sans-serif' }}>
          <Plus size={16} />
          Ajukan Pengadaan
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Pengajuan', value: counts.total, color: 'text-gray-700', bg: 'bg-gray-50' },
          { label: 'Disetujui', value: counts.approved, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Menunggu', value: counts.pending, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Ditolak', value: counts.rejected, color: 'text-red-600', bg: 'bg-red-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-2xl p-4 border border-gray-100 shadow-sm`}>
            <p className={`text-2xl font-bold ${color}`} style={{ fontFamily: 'Poppins, sans-serif' }}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Request list */}
      <div className="flex flex-col gap-4">
        {requests.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
            <BookOpen size={40} className="text-gray-200 mx-auto mb-3" />
            <p className="font-bold text-gray-500" style={{ fontFamily: 'Poppins, sans-serif' }}>Belum ada pengajuan</p>
            <p className="text-sm text-gray-400 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>Klik tombol "Ajukan Pengadaan" untuk memulai</p>
          </div>
        ) : (
          requests.map(r => {
            const cfg = statusCfg[r.status];
            const StatusIcon = cfg.icon;
            return (
              <div key={r.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:border-blue-100 transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.text}`}>
                        <StatusIcon size={11} />
                        {cfg.label}
                      </span>
                      <span className="text-xs text-gray-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {fmtDate(r.submittedDate)}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>{r.title}</h3>
                    <p className="text-sm text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {r.author} · {r.publisher}
                    </p>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed bg-gray-50 rounded-xl px-3 py-2"
                      style={{ fontFamily: 'Inter, sans-serif' }}>
                      <span className="font-semibold text-gray-500">Alasan: </span>{r.reason}
                    </p>
                  </div>
                  <div className="text-center flex-shrink-0 bg-blue-50 rounded-xl px-3 py-2">
                    <p className="text-xl font-bold text-blue-600" style={{ fontFamily: 'Poppins, sans-serif' }}>{r.qty}</p>
                    <p className="text-[10px] text-blue-400 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>eksemplar</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showModal && <NewRequestModal onClose={() => setShowModal(false)} onSubmit={handleSubmit} />}
    </div>
  );
}
