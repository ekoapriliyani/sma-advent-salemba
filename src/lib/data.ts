import type { Article, Event, GalleryItem, Achievement, Extracurricular, Downloadable } from './types';

export const articles: Article[] = [
  {
    id: 1,
    title: 'Peringatan Hari Kemerdekaan ke-79 di SMA Advent Salemba',
    slug: 'peringatan-hari-kemerdekaan-ke-79',
    date: '17 Agustus 2024',
    author: 'Tim Jurnalistik',
    image: 'https://placehold.co/600x400.png',
    content: 'SMA Advent Salemba merayakan Hari Kemerdekaan Republik Indonesia yang ke-79 dengan serangkaian acara meriah. Mulai dari upacara bendera yang khidmat, hingga berbagai perlombaan antar kelas yang memupuk semangat sportivitas dan kerjasama. Acara ini bertujuan untuk menumbuhkan rasa cinta tanah air di kalangan siswa.',
    tags: ['kemerdekaan', 'acara', 'sekolah'],
    category: 'Acara Sekolah',
  },
  {
    id: 2,
    title: 'Siswa SMA Advent Salemba Raih Juara 1 Olimpiade Sains Nasional',
    slug: 'juara-olimpiade-sains-nasional',
    date: '10 Agustus 2024',
    author: 'Redaksi',
    image: 'https://placehold.co/600x400.png',
    content: 'Dengan bangga kami umumkan bahwa salah satu siswa kami, Budi Santoso dari kelas XII IPA, berhasil meraih medali emas dalam ajang Olimpiade Sains Nasional (OSN) bidang Fisika. Prestasi ini merupakan buah dari kerja keras dan dedikasi Budi serta bimbingan dari para guru.',
    tags: ['prestasi', 'sains', 'olimpiade'],
    category: 'Prestasi',
  },
  {
    id: 3,
    title: 'Kegiatan Bakti Sosial di Panti Asuhan Kasih Bunda',
    slug: 'bakti-sosial-panti-asuhan',
    date: '28 Juli 2024',
    author: 'OSIS SMA Advent Salemba',
    image: 'https://placehold.co/600x400.png',
    content: 'OSIS SMA Advent Salemba menyelenggarakan kegiatan bakti sosial di Panti Asuhan Kasih Bunda. Para siswa berbagi kebahagiaan dengan anak-anak panti melalui permainan, donasi, dan pertunjukan seni. Kegiatan ini mengajarkan pentingnya kepedulian dan berbagi dengan sesama.',
    tags: ['sosial', 'osis', 'kepedulian'],
    category: 'Kegiatan Siswa',
  },
  {
    id: 4,
    title: 'Workshop "Siap Menghadapi Era Digital" untuk Siswa Kelas XII',
    slug: 'workshop-era-digital',
    date: '20 Juli 2024',
    author: 'Bidang Kesiswaan',
    image: 'https://placehold.co/600x400.png',
    content: 'Menghadapi tantangan masa depan, SMA Advent Salemba mengadakan workshop untuk siswa kelas XII dengan tema "Siap Menghadapi Era Digital". Workshop ini menghadirkan para ahli di bidang teknologi untuk memberikan wawasan tentang karir di dunia digital dan skill yang dibutuhkan.',
    tags: ['workshop', 'karir', 'digital'],
    category: 'Akademik',
  },
];

export const events: Event[] = [
  {
    id: 1,
    title: 'Ujian Tengah Semester Ganjil',
    date: '2024-09-23',
    description: 'Pelaksanaan ujian untuk seluruh siswa kelas X, XI, dan XII.',
  },
  {
    id: 2,
    title: 'LDKS (Latihan Dasar Kepemimpinan Siswa)',
    date: '2024-10-05',
    description: 'Kegiatan pelatihan kepemimpinan untuk pengurus OSIS baru.',
  },
  {
    id: 3,
    title: 'Class Meeting',
    date: '2024-12-16',
    description: 'Perlombaan antar kelas setelah Ujian Akhir Semester.',
  },
];

export const galleryItems: GalleryItem[] = [
  { id: 1, src: 'https://placehold.co/400x400.png', caption: 'Upacara Bendera', category: 'Acara' },
  { id: 2, src: 'https://placehold.co/400x400.png', caption: 'Lomba 17-an', category: 'Acara' },
  { id: 3, src: 'https://placehold.co/400x400.png', caption: 'Tim Basket Putra', category: 'Olahraga' },
  { id: 4, src: 'https://placehold.co/400x400.png', caption: 'Kegiatan Laboratorium', category: 'Akademik' },
  { id: 5, src: 'https://placehold.co/400x400.png', caption: 'Studi Tur ke Museum', category: 'Kegiatan' },
  { id: 6, src: 'https://placehold.co/400x400.png', caption: 'Pentas Seni', category: 'Seni' },
  { id: 7, src: 'https://placehold.co/400x400.png', caption: 'Suasana Kelas', category: 'Akademik' },
  { id: 8, src: 'https://placehold.co/400x400.png', caption: 'Juara Cerdas Cermat', category: 'Prestasi' },
];

export const achievements: Achievement[] = [
    { id: 1, title: 'Juara 1 Lomba Cerdas Cermat', description: 'Tim cerdas cermat berhasil meraih juara pertama tingkat kota.', level: 'Kabupaten/Kota', date: 'Mei 2024' },
    { id: 2, title: 'Medali Emas OSN Fisika', description: 'Siswa kami memenangkan medali emas di Olimpiade Sains Nasional.', level: 'Nasional', date: 'Agustus 2024' },
    { id: 3, title: 'Juara 2 Lomba Debat Bahasa Inggris', description: 'Tim debat menunjukkan kemampuan luar biasa di tingkat provinsi.', level: 'Provinsi', date: 'Juni 2024' },
    { id: 4, title: 'Juara Harapan 1 Lomba Band Pelajar', description: 'Band sekolah unjuk gigi di festival musik antar sekolah.', level: 'Kabupaten/Kota', date: 'Juli 2024' },
];

export const extracurriculars: Extracurricular[] = [
    { id: 1, name: 'Basket', description: 'Mengembangkan bakat olahraga dan kerjasama tim.', icon: 'Basketball' },
    { id: 2, name: 'Pramuka', description: 'Membentuk karakter mandiri dan cinta alam.', icon: 'Campfire' },
    { id: 3, name: 'Jurnalistik', description: 'Mengasah kemampuan menulis dan komunikasi.', icon: 'Newspaper' },
    { id: 4, name: 'Musik', description: 'Menyalurkan kreativitas dalam seni musik.', icon: 'Music' },
];

export const downloadables: Downloadable[] = [
    { id: 1, title: 'Formulir Pendaftaran Siswa Baru', description: 'Formulir untuk calon siswa tahun ajaran 2025/2026.', fileUrl: '#' },
    { id: 2, title: 'Kalender Akademik 2024/2025', description: 'Jadwal kegiatan akademik selama satu tahun.', fileUrl: '#' },
    { id: 3, title: 'Buku Panduan Siswa', description: 'Berisi peraturan dan panduan untuk siswa.', fileUrl: '#' },
];
