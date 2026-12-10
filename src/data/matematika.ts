import { SubjectData } from '../types';

export const matematikaData: SubjectData = {
  id: 'matematika',
  name: 'Matematika',
  shortName: 'Matematika',
  tagline: 'Bilangan, Pecahan, Bangun Datar, Ruang, & Data',
  theme: {
    accentHex: '#EA580C',
    accentBg: 'bg-orange-600',
    accentBgHover: 'hover:bg-orange-700',
    accentSoft: 'bg-orange-50',
    accentBorder: 'border-orange-200',
    accentText: 'text-orange-700',
    ringColor: 'focus-visible:ring-orange-500',
  },
  topics: [
    {
      id: 'mtk-cacah-bulat',
      title: 'Bilangan Cacah & Bilangan Bulat',
      indicator: 'Operasi hitung bertahap bilangan cacah serta perubahan nilai bilangan bulat positif/negatif',
      summary:
        'Dalam soal cerita bertahap, perhatikan urutan operasi hitung (kurung → kali/bagi → tambah/kurang) serta tanda naik (+) atau turun (−) pada bilangan bulat.',
      keyPoints: [
        'Perkalian dan pembagian dikerjakan lebih dulu daripada penjumlahan dan pengurangan, urut dari kiri ke kanan.',
        'Pada bilangan bulat: suhu turun/kedalaman laut bernilai negatif (−), sedangkan suhu naik/ketinggian bernilai positif (+).',
        'Selisih dua bilangan bulat dihitung dengan mengurangkan nilai terbesar dengan nilai terkecil: A − (−B) = A + B.',
      ],
      exampleBox: {
        label: 'Contoh Cepat Bilangan Bulat',
        content:
          'Suhu kulkas −4°C, lalu listrik padam sehingga suhu naik 9°C. Suhu sekarang = −4 + 9 = +5°C.',
      },
    },
    {
      id: 'mtk-pecahan',
      title: 'Pecahan, Desimal, & Persen',
      indicator: 'Menalar bagian utuh/sisa pecahan serta hubungan pecahan, desimal, dan persen',
      summary:
        'Pecahan, desimal, dan persen adalah tiga cara berbeda untuk menuliskan bagian dari satu keseluruhan utuh (1 atau 100%).',
      keyPoints: [
        'Jika suatu kue utuh (1) dimakan 2/5 bagian, maka bagian yang tersisa adalah 1 − 2/5 = 3/5 bagian.',
        'Mengubah pecahan ke persen: kalikan pecahan dengan 100% (contoh: 3/4 × 100% = 75% = 0,75).',
        'Untuk membandingkan pecahan, desimal, dan persen secara cepat, ubah semua bilangan menjadi bentuk persen atau desimal.',
      ],
      exampleBox: {
        label: 'Nilai Padanan Wajib Hafal',
        content:
          '1/2 = 0,5 = 50% · 1/4 = 0,25 = 25% · 3/4 = 0,75 = 75% · 1/5 = 0,2 = 20%.',
      },
    },
    {
      id: 'mtk-datar-lingkaran',
      title: 'Keliling & Luas Persegi, Persegi Panjang, & Lingkaran',
      indicator: 'Menerapkan konsep keliling dalam situasi nyata dan keliling lingkaran',
      summary:
        'Keliling adalah panjang seluruh tepi luar suatu bangun datar (misalnya untuk memasang pagar atau menanam pohon di sekeliling taman).',
      keyPoints: [
        'Persegi: Keliling = 4 × s, Luas = s × s. Persegi panjang: Keliling = 2 × (p + l), Luas = p × l.',
        'Lingkaran memiliki diameter (d = 2 × r) dan jari-jari (r). Keliling lingkaran = π × d atau 2 × π × r.',
        'Gunakan π = 22/7 jika jari-jari atau diameter kelipatan 7, dan π = 3,14 jika bukan kelipatan 7.',
      ],
      exampleBox: {
        label: 'Soal Konteks Nyata (Pintu Taman)',
        content:
          'Jika taman persegi panjang 12 m × 8 m dipagari dengan menyisakan pintu 2 m, maka panjang pagar = 2×(12+8) − 2 = 38 m.',
      },
    },
    {
      id: 'mtk-skala',
      title: 'Skala & Perbandingan',
      indicator: 'Menggunakan skala peta untuk menentukan jarak sebenarnya',
      summary:
        'Skala 1 : 500.000 artinya setiap 1 cm jarak pada peta mewakili 500.000 cm (atau 5 km) jarak sebenarnya di lapangan.',
      keyPoints: [
        'Jarak Sebenarnya (JS) = Jarak Peta (JP) × Penyebut Skala.',
        'Ingat konversi satuan panjang: 1 km = 100.000 cm (hapus 5 angka nol saat mengubah cm ke km).',
        'Perbandingan senilai: jika jumlah barang bertambah dua kali lipat, harga atau bahan yang dibutuhkan ikut menjadi dua kali lipat.',
      ],
      exampleBox: {
        label: 'Hitung Cepat Skala',
        content:
          'Jarak peta 4 cm dengan skala 1 : 250.000 → JS = 4 × 250.000 cm = 1.000.000 cm = 10 km.',
      },
    },
    {
      id: 'mtk-volume',
      title: 'Volume Kubus & Balok (Satuan Liter)',
      indicator: 'Menalar volume bangun ruang sebagai satuan liter dalam konteks nyata',
      summary:
        'Volume mengukur seberapa banyak air atau isi yang dapat ditampung di dalam wadah berbentuk kubus atau balok.',
      keyPoints: [
        'Volume Kubus = s × s × s. Volume Balok = p × l × t.',
        'Kunci satuan liter: 1 liter = 1 dm³ = 1.000 cm³.',
        'Jika wadah hanya diisi sebagian (misalnya 3/4 bagian), kalikan volume total dengan pecahan bagian yang terisi.',
      ],
      exampleBox: {
        label: 'Contoh Akuarium',
        content:
          'Balok 50 cm × 40 cm × 30 cm bervolume 60.000 cm³. Dibagi 1.000 = 60 liter air.',
      },
    },
    {
      id: 'mtk-data',
      title: 'Penyajian & Pengolahan Data (Rata-Rata)',
      indicator: 'Menalar perubahan nilai rata-rata jika terdapat data baru yang masuk',
      summary:
        'Rata-rata (mean) adalah jumlah seluruh nilai dibagi banyaknya data. Penambahan data baru akan mengubah jumlah total dan pembaginya.',
      keyPoints: [
        'Jumlah Nilai Awal = Rata-rata Awal × Banyak Data Awal.',
        'Jika ada 1 siswa baru bergabung, Rata-rata Baru = (Jumlah Nilai Awal + Nilai Baru) ÷ (Banyak Data + 1).',
        'Jika nilai baru lebih besar dari rata-rata lama, maka rata-rata pasti naik; jika lebih kecil, rata-rata akan turun.',
      ],
      exampleBox: {
        label: 'Trik Cepat Nilai Baru',
        content:
          'Rata-rata 4 anak = 80 (total 320). Jika anak ke-5 nilainya 90, total baru = 410 ÷ 5 = 82.',
      },
    },
  ],
  diagramTitle: 'Diagram Unsur Lingkaran & Bangun Ruang Balok',
  diagramSubtitle: 'Klik titik bernomor untuk memahami unsur ukuran penting dalam soal Matematika',
  diagramHotspots: [
    {
      id: 'mtk-pusat',
      number: 1,
      x: 27,
      y: 50,
      name: 'Titik Pusat Lingkaran (O)',
      role: 'Titik Tengah Tepat di Dalam Lingkaran',
      detail:
        'Berjarak sama persis ke seluruh titik pada garis tepi lengkung lingkaran.',
    },
    {
      id: 'mtk-jari',
      number: 2,
      x: 37,
      y: 38,
      name: 'Jari-Jari (r)',
      role: 'Setengah dari Diameter (r = ½ × d)',
      detail:
        'Garis lurus yang menghubungkan titik pusat ke satu titik pada keliling lingkaran. Digunakan dalam rumus Luas = π × r × r.',
    },
    {
      id: 'mtk-diameter',
      number: 3,
      x: 27,
      y: 62,
      name: 'Diameter (d)',
      role: 'Garis Tengah Pembagi Dua Sama Besar',
      detail:
        'Garis lurus yang menghubungkan dua titik di keliling lingkaran dan melewati titik pusat. Panjang d = 2 × r.',
    },
    {
      id: 'mtk-keliling',
      number: 4,
      x: 12,
      y: 30,
      name: 'Keliling Lingkaran (K)',
      role: 'Panjang Garis Lengkung Tepi Luar',
      detail:
        'Dihitung dengan rumus K = π × d atau K = 2 × π × r. Dipakai untuk menghitung panjang lintasan roda yang berputar.',
    },
    {
      id: 'mtk-balok-p',
      number: 5,
      x: 72,
      y: 78,
      name: 'Panjang (p) & Lebar (l) Balok',
      role: 'Ukuran Alas Bangun Ruang',
      detail:
        'Luas alas balok = p × l. Mengalikan luas alas dengan tinggi menghasilkan Volume Balok (p × l × t).',
    },
    {
      id: 'mtk-balok-t',
      number: 6,
      x: 88,
      y: 47,
      name: 'Tinggi Balok (t) & Konversi Liter',
      role: 'Penentu Kapasitas Isi Air',
      detail:
        'Setiap 1.000 cm³ volume balok setara dengan 1 liter (1 dm³) zat cair yang dapat ditampung.',
    },
  ],
  dragTitle: 'Cocokkan Label Unsur Lingkaran & Balok',
  dragInstruction: 'Seret atau ketuk label rumus/istilah matematika, lalu tempel pada posisi yang tepat.',
  dragTargets: [
    {
      id: 'dd-mtk-pusat',
      label: 'Titik Pusat (O)',
      x: 27,
      y: 50,
      hint: 'Berada tepat di tengah lingkaran',
    },
    {
      id: 'dd-mtk-r',
      label: 'Jari-jari (r)',
      x: 38,
      y: 37,
      hint: 'Dari pusat ke tepi lingkaran',
    },
    {
      id: 'dd-mtk-d',
      label: 'Diameter (d)',
      x: 27,
      y: 66,
      hint: 'Memotong lingkaran lewat pusat',
    },
    {
      id: 'dd-mtk-p',
      label: 'Panjang (p)',
      x: 70,
      y: 80,
      hint: 'Sisi datar depan alas balok',
    },
    {
      id: 'dd-mtk-t',
      label: 'Tinggi (t)',
      x: 89,
      y: 48,
      hint: 'Garis tegak ke atas pada balok',
    },
  ],
  simulationTitle: 'Simulasi Volume Balok & Pengisian Air (Liter)',
  simulationSubtitle: 'Amati perubahan tinggi air dan konversi dari cm³ ke satuan liter (akuarium 50 × 20 × 40 cm)',
  simulationStages: [
    {
      step: 1,
      title: 'Tahap 1 · Wadah Kosong (0%)',
      badge: '0 cm³ = 0 Liter',
      description:
        'Akuarium balok berukuran panjang 50 cm, lebar 20 cm, dan tinggi 40 cm masih kosong. Luas alasnya adalah 50 × 20 = 1.000 cm².',
      keyTakeaway: 'Kapasitas maksimum akuarium penuh = 50 × 20 × 40 = 40.000 cm³ (40 liter).',
    },
    {
      step: 2,
      title: 'Tahap 2 · Terisi Seperempat (1/4 Bagian)',
      badge: '10.000 cm³ = 10 Liter',
      description:
        'Air dituang setinggi 10 cm. Volume air sekarang adalah 50 × 20 × 10 = 10.000 cm³. Dibagi 1.000 menjadi tepat 10 liter.',
      keyTakeaway: '1/4 dari 40 liter adalah 10 liter (25% kapasitas wadah).',
    },
    {
      step: 3,
      title: 'Tahap 3 · Terisi Setengah (1/2 Bagian)',
      badge: '20.000 cm³ = 20 Liter',
      description:
        'Tinggi air naik menjadi 20 cm (setengah tinggi akuarium). Volume air mencapai 20.000 cm³ = 20 liter (50%).',
      keyTakeaway: 'Untuk memenuhi setengah akuarium tersisa, dibutuhkan tambahan 20 liter lagi.',
    },
    {
      step: 4,
      title: 'Tahap 4 · Terisi Penuh (100% Bagian)',
      badge: '40.000 cm³ = 40 Liter',
      description:
        'Air tepat mencapai tinggi 40 cm. Total volume adalah 40.000 cm³ atau sama dengan 40 dm³ = 40 liter.',
      keyTakeaway: 'Ingat selalu: 1.000 cm³ = 1 dm³ = 1 liter!',
    },
  ],
  quizQuestions: [
    {
      id: 'mtk-q1',
      topicTag: 'Operasi Hitung Cacah',
      question: 'Sebuah toko buku memiliki 12 kotak pensil. Tiap kotak berisi 15 pensil. Jika 45 pensil terjual dan sisanya dibagikan rata kepada 9 anak, tiap anak menerima ...',
      options: ['12 pensil', '15 pensil', '18 pensil', '20 pensil'],
      correctIndex: 1,
      explanation: 'Total pensil = 12 × 15 = 180. Sisa = 180 − 45 = 135. Dibagi 9 anak = 135 ÷ 9 = 15 pensil.',
    },
    {
      id: 'mtk-q2',
      topicTag: 'Pecahan',
      question: 'Ibu membeli 1 loyang kue utuh. Sebanyak 2/5 bagian diberikan kepada nenek dan 1/5 bagian dimakan adik. Bagian kue yang masih tersisa adalah ...',
      options: ['1/5 bagian', '2/5 bagian', '3/5 bagian', '4/5 bagian'],
      correctIndex: 1,
      explanation: 'Bagian terpakai = 2/5 + 1/5 = 3/5. Sisa = 1 − 3/5 = 5/5 − 3/5 = 2/5 bagian.',
    },
    {
      id: 'mtk-q3',
      topicTag: 'Keliling Persegi Panjang',
      question: 'Sebuah halaman berbentuk persegi panjang berukuran 20 m × 14 m akan dipagari kawat sekelilingnya, tetapi disisakan celah 3 m untuk pintu gerbang. Panjang kawat yang dibutuhkan adalah ...',
      options: ['65 meter', '68 meter', '71 meter', '277 meter'],
      correctIndex: 0,
      explanation: 'Keliling = 2 × (20 + 14) = 68 m. Dikurangi pintu gerbang 3 m = 65 meter.',
    },
    {
      id: 'mtk-q4',
      topicTag: 'Pecahan, Desimal, Persen',
      question: 'Dari 40 siswa kelas 6, sebanyak 25% menyukai IPA, 0,4 bagian menyukai Matematika, dan sisanya menyukai Bahasa Indonesia. Berapa siswa yang menyukai Bahasa Indonesia?',
      options: ['10 siswa', '14 siswa', '16 siswa', '26 siswa'],
      correctIndex: 1,
      explanation: '25% + 0,4 (40%) = 65%. Sisa = 35% dari 40 = (35/100) × 40 = 14 siswa.',
    },
    {
      id: 'mtk-q5',
      topicTag: 'Skala & Perbandingan',
      question: 'Jarak kota A dan kota B pada peta adalah 6 cm. Jika skala peta tertulis 1 : 500.000, jarak sebenarnya kedua kota tersebut adalah ...',
      options: ['3 km', '30 km', '300 km', '3.000 km'],
      correctIndex: 1,
      explanation: 'JS = 6 × 500.000 cm = 3.000.000 cm. Hapus lima angka nol (dibagi 100.000) menjadi 30 km.',
    },
    {
      id: 'mtk-q6',
      topicTag: 'Volume Balok',
      question: 'Bak mandi berbentuk balok memiliki panjang 100 cm, lebar 50 cm, dan tinggi 60 cm. Berapa liter air yang diperlukan untuk mengisi bak hingga penuh?',
      options: ['30 liter', '300 liter', '3.000 liter', '30.000 liter'],
      correctIndex: 1,
      explanation: 'Volume = 100 × 50 × 60 = 300.000 cm³. Karena 1 liter = 1.000 cm³, maka 300.000 ÷ 1.000 = 300 liter.',
    },
    {
      id: 'mtk-q7',
      topicTag: 'Bilangan Bulat',
      question: 'Suhu udara di puncak gunung pada pagi hari adalah −3°C. Pada siang hari suhu naik 14°C, lalu malam harinya turun 8°C. Suhu pada malam hari adalah ...',
      options: ['−3°C', '3°C', '5°C', '11°C'],
      correctIndex: 1,
      explanation: '−3 + 14 − 8 = 11 − 8 = 3°C.',
    },
    {
      id: 'mtk-q8',
      topicTag: 'Pengolahan Data',
      question: 'Nilai rata-rata ulangan 4 siswa adalah 80. Ketika 1 siswa susulan bergabung, rata-rata mereka menjadi 82. Berapakah nilai siswa susulan tersebut?',
      options: ['84', '86', '88', '90'],
      correctIndex: 3,
      explanation: 'Jumlah 4 siswa = 4 × 80 = 320. Jumlah 5 siswa = 5 × 82 = 410. Nilai siswa ke-5 = 410 − 320 = 90.',
    },
    {
      id: 'mtk-q9',
      topicTag: 'Lingkaran',
      question: 'Sebuah roda sepeda memiliki diameter 42 cm. Jika roda berputar 1 kali penuh (π = 22/7), jarak lintasan yang ditempuh roda adalah ...',
      options: ['66 cm', '132 cm', '264 cm', '1.386 cm'],
      correctIndex: 1,
      explanation: 'Keliling = π × d = (22/7) × 42 = 22 × 6 = 132 cm.',
    },
    {
      id: 'mtk-q10',
      topicTag: 'Volume Kubus',
      question: 'Sebuah wadah kubus berpanjang rusuk 20 cm telah terisi air sebanyak 3/4 bagian. Berapa liter air di dalam wadah tersebut?',
      options: ['4 liter', '6 liter', '8 liter', '12 liter'],
      correctIndex: 1,
      explanation: 'Volume total = 20 × 20 × 20 = 8.000 cm³ = 8 liter. Terisi 3/4 bagian = (3/4) × 8 = 6 liter.',
    },
  ],
  reflectionPrompts: [
    'Rumus atau konsep Matematika mana (skala, volume liter, lingkaran, atau rata-rata) yang paling mudah kamu ingat hari ini?',
    'Kesalahan hitung apa yang sering terjadi saat mengerjakan soal bilangan bulat atau pecahan, dan bagaimana cara menghindarinya?',
    'Coba bayangkan benda berbentuk balok atau lingkaran di rumahmu. Bagaimana kamu menghitung kapasitas atau kelilingnya?',
    'Jika nilai rata-rata kelas ingin dinaikkan, apa yang harus dilakukan oleh data nilai yang baru masuk?',
  ],
  learnedSummary: [
    'Dalam soal bertahap, perhatikan urutan operasi hitung dan tanda positif/negatif pada bilangan bulat.',
    'Pecahan, desimal, dan persen saling terhubung (1 utuh = 1,0 = 100%).',
    'Keliling lingkaran dihitung dengan K = π × d; sedangkan jarak sebenarnya = jarak peta × penyebut skala.',
    'Kunci volume wadah air: 1.000 cm³ = 1 dm³ = 1 liter; rata-rata baru berubah mengikuti total data baru dibagi jumlah data baru.',
  ],
};
