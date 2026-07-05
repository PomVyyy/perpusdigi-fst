export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'teknologi' | 'novel' | 'pendidikan' | 'sejarah' | 'sains' | 'bisnis';
  year: number;
  isbn: string;
  pages: number;
  available: number;
  total: number;
  rating: number;
  description: string;
  coverGradient: string;
  coverAccent: string;
  publisher: string;
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  coverGradient: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'active' | 'returned' | 'overdue';
  fine: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'reminder' | 'success' | 'warning' | 'info';
}

export interface User {
  id: string;
  name: string;
  nim: string;
  email: string;
  faculty: string;
  major: string;
  semester: number;
  joinDate: string;
  totalBorrowed: number;
  activeBorrows: number;
}

export interface Dosen {
  id: string;
  name: string;
  nidn: string;
  email: string;
  faculty: string;
  department: string;
  position: string;
  expertise: string;
  joinDate: string;
  totalBorrowed: number;
  activeBorrows: number;
  maxBorrow: number;
  maxDays: number;
}

export const currentDosen: Dosen = {
  id: 'd001',
  name: 'Dr. Ahmad Fauzi, M.Kom.',
  nidn: '0315078801',
  email: 'ahmad.fauzi@uinjkt.ac.id',
  faculty: 'Fakultas Sains dan Teknologi',
  department: 'Teknik Informatika',
  position: 'Lektor Kepala',
  expertise: 'Kecerdasan Buatan & Machine Learning',
  joinDate: '2012-03-01',
  totalBorrowed: 147,
  activeBorrows: 4,
  maxBorrow: 10,
  maxDays: 90,
};

export const dosenBorrowHistory: BorrowRecord[] = [
  {
    id: 'db001',
    bookId: '1',
    bookTitle: 'Artificial Intelligence: A Modern Approach',
    bookAuthor: 'Stuart Russell & Peter Norvig',
    coverGradient: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
    borrowDate: '2025-05-01',
    dueDate: '2025-07-29',
    status: 'active',
    fine: 0,
  },
  {
    id: 'db002',
    bookId: '2',
    bookTitle: 'Deep Learning',
    bookAuthor: 'Ian Goodfellow',
    coverGradient: 'linear-gradient(135deg, #0f2447 0%, #1a56db 100%)',
    borrowDate: '2025-04-10',
    dueDate: '2025-07-08',
    status: 'active',
    fine: 0,
  },
  {
    id: 'db003',
    bookId: '3',
    bookTitle: 'Pattern Recognition and Machine Learning',
    bookAuthor: 'Christopher Bishop',
    coverGradient: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
    borrowDate: '2025-01-15',
    dueDate: '2025-04-14',
    returnDate: '2025-04-10',
    status: 'returned',
    fine: 0,
  },
  {
    id: 'db004',
    bookId: '4',
    bookTitle: 'Algoritma & Pemrograman',
    bookAuthor: 'Rinaldi Munir',
    coverGradient: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
    borrowDate: '2024-11-20',
    dueDate: '2025-02-17',
    returnDate: '2025-02-15',
    status: 'returned',
    fine: 0,
  },
];

export interface PengadaanRequest {
  id: string;
  title: string;
  author: string;
  publisher: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  qty: number;
}

export const pengadaanRequests: PengadaanRequest[] = [
  {
    id: 'p001',
    title: 'Large Language Models: A Deep Dive',
    author: 'Santosh Dawara',
    publisher: "O'Reilly Media",
    reason: 'Referensi mata kuliah Pemrosesan Bahasa Alami semester ganjil 2025/2026',
    status: 'approved',
    submittedDate: '2025-04-10',
    qty: 3,
  },
  {
    id: 'p002',
    title: 'Reinforcement Learning: An Introduction',
    author: 'Richard Sutton & Andrew Barto',
    publisher: 'MIT Press',
    reason: 'Mendukung penelitian mahasiswa S1 bidang AI',
    status: 'pending',
    submittedDate: '2025-06-01',
    qty: 2,
  },
  {
    id: 'p003',
    title: 'Graph Neural Networks',
    author: 'Lingfei Wu et al.',
    publisher: 'Cambridge University Press',
    reason: 'Referensi riset tesis mahasiswa bimbingan',
    status: 'rejected',
    submittedDate: '2025-03-05',
    qty: 1,
  },
];

export const currentUser: User = {
  id: 'u001',
  name: 'Rizqy Febrian Arbama',
  nim: '12409011050119',
  email: 'rizqy.febrian24@mhs.uinjkt.ac.id',
  faculty: 'Fakultas Sains dan Teknologi',
  major: 'Teknik Informatika',
  semester: 4,
  joinDate: '2023-09-01',
  totalBorrowed: 23,
  activeBorrows: 2,
};

