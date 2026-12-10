import React from 'react';
import { SubjectId } from '../../types';

interface SubjectIllustrationProps {
  subjectId: SubjectId;
  variant: 1 | 2;
}

export const SubjectIllustration: React.FC<SubjectIllustrationProps> = ({
  subjectId,
  variant,
}) => {
  if (subjectId === 'ipas') {
    return variant === 1 ? (
      <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Bumi dan Zona Laut">
        <rect width="320" height="180" rx="12" fill="#E0F2FE" />
        <path d="M0 115 Q80 95 160 115 T320 115 L320 180 L0 180 Z" fill="#0284C7" fillOpacity="0.25" />
        <rect x="18" y="88" width="66" height="52" rx="10" fill="#22C55E" />
        <text x="51" y="118" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">Daratan</text>
        <line x1="84" y1="138" x2="178" y2="138" stroke="#0369A1" strokeWidth="3" />
        <text x="131" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Teritorial 12 mil</text>
        <line x1="178" y1="138" x2="296" y2="138" stroke="#0284C7" strokeWidth="3" strokeDasharray="5 3" />
        <text x="237" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">ZEE 200 mil</text>
        <circle cx="268" cy="42" r="22" fill="#FACC15" />
      </svg>
    ) : (
      <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Rotasi Bumi">
        <rect width="320" height="180" rx="12" fill="#0F172A" />
        <circle cx="54" cy="90" r="28" fill="#FACC15" />
        <circle cx="208" cy="90" r="46" fill="#0EA5E9" />
        <path d="M208 44 A46 46 0 0 1 208 136 Z" fill="#1E293B" fillOpacity="0.7" />
        <line x1="196" y1="28" x2="220" y2="152" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="4 4" />
        <text x="166" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#BAE6FD">Siang</text>
        <text x="248" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#94A3B8">Malam</text>
      </svg>
    );
  }

  if (subjectId === 'matematika') {
    return variant === 1 ? (
      <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Pecahan dan Persen">
        <rect width="320" height="180" rx="12" fill="#FFF7ED" />
        <circle cx="90" cy="90" r="54" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
        <path d="M90 90 L90 36 A54 54 0 1 1 36 90 Z" fill="#FB923C" />
        <text x="225" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="#EA580C">3/4 = 75%</text>
        <text x="225" y="102" textAnchor="middle" fontSize="16" fontWeight="700" fill="#334155">= 0,75</text>
        <text x="225" y="132" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9A3412">Sisa utuh = 1/4 (25%)</text>
      </svg>
    ) : (
      <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Skala Peta">
        <rect width="320" height="180" rx="12" fill="#FFFBEB" />
        <circle cx="58" cy="76" r="14" fill="#EA580C" />
        <circle cx="262" cy="76" r="14" fill="#0284C7" />
        <line x1="72" y1="76" x2="248" y2="76" stroke="#334155" strokeWidth="3" strokeDasharray="6 4" />
        <text x="160" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Jarak Peta = 4 cm</text>
        <rect x="44" y="114" width="232" height="38" rx="8" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
        <text x="160" y="138" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">Skala 1 : 250.000 → 10 km</text>
      </svg>
    );
  }

  if (subjectId === 'bind') {
    return variant === 1 ? (
      <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Unsur Iklan">
        <rect width="320" height="180" rx="12" fill="#FFF1F2" />
        <rect x="26" y="22" width="268" height="136" rx="12" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.5" />
        <rect x="42" y="38" width="90" height="60" rx="8" fill="#FFE4E6" />
        <text x="87" y="73" textAnchor="middle" fontSize="12" fontWeight="800" fill="#E11D48">PRODUK</text>
        <text x="212" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F172A">Kalimat Persuasif</text>
        <text x="212" y="84" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Singkat, Jelas, Menarik</text>
        <rect x="42" y="112" width="236" height="30" rx="6" fill="#E11D48" />
        <text x="160" y="131" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">4 Unsur Iklan Efektif (AIDA)</text>
      </svg>
    ) : (
      <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Unsur Cerita Fiksi">
        <rect width="320" height="180" rx="12" fill="#FFF1F2" />
        {[
          { x: 24, y: 24, t: 'Tokoh & Sifat' },
          { x: 168, y: 24, t: 'Alur Cerita' },
          { x: 24, y: 98, t: 'Latar Tempat/Waktu' },
          { x: 168, y: 98, t: 'Amanat Moral' },
        ].map((item) => (
          <g key={item.t} transform={`translate(${item.x}, ${item.y})`}>
            <rect width="128" height="56" rx="10" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
            <text x="64" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#881337">{item.t}</text>
          </g>
        ))}
      </svg>
    );
  }

  return variant === 1 ? (
    <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Comparison Degree">
      <rect width="320" height="180" rx="12" fill="#ECFDF5" />
      <rect x="44" y="96" width="48" height="54" rx="6" fill="#6EE7B7" />
      <rect x="136" y="64" width="48" height="86" rx="6" fill="#10B981" />
      <rect x="228" y="32" width="48" height="118" rx="6" fill="#047857" />
      <text x="68" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">Tall</text>
      <text x="160" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">Taller</text>
      <text x="252" y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#064E3B">The Tallest</text>
    </svg>
  ) : (
    <svg viewBox="0 0 320 180" className="w-full h-full" role="img" aria-label="Ilustrasi Present vs Past">
      <rect width="320" height="180" rx="12" fill="#ECFDF5" />
      <rect x="20" y="28" width="132" height="124" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
      <text x="86" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#047857">Simple Present</text>
      <text x="86" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Every day (Habit)</text>
      <text x="86" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Verb-1 (+s/es)</text>
      <rect x="168" y="28" width="132" height="124" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
      <text x="234" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">Simple Past</text>
      <text x="234" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Yesterday (Lampau)</text>
      <text x="234" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Verb-2</text>
    </svg>
  );
};
