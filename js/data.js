const KREASI_DATA = {
  employeeProfile: {
    name: 'Dinda Putri',
    code: 'EMP-001',
    employeeNo: 'KRD-2024-018',
    role: 'Desainer antarmuka',
    team: 'Tim Produk & Desain',
    company: 'PT Kreasi Digital',
    joined: '12 Januari 2024',
    email: 'dinda.putri@kreasidigital.co.id',
    manager: 'Nadia Rahma',
    capacity: 40,
    allocated: 32,
    workingHours: 'Senin - Jumat · 09.00-18.00 WIB',
    language: 'Bahasa Indonesia',
    timezone: 'WIB (UTC+7)',
    daily: [7, 7, 6, 6, 6]
  },
  employees: [
    { id: 'EMP-001', name: 'Dinda Putri', role: 'Desainer antarmuka', division: 'Desain produk', projects: 3, tasks: 6, capacity: 40, allocated: 32, daily: [7, 7, 6, 6, 6] },
    { id: 'EMP-002', name: 'Rizky Pratama', role: 'Frontend & Backend Dev', division: 'Development', projects: 4, tasks: 8, capacity: 40, allocated: 38, daily: [8, 8, 8, 7, 7] },
    { id: 'EMP-003', name: 'Alya Safitri', role: 'Visual & Brand Designer', division: 'Creative', projects: 3, tasks: 9, capacity: 40, allocated: 46, daily: [10, 9, 9, 9, 9] },
    { id: 'EMP-004', name: 'Bima Saputra', role: 'Backend Engineer', division: 'Development', projects: 2, tasks: 5, capacity: 40, allocated: 28, daily: [6, 6, 6, 5, 5] },
    { id: 'EMP-005', name: 'Sari Kusuma', role: 'Creative Designer', division: 'Creative', projects: 2, tasks: 4, capacity: 40, allocated: 24, daily: [5, 5, 5, 5, 4] },
    { id: 'EMP-006', name: 'Fajar Ramadhan', role: 'QA Analyst', division: 'Quality Assurance', projects: 3, tasks: 7, capacity: 40, allocated: 36, daily: [8, 7, 7, 7, 7] }
  ],
  projects: [
    { id: 'PRJ-001', name: 'Situs Niaga Digital', category: 'Retail & commerce', members: 'Dinda, Rizky +3', taskCount: 10, progress: 75, start: '02 Nov 2026', deadline: '12 Des 2026', status: 'Sesuai rencana', note: 'Progres berjalan sesuai rencana' },
    { id: 'PRJ-002', name: 'Aplikasi Finansial', category: 'Product development', members: 'Rizky, Bima +4', taskCount: 12, progress: 48, start: '09 Nov 2026', deadline: '23 Des 2026', status: 'Perlu perhatian', note: 'Tinjau kembali prioritas tim' },
    { id: 'PRJ-003', name: 'Identitas Merek Nusantara', category: 'Identitas merek', members: 'Alya, Sari +2', taskCount: 6, progress: 92, start: '19 Okt 2026', deadline: '04 Des 2026', status: 'Sesuai rencana', note: 'Progres berjalan sesuai rencana' },
    { id: 'PRJ-004', name: 'Situs Profil Perusahaan', category: 'Corporate situs', members: 'Bima, Dinda +2', taskCount: 8, progress: 65, start: '02 Nov 2026', deadline: '09 Des 2026', status: 'Sesuai rencana', note: 'Progres berjalan sesuai rencana' },
    { id: 'PRJ-005', name: 'Dasbor Analitik', category: 'Internal platform', members: 'Rizky, Fajar +3', taskCount: 7, progress: 35, start: '16 Nov 2026', deadline: '28 Des 2026', status: 'Terlambat', note: 'Perlu penyesuaian tenggat segera' },
    { id: 'PRJ-006', name: 'Campaign Akhir Tahun', category: 'Digital campaign', members: 'Alya, Sari +3', taskCount: 9, progress: 60, start: '09 Nov 2026', deadline: '18 Des 2026', status: 'Perlu perhatian', note: 'Menunggu persetujuan aset visual' }
  ],
  tasks: [
    { id: 'TSK-101', title: 'Finalisasi antarmuka dasbor', project: 'Situs Niaga Digital', assignee: 'Dinda Putri', complexity: 'Tinggi', estimate: 8, progress: 80, deadline: '30 Nov 2026', deadlineFull: '30 November 2026 17.00 WIB', remaining: 'Hari ini', status: 'Dikerjakan', desc: 'Sempurnakan tampilan dasbor belanja, rapikan jarak antar elemen, dan periksa konsistensi komponen sebelum diserahkan kepada tim pengembang.' },
    { id: 'TSK-102', title: 'Integrasi gerbang pembayaran', project: 'Situs Niaga Digital', assignee: 'Rizky Pratama', complexity: 'Tinggi', estimate: 16, progress: 65, deadline: '01 Des 2026', deadlineFull: '01 Desember 2026 17.00 WIB', remaining: '1 hari lagi', status: 'Berjalan', desc: 'Menghubungkan webhook pembayaran virtual account dan e-wallet.' },
    { id: 'TSK-103', title: 'Tinjauan panduan merek', project: 'Identitas Merek Nusantara', assignee: 'Alya Safitri', complexity: 'Sedang', estimate: 6, progress: 90, deadline: '02 Des 2026', deadlineFull: '02 Desember 2026 17.00 WIB', remaining: '2 hari lagi', status: 'Tinjauan', desc: 'Finalisasi palet warna sekunder dan pedoman tipografi cetak.' },
    { id: 'TSK-104', title: 'Setup API autentikasi', project: 'Aplikasi Finansial', assignee: 'Bima Saputra', complexity: 'Tinggi', estimate: 12, progress: 60, deadline: '04 Des 2026', deadlineFull: '04 Desember 2026 17.00 WIB', remaining: '4 hari lagi', status: 'Berjalan', desc: 'Implementasi JWT refresh token dan pembatasan laju request.' },
    { id: 'TSK-105', title: 'Validasi data laporan', project: 'Dasbor Analitik', assignee: 'Fajar Ramadhan', complexity: 'Rendah', estimate: 4, progress: 30, deadline: '27 Nov 2026', deadlineFull: '27 November 2026 17.00 WIB', remaining: 'Lewat 3 hari', status: 'Terlambat', desc: 'Verifikasi konsistensi agregasi angka pada modul ekspor CSV.' },
    { id: 'TSK-106', title: 'Eksplorasi konsep visual', project: 'Campaign Akhir Tahun', assignee: 'Sari Kusuma', complexity: 'Sedang', estimate: 8, progress: 100, deadline: '30 Nov 2026', deadlineFull: '30 November 2026 17.00 WIB', remaining: 'Selesai', status: 'Selesai', desc: 'Penyusunan 3 opsi key visual utama untuk promosi akhir tahun.' },
    { id: 'TSK-107', title: 'Revisi halaman pembayaran', project: 'Situs Niaga Digital', assignee: 'Dinda Putri', complexity: 'Sedang', estimate: 6, progress: 40, deadline: '02 Des 2026', deadlineFull: '2 Desember 2026 17.00 WIB', remaining: '2 hari lagi', status: 'Dikerjakan', desc: 'Sederhanakan alur pembayaran, perjelas ringkasan pesanan, dan sesuaikan pesan kesalahan berdasarkan hasil pengujian pengguna.' },
    { id: 'TSK-108', title: 'Audit aksesibilitas', project: 'Situs Niaga Digital', assignee: 'Dinda Putri', complexity: 'Sedang', estimate: 4, progress: 20, deadline: '03 Des 2026', deadlineFull: '3 Desember 2026 17.00 WIB', remaining: '3 hari lagi', status: 'Dikerjakan', desc: 'Periksa kontras warna, urutan fokus, dan label formulir pada halaman utama serta halaman pembayaran. Catat temuan untuk tim pengembang.' },
    { id: 'TSK-109', title: 'Desain halaman tentang', project: 'Situs Profil Perusahaan', assignee: 'Dinda Putri', complexity: 'Sedang', estimate: 6, progress: 60, deadline: '04 Des 2026', deadlineFull: '4 Desember 2026 15.00 WIB', remaining: '4 hari lagi', status: 'Dikerjakan', desc: 'Susun halaman tentang perusahaan yang menampilkan profil, nilai perusahaan, dan perjalanan tim dengan hierarki informasi yang jelas.' },
    { id: 'TSK-110', title: 'Tinjauan serah terima desain', project: 'Situs Profil Perusahaan', assignee: 'Dinda Putri', complexity: 'Rendah', estimate: 4, progress: 10, deadline: '04 Des 2026', deadlineFull: '4 Desember 2026 17.00 WIB', remaining: '4 hari lagi', status: 'Dikerjakan', desc: 'Tinjau spesifikasi komponen, lengkapi catatan perilaku, dan pastikan aset desain siap diserahkan kepada tim pengembang.' },
    { id: 'TSK-111', title: 'Riset pola dasbor', project: 'Dasbor Analitik', assignee: 'Dinda Putri', complexity: 'Sedang', estimate: 4, progress: 25, deadline: '07 Des 2026', deadlineFull: '7 Desember 2026 17.00 WIB', remaining: 'Minggu depan', status: 'Dikerjakan', desc: 'Bandingkan pola navigasi dan penyajian metrik dari lima referensi dasbor. Rangkum rekomendasi untuk kebutuhan analitik klien.' }
  ],
  activities: [
    { dot: 'green', title: 'Dinda menyelesaikan kerangka halaman', meta: 'Situs Niaga Digital · 15 menit lalu' },
    { dot: 'blue', title: 'Nadia membagikan 2 tugas baru', meta: 'Aplikasi Finansial · 42 menit lalu' },
    { dot: 'amber', title: 'Alya memperbarui progres tugas', meta: 'Identitas Merek Nusantara · 1 jam lalu' },
    { dot: 'green', title: 'Bima mengunggah hasil revisi', meta: 'Situs Profil Perusahaan · 2 jam lalu' }
  ]
};