export const books: Book[] = [
  {
    id: '1',
    title: 'Algoritma & Pemrograman',
    author: 'Rinaldi Munir',
    category: 'teknologi',
    year: 2022,
    isbn: '978-602-234-234-1',
    pages: 456,
    available: 3,
    total: 5,
    rating: 4.8,
    description: 'Buku teks unggulan yang membahas konsep algoritma secara mendalam, mulai dari struktur data, rekursi, algoritma pengurutan, pencarian, hingga teknik pemrograman tingkat lanjut. Disajikan dengan bahasa yang mudah dipahami dan dilengkapi latihan soal di setiap bab.',
    coverGradient: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
    coverAccent: '#34d399',
    publisher: 'Penerbit Informatika',
  },
  {
    id: '2',
    title: 'Bumi Manusia',
    author: 'Pramoedya Ananta Toer',
    category: 'novel',
    year: 2019,
    isbn: '978-979-630-019-5',
    pages: 535,
    available: 1,
    total: 4,
    rating: 4.9,
    description: 'Novel masterpiece karya Pramoedya Ananta Toer yang mengisahkan perjalanan hidup Minke, pemuda pribumi berpendidikan Belanda yang hidup di era kolonialisme. Karya monumental ini mempertanyakan identitas, keadilan, dan perjuangan melawan penindasan di masa penjajahan.',
    coverGradient: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)',
    coverAccent: '#a78bfa',
    publisher: 'Hasta Mitra',
  },
  {
    id: '3',
    title: 'Kalkulus Edisi 9',
    author: 'Howard Anton',
    category: 'pendidikan',
    year: 2021,
    isbn: '978-602-244-345-2',
    pages: 862,
    available: 0,
    total: 6,
    rating: 4.5,
    description: 'Referensi kalkulus terlengkap yang mencakup kalkulus diferensial, integral, dan multivariabel. Dilengkapi dengan ribuan contoh soal, latihan bervariasi, dan aplikasi dalam bidang teknik, fisika, dan ekonomi. Edisi terbaru dengan penyempurnaan pada visualisasi konsep.',
    coverGradient: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
    coverAccent: '#93c5fd',
    publisher: 'Erlangga',
  },
  {
    id: '4',
    title: 'Sejarah Indonesia Modern',
    author: 'M.C. Ricklefs',
    category: 'sejarah',
    year: 2020,
    isbn: '978-979-741-034-6',
    pages: 612,
    available: 4,
    total: 4,
    rating: 4.6,
    description: 'Karya komprehensif yang menelusuri sejarah Indonesia dari masa kesultanan abad ke-17 hingga era reformasi. Ditulis oleh pakar sejarah Asia Tenggara terkemuka, buku ini menganalisis perkembangan politik, ekonomi, sosial, dan budaya Indonesia dengan pendekatan yang kritis dan objektif.',
    coverGradient: 'linear-gradient(135deg, #d97706 0%, #dc2626 100%)',
    coverAccent: '#fcd34d',
    publisher: 'Serambi',
  },
  {
    id: '5',
    title: 'Fisika Dasar Jilid 1',
    author: 'David Halliday & Robert Resnick',
    category: 'sains',
    year: 2022,
    isbn: '978-602-298-456-7',
    pages: 720,
    available: 2,
    total: 8,
    rating: 4.7,
    description: 'Buku fisika dasar paling komprehensif yang digunakan oleh universitas-universitas ternama di seluruh dunia. Mencakup mekanika klasik, termodinamika, gelombang, dan optika. Setiap konsep dijelaskan dengan eksperimen nyata dan aplikasi modern dalam teknologi.',
    coverGradient: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)',
    coverAccent: '#67e8f9',
    publisher: 'Erlangga',
  },
  {
    id: '6',
    title: 'Manajemen Strategi',
    author: 'Fred R. David',
    category: 'bisnis',
    year: 2021,
    isbn: '978-602-244-678-9',
    pages: 489,
    available: 5,
    total: 5,
    rating: 4.4,
    description: 'Panduan lengkap manajemen strategi untuk bisnis modern. Mencakup analisis SWOT, Porter\'s Five Forces, balanced scorecard, dan strategi implementasi. Dilengkapi dengan studi kasus perusahaan global dan lokal yang relevan dengan kondisi bisnis Indonesia.',
    coverGradient: 'linear-gradient(135deg, #475569 0%, #1e293b 100%)',
    coverAccent: '#94a3b8',
    publisher: 'Salemba Empat',
  },
  {
    id: '7',
    title: 'Laskar Pelangi',
    author: 'Andrea Hirata',
    category: 'novel',
    year: 2018,
    isbn: '978-979-788-015-0',
    pages: 534,
    available: 2,
    total: 6,
    rating: 4.8,
    description: 'Novel inspiratif tentang sepuluh anak dari keluarga miskin di Belitung yang berjuang menggapai pendidikan dengan penuh semangat. Kisah persahabatan Ikal dan kawan-kawannya mengajarkan bahwa mimpi bisa menjadi kenyataan asalkan ada kemauan dan cinta untuk belajar.',
    coverGradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    coverAccent: '#fde68a',
    publisher: 'Bentang Pustaka',
  },
  {
    id: '8',
    title: 'Basis Data Relasional',
    author: 'Fathansyah',
    category: 'teknologi',
    year: 2023,
    isbn: '978-602-234-789-0',
    pages: 398,
    available: 4,
    total: 5,
    rating: 4.6,
    description: 'Rujukan utama mata kuliah basis data yang membahas konsep perancangan basis data, model relasional, normalisasi, SQL, dan implementasi sistem manajemen basis data. Dilengkapi dengan praktikum menggunakan MySQL dan PostgreSQL.',
    coverGradient: 'linear-gradient(135deg, #16a34a 0%, #0d9488 100%)',
    coverAccent: '#6ee7b7',
    publisher: 'Informatika',
  },
  {
    id: '9',
    title: 'Pengantar Ilmu Ekonomi',
    author: 'N. Gregory Mankiw',
    category: 'bisnis',
    year: 2021,
    isbn: '978-979-741-567-9',
    pages: 784,
    available: 3,
    total: 7,
    rating: 4.5,
    description: 'Buku teks ekonomi paling banyak digunakan di dunia akademis. Menjelaskan prinsip-prinsip ekonomi mikro dan makro dengan cara yang sederhana dan menarik. Dilengkapi dengan data terkini, studi kasus, dan diskusi kebijakan ekonomi kontemporer.',
    coverGradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
    coverAccent: '#7dd3fc',
    publisher: 'Erlangga',
  },
  {
    id: '10',
    title: 'Ilmu Komunikasi',
    author: 'Onong Uchjana Effendy',
    category: 'pendidikan',
    year: 2020,
    isbn: '978-979-519-234-5',
    pages: 345,
    available: 6,
    total: 6,
    rating: 4.3,
    description: 'Buku panduan ilmu komunikasi yang komprehensif untuk mahasiswa. Membahas teori komunikasi, komunikasi massa, komunikasi organisasi, dan perkembangan media digital. Sangat relevan di era informasi saat ini.',
    coverGradient: 'linear-gradient(135deg, #9333ea 0%, #6d28d9 100%)',
    coverAccent: '#c4b5fd',
    publisher: 'Remaja Rosdakarya',
  },
  {
    id: '11',
    title: 'Pemrograman Web Laravel',
    author: 'Ahmad Fauzi',
    category: 'teknologi',
    year: 2023,
    isbn: '978-602-234-901-2',
    pages: 312,
    available: 2,
    total: 3,
    rating: 4.7,
    description: 'Panduan lengkap pengembangan aplikasi web menggunakan framework Laravel. Mulai dari instalasi, routing, MVC, Eloquent ORM, authentication, hingga deployment. Cocok untuk mahasiswa dan programmer yang ingin membangun aplikasi web modern.',
    coverGradient: 'linear-gradient(135deg, #dc2626 0%, #9f1239 100%)',
    coverAccent: '#fca5a5',
    publisher: 'Andi Offset',
  },
  {
    id: '12',
    title: 'Kimia Dasar Jilid 2',
    author: 'Raymond Chang',
    category: 'sains',
    year: 2022,
    isbn: '978-602-298-567-8',
    pages: 680,
    available: 1,
    total: 5,
    rating: 4.4,
    description: 'Kelanjutan dari Kimia Dasar Jilid 1 yang membahas kesetimbangan kimia, termodinamika, elektrokimia, kinetika reaksi, dan kimia inti. Dilengkapi latihan soal berstandar internasional dan aplikasi dalam industri.',
    coverGradient: 'linear-gradient(135deg, #0f766e 0%, #0d9488 100%)',
    coverAccent: '#5eead4',
    publisher: 'Erlangga',
  },
];

