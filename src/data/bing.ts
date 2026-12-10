import { SubjectData } from '../types';

export const bingData: SubjectData = {
  id: 'bing',
  name: 'Bahasa Inggris',
  shortName: 'B. Inggris',
  tagline: 'Time, Directions, Public Signs, Grammar & Reading',
  theme: {
    accentHex: '#059669',
    accentBg: 'bg-emerald-600',
    accentBgHover: 'hover:bg-emerald-700',
    accentSoft: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    accentText: 'text-emerald-700',
    ringColor: 'focus-visible:ring-emerald-500',
  },
  topics: [
    {
      id: 'bing-numbers-shopping',
      title: 'Numbers, Operations, Calendar & Shopping',
      indicator: 'Numbers & Operations, Calendar & Dates, serta Shopping & Prices',
      summary:
        'Dalam tes Bahasa Inggris, soal angka sering muncul dalam hitungan belanja (prices), diskon, serta penulisan tanggal dan bulan di kalender.',
      keyPoints: [
        'Operasi hitung: plus (+), minus (−), times (×), divided by (÷). Contoh: "Twenty-five plus fifteen equals forty."',
        'Tanggal pakai bilangan bertingkat (ordinal): 1st (first), 2nd (second), 3rd (third), 17th (seventeenth).',
        'Belanja (Shopping): "How much does it cost?" menanyakan harga; "change" artinya uang kembalian.',
      ],
      exampleBox: {
        label: 'Contoh Soal Shopping',
        content:
          'Bima buys two notebooks at Rp 6.000 each and pays with Rp 20.000. His change is Rp 8.000 (eight thousand rupiahs).',
      },
    },
    {
      id: 'bing-time',
      title: 'Telling Time (Complex)',
      indicator: 'Membaca jam tepat, setengah, seperempat lewat, dan seperempat kurang',
      summary:
        'Menyebutkan jam dalam bahasa Inggris menggunakan "past" untuk menit 1–30 (lewat) dan "to" untuk menit 31–59 (kurang menuju jam berikutnya).',
      keyPoints: [
        '07.00 = Seven o’clock (jam tujuh tepat).',
        '07.30 = Half past seven (setengah delapan / lewat 30 menit).',
        '07.15 = A quarter past seven (jam 7 lewat 15 menit).',
        '07.45 = A quarter to eight (15 menit menuju jam 8 / jam 8 kurang 15).',
      ],
      exampleBox: {
        label: 'Hati-Hati Menit 45!',
        content:
          '08.45 bukan "a quarter to eight", melainkan "a quarter to nine" (kurang 15 menit menuju jam 9).',
      },
    },
    {
      id: 'bing-directions-signs',
      title: 'Basic Directions & Public Signs',
      indicator: 'Arah mata angin, petunjuk jalan di peta, dan rambu tempat umum',
      summary:
        'Kuasai arah mata angin (North, East, South, West), instruksi jalan, serta arti rambu peringatan yang sering dipasang di tempat umum.',
      keyPoints: [
        'Arah jalan: Go straight (lurus terus), Turn left (belok kiri), Turn right (belok kanan), Cross the street (menyeberang jalan), Between (di antara), Opposite (di seberang).',
        'Mata angin: North (Utara), East (Timur), South (Selatan), West (Barat).',
        'Public Signs: "Keep Quiet" (harap tenang — di perpustakaan), "No Littering" (dilarang membuang sampah), "Do Not Feed the Animals" (kebun binatang).',
      ],
      exampleBox: {
        label: 'Trik Membaca Rambu',
        content:
          'Kata "No ..." atau "Do not ..." selalu menyatakan larangan, sedangkan "Keep ..." atau "Please ..." menyatakan anjuran.',
      },
    },
    {
      id: 'bing-characteristics-comparison',
      title: 'Characteristics & Comparison Degree',
      indicator: 'Ciri-ciri hewan/benda serta tingkat perbandingan (-er/-est, more/most)',
      summary:
        'Kita menggunakan kata sifat (adjective) untuk mendeskripsikan ciri hewan/benda serta membandingkan dua hal atau lebih.',
      keyPoints: [
        'Comparative (lebih ... daripada): tambahkan -er + than untuk kata pendek (taller than, faster than), atau more + kata panjang + than (more expensive than).',
        'Superlative (paling ...): gunakan the + -est (the tallest, the biggest) atau the most + kata panjang (the most diligent).',
        'Bentuk khusus: good → better → the best; bad → worse → the worst.',
      ],
      exampleBox: {
        label: 'Contoh Comparison',
        content:
          'The giraffe is taller than the deer, and the blue whale is the largest animal in the ocean.',
      },
    },
    {
      id: 'bing-habits-past',
      title: 'Habits (Simple Present) & Past Events (Simple Past)',
      indicator: 'Kebiasaan sehari-hari vs peristiwa yang telah terjadi di masa lampau',
      summary:
        'Bedakan kata kerja dan penanda waktu antara kegiatan rutin setiap hari (Simple Present) dengan kejadian yang sudah berlalu (Simple Past).',
      keyPoints: [
        'Simple Present (Habits): penanda waktu always, usually, every morning. Subjek he/she/it memakai verb+s/es ("She studies every night").',
        'Simple Past (Past Events): penanda waktu yesterday, last week, two days ago. Menggunakan Verb-2 ("They visited the museum yesterday", "He went to Bali").',
        'Kalimat negatif masa lampau memakai "did not (didn’t) + Verb-1" ("She did not go").',
      ],
      exampleBox: {
        label: 'Cek Penanda Waktu',
        content:
          'Lihat ujung kalimat dulu: jika ada "every day" → Verb-1; jika ada "yesterday/last night" → Verb-2!',
      },
    },
    {
      id: 'bing-reading-logic-env',
      title: 'Sequences/Recipes, Reading, Logic & Environment',
      indicator: 'Urutan langkah resep, pemahaman bacaan, penalaran logis, & lingkungan global',
      summary:
        'Pada teks prosedur dan bacaan lingkungan, perhatikan kata penghubung urutan langkah serta ide utama teks.',
      keyPoints: [
        'Kata urutan (Sequences): First (pertama), Next / Then (selanjutnya), After that (setelah itu), Finally (terakhir).',
        'Global & Environment: reduce (mengurangi), reuse (memakai ulang), recycle (mendaur ulang), save water/electricity, global warming, pollution.',
        'Logical Reasoning: baca petunjuk posisi atau perbandingan satu per satu lalu coret pilihan yang bertentangan dengan fakta teks.',
      ],
      exampleBox: {
        label: 'Urutan Membuat Teh',
        content:
          'First, boil the water. Next, put the tea bag into a cup. Then, pour hot water. Finally, add sugar and stir well.',
      },
    },
  ],
  diagramTitle: 'Town Map: Basic Directions & Public Signs',
  diagramSubtitle: 'Klik titik bernomor pada peta kota untuk belajar kosakata arah, tempat, dan rambu umum',
  diagramHotspots: [
    {
      id: 'bing-compass',
      number: 1,
      x: 16,
      y: 20,
      name: 'Compass Rose (Arah Mata Angin)',
      role: 'North · East · South · West',
      detail:
        'Menunjukkan arah Utara (North di atas), Timur (East di kanan), Selatan (South di bawah), dan Barat (West di kiri).',
    },
    {
      id: 'bing-library',
      number: 2,
      x: 34,
      y: 30,
      name: 'School Library ("Keep Quiet")',
      role: 'Public Sign & Location',
      detail:
        'Perpustakaan berada di sebelah utara Main Street. Rambu "Keep Quiet" berarti pengunjung wajib menjaga ketenangan saat membaca.',
    },
    {
      id: 'bing-intersection',
      number: 3,
      x: 52,
      y: 52,
      name: 'Intersection (Turn Left / Go Straight)',
      role: 'Basic Directions',
      detail:
        'Persimpangan jalan. Gunakan "Go straight" untuk berjalan lurus, "Turn left" untuk belok kiri, dan "Turn right" untuk belok kanan.',
    },
    {
      id: 'bing-sign',
      number: 4,
      x: 74,
      y: 34,
      name: 'No Parking Sign (Dilarang Parkir)',
      role: 'Traffic & Public Sign',
      detail:
        'Huruf P dicoret merah berarti "No Parking" (kendaraan dilarang berhenti lama atau parkir di tepi jalan ini).',
    },
    {
      id: 'bing-market',
      number: 5,
      x: 75,
      y: 74,
      name: 'Bookshop & Mini Market (Shopping)',
      role: 'Across from the Park',
      detail:
        'Terletak di seberang (opposite/across from) taman kota. Tempat mempraktikkan kalimat tanya harga: "How much is this book?"',
    },
  ],
  dragTitle: 'Cocokkan Kosakata Peta & Rambu Bahasa Inggris',
  dragInstruction: 'Seret atau ketuk label bahasa Inggris, lalu tempelkan ke posisi yang tepat pada peta kota.',
  dragTargets: [
    {
      id: 'dd-bing-north',
      label: 'North / Compass',
      x: 16,
      y: 20,
      hint: 'Penunjuk arah mata angin di pojok kiri atas',
    },
    {
      id: 'dd-bing-quiet',
      label: 'Keep Quiet',
      x: 34,
      y: 30,
      hint: 'Rambu yang dipasang di gedung perpustakaan',
    },
    {
      id: 'dd-bing-straight',
      label: 'Turn Left / Right',
      x: 52,
      y: 52,
      hint: 'Persimpangan di tengah jalan utama',
    },
    {
      id: 'dd-bing-nopark',
      label: 'No Parking',
      x: 74,
      y: 34,
      hint: 'Simbol huruf P dicoret merah',
    },
    {
      id: 'dd-bing-opposite',
      label: 'Bookshop',
      x: 75,
      y: 74,
      hint: 'Toko buku di sudut kanan bawah peta',
    },
  ],
  simulationTitle: 'Simulasi Jam Analog & Daily Habits',
  simulationSubtitle: 'Perhatikan gerak jarum jam dan cara menyebutkan waktu kompleks beserta kalimat Simple Present',
  simulationStages: [
    {
      step: 1,
      title: '06:15 · A Quarter Past Six',
      badge: 'Morning Habit',
      description:
        'Jarum panjang menunjuk angka 3 (lewat 15 menit) dan jarum pendek lewat sedikit dari angka 6. "I always wake up and tidy my bed at a quarter past six."',
      keyTakeaway: 'Menit ke-15 selalu disebut "a quarter past ..." (lewat seperempat).',
    },
    {
      step: 2,
      title: '07:30 · Half Past Seven',
      badge: 'At School',
      description:
        'Jarum panjang tepat di angka 6 (30 menit) dan jarum pendek di tengah angka 7 dan 8. "The morning lesson starts at half past seven."',
      keyTakeaway: 'Menit ke-30 disebut "half past ..." mengikuti jam yang baru saja dilewati.',
    },
    {
      step: 3,
      title: '12:45 · A Quarter To One',
      badge: 'Afternoon Break',
      description:
        'Jarum panjang menunjuk angka 9 (kurang 15 menit) dan jarum pendek hampir mencapai angka 1. "We have lunch at a quarter to one."',
      keyTakeaway: 'Menit ke-45 disebut "a quarter to [jam berikutnya]" — 12:45 adalah a quarter to ONE!',
    },
    {
      step: 4,
      title: '19:00 · Seven O’Clock',
      badge: 'Evening Study',
      description:
        'Jarum panjang di angka 12 dan jarum pendek di angka 7. "At seven o’clock in the evening, Rudi studies English with his sister."',
      keyTakeaway: 'Jam tepat (menit 00) selalu memakai "o’clock".',
    },
  ],
  quizQuestions: [
    {
      id: 'bing-q1',
      topicTag: 'Telling Time',
      question: 'Look at the clock: 09:45. How do you say this time in English?',
      options: [
        'A quarter past nine',
        'A quarter to nine',
        'A quarter to ten',
        'Half past nine',
      ],
      correctIndex: 2,
      explanation: '09:45 berarti kurang 15 menit menuju pukul 10, sehingga disebut "a quarter to ten".',
    },
    {
      id: 'bing-q2',
      topicTag: 'Numbers & Shopping',
      question: 'Sinta buys 3 pencils at Rp 2.500 each and 1 eraser for Rp 3.500. She pays with Rp 20.000. How much change should she get?',
      options: ['Rp 9.000', 'Rp 10.000', 'Rp 11.000', 'Rp 12.000'],
      correctIndex: 0,
      explanation: 'Total belanja = (3 × 2.500) + 3.500 = 7.500 + 3.500 = Rp 11.000. Kembalian = 20.000 − 11.000 = Rp 9.000.',
    },
    {
      id: 'bing-q3',
      topicTag: 'Calendar & Dates',
      question: 'Indonesia celebrates its Independence Day every August 17. How do we read "August 17" properly?',
      options: [
        'August seventeen',
        'August the seventeenth',
        'August the seventieth',
        'Seventeen of Augusts',
      ],
      correctIndex: 1,
      explanation: 'Tanggal dalam bahasa Inggris menggunakan ordinal number: 17th dibaca "the seventeenth".',
    },
    {
      id: 'bing-q4',
      topicTag: 'Basic Directions',
      question: 'If you are facing North and then turn 90 degrees to your right, which direction are you facing now?',
      options: ['West', 'South', 'East', 'North-West'],
      correctIndex: 2,
      explanation: 'Saat menghadap Utara (North), arah sebelah kanan adalah Timur (East).',
    },
    {
      id: 'bing-q5',
      topicTag: 'Comparison Degree',
      question: 'Mount Everest is 8.848 m high. Mount Semeru is 3.676 m high. Mount Kerinci is 3.805 m high. Which statement is TRUE?',
      options: [
        'Mount Semeru is higher than Mount Kerinci',
        'Mount Kerinci is the highest mountain of all',
        'Mount Everest is higher than Mount Kerinci',
        'Mount Semeru is as high as Mount Everest',
      ],
      correctIndex: 2,
      explanation: '8.848 m lebih tinggi dari 3.805 m, jadi "Mount Everest is higher than Mount Kerinci" adalah benar.',
    },
    {
      id: 'bing-q6',
      topicTag: 'Public Signs',
      question: 'You see a sign "NO LITTERING" in the city park. What must you do?',
      options: [
        'Throw your plastic bottle on the grass',
        'Put your trash into the rubbish bin',
        'Pick all the flowers in the garden',
        'Park your bicycle on the grass',
      ],
      correctIndex: 1,
      explanation: '"No Littering" berarti dilarang membuang sampah sembarangan, jadi sampah harus dibuang ke tempat sampah.',
    },
    {
      id: 'bing-q7',
      topicTag: 'Habits (Simple Present)',
      question: 'Dina ... her teeth twice every day before going to school and before sleeping.',
      options: ['brush', 'brushes', 'brushed', 'brushing'],
      correctIndex: 1,
      explanation: 'Subjek orang ketiga tunggal (Dina = she) pada kebiasaan rutin (every day) memakai verb + es → "brushes".',
    },
    {
      id: 'bing-q8',
      topicTag: 'Past Events (Simple Past)',
      question: 'Last Sunday, my classmates and I ... the science museum in Yogyakarta.',
      options: ['visit', 'visits', 'visited', 'visiting'],
      correctIndex: 2,
      explanation: 'Penanda waktu lampau "Last Sunday" menggunakan Simple Past Tense (Verb-2), yaitu "visited".',
    },
    {
      id: 'bing-q9',
      topicTag: 'Sequences / Recipes',
      question: 'Arrange these steps to make warm lemon water: (1) Stir well. (2) Squeeze half a lemon into the glass. (3) Pour warm water into a glass. (4) Add one spoon of honey.',
      options: [
        '3 - 2 - 4 - 1',
        '1 - 2 - 3 - 4',
        '4 - 1 - 2 - 3',
        '2 - 1 - 3 - 4',
      ],
      correctIndex: 0,
      explanation: 'Tuang air hangat (3) → peras lemon (2) → tambah madu (4) → aduk rata (1).',
    },
    {
      id: 'bing-q10',
      topicTag: 'Global & Environment',
      question: 'Using a reusable tumbler instead of single-use plastic bottles is an example of ... to protect Earth.',
      options: ['air pollution', 'waste reduction (3R)', 'deforestation', 'wasting energy'],
      correctIndex: 1,
      explanation: 'Membawa botol minum isi ulang menerapkan prinsip Reduce dan Reuse (3R) untuk mengurangi sampah plastik.',
    },
  ],
  reflectionPrompts: [
    'Kosakata atau aturan Bahasa Inggris mana (Telling Time, Directions, Comparison, atau Simple Past) yang sekarang paling kamu kuasai?',
    'Coba tulis satu kalimat kebiasaanmu setiap pagi dalam Bahasa Inggris menggunakan Simple Present!',
    'Coba tulis satu kalimat kegiatanmu hari Minggu lalu menggunakan Simple Past (Verb-2)!',
    'Rambu umum (Public Sign) apa yang pernah kamu lihat di jalan atau sekolah, dan apa artinya?',
  ],
  learnedSummary: [
    'Telling Time: gunakan "past" untuk menit 1–30 (a quarter past, half past) dan "to" menuju jam berikutnya untuk menit 31–59 (a quarter to).',
    'Basic Directions & Public Signs membantu membaca peta (North/East/South/West) dan mematuhi aturan tempat umum.',
    'Comparison Degree memakai -er/more untuk membandingkan dua hal dan -est/most untuk paling unggul.',
    'Simple Present menyatakan kebiasaan rutin (every day), sedangkan Simple Past memakai Verb-2 untuk peristiwa lampau (yesterday, last week).',
  ],
};
