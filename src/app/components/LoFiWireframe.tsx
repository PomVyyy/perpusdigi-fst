import { ArrowLeft } from 'lucide-react';

interface LoFiWireframeProps {
  onBack: () => void;
}

// Primitive wireframe building blocks
const Box = ({ w = '100%', h = 40, r = 4, style = {} }: { w?: string | number; h?: number; r?: number; style?: React.CSSProperties }) => (
  <div style={{ width: w, height: h, borderRadius: r, border: '1.5px solid #bbb', background: '#e8e8e8', flexShrink: 0, ...style }} />
);

const DarkBox = ({ w = '100%', h = 40, r = 4 }: { w?: string | number; h?: number; r?: number }) => (
  <div style={{ width: w, height: h, borderRadius: r, background: '#555', flexShrink: 0 }} />
);

const Line = ({ w = '100%', opacity = 1 }: { w?: string | number; opacity?: number }) => (
  <div style={{ width: w, height: 8, borderRadius: 4, background: '#ccc', opacity, flexShrink: 0 }} />
);

const ShortLine = ({ w = '60%' }: { w?: string }) => (
  <div style={{ width: w, height: 6, borderRadius: 3, background: '#ccc', flexShrink: 0 }} />
);

const Btn = ({ label, dark = false, w = '100%' }: { label: string; dark?: boolean; w?: string }) => (
  <div style={{
    width: w, height: 34, borderRadius: 6,
    border: dark ? 'none' : '1.5px solid #aaa',
    background: dark ? '#555' : '#f0f0f0',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  }}>
    <span style={{ fontSize: 10, color: dark ? '#fff' : '#777', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>{label}</span>
  </div>
);

const Tag = ({ label }: { label: string }) => (
  <div style={{
    padding: '3px 10px', borderRadius: 20, border: '1px solid #bbb', background: '#ececec',
    fontSize: 9, color: '#888', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap', flexShrink: 0,
  }}>{label}</div>
);

const SectionLabel = ({ text }: { text: string }) => (
  <div style={{ fontSize: 10, color: '#aaa', fontFamily: 'Inter, sans-serif', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
    {text}
  </div>
);

const WSidebar = ({ items }: { items: string[] }) => (
  <div style={{ width: 100, background: '#444', borderRadius: 8, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
    <div style={{ height: 28, background: '#666', borderRadius: 4, marginBottom: 6 }} />
    {items.map((item, i) => (
      <div key={i} style={{
        height: 22, borderRadius: 4,
        background: i === 0 ? 'rgba(255,255,255,0.2)' : 'transparent',
        display: 'flex', alignItems: 'center', paddingLeft: 6,
      }}>
        <span style={{ fontSize: 9, color: i === 0 ? '#fff' : '#aaa', fontFamily: 'Inter, sans-serif' }}>{item}</span>
      </div>
    ))}
  </div>
);

const Screen = ({ title, children, wide = false }: { title: string; children: React.ReactNode; wide?: boolean }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ fontSize: 11, fontWeight: 700, color: '#555', fontFamily: 'Inter, sans-serif', textAlign: 'center', marginBottom: 2 }}>{title}</div>
    <div style={{
      width: wide ? 420 : 280,
      minHeight: 200,
      border: '2px solid #bbb',
      borderRadius: 8,
      background: '#f5f5f5',
      padding: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    }}>
      {children}
    </div>
  </div>
);

export function LoFiWireframe({ onBack }: LoFiWireframeProps) {
  return (
    <div style={{ minHeight: '100vh', background: '#fafafa', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid #ddd', background: '#fff', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={onBack} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 8, border: '1px solid #ccc', background: '#f5f5f5', cursor: 'pointer' }}>
          <ArrowLeft size={14} color="#555" />
          <span style={{ fontSize: 12, color: '#555', fontWeight: 600 }}>Kembali</span>
        </button>
        <div>
          <p style={{ fontSize: 16, fontWeight: 700, color: '#333' }}>Lo-Fi Wireframe — Perpustakaan Digital FST UIN Jakarta</p>
          <p style={{ fontSize: 11, color: '#999', marginTop: 1 }}>Low Fidelity Prototype · Grayscale · Layout Sederhana</p>
        </div>
      </div>

      {/* Grid of screens */}
      <div style={{ padding: 32, display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'flex-start', alignItems: 'flex-start' }}>

        {/* 1. Login */}
        <Screen title="1. Halaman Login">
          <DarkBox h={60} r={6} />
          <Line w="70%" />
          <ShortLine w="50%" />
          <div style={{ display: 'flex', gap: 4 }}>
            <Box h={26} r={20} />
            <Box h={26} r={20} />
            <Box h={26} r={20} />
          </div>
          <Box h={30} r={6} />
          <Box h={30} r={6} />
          <Btn label="Masuk" dark />
          <ShortLine w="60%" />
        </Screen>

        {/* 2. Dashboard Mahasiswa */}
        <Screen title="2. Dashboard Mahasiswa" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Katalog', 'Riwayat', 'Notifikasi', 'Profil']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Line w="60%" />
              <div style={{ display: 'flex', gap: 6 }}>
                {[0,1,2,3].map(i => <Box key={i} w="25%" h={50} r={6} />)}
              </div>
              <SectionLabel text="Buku Populer" />
              <div style={{ display: 'flex', gap: 6 }}>
                {[0,1,2].map(i => <Box key={i} w="33%" h={80} r={6} />)}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{ width: '33%', display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Line />
                    <ShortLine />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ width: 80, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <SectionLabel text="Aktif" />
              <Box h={60} r={6} />
              <Box h={60} r={6} />
              <DarkBox h={70} r={6} />
            </div>
          </div>
        </Screen>

        {/* 3. Katalog Buku */}
        <Screen title="3. Katalog Buku" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Katalog', 'Riwayat', 'Notifikasi', 'Profil']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Box h={28} r={20} />
              <div style={{ display: 'flex', gap: 4 }}>
                {['Semua','Tek','Novel','Pend.','Sains'].map(t => <Tag key={t} label={t} />)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 6 }}>
                {[...Array(8)].map((_, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <Box h={70} r={6} />
                    <Line />
                    <ShortLine />
                    <ShortLine w="40%" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Screen>

        {/* 4. Modal Detail Buku */}
        <Screen title="4. Modal Detail Buku">
          <Box h={16} r={4} style={{ background: '#ddd', border: 'none' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <Box w={60} h={88} r={6} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
              <Line />
              <ShortLine />
              <ShortLine w="40%" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 4 }}>
                {[0,1,2,3].map(i => <Box key={i} h={22} r={4} />)}
              </div>
            </div>
          </div>
          <Line />
          <Line opacity={0.6} />
          <Line opacity={0.4} />
          <Btn label="Pinjam Buku" dark />
        </Screen>

        {/* 5. Modal Konfirmasi Pinjam */}
        <Screen title="5. Modal Konfirmasi Pinjam">
          <Box h={16} r={4} style={{ background: '#ddd', border: 'none' }} />
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <Box w={40} h={56} r={6} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Line />
              <ShortLine />
            </div>
          </div>
          <ShortLine w="50%" />
          <div style={{ display: 'flex', gap: 4 }}>
            <Box h={30} r={6} />
            <Box h={30} r={6} />
            <Box h={30} r={6} />
          </div>
          <Box h={40} r={6} />
          <Box h={36} r={6} />
          <Btn label="Konfirmasi Peminjaman" dark />
        </Screen>

        {/* 6. Riwayat Peminjaman */}
        <Screen title="6. Riwayat Peminjaman" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Katalog', 'Riwayat', 'Notifikasi', 'Profil']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Line w="40%" />
              <div style={{ display: 'flex', gap: 6 }}>
                {[0,1,2,3].map(i => <Box key={i} w="25%" h={40} r={6} />)}
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                {['Semua','Aktif','Selesai','Terlambat'].map(t => <Tag key={t} label={t} />)}
              </div>
              <Box h={20} r={4} style={{ background: '#ddd', border: 'none' }} />
              {[0,1,2,3].map(i => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0', borderBottom: '1px solid #e0e0e0' }}>
                  <Box w={24} h={32} r={4} />
                  <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Line />
                    <ShortLine />
                  </div>
                  <ShortLine w="15%" />
                  <ShortLine w="15%" />
                  <Tag label="Status" />
                </div>
              ))}
            </div>
          </div>
        </Screen>

        {/* 7. Notifikasi */}
        <Screen title="7. Notifikasi">
          <Line w="50%" />
          <Box h={20} r={4} style={{ background: '#ddd', border: 'none' }} />
          {[0,1,2,3].map(i => (
            <div key={i} style={{ display: 'flex', gap: 8, padding: '4px 0', borderBottom: '1px solid #e8e8e8' }}>
              <Box w={28} h={28} r={14} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Line />
                <ShortLine />
              </div>
            </div>
          ))}
        </Screen>

        {/* 8. Profil */}
        <Screen title="8. Profil Mahasiswa" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Katalog', 'Riwayat', 'Notifikasi', 'Profil']} />
            <div style={{ flex: 1, display: 'flex', gap: 8 }}>
              <div style={{ width: 80, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, padding: 8, border: '1.5px solid #bbb', borderRadius: 8, background: '#e8e8e8' }}>
                  <Box w={40} h={40} r={8} />
                  <Line />
                  <ShortLine />
                </div>
                <Box h={80} r={8} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Box h={90} r={8} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {['Notifikasi','Keamanan','Bantuan & FAQ','Edit Profil'].map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 8px', border: '1px solid #ddd', borderRadius: 6, background: '#ececec' }}>
                      <Box w={20} h={20} r={4} />
                      <div style={{ flex: 1 }}><Line /></div>
                      <span style={{ color: '#bbb', fontSize: 14 }}>›</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Screen>

        {/* 9. Dashboard Admin */}
        <Screen title="9. Dashboard Admin" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Kelola Buku', 'Peminjaman']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Line w="50%" />
              <div style={{ display: 'flex', gap: 4 }}>
                {[0,1,2,3].map(i => <Box key={i} w="25%" h={36} r={6} />)}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <SectionLabel text="Grafik Peminjaman" />
                  <Box h={80} r={6} />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <SectionLabel text="Stok Rendah" />
                  {[0,1,2].map(i => <Box key={i} h={22} r={4} />)}
                </div>
              </div>
              <SectionLabel text="Peminjaman Terbaru" />
              {[0,1,2].map(i => (
                <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center', borderBottom: '1px solid #e0e0e0', paddingBottom: 4 }}>
                  <Box w={20} h={28} r={3} />
                  <div style={{ flex: 1 }}><Line /></div>
                  <ShortLine w="20%" />
                  <Tag label="Status" />
                </div>
              ))}
            </div>
          </div>
        </Screen>

        {/* 10. Admin Kelola Buku */}
        <Screen title="10. Admin Kelola Buku" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Kelola Buku', 'Peminjaman']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <Box h={28} r={6} />
                <Btn label="+ Tambah Buku" dark w="120px" />
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                {['Semua','Tek','Novel','Pend.'].map(t => <Tag key={t} label={t} />)}
              </div>
              <Box h={18} r={4} style={{ background: '#ddd', border: 'none' }} />
              {[0,1,2,3,4].map(i => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, borderBottom: '1px solid #e8e8e8', paddingBottom: 5 }}>
                  <Box w={22} h={30} r={3} />
                  <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Line />
                    <ShortLine />
                  </div>
                  <Box w={50} h={14} r={20} />
                  <div style={{ display: 'flex', gap: 3 }}>
                    <Box w={20} h={20} r={4} />
                    <Box w={20} h={20} r={4} />
                    <Box w={20} h={20} r={4} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Screen>

        {/* 11. Modal Tambah Buku */}
        <Screen title="11. Modal Tambah Buku">
          <Box h={16} r={4} style={{ background: '#ddd', border: 'none' }} />
          {['Judul','Penulis','ISBN','Penerbit'].map(f => (
            <div key={f} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <ShortLine w="30%" />
              <Box h={26} r={6} />
            </div>
          ))}
          <div style={{ display: 'flex', gap: 4 }}>
            {[0,1,2,3,4,5,6,7].map(i => <Box key={i} w={22} h={22} r={11} />)}
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
            <Btn label="Batal" />
            <Btn label="Simpan" dark />
          </div>
        </Screen>

        {/* 12. Admin Peminjaman */}
        <Screen title="12. Admin Peminjaman" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Kelola Buku', 'Peminjaman']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {[0,1,2].map(i => <Box key={i} w="33%" h={40} r={6} />)}
              </div>
              <Box h={18} r={4} style={{ background: '#ddd', border: 'none' }} />
              {[0,1,2,3,4].map(i => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, borderBottom: '1px solid #e8e8e8', paddingBottom: 5 }}>
                  <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Line />
                    <ShortLine />
                  </div>
                  <ShortLine w="18%" />
                  <ShortLine w="18%" />
                  <Tag label="Status" />
                  <Box w={50} h={20} r={4} />
                </div>
              ))}
            </div>
          </div>
        </Screen>

        {/* 13. Dashboard Dosen */}
        <Screen title="13. Dashboard Dosen" wide>
          <div style={{ display: 'flex', gap: 8, flex: 1 }}>
            <WSidebar items={['Dashboard', 'Katalog', 'Riwayat', 'Pengadaan', 'Profil']} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Line w="50%" />
                <Tag label="⭐ Dosen" />
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                {[0,1,2,3].map(i => <Box key={i} w="25%" h={44} r={6} />)}
              </div>
              <Box h={40} r={6} style={{ border: '1.5px dashed #bbb', background: '#f0f0f0' }} />
              <SectionLabel text="Keistimewaan Dosen" />
              <div style={{ display: 'flex', gap: 4 }}>
                {[0,1,2,3,4,5].map(i => <Box key={i} w="16%" h={50} r={6} />)}
              </div>
            </div>
          </div>
        </Screen>

        {/* 14. Pengadaan Buku Dosen */}
        <Screen title="14. Pengadaan Buku (Dosen)">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Line w="40%" />
            <Btn label="+ Ajukan" dark w="80px" />
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[0,1,2,3].map(i => <Box key={i} w="25%" h={36} r={6} />)}
          </div>
          {[0,1,2].map(i => (
            <div key={i} style={{ border: '1.5px solid #ccc', borderRadius: 8, padding: 8, display: 'flex', gap: 6, background: '#ececec' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  <Tag label="Status" />
                  <ShortLine w="30%" />
                </div>
                <Line />
                <ShortLine />
                <Box h={22} r={4} />
              </div>
              <Box w={36} h={36} r={6} />
            </div>
          ))}
        </Screen>

      </div>
    </div>
  );
}