export const borrowHistory: BorrowRecord[] = [
  {
    id: 'b001',
    bookId: '1',
    bookTitle: 'Algoritma & Pemrograman',
    bookAuthor: 'Rinaldi Munir',
    coverGradient: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
    borrowDate: '2024-11-10',
    dueDate: '2024-11-24',
    status: 'active',
    fine: 0,
  },
  {
    id: 'b002',
    bookId: '7',
    bookTitle: 'Laskar Pelangi',
    bookAuthor: 'Andrea Hirata',
    coverGradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    borrowDate: '2024-11-05',
    dueDate: '2024-11-19',
    returnDate: '2024-11-17',
    status: 'returned',
    fine: 0,
  },
  {
    id: 'b003',
    bookId: '3',
    bookTitle: 'Kalkulus Edisi 9',
    bookAuthor: 'Howard Anton',
    coverGradient: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
    borrowDate: '2024-10-15',
    dueDate: '2024-10-29',
    returnDate: '2024-11-02',
    status: 'returned',
    fine: 12000,
  },
  {
    id: 'b004',
    bookId: '5',
    bookTitle: 'Fisika Dasar Jilid 1',
    bookAuthor: 'David Halliday',
    coverGradient: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)',
    borrowDate: '2024-11-12',
    dueDate: '2024-11-26',
    status: 'active',
    fine: 0,
  },
  {
    id: 'b005',
    bookId: '2',
    bookTitle: 'Bumi Manusia',
    bookAuthor: 'Pramoedya Ananta Toer',
    coverGradient: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)',
    borrowDate: '2024-09-20',
    dueDate: '2024-10-04',
    returnDate: '2024-10-04',
    status: 'returned',
    fine: 0,
  },
];

