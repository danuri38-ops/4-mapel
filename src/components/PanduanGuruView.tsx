import React from 'react';
import { Target, ListOrdered, Lightbulb, UserCheck } from 'lucide-react';

export const PanduanGuruView: React.FC = () => {
  return (
    <div className="h-full w-full max-w-5xl mx-auto bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden">
      <div className="flex-1 min-h-0 overflow-y-auto panel-scroll p-5 sm:p-7 space-y-6">
        {/* Header */}
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs sm:text-sm font-semibold text-teal-700">
            Panduan Pendidik · Kelas 6 SD
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Panduan Guru: Arena Cerdas Cermat
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Media ini dirancang mengikuti kisi-kisi Tes Akademik Lomba Cerdas Cermat (IPAS, Matematika, Bahasa Indonesia, dan Bahasa Inggris) agar siswa belajar aktif secara visual dan interaktif.
          </p>
        </div>

        {/* 3 Columns / Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1. Tujuan Pembelajaran */}
          <section className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2.5">
            <div className="flex items-center gap-2 font-display font-bold text-base text-sky-900">
              <Target className="w-5 h-5 text-sky-700 shrink-0" />
              <h3>Tujuan Pembelajaran</h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <li>1. Menguasai konsep inti IPAS: sistem gerak, zonasi laut, ASEAN, energi, astronomi, dan kemerdekaan.</li>
              <li>2. Terampil bernalar Matematika: bilangan bulat, pecahan/persen, skala, volume liter, lingkaran, dan rata-rata.</li>
              <li>3. Memahami teks laporan, eksplanasi, pidato, fiksi, iklan, surat undangan, wawancara, dan puisi.</li>
              <li>4. Mengenal waktu, arah, rambu umum, perbandingan, serta tenses dasar dalam Bahasa Inggris.</li>
            </ul>
          </section>

          {/* 2. Cara Menggunakan di Kelas */}
          <section className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2.5">
            <div className="flex items-center gap-2 font-display font-bold text-base text-amber-900">
              <ListOrdered className="w-5 h-5 text-amber-700 shrink-0" />
              <h3>Langkah Penggunaan di Kelas</h3>
            </div>
            <ol className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <li>1. Pilih salah satu dari 4 mata pelajaran di Beranda sesuai jadwal bimbingan hari itu.</li>
              <li>2. Awali dengan aktivitas <strong>Materi</strong> dan <strong>Diagram Interaktif</strong> melalui proyektor untuk diskusi bersama.</li>
              <li>3. Minta siswa maju bergantian mencoba <strong>Cocokkan Label</strong> dan mengamati <strong>Simulasi</strong> bertahap.</li>
              <li>4. Uji kesiapan tim lewat <strong>Kuis 10 Soal</strong> lalu tutup sesi dengan menulis <strong>Refleksi</strong>.</li>
            </ol>
          </section>

          {/* 3. Tips & Saran Guru */}
          <section className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
            <div className="flex items-center gap-2 font-display font-bold text-base text-emerald-900">
              <Lightbulb className="w-5 h-5 text-emerald-700 shrink-0" />
              <h3>Tips & Saran Fasilitasi</h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <li>• Bentuk 3–4 kelompok kecil agar suasana menyerupai lomba cerdas cermat sesungguhnya.</li>
              <li>• Pada soal Matematika, beri waktu 45–60 detik di kertas coretan sebelum memilih opsi A/B/C/D.</li>
              <li>• Gunakan jeda otomatis pada <strong>Simulasi</strong> untuk bertanya: "Menurutmu apa yang terjadi di tahap selanjutnya?"</li>
              <li>• Aplikasi dapat berjalan penuh tanpa internet setelah dibuka di peramban.</li>
            </ul>
          </section>
        </div>
      </div>

      {/* Footer with Creator Name */}
      <footer className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-3.5 bg-slate-50 border-t border-slate-200 text-xs sm:text-sm text-slate-700">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <UserCheck className="w-4 h-4 text-teal-700" />
          <span>Pembuat Media Pembelajaran: Puja Setiawan</span>
        </div>
        <span className="text-slate-500">
          Jenjang Kelas 6 SD · 4 Mata Pelajaran Terintegrasi
        </span>
      </footer>
    </div>
  );
};
