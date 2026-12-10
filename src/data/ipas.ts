import { SubjectData } from '../types';

export const ipasData: SubjectData = {
  id: 'ipas',
  name: 'IPAS',
  shortName: 'IPAS',
  tagline: 'Sains, Tubuh Manusia, Bumi, Energi, & Sosial',
  theme: {
    accentHex: '#0284C7',
    accentBg: 'bg-sky-600',
    accentBgHover: 'hover:bg-sky-700',
    accentSoft: 'bg-sky-50',
    accentBorder: 'border-sky-200',
    accentText: 'text-sky-700',
    ringColor: 'focus-visible:ring-sky-500',
  },
  topics: [
    {
      id: 'ipas-gerak',
      title: 'Sistem Gerak & Sendi Manusia',
      indicator: 'Fungsi tulang, otot, dan jenis sendi pada tubuh manusia',
      summary:
        'Tubuh kita bisa bergerak karena kerja sama antara rangka (tulang) sebagai alat gerak pasif, otot sebagai alat gerak aktif, serta sendi yang menghubungkan antartulang.',
      keyPoints: [
        'Tulang berfungsi menopang tubuh, melindungi organ dalam (seperti tengkorak melindungi otak), dan tempat melekatnya otot.',
        'Otot bekerja dengan cara berkontraksi (memendek/menegang) dan berelaksasi (memanjang/mengendur).',
        'Sendi engsel bergerak satu arah (siku dan lutut), sendi peluru ke segala arah (bahu dan pinggul), dan sendi putar memutar (leher).',
      ],
      exampleBox: {
        label: 'Contoh Soal Cerdas Cermat',
        content:
          'Saat kamu menekuk lengan untuk mengangkat buku, otot bisep berkontraksi dan sendi engsel pada siku bekerja menggerakkan lengan bawah satu arah.',
      },
    },
    {
      id: 'ipas-geografi-laut',
      title: 'Geografi & Zonasi Hukum Laut Indonesia',
      indicator: 'Letak geografis/astronomis, batas negara, Laut Teritorial, ZEE, dan Landas Kontinen',
      summary:
        'Indonesia terletak di antara dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik), dan memiliki wilayah laut luas yang diatur hukum laut internasional.',
      keyPoints: [
        'Letak astronomis Indonesia: 6° LU – 11° LS dan 95° BT – 141° BT (beriklim tropis dan terbagi 3 zona waktu: WIB, WITA, WIT).',
        'Laut Teritorial: 12 mil laut dari garis dasar pantai; Indonesia punya kedaulatan penuh atas laut, dasar laut, dan udara di atasnya.',
        'Zona Ekonomi Eksklusif (ZEE): 200 mil laut; Indonesia berhak mengelola sumber daya ikan dan mineral di dalamnya.',
        'Landas Kontinen: kelanjutan dasar laut daratan Indonesia paling jauh 200 mil (atau sampai batas perjanjian negara tetangga).',
      ],
      exampleBox: {
        label: 'Batas Darat & Negara Tetangga',
        content:
          'Indonesia berbatasan darat langsung dengan Malaysia (Kalimantan), Papua Nugini (Papua), dan Timor Leste (Nusa Tenggara Timur).',
      },
    },
    {
      id: 'ipas-asean-global',
      title: 'Peran ASEAN & Menghadapi Globalisasi',
      indicator: 'Anggota, tujuan, kerja sama ASEAN, serta dampak globalisasi',
      summary:
        'ASEAN didirikan pada 8 Agustus 1967 di Bangkok untuk menjaga perdamaian, pertumbuhan ekonomi, dan kerja sama sosial budaya di Asia Tenggara di tengah era globalisasi.',
      keyPoints: [
        'Lima negara pendiri ASEAN: Indonesia, Malaysia, Singapura, Thailand, dan Filipina (kini beranggotakan 10 negara + Timor Leste dalam proses penuh).',
        'Dampak positif globalisasi: pertukaran ilmu pengetahuan lebih cepat, teknologi maju, dan peluang ekspor produk lokal.',
        'Sikap bijak menghadapi globalisasi: mencintai produk dalam negeri, menyaring budaya asing sesuai Pancasila, dan menjaga jati diri bangsa.',
      ],
      exampleBox: {
        label: 'Ingat Selalu!',
        content:
          'Kerja sama nyata ASEAN misalnya pertukaran pelajar, kawasan bebas tarif (AFTA), serta penanggulangan bencana bersama.',
      },
    },
    {
      id: 'ipas-energi',
      title: 'Transformasi & Konservasi Energi',
      indicator: 'Perubahan energi, transfer energi kompleks, dan energi fosil vs terbarukan',
      summary:
        'Energi tidak dapat diciptakan atau dimusnahkan, tetapi dapat berubah bentuk untuk membantu aktivitas manusia setiap hari.',
      keyPoints: [
        'Contoh perubahan energi: setrika (listrik → panas), panel surya (cahaya matahari → listrik), kipas angin (listrik → gerak).',
        'Energi fosil (batu bara, minyak bumi, gas alam) jumlahnya terbatas dan menghasilkan emisi karbon penyebab pemanasan global.',
        'Energi terbarukan (matahari, angin, air, panas bumi) ramah lingkungan, berkelanjutan, dan membantu mengatasi krisis energi.',
      ],
      exampleBox: {
        label: 'Aksi Konservasi Harian',
        content:
          'Mematikan lampu saat siang hari dan memilih transportasi umum adalah langkah nyata menghemat energi fosil.',
      },
    },
    {
      id: 'ipas-astronomi',
      title: 'Astronomi: Rotasi & Revolusi Bumi',
      indicator: 'Pengaruh pergerakan Bumi terhadap fenomena alam di Bumi',
      summary:
        'Bumi melakukan dua gerak sekaligus: berputar pada porosnya (rotasi) dan mengelilingi Matahari (revolusi), yang memengaruhi kehidupan sehari-hari.',
      keyPoints: [
        'Rotasi Bumi (±24 jam) menyebabkan terjadinya siang dan malam, gerak semu harian Matahari dari timur ke barat, dan perbedaan waktu.',
        'Revolusi Bumi (365¼ hari) bersama kemiringan sumbu 23,5° menyebabkan perubahan musim dan perbedaan lamanya siang dan malam.',
        'Perubahan posisi Bulan mengelilingi Bumi menyebabkan fase bulan (bulan baru, sabit, purnama) serta pasang surut air laut.',
      ],
      exampleBox: {
        label: 'Tip Cepat Membedakan',
        content:
          'ROtasi = poROs (24 jam → siang/malam). REvolusi = mengELilingi Matahari (1 tahun → pergantian musim).',
      },
    },
    {
      id: 'ipas-ekosistem-sejarah',
      title: 'Ekosistem, Pubertas, & Sejarah Kemerdekaan',
      indicator: 'Keseimbangan ekosistem, perkembangan pubertas, serta perjuangan tokoh kemerdekaan',
      summary:
        'Makhluk hidup saling bergantung dalam ekosistem, manusia mengalami masa pubertas menuju dewasa, dan kemerdekaan Indonesia diraih lewat perjuangan panjang para pahlawan.',
      keyPoints: [
        'Ekosistem seimbang jika rantai makanan (produsen → konsumen → pengurai) tidak terganggu penebangan liar atau pencemaran.',
        'Masa pubertas ditandai perubahan fisik dan pematangan organ reproduksi; penting menjaga kebersihan diri dan pergaulan sehat.',
        'Menjelang Proklamasi 17 Agustus 1945 terjadi peristiwa Rengasdengklok agar golongan muda dan tua sepakat memproklamasikan kemerdekaan tanpa campur tangan Jepang.',
      ],
      exampleBox: {
        label: 'Tokoh Perjuangan Daerah',
        content:
          'Pangeran Diponegoro (Jawa), Imam Bonjol (Sumatra Barat), Pattimura (Maluku), dan Cut Nyak Dien (Aceh) gigih melawan penjajah.',
      },
    },
  ],
  diagramTitle: 'Diagram Sistem Gerak & Sendi Manusia',
  diagramSubtitle: 'Klik titik bernomor untuk mengenal fungsi tulang, sendi, dan otot',
  diagramHotspots: [
    {
      id: 'hs-tengkorak',
      number: 1,
      x: 50,
      y: 16,
      name: 'Tulang Tengkorak',
      role: 'Pelindung Otak & Organ Indra',
      detail:
        'Tersusun dari tulang pipih yang kuat dan saling menyatu melalui sendi mati (sinartrosis) untuk melindungi otak, mata, dan telinga.',
    },
    {
      id: 'hs-putar',
      number: 2,
      x: 50,
      y: 28,
      name: 'Sendi Putar (Leher)',
      role: 'Gerak Memutar Kepala',
      detail:
        'Menghubungkan tulang tengkorak dengan tulang leher (atlas), sehingga kepala dapat menoleh ke kiri, kanan, dan memutar.',
    },
    {
      id: 'hs-peluru',
      number: 3,
      x: 33,
      y: 36,
      name: 'Sendi Peluru (Bahu)',
      role: 'Gerak ke Segala Arah',
      detail:
        'Ujung tulang berbentuk bulat masuk ke mangkuk tulang belikat. Sendi ini memungkinkan lengan diayunkan berputar ke segala arah.',
    },
    {
      id: 'hs-otot',
      number: 4,
      x: 27,
      y: 48,
      name: 'Otot Bisep & Trisep',
      role: 'Alat Gerak Aktif',
      detail:
        'Otot bekerja secara berlawanan (antagonis). Saat lengan ditekuk, otot bisep berkontraksi (mengencang) dan trisep berelaksasi.',
    },
    {
      id: 'hs-engsel',
      number: 5,
      x: 72,
      y: 54,
      name: 'Sendi Engsel (Siku)',
      role: 'Gerak Satu Arah',
      detail:
        'Bekerja seperti engsel pintu yang hanya dapat membuka dan menutup satu arah, terdapat pada siku tangan serta lutut kaki.',
    },
    {
      id: 'hs-betis',
      number: 6,
      x: 42,
      y: 79,
      name: 'Tulang Paha & Kering',
      role: 'Penopang Berat Tubuh',
      detail:
        'Merupakan tulang pipa terkuat dalam tubuh untuk berdiri, berjalan, melompat, dan memproduksi sel darah merah di sumsumnya.',
    },
  ],
  dragTitle: 'Pasangkan Label Sistem Gerak ke Posisi Tepat',
  dragInstruction: 'Seret atau ketuk nama bagian tubuh, lalu tempelkan pada titik diagram yang sesuai.',
  dragTargets: [
    {
      id: 'dd-tengkorak',
      label: 'Tulang Tengkorak',
      x: 50,
      y: 14,
      hint: 'Melindungi otak di kepala',
    },
    {
      id: 'dd-putar',
      label: 'Sendi Putar',
      x: 50,
      y: 28,
      hint: 'Menggeleng dan menoleh di leher',
    },
    {
      id: 'dd-peluru',
      label: 'Sendi Peluru',
      x: 29,
      y: 37,
      hint: 'Gerak segala arah di bahu',
    },
    {
      id: 'dd-otot',
      label: 'Otot Bisep',
      x: 24,
      y: 50,
      hint: 'Alat gerak aktif di lengan atas',
    },
    {
      id: 'dd-engsel',
      label: 'Sendi Engsel',
      x: 74,
      y: 53,
      hint: 'Gerak satu arah di siku',
    },
  ],
  simulationTitle: 'Simulasi Transformasi & Konservasi Energi Surya',
  simulationSubtitle: 'Lihat bagaimana cahaya Matahari diubah menjadi energi listrik ramah lingkungan',
  simulationStages: [
    {
      step: 1,
      title: 'Tahap 1 · Energi Cahaya Matahari',
      badge: 'Sumber Terbarukan',
      description:
        'Matahari memancarkan energi cahaya dan panas ke Bumi secara terus-menerus tanpa menghasilkan polusi atau emisi karbon.',
      keyTakeaway: 'Energi surya adalah energi terbarukan yang melimpah sepanjang tahun di Indonesia.',
    },
    {
      step: 2,
      title: 'Tahap 2 · Penangkapan oleh Panel Surya',
      badge: 'Cahaya → Listrik',
      description:
        'Sel fotovoltaik pada panel surya menyerap foton cahaya matahari lalu mengubahnya langsung menjadi arus listrik searah (DC).',
      keyTakeaway: 'Terjadi transformasi langsung: Energi Cahaya berubah menjadi Energi Listrik.',
    },
    {
      step: 3,
      title: 'Tahap 3 · Penyimpanan di Baterai & Inverter',
      badge: 'Listrik → Kimia → Listrik',
      description:
        'Listrik disimpan sebagai energi kimia di dalam baterai agar tetap bisa digunakan saat malam hari atau cuaca mendung.',
      keyTakeaway: 'Baterai menyimpan cadangan energi sehingga pasokan listrik rumah tetap stabil.',
    },
    {
      step: 4,
      title: 'Tahap 4 · Pemanfaatan di Rumah Ramah Lingkungan',
      badge: 'Listrik → Cahaya & Gerak',
      description:
        'Energi listrik menyalakan lampu (energi cahaya), memutar kipas (energi gerak), dan mengurangi ketergantungan pada batu bara.',
      keyTakeaway: 'Konservasi energi menjaga kelestarian alam dan mencegah krisis energi di masa depan.',
    },
  ],
  quizQuestions: [
    {
      id: 'ipas-q1',
      topicTag: 'Sistem Gerak',
      question: 'Ketika pemain bulu tangkis mengayunkan lengannya berputar ke segala arah untuk melakukan smash, sendi yang paling berperan di bahu adalah ...',
      options: ['Sendi engsel', 'Sendi peluru', 'Sendi geser', 'Sendi mati'],
      correctIndex: 1,
      explanation: 'Sendi peluru pada pangkal bahu dan panggul memungkinkan gerakan bebas ke segala arah.',
    },
    {
      id: 'ipas-q2',
      topicTag: 'Zonasi Hukum Laut',
      question: 'Batas wilayah laut sejauh 200 mil laut dari garis dasar pantai tempat Indonesia berhak mengelola sumber daya ikan dan mineral disebut ...',
      options: ['Laut Teritorial', 'Laut Lepas', 'Zona Ekonomi Eksklusif (ZEE)', 'Teluk Nusantara'],
      correctIndex: 2,
      explanation: 'Laut Teritorial berjarak 12 mil laut, sedangkan ZEE berjarak hingga 200 mil laut dari garis pangkal.',
    },
    {
      id: 'ipas-q3',
      topicTag: 'Geografi Dasar',
      question: 'Secara geografis, wilayah negara Indonesia diapit oleh dua samudra yaitu ...',
      options: [
        'Samudra Atlantik dan Pasifik',
        'Samudra Hindia dan Pasifik',
        'Samudra Arktik dan Hindia',
        'Samudra Atlantik dan Hindia',
      ],
      correctIndex: 1,
      explanation: 'Secara geografis Indonesia berada di antara Benua Asia & Australia serta Samudra Hindia & Pasifik.',
    },
    {
      id: 'ipas-q4',
      topicTag: 'ASEAN',
      question: 'Manakah kelompok negara berikut yang seluruhnya merupakan pendiri ASEAN pada tahun 1967?',
      options: [
        'Indonesia, Malaysia, Brunei, Vietnam, Laos',
        'Indonesia, Malaysia, Singapura, Thailand, Filipina',
        'Indonesia, Thailand, Myanmar, Kamboja, Singapura',
        'Malaysia, Singapura, Filipina, Vietnam, Indonesia',
      ],
      correctIndex: 1,
      explanation: 'Lima negara pendiri ASEAN melalui Deklarasi Bangkok 1967 adalah Indonesia, Malaysia, Singapura, Thailand, dan Filipina.',
    },
    {
      id: 'ipas-q5',
      topicTag: 'Transformasi Energi',
      question: 'Urutan perubahan bentuk energi yang terjadi saat menyalakan televisi adalah ...',
      options: [
        'Energi gerak → energi listrik → energi bunyi',
        'Energi listrik → energi cahaya dan bunyi',
        'Energi kimia → energi panas → energi gerak',
        'Energi cahaya → energi listrik → energi kimia',
      ],
      correctIndex: 1,
      explanation: 'Televisi memakai energi listrik yang diubah menjadi gambar (cahaya) dan suara (bunyi).',
    },
    {
      id: 'ipas-q6',
      topicTag: 'Astronomi',
      question: 'Terjadinya perbedaan waktu antara WIB, WITA, dan WIT di Indonesia merupakan salah satu akibat dari ...',
      options: [
        'Revolusi Bulan mengelilingi Bumi',
        'Rotasi Bumi pada porosnya',
        'Gerhana Matahari total',
        'Revolusi Bumi mengelilingi Matahari',
      ],
      correctIndex: 1,
      explanation: 'Rotasi Bumi berputar 360° dalam 24 jam (15° tiap jam), menyebabkan perbedaan zona waktu di berbagai wilayah.',
    },
    {
      id: 'ipas-q7',
      topicTag: 'Ekosistem',
      question: 'Di sebuah sawah, populasi ular menurun drastis akibat perburuan liar. Dampak paling mungkin yang terjadi dalam rantai makanan adalah ...',
      options: [
        'Populasi tikus meningkat sehingga merusak tanaman padi',
        'Tanaman padi tumbuh lebih subur karena tikus berkurang',
        'Populasi elang bertambah sangat banyak',
        'Tidak ada perubahan pada jumlah tikus dan padi',
      ],
      correctIndex: 0,
      explanation: 'Ular adalah pemangsa tikus. Jika ular berkurang, tikus berkembang biak cepat dan menjadi hama padi.',
    },
    {
      id: 'ipas-q8',
      topicTag: 'Kemerdekaan RI',
      question: 'Tujuan utama para pemuda membawa Ir. Soekarno dan Drs. Moh. Hatta ke Rengasdengklok pada 16 Agustus 1945 adalah ...',
      options: [
        'Menghadiri upacara peresmian gedung BPUPKI',
        'Menjauhkan kedua tokoh dari pengaruh Jepang agar segera memproklamasikan kemerdekaan',
        'Menyusun rencana perang melawan tentara Sekutu di Surabaya',
        'Menunggu persetujuan resmi dari Kaisar Jepang di Tokyo',
      ],
      correctIndex: 1,
      explanation: 'Golongan muda ingin proklamasi dilakukan secepatnya oleh bangsa Indonesia sendiri tanpa campur tangan Jepang.',
    },
    {
      id: 'ipas-q9',
      topicTag: 'Globalisasi',
      question: 'Sikap paling tepat bagi pelajar kelas 6 SD dalam menghadapi derasnya budaya dan produk luar negeri akibat globalisasi adalah ...',
      options: [
        'Menolak semua teknologi modern dari luar negeri',
        'Meniru seluruh gaya hidup luar negeri tanpa kecuali',
        'Memanfaatkan teknologi positif sambil tetap melestarikan budaya serta produk lokal',
        'Berhenti mempelajari bahasa daerah agar terlihat modern',
      ],
      correctIndex: 2,
      explanation: 'Sikap selektif mengambil manfaat teknologi sambil menjaga budaya Nusantara adalah sikap bijak di era globalisasi.',
    },
    {
      id: 'ipas-q10',
      topicTag: 'Konservasi Energi',
      question: 'Mengapa penggunaan energi terbarukan seperti tenaga surya dan angin lebih dianjurkan dibanding batu bara?',
      options: [
        'Batu bara menghasilkan listrik yang terlalu terang',
        'Energi terbarukan tidak akan habis dan menghasilkan jauh lebih sedikit polusi',
        'Panel surya hanya dapat bekerja di malam hari',
        'Energi fosil dapat diperbarui dalam waktu satu minggu',
      ],
      correctIndex: 1,
      explanation: 'Energi fosil butuh jutaan tahun untuk terbentuk dan menimbulkan polusi, sedangkan energi surya dan angin bersih serta berkelanjutan.',
    },
  ],
  reflectionPrompts: [
    'Bagian tubuh mana (tulang, sendi, atau otot) yang paling menarik bagimu saat dipelajari hari ini? Mengapa?',
    'Jika Indonesia punya Laut Teritorial dan ZEE yang luas, bagaimana cara kita ikut menjaga kelestarian laut?',
    'Tuliskan dua kebiasaan hemat energi yang bisa langsung kamu praktikkan di rumah mulai hari ini!',
    'Peristiwa rotasi Bumi atau sejarah kemerdekaan mana yang ingin kamu ceritakan kembali kepada temanmu?',
  ],
  learnedSummary: [
    'Tulang (alat gerak pasif), otot (alat gerak aktif), dan jenis-jenis sendi (engsel, peluru, putar) bekerja sama menggerakkan tubuh.',
    'Indonesia memiliki posisi strategis serta wilayah Laut Teritorial (12 mil), ZEE (200 mil), dan Landas Kontinen.',
    'Rotasi Bumi menyebabkan siang-malam & pembagian waktu; Revolusi Bumi menyebabkan pergantian musim.',
    'Energi dapat berubah bentuk, dan peralihan ke energi terbarukan membantu mengatasi krisis energi dan menjaga ekosistem.',
  ],
};