export const notifications: Notification[] = [
  {
    id: 'n001',
    title: 'Pengingat Pengembalian',
    message: 'Buku "Algoritma & Pemrograman" harus dikembalikan dalam 3 hari. Jangan lupa!',
    time: '2 jam lalu',
    read: false,
    type: 'reminder',
  },
  {
    id: 'n002',
    title: 'Peminjaman Berhasil',
    message: 'Buku "Fisika Dasar Jilid 1" berhasil dipinjam. Batas pengembalian: 26 Nov 2024.',
    time: '1 hari lalu',
    read: false,
    type: 'success',
  },
  {
    id: 'n003',
    title: 'Buku Tersedia Kembali',
    message: 'Buku "Machine Learning dengan Python" yang kamu tunggu kini sudah tersedia.',
    time: '2 hari lalu',
    read: true,
    type: 'info',
  },
  {
    id: 'n004',
    title: 'Denda Terlambat',
    message: 'Kamu memiliki denda Rp12.000 dari keterlambatan pengembalian "Kalkulus Edisi 9".',
    time: '5 hari lalu',
    read: true,
    type: 'warning',
  },
  {
    id: 'n005',
    title: 'Selamat Datang!',
    message: 'Selamat bergabung di PerpusDigi. Temukan ribuan buku untuk mendukung perjalanan akademismu.',
    time: '3 tahun lalu',
    read: true,
    type: 'info',
  },
];

export const adminStats = {
  totalBooks: 1248,
  totalUsers: 3421,
  activeBorrows: 187,
  overdueBooks: 23,
  booksAddedThisMonth: 42,
  newUsersThisMonth: 156,
};

export const recentBorrows = [
  { id: 'rb001', user: 'Siti Rahayu', nim: '2022110045', email: 'siti.rahayu22@mhs.uinjkt.ac.id', book: 'Algoritma & Pemrograman', borrowDate: '28 Nov 2024', dueDate: '12 Des 2024', status: 'active' },
  { id: 'rb002', user: 'Budi Santoso', nim: '2021110023', email: 'budi.santoso21@mhs.uinjkt.ac.id', book: 'Bumi Manusia', borrowDate: '27 Nov 2024', dueDate: '11 Des 2024', status: 'active' },
  { id: 'rb003', user: 'Dewi Permata', nim: '2023110067', email: 'dewi.permata23@mhs.uinjkt.ac.id', book: 'Kalkulus Edisi 9', borrowDate: '25 Nov 2024', dueDate: '09 Des 2024', status: 'overdue' },
  { id: 'rb004', user: 'Ahmad Rifai', nim: '2020110089', email: 'ahmad.rifai20@mhs.uinjkt.ac.id', book: 'Fisika Dasar Jilid 1', borrowDate: '24 Nov 2024', dueDate: '08 Des 2024', status: 'active' },
  { id: 'rb005', user: 'Rina Oktavia', nim: '2022110102', email: 'rina.oktavia22@mhs.uinjkt.ac.id', book: 'Laskar Pelangi', borrowDate: '22 Nov 2024', dueDate: '06 Des 2024', status: 'returned' },
];
