import React from 'react';
import { SubjectId } from '../../types';

interface SubjectDiagramSvgProps {
  subjectId: SubjectId;
  activeId?: string | null;
}

export const SubjectDiagramSvg: React.FC<SubjectDiagramSvgProps> = ({
  subjectId,
  activeId,
}) => {
  if (subjectId === 'ipas') {
    return (
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full select-none"
        role="img"
        aria-label="Diagram Sistem Gerak dan Sendi Manusia"
      >
        <defs>
          <pattern id="grid-ipas" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E0F2FE" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="500" rx="16" fill="#F8FAFC" />
        <rect width="800" height="500" rx="16" fill="url(#grid-ipas)" />

        {/* Subtle body silhouette */}
        <path
          d="M400 42 C438 42 460 72 456 106 C453 128 438 142 422 146 L422 162 L495 178 C525 186 545 208 560 245 L598 310 C606 324 590 338 576 326 L532 270 L492 222 L480 310 L495 450 C495 466 470 468 464 452 L442 332 L400 326 L358 332 L336 452 C330 468 305 466 305 450 L320 310 L308 222 L268 270 L224 326 C210 338 194 324 202 310 L240 245 C255 208 275 186 305 178 L378 162 L378 146 C362 142 347 128 344 106 C340 72 362 42 400 42 Z"
          fill="#E0F2FE"
          stroke="#BAE6FD"
          strokeWidth="2.5"
        />

        {/* Skull */}
        <circle cx="400" cy="84" r="34" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
        <circle cx="388" cy="82" r="5" fill="#0369A1" />
        <circle cx="412" cy="82" r="5" fill="#0369A1" />
        <path d="M388 100 Q400 108 412 100" fill="none" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />

        {/* Spine & Neck Pivot */}
        <rect x="392" y="118" width="16" height="170" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="400" cy="140" r="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />

        {/* Ribcage */}
        <path d="M352 182 Q400 172 448 182" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <path d="M348 202 Q400 192 452 202" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <path d="M354 222 Q400 212 446 222" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <path d="M362 242 Q400 234 438 242" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />

        {/* Clavicle / Shoulders */}
        <line x1="272" y1="180" x2="528" y2="180" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
        {/* Left Shoulder Ball Joint */}
        <circle
          cx="266"
          cy="182"
          r="14"
          fill={activeId === 'hs-peluru' ? '#FACC15' : '#FEF08A'}
          stroke="#CA8A04"
          strokeWidth="3"
        />
        {/* Right Shoulder */}
        <circle cx="534" cy="182" r="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />

        {/* Left Arm Bones + Biceps Muscle */}
        <line x1="266" y1="182" x2="218" y2="274" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <line x1="266" y1="182" x2="218" y2="274" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        {/* Biceps highlight */}
        <ellipse
          cx="222"
          cy="236"
          rx="18"
          ry="34"
          transform="rotate(24 222 236)"
          fill="#FB7185"
          fillOpacity="0.78"
          stroke="#E11D48"
          strokeWidth="2.5"
        />
        <line x1="218" y1="274" x2="178" y2="338" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        <line x1="218" y1="274" x2="178" y2="338" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />

        {/* Right Arm (bent elbow hinge demonstration) */}
        <line x1="534" y1="182" x2="576" y2="270" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <line x1="534" y1="182" x2="576" y2="270" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        {/* Elbow Hinge */}
        <circle cx="576" cy="270" r="13" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
        <line x1="576" y1="270" x2="626" y2="228" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
        <line x1="576" y1="270" x2="626" y2="228" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />

        {/* Pelvis */}
        <path
          d="M342 292 Q400 322 458 292 L468 326 Q400 344 332 326 Z"
          fill="#FFFFFF"
          stroke="#0284C7"
          strokeWidth="3"
        />

        {/* Legs */}
        <line x1="354" y1="322" x2="334" y2="452" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" />
        <line x1="354" y1="322" x2="334" y2="452" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        <circle cx="344" cy="390" r="10" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />

        <line x1="446" y1="322" x2="466" y2="452" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" />
        <line x1="446" y1="322" x2="466" y2="452" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        <circle cx="456" cy="390" r="10" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />

        {/* Legend bottom */}
        <g transform="translate(24, 444)">
          <rect width="268" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="20" cy="18" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <text x="34" y="22" fontSize="13" fontWeight="600" fill="#334155">Tulang</text>
          <circle cx="104" cy="18" r="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="118" y="22" fontSize="13" fontWeight="600" fill="#334155">Sendi</text>
          <circle cx="182" cy="18" r="6" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
          <text x="196" y="22" fontSize="13" fontWeight="600" fill="#334155">Otot</text>
        </g>
      </svg>
    );
  }

  if (subjectId === 'matematika') {
    return (
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full select-none"
        role="img"
        aria-label="Diagram Unsur Lingkaran dan Bangun Ruang Balok"
      >
        <defs>
          <pattern id="grid-mtk" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFEDD5" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="500" rx="16" fill="#FFFBEB" />
        <rect width="800" height="500" rx="16" fill="url(#grid-mtk)" />

        {/* Divider */}
        <line x1="420" y1="40" x2="420" y2="460" stroke="#FED7AA" strokeWidth="2" strokeDasharray="6 6" />

        {/* LEFT: Circle */}
        <text x="216" y="48" textAnchor="middle" fontSize="17" fontWeight="700" fill="#9A3412">
          Unsur Lingkaran
        </text>
        <circle
          cx="216"
          cy="250"
          r="142"
          fill="#FFFFFF"
          stroke="#EA580C"
          strokeWidth="5"
        />
        {/* Shaded sector hint */}
        <path d="M216 250 L316 149 A142 142 0 0 0 116 149 Z" fill="#FFEDD5" fillOpacity="0.6" />
        {/* Diameter */}
        <line x1="74" y1="250" x2="358" y2="250" stroke="#0284C7" strokeWidth="4" />
        <line x1="74" y1="312" x2="358" y2="312" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 5" />
        {/* Radius */}
        <line x1="216" y1="250" x2="316" y2="149" stroke="#DC2626" strokeWidth="4" />
        {/* Center O */}
        <circle cx="216" cy="250" r="7" fill="#0F172A" />
        <text x="200" y="238" fontSize="16" fontWeight="800" fill="#0F172A">O</text>
        <text x="275" y="182" fontSize="16" fontWeight="700" fill="#DC2626">r</text>
        <text x="216" y="334" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0284C7">d = 2 × r</text>
        <text x="216" y="438" textAnchor="middle" fontSize="14" fontWeight="600" fill="#7C2D12">
          K = π × d · L = π × r × r
        </text>

        {/* RIGHT: 3D Balok */}
        <text x="610" y="48" textAnchor="middle" fontSize="17" fontWeight="700" fill="#9A3412">
          Bangun Ruang Balok
        </text>
        {/* Back faces */}
        <polygon points="500,140 700,140 700,320 500,320" fill="#FFEDD5" stroke="#FB923C" strokeWidth="2" strokeDasharray="6 4" />
        {/* Side face */}
        <polygon points="650,190 700,140 700,320 650,370" fill="#FDBA74" fillOpacity="0.65" stroke="#EA580C" strokeWidth="3.5" />
        {/* Top face */}
        <polygon points="450,190 500,140 700,140 650,190" fill="#FED7AA" fillOpacity="0.8" stroke="#EA580C" strokeWidth="3.5" />
        {/* Front face */}
        <rect x="450" y="190" width="200" height="180" fill="#FFFFFF" fillOpacity="0.72" stroke="#EA580C" strokeWidth="4" />
        {/* Hidden edges */}
        <line x1="450" y1="370" x2="500" y2="320" stroke="#EA580C" strokeWidth="2" strokeDasharray="5 5" />

        {/* Dimension labels */}
        <text x="550" y="396" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0F172A">p (panjang)</text>
        <text x="694" y="362" fontSize="15" fontWeight="700" fill="#0F172A">l</text>
        <text x="720" y="236" fontSize="16" fontWeight="700" fill="#0F172A">t</text>
        <text x="610" y="438" textAnchor="middle" fontSize="14" fontWeight="600" fill="#7C2D12">
          V = p × l × t (1.000 cm³ = 1 Liter)
        </text>
      </svg>
    );
  }

  if (subjectId === 'bind') {
    return (
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full select-none"
        role="img"
        aria-label="Diagram Anatomi Surat Undangan Resmi"
      >
        <rect width="800" height="500" rx="16" fill="#FFF1F2" />
        {/* Paper shadow & sheet */}
        <rect x="132" y="30" width="536" height="444" rx="14" fill="#FDA4AF" fillOpacity="0.25" />
        <rect x="124" y="22" width="536" height="444" rx="14" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.5" />

        {/* 1. Kop Surat */}
        <rect x="148" y="38" width="488" height="62" rx="8" fill="#FFE4E6" />
        <circle cx="180" cy="69" r="18" fill="#E11D48" />
        <text x="180" y="74" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">SD</text>
        <text x="415" y="61" textAnchor="middle" fontSize="15" fontWeight="800" fill="#881337">
          SD NEGERI HARAPAN NUSANTARA
        </text>
        <text x="415" y="82" textAnchor="middle" fontSize="12" fontWeight="500" fill="#9F1239">
          Jl. Pendidikan No. 43 · Telp. (0280) 123456
        </text>
        <line x1="148" y1="108" x2="636" y2="108" stroke="#881337" strokeWidth="3" />

        {/* 2. Tanggal & Nomor */}
        <text x="156" y="134" fontSize="12" fontWeight="600" fill="#475569">No: 012/UND/VI/2026</text>
        <text x="156" y="152" fontSize="12" fontWeight="600" fill="#475569">Hal: Undangan Cerdas Cermat</text>
        <rect x="492" y="118" width="144" height="32" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="564" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">
          12 Mei 2026
        </text>

        {/* 3. Alamat & Salam */}
        <rect x="152" y="168" width="230" height="46" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="164" y="187" fontSize="12" fontWeight="700" fill="#1E293B">Yth. Bapak/Ibu Wali Murid</text>
        <text x="164" y="204" fontSize="12" fontWeight="600" fill="#475569">Dengan hormat,</text>

        {/* 4. Isi Undangan */}
        <rect x="152" y="230" width="484" height="110" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="168" y="254" fontSize="12.5" fontWeight="600" fill="#334155">
          Kami mengundang Bapak/Ibu untuk menghadiri Lomba Cerdas Cermat pada:
        </text>
        <text x="184" y="280" fontSize="12.5" fontWeight="700" fill="#0F172A">Hari/Tanggal : Sabtu, 20 Mei 2026</text>
        <text x="184" y="300" fontSize="12.5" fontWeight="700" fill="#0F172A">Waktu        : Pukul 08.00 WIB – selesai</text>
        <text x="184" y="320" fontSize="12.5" fontWeight="700" fill="#0F172A">Tempat       : Aula Utama Sekolah</text>

        {/* 5. Salam Penutup & TTD */}
        <text x="156" y="366" fontSize="12" fontWeight="500" fill="#475569">
          Atas perhatian Bapak/Ibu, kami ucapkan terima kasih.
        </text>
        <rect x="466" y="362" width="166" height="86" rx="8" fill="#FFE4E6" stroke="#FB7185" strokeWidth="1.5" />
        <text x="549" y="382" textAnchor="middle" fontSize="12" fontWeight="700" fill="#881337">Kepala Sekolah,</text>
        <path d="M510 416 Q532 396 550 412 T586 404" fill="none" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" />
        <text x="549" y="436" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Drs. Santoso, M.Pd.</text>
      </svg>
    );
  }

  // Bahasa Inggris Town Map
  return (
    <svg
      viewBox="0 0 800 500"
      className="w-full h-full select-none"
      role="img"
      aria-label="Town Map: Basic Directions and Public Signs"
    >
      <rect width="800" height="500" rx="16" fill="#ECFDF5" />

      {/* Roads */}
      <rect x="0" y="220" width="800" height="72" fill="#64748B" />
      <rect x="380" y="0" width="72" height="500" fill="#64748B" />
      {/* Road dashed lines */}
      <line x1="12" y1="256" x2="788" y2="256" stroke="#FDE047" strokeWidth="4" strokeDasharray="18 14" />
      <line x1="416" y1="12" x2="416" y2="488" stroke="#FDE047" strokeWidth="4" strokeDasharray="18 14" />
      {/* Zebra Crosswalk */}
      <g fill="#FFFFFF">
        <rect x="386" y="200" width="60" height="8" rx="2" />
        <rect x="386" y="302" width="60" height="8" rx="2" />
      </g>
      <text x="190" y="246" fontSize="13" fontWeight="700" fill="#FFFFFF">MAIN STREET</text>

      {/* 1. Compass Rose */}
      <g transform="translate(128, 100)">
        <circle cx="0" cy="0" r="46" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
        <polygon points="0,-32 8,-6 0,-12 -8,-6" fill="#DC2626" />
        <polygon points="0,32 8,6 0,12 -8,6" fill="#64748B" />
        <text x="0" y="-35" textAnchor="middle" fontSize="13" fontWeight="800" fill="#DC2626">N</text>
        <text x="0" y="43" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">S</text>
        <text x="36" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">E</text>
        <text x="-36" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">W</text>
      </g>

      {/* 2. School Library + Keep Quiet */}
      <g transform="translate(198, 66)">
        <rect width="150" height="122" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
        <rect width="150" height="34" rx="10" fill="#0284C7" />
        <text x="75" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">LIBRARY</text>
        <rect x="24" y="50" width="102" height="32" rx="6" fill="#DBEAFE" />
        <text x="75" y="71" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E40AF">KEEP QUIET</text>
        <text x="75" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">North Side</text>
      </g>

      {/* 4. No Parking Sign */}
      <g transform="translate(592, 168)">
        <line x1="0" y1="0" x2="0" y2="54" stroke="#475569" strokeWidth="5" />
        <circle cx="0" cy="-2" r="34" fill="#FFFFFF" stroke="#DC2626" strokeWidth="7" />
        <text x="0" y="9" textAnchor="middle" fontSize="34" fontWeight="800" fill="#0F172A">P</text>
        <line x1="-22" y1="-22" x2="22" y2="22" stroke="#DC2626" strokeWidth="6" />
      </g>

      {/* City Park (bottom left) */}
      <g transform="translate(76, 326)">
        <rect width="260" height="132" rx="14" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2.5" />
        <circle cx="58" cy="54" r="24" fill="#22C55E" />
        <circle cx="204" cy="58" r="22" fill="#16A34A" />
        <text x="130" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">CITY PARK (NO LITTERING)</text>
      </g>

      {/* 5. Bookshop (bottom right) */}
      <g transform="translate(508, 324)">
        <rect width="186" height="132" rx="14" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
        <rect width="186" height="36" rx="12" fill="#EA580C" />
        <text x="93" y="23" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">BOOKSHOP</text>
        <text x="93" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">Notebook: Rp 6.000</text>
        <text x="93" y="92" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B">Opposite the Park</text>
      </g>
    </svg>
  );
};
