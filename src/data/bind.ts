import { SubjectData } from '../types';

export const bindData: SubjectData = {
  id: 'bind',
  name: 'Bahasa Indonesia',
  shortName: 'B. Indonesia',
  tagline: 'Teks Eksplanasi, Pidato, Fiksi, Iklan, Surat & Puisi',
  theme: {
    accentHex: '#E11D48',
    accentBg: 'bg-rose-600',
    accentBgHover: 'hover:bg-rose-700',
    accentSoft: 'bg-rose-50',
    accentBorder: 'border-rose-200',
    accentText: 'text-rose-700',
    ringColor: 'focus-visible:ring-rose-500',
  },
  topics: [
    {
      id: 'bind-laporan-ide',
      title: 'Teks Laporan Pengamatan, Ide Pokok & Kesimpulan',
      indicator: 'Informasi teks pengamatan, ide pokok paragraf, gagasan pokok, dan kesimpulan',
      summary:
        'Teks laporan hasil pengamatan berisi fakta nyata dari kegiatan mengamati suatu objek secara langsung, di mana setiap paragraf memiliki satu ide pokok.',
      keyPoints: [
        'Ide pokok (gagasan pokok) adalah inti pembicaraan dalam satu paragraf, biasanya terdapat pada kalimat utama di awal, akhir, atau awal-akhir paragraf.',
        'Kesimpulan adalah pernyataan ringkas yang merangkum keseluruhan isi paragraf secara tepat dan logis.',
        'Untuk menggali informasi paragraf dengan tepat, gunakan kata tanya ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana).',
      ],
      exampleBox: {
        label: 'Cara Mencari Kalimat Tanya Tepat',
        content:
          'Jika jawaban berupa alasan/sebab ("karena ..."), kata tanya yang paling tepat adalah "Mengapa". Jika berupa proses/cara, gunakan "Bagaimana".',
      },
    },
    {
      id: 'bind-eksplanasi',
      title: 'Teks Eksplanasi Ilmiah',
      indicator: 'Pengertian teks eksplanasi, struktur teks, dan melanjutkan isi teks secara tepat',
      summary:
        'Teks eksplanasi adalah teks yang menjelaskan proses terjadinya suatu fenomena alam, sosial, atau ilmiah berdasarkan fakta sebab-akibat.',
      keyPoints: [
        'Struktur 1 — Pernyataan Umum: mengenalkan topik atau fenomena yang akan dijelaskan secara garis besar.',
        'Struktur 2 — Deretan Penjelas: menguraikan urutan proses dan hubungan sebab-akibat terjadinya fenomena.',
        'Struktur 3 — Interpretasi (Penutup): berisi kesimpulan atau pandangan singkat penulis mengenai topik tersebut.',
      ],
      exampleBox: {
        label: 'Melanjutkan Isi Teks',
        content:
          'Saat melengkapi paragraf eksplanasi yang rumpang, perhatikan kalimat sebelum dan sesudahnya agar alur sebab-akibat tetap nyambung.',
      },
    },
    {
      id: 'bind-pidato-wawancara',
      title: 'Pidato & Wawancara',
      indicator: 'Pembicara, pendengar, tempat/suasana, unsur pidato, narasumber, tema, & pertanyaan wawancara',
      summary:
        'Pidato adalah penyampaian gagasan di depan umum secara lisan, sedangkan wawancara adalah tanya jawab antara pewawancara dan narasumber untuk menggali informasi.',
      keyPoints: [
        'Unsur pokok pidato meliputi: salam pembuka, pendahuluan, isi/pokok pidato, kesimpulan/ajakan, dan salam penutup.',
        'Dari teks pidato kita dapat mengenali siapa pembicara (orator), siapa pendengar (audiens), serta tempat dan suasananya.',
        'Dalam wawancara, narasumber adalah orang yang memberi informasi karena ahli atau mengalami langsung peristiwa tersebut.',
      ],
      exampleBox: {
        label: 'Menentukan Pertanyaan Wawancara',
        content:
          'Jika jawaban narasumber berbunyi: "Kami menanam 500 bibit bakau setiap bulan," pertanyaan yang tepat adalah: "Berapa bibit bakau yang Bapak tanam setiap bulan?"',
      },
    },
    {
      id: 'bind-fiksi',
      title: 'Unsur Cerita Fiksi',
      indicator: 'Tokoh utama, sifat tokoh yang dapat dicontoh, alur, latar, dan amanat cerita',
      summary:
        'Cerita fiksi (seperti dongeng, fabel, dan cerpen) dibangun oleh unsur intrinsik yang membuat jalan cerita menjadi hidup dan bermakna.',
      keyPoints: [
        'Tokoh utama adalah tokoh yang paling sering muncul dan menjadi pusat cerita; sifat baiknya (jujur, gigih, peduli) patut dicontoh.',
        'Alur adalah rangkaian peristiwa yang membentuk jalan cerita dari awal, konflik, hingga penyelesaian (alur maju, mundur, atau campuran).',
        'Latar mencakup tempat, waktu, dan suasana terjadinya cerita; sedangkan amanat adalah pesan moral yang ingin disampaikan pengarang.',
      ],
      exampleBox: {
        label: 'Membedakan Latar & Amanat',
        content:
          '"Di tepi hutan saat senja yang tenang" adalah latar tempat dan waktu; "Kita harus menepati janji kepada sahabat" adalah amanat.',
      },
    },
    {
      id: 'bind-iklan-surat',
      title: 'Iklan & Surat Undangan',
      indicator: 'Isi iklan, 4 unsur iklan, kalimat iklan, jenis surat undangan, dan bagian-bagian surat',
      summary:
        'Iklan bertujuan mengajak masyarakat memakai barang/jasa atau melakukan hal baik, sedangkan surat undangan mengajak orang menghadiri suatu acara.',
      keyPoints: [
        'Empat unsur iklan efektif: menarik perhatian, menumbuhkan minat, membangkitkan keinginan, serta mendorong tindakan (atau memiliki nama produk, gambar menarik, kalimat persuasif, dan informasi kontak/harga).',
        'Jenis surat undangan: Resmi (dari instansi/sekolah dengan kop surat), Setengah Resmi (dari kelompok/karang taruna tanpa kop resmi), dan Tidak Resmi (ulang tahun/keluarga).',
        'Bagian surat undangan resmi: kop surat, tanggal, nomor/perihal, alamat tujuan, salam pembuka, isi (hari/tanggal/waktu/tempat), salam penutup, dan tanda tangan.',
      ],
      exampleBox: {
        label: 'Ciri Kalimat Iklan',
        content:
          'Kalimat iklan harus singkat, jelas, jujur, dan persuasif (mengajak), misalnya: "Hemat Air Hari Ini, Selamatkan Masa Depan Bumi!"',
      },
    },
    {
      id: 'bind-puisi',
      title: 'Ciri, Makna, & Amanat Puisi',
      indicator: 'Menentukan ciri-ciri puisi yang benar, makna puisi, dan amanat puisi',
      summary:
        'Puisi adalah karya sastra yang disusun dalam baris dan bait dengan pilihan kata (diksi) yang indah serta bermakna mendalam.',
      keyPoints: [
        'Ciri puisi: terdiri atas baris-baris yang membentuk bait, menggunakan kata kiasan, dan sering memperhatikan rima atau irama.',
        'Makna puisi dipahami dengan menafsirkan kata kiasan ke dalam bahasa sehari-hari yang lugas.',
        'Amanat puisi adalah pesan kebaikan atau nasihat yang hendak ditanamkan penyair kepada pembaca.',
      ],
      exampleBox: {
        label: 'Membaca Makna Kiasan',
        content:
          '"Pelita dalam gelapnya malam" dalam puisi tentang guru bermakna sosok yang membimbing siswa dengan ilmu pengetahuan.',
      },
    },
  ],
  diagramTitle: 'Anatomi Surat Undangan Resmi & Unsur Surat',
  diagramSubtitle: 'Klik bagian bernomor pada surat undangan resmi untuk memahami fungsi tiap bagiannya',
  diagramHotspots: [
    {
      id: 'bind-kop',
      number: 1,
      x: 50,
      y: 15,
      name: 'Kepala Surat (Kop Surat)',
      role: 'Identitas Instansi Pengirim',
      detail:
        'Memuat nama instansi (misal SD Negeri Harapan), alamat, dan logo resmi. Kop surat menjadi pembeda utama surat resmi dan tidak resmi.',
    },
    {
      id: 'bind-tanggal',
      number: 2,
      x: 78,
      y: 28,
      name: 'Tanggal & Nomor Surat',
      role: 'Catatan Waktu & Arsip Resmi',
      detail:
        'Menunjukkan kapan surat dibuat serta nomor pencatatan arsip, lampiran, dan perihal acara undangan.',
    },
    {
      id: 'bind-tujuan',
      number: 3,
      x: 26,
      y: 37,
      name: 'Alamat Tujuan & Salam Pembuka',
      role: 'Sapaan kepada Penerima Undangan',
      detail:
        'Ditujukan secara santun kepada penerima (contoh: "Yth. Bapak/Ibu Orang Tua Siswa") lalu diawali salam pembuka baku.',
    },
    {
      id: 'bind-isi',
      number: 4,
      x: 50,
      y: 57,
      name: 'Isi Undangan (Waktu & Tempat)',
      role: 'Inti Informasi Acara',
      detail:
        'Menyebutkan maksud acara secara jelas beserta rincian hari, tanggal, pukul berapa, dan tempat pelaksanaan.',
    },
    {
      id: 'bind-penutup',
      number: 5,
      x: 74,
      y: 80,
      name: 'Salam Penutup & Tanda Tangan',
      role: 'Pengesahan Pengirim Surat',
      detail:
        'Berisi ucapan terima kasih penutup serta nama jelas, jabatan, tanda tangan, dan stempel resmi pengirim.',
    },
  ],
  dragTitle: 'Susun Bagian Surat Undangan Resmi',
  dragInstruction: 'Seret atau ketuk nama bagian surat, lalu tempelkan ke posisi yang tepat pada kerangka surat.',
  dragTargets: [
    {
      id: 'dd-bind-kop',
      label: 'Kop Surat',
      x: 50,
      y: 14,
      hint: 'Bagian paling atas berisi nama sekolah/instansi',
    },
    {
      id: 'dd-bind-tgl',
      label: 'Tanggal Surat',
      x: 78,
      y: 28,
      hint: 'Pojok kanan atas di bawah garis kop',
    },
    {
      id: 'dd-bind-salam',
      label: 'Salam Pembuka',
      x: 27,
      y: 38,
      hint: 'Sapaan hormat sebelum isi surat',
    },
    {
      id: 'dd-bind-isi',
      label: 'Isi Undangan',
      x: 50,
      y: 57,
      hint: 'Hari, tanggal, waktu, dan tempat acara',
    },
    {
      id: 'dd-bind-ttd',
      label: 'Tanda Tangan',
      x: 75,
      y: 81,
      hint: 'Bagian kanan bawah untuk pengesahan',
    },
  ],
  simulationTitle: 'Simulasi Alur Struktur Teks Eksplanasi',
  simulationSubtitle: 'Ikuti proses penyusunan teks eksplanasi terjadinya hujan secara bertahap dan logis',
  simulationStages: [
    {
      step: 1,
      title: 'Tahap 1 · Pernyataan Umum',
      badge: 'Pengenalan Topik',
      description:
        'Paragraf pembuka memperkenalkan topik secara umum: "Hujan adalah peristiwa turunnya titik-titik air dari atmosfer ke permukaan Bumi."',
      keyTakeaway: 'Menjawab "Apa fenomena yang dibahas?" tanpa langsung masuk ke detail rumit.',
    },
    {
      step: 2,
      title: 'Tahap 2 · Deretan Penjelas (Sebab)',
      badge: 'Proses Penguapan',
      description:
        'Panas matahari menguapkan air laut, sungai, dan danau (evaporasi) hingga uap air naik ke lapisan atmosfer yang lebih dingin.',
      keyTakeaway: 'Menjelaskan urutan awal bagaimana fenomena tersebut mulai terbentuk.',
    },
    {
      step: 3,
      title: 'Tahap 3 · Deretan Penjelas (Akibat)',
      badge: 'Kondensasi & Presipitasi',
      description:
        'Uap air mendingin dan mengembun menjadi awan tebal. Ketika butiran air semakin berat, gravitasi menariknya turun sebagai hujan.',
      keyTakeaway: 'Hubungan sebab-akibat membuat pembaca memahami proses secara ilmiah dan runtut.',
    },
    {
      step: 4,
      title: 'Tahap 4 · Interpretasi (Kesimpulan)',
      badge: 'Penutup & Makna',
      description:
        'Paragraf penutup menyimpulkan: "Siklus hujan menjaga ketersediaan air bersih bagi tumbuhan, hewan, dan manusia di Bumi."',
      keyTakeaway: 'Struktur lengkap teks eksplanasi: Pernyataan Umum → Deretan Penjelas → Interpretasi.',
    },
  ],
  quizQuestions: [
    {
      id: 'bind-q1',
      topicTag: 'Ide Pokok',
      question: 'Bacalah penggalan teks: "Hutan bakau berperan penting menahan abrasi pantai. Akar bakau yang kuat mampu meredam gelombang laut. Selain itu, hutan bakau menjadi tempat hidup kepiting dan ikan kecil." Ide pokok paragraf tersebut adalah ...',
      options: [
        'Kepiting dan ikan kecil suka tinggal di pantai',
        'Peran penting hutan bakau di kawasan pantai',
        'Gelombang laut selalu merusak akar pohon',
        'Cara menanam bibit bakau di tepi laut',
      ],
      correctIndex: 1,
      explanation: 'Kalimat pertama adalah kalimat utama yang merangkum seluruh kalimat penjelas tentang manfaat hutan bakau.',
    },
    {
      id: 'bind-q2',
      topicTag: 'Teks Eksplanasi',
      question: 'Urutan struktur teks eksplanasi yang benar adalah ...',
      options: [
        'Orientasi → Komplikasi → Resolusi',
        'Pernyataan Umum → Deretan Penjelas → Interpretasi',
        'Judul → Bahan dan Alat → Langkah-langkah',
        'Salam Pembuka → Isi → Penutup',
      ],
      correctIndex: 1,
      explanation: 'Teks eksplanasi disusun dari Pernyataan Umum (pembuka), Deretan Penjelas (isi sebab-akibat), dan Interpretasi (penutup).',
    },
    {
      id: 'bind-q3',
      topicTag: 'Pidato',
      question: 'Kutipan pidato: "Hadirin serta adik-adik siswa kelas 6 yang saya banggakan, mari kita jaga kebersihan ruang kelas agar belajar makin nyaman." Pembicara dan pendengar dalam kutipan tersebut adalah ...',
      options: [
        'Pembicara: wali murid; Pendengar: kepala dinas',
        'Pembicara: kepala sekolah/guru; Pendengar: siswa kelas 6 dan hadirin',
        'Pembicara: ketua RT; Pendengar: warga pasar',
        'Pembicara: siswa kelas 1; Pendengar: petani desa',
      ],
      correctIndex: 1,
      explanation: 'Sapaan "adik-adik siswa kelas 6 yang saya banggakan" menunjukkan pembicara lebih senior (guru/kepala sekolah) kepada siswa.',
    },
    {
      id: 'bind-q4',
      topicTag: 'Cerita Fiksi',
      question: 'Rangkaian peristiwa yang tersusun secara sambung-menyambung dan membentuk jalannya sebuah cerita fiksi disebut ...',
      options: ['Amanat', 'Latar', 'Alur', 'Watak'],
      correctIndex: 2,
      explanation: 'Alur (plot) adalah jalan cerita atau urutan kejadian dari awal hingga akhir.',
    },
    {
      id: 'bind-q5',
      topicTag: 'Kata Tanya',
      question: 'Jawaban: "Karena aliran sungai tersumbat sampah plastik yang menumpuk." Kalimat tanya yang paling tepat untuk jawaban tersebut adalah ...',
      options: [
        'Di mana sampah plastik itu dibuang?',
        'Kapan sungai tersebut dibersihkan?',
        'Mengapa kampung itu bisa dilanda banjir?',
        'Siapa yang membersihkan aliran sungai?',
      ],
      correctIndex: 2,
      explanation: 'Kata "karena" menunjukkan sebab, sehingga kata tanya yang paling tepat adalah "Mengapa".',
    },
    {
      id: 'bind-q6',
      topicTag: 'Unsur Iklan',
      question: 'Manakah yang termasuk empat unsur penting untuk menyusun iklan yang efektif?',
      options: [
        'Kop surat, nomor surat, lampiran, tanda tangan',
        'Perhatian (attention), minat (interest), keinginan (desire), tindakan (action)',
        'Orientasi, konflik, klimaks, koda',
        'Rima, bait, diksi, irama',
      ],
      correctIndex: 1,
      explanation: 'Iklan yang baik menarik perhatian, memunculkan minat dan keinginan, serta mendorong tindakan pembaca.',
    },
    {
      id: 'bind-q7',
      topicTag: 'Surat Undangan',
      question: 'Panitia Lomba Cerdas Cermat SD mengirimkan undangan kepada sekolah lain dengan kop sekolah, nomor surat, dan cap resmi. Jenis surat undangan tersebut adalah ...',
      options: [
        'Surat undangan tidak resmi',
        'Surat undangan pribadi',
        'Surat undangan resmi',
        'Surat keterangan jalan',
      ],
      correctIndex: 2,
      explanation: 'Undangan yang dikeluarkan instansi/sekolah dengan kop surat, nomor, dan stempel adalah surat undangan resmi.',
    },
    {
      id: 'bind-q8',
      topicTag: 'Wawancara',
      question: 'Siswa kelas 6 mewawancarai Pak Budi, seorang perajin batik tulis. Dalam dialog tersebut, peran Pak Budi adalah sebagai ...',
      options: ['Pewawancara', 'Narasumber', 'Moderator', 'Notulis'],
      correctIndex: 1,
      explanation: 'Narasumber adalah pihak yang memberikan informasi dan jawaban dalam kegiatan wawancara.',
    },
    {
      id: 'bind-q9',
      topicTag: 'Ciri Puisi',
      question: 'Pernyataan berikut yang merupakan ciri-ciri puisi yang benar adalah ...',
      options: [
        'Ditulis dalam bentuk paragraf panjang seperti berita',
        'Wajib memuat kop surat dan salam pembuka',
        'Tersusun atas baris dan bait dengan pilihan kata indah serta bermakna',
        'Selalu berisi daftar harga barang belanjaan',
      ],
      correctIndex: 2,
      explanation: 'Puisi memiliki bentuk berbait-bait, baris pendek, diksi (pilihan kata) yang indah, serta makna/amanat.',
    },
    {
      id: 'bind-q10',
      topicTag: 'Makna & Amanat Puisi',
      question: 'Cuplikan puisi: "Meski keringat jatuh membasahi bumi / Takkan surut langkahku menggapai cita." Amanat puisi tersebut adalah ...',
      options: [
        'Kita harus menyerah jika pekerjaan terasa berat',
        'Tetap bersemangat dan bekerja keras meraih cita-cita',
        'Jangan berjalan di tanah saat hujan turun',
        'Beristirahatlah sepanjang hari tanpa belajar',
      ],
      correctIndex: 1,
      explanation: '"Takkan surut langkahku menggapai cita" berpesan agar kita gigih dan pantang menyerah.',
    },
  ],
  reflectionPrompts: [
    'Materi Bahasa Indonesia mana (eksplanasi, pidato, iklan, surat, atau puisi) yang menurutmu paling sering dijumpai di sekitar sekolah?',
    'Jika kamu diminta menulis surat undangan resmi untuk acara kelas, bagian penting apa saja yang tidak boleh tertinggal?',
    'Dari cerita fiksi favoritmu, siapa tokoh utamanya dan sifat terpuji apa yang ingin kamu teladani?',
    'Mengapa kita perlu menggunakan kata tanya yang tepat (ADIKSIMBA) saat melakukan wawancara dengan narasumber?',
  ],
  learnedSummary: [
    'Setiap paragraf laporan pengamatan memiliki satu ide pokok dan dapat dirangkum menjadi kesimpulan yang utuh.',
    'Teks eksplanasi tersusun atas Pernyataan Umum, Deretan Penjelas (sebab-akibat), dan Interpretasi.',
    'Cerita fiksi dibentuk oleh tokoh, watak, alur, latar, dan amanat; puisi disusun berbait dengan diksi bermakna.',
    'Surat undangan resmi memiliki kop surat, nomor, tanggal, salam pembuka, isi acara, dan pengesahan; iklan menggerakkan pembaca lewat 4 unsur persuasif.',
  ],
};
