import React from 'react';
import { SubjectId } from '../../types';

interface SubjectSimulationSvgProps {
  subjectId: SubjectId;
  stageIndex: number; // 0..3
}

export const SubjectSimulationSvg: React.FC<SubjectSimulationSvgProps> = ({
  subjectId,
  stageIndex,
}) => {
  if (subjectId === 'ipas') {
    const sunActive = stageIndex >= 0;
    const panelActive = stageIndex >= 1;
    const batteryActive = stageIndex >= 2;
    const homeActive = stageIndex >= 3;

    return (
      <svg viewBox="0 0 800 380" className="w-full h-full select-none" role="img" aria-label="Simulasi Energi Surya">
        <rect width="800" height="380" rx="16" fill="#F0F9FF" />
        {/* Ground */}
        <rect x="0" y="310" width="800" height="70" rx="0" fill="#BBF7D0" />

        {/* 1. Sun */}
        <g transform="translate(115, 95)">
          <circle
            cx="0"
            cy="0"
            r={sunActive ? 46 : 40}
            fill="#FACC15"
            className="transition-all duration-500"
          />
          <circle cx="0" cy="0" r="56" fill="none" stroke="#FDE047" strokeWidth="4" strokeDasharray="10 8" />
          <text x="0" y="78" textAnchor="middle" fontSize="13" fontWeight="700" fill="#854D0E">
            Matahari
          </text>
        </g>

        {/* Light Rays Sun -> Panel */}
        <path
          d="M165 130 L270 198"
          stroke={panelActive ? '#F59E0B' : '#CBD5E1'}
          strokeWidth="4"
          className={panelActive ? 'animate-flow-dash' : ''}
        />
        <path
          d="M150 146 L252 214"
          stroke={panelActive ? '#F59E0B' : '#CBD5E1'}
          strokeWidth="4"
          className={panelActive ? 'animate-flow-dash' : ''}
        />

        {/* 2. Solar Panel */}
        <g transform="translate(245, 200)">
          <polygon
            points="10,45 130,10 165,65 45,100"
            fill={panelActive ? '#0284C7' : '#94A3B8'}
            stroke="#0F172A"
            strokeWidth="3"
            className="transition-colors duration-500"
          />
          <line x1="50" y1="33" x2="85" y2="88" stroke="#BAE6FD" strokeWidth="2" />
          <line x1="90" y1="22" x2="125" y2="77" stroke="#BAE6FD" strokeWidth="2" />
          <line x1="27" y1="72" x2="147" y2="38" stroke="#BAE6FD" strokeWidth="2" />
          <rect x="82" y="88" width="12" height="32" fill="#475569" />
          <text x="90" y="138" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369A1">
            Panel Surya
          </text>
        </g>

        {/* Wire Panel -> Battery */}
        <path
          d="M398 258 H470"
          stroke={batteryActive ? '#0284C7' : '#CBD5E1'}
          strokeWidth="5"
          className={batteryActive ? 'animate-flow-dash' : ''}
        />

        {/* 3. Battery */}
        <g transform="translate(474, 196)">
          <rect x="28" y="-10" width="28" height="12" rx="3" fill="#475569" />
          <rect x="0" y="0" width="84" height="114" rx="10" fill="#FFFFFF" stroke="#334155" strokeWidth="3.5" />
          {/* Charge bar animated */}
          <rect
            x="10"
            y={batteryActive ? 16 : 92}
            width="64"
            height={batteryActive ? 88 : 12}
            rx="6"
            fill={batteryActive ? '#10B981' : '#E2E8F0'}
            className="transition-all duration-700"
          />
          <text x="42" y="138" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">
            Baterai ({batteryActive ? 'Penuh' : 'Siap'})
          </text>
        </g>

        {/* Wire Battery -> House */}
        <path
          d="M562 258 H620"
          stroke={homeActive ? '#059669' : '#CBD5E1'}
          strokeWidth="5"
          className={homeActive ? 'animate-flow-dash' : ''}
        />

        {/* 4. House with Lamp & Fan */}
        <g transform="translate(618, 165)">
          <polygon points="75,0 150,55 0,55" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <rect x="14" y="55" width="122" height="90" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
          {/* Glowing window */}
          <rect
            x="32"
            y="78"
            width="42"
            height="40"
            rx="6"
            fill={homeActive ? '#FEF08A' : '#E2E8F0'}
            stroke="#64748B"
            strokeWidth="2"
            className="transition-colors duration-500"
          />
          {/* Bulb indicator */}
          <circle
            cx="106"
            cy="95"
            r="16"
            fill={homeActive ? '#FACC15' : '#CBD5E1'}
            stroke="#CA8A04"
            strokeWidth="2.5"
            className="transition-all duration-500"
          />
          <text x="75" y="166" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
            {homeActive ? 'Lampu Menyala!' : 'Rumah'}
          </text>
        </g>
      </svg>
    );
  }

  if (subjectId === 'matematika') {
    const fillLevels = [0, 0.25, 0.5, 1];
    const ratio = fillLevels[stageIndex] ?? 0;
    const tankHeight = 180;
    const waterH = tankHeight * ratio;
    const waterY = 278 - waterH;
    const liters = Math.round(40 * ratio);
    const cm3 = liters * 1000;

    return (
      <svg viewBox="0 0 800 380" className="w-full h-full select-none" role="img" aria-label="Simulasi Volume Balok ke Liter">
        <rect width="800" height="380" rx="16" fill="#FFF7ED" />

        {/* Aquarium 3D Box */}
        {/* Back wall */}
        <polygon points="240,56 540,56 540,236 240,236" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        {/* Water fill */}
        <rect
          x="190"
          y={waterY}
          width="300"
          height={waterH}
          fill="#38BDF8"
          fillOpacity="0.65"
          className="transition-all duration-700"
        />
        {waterH > 0 && (
          <polygon
            points={`190,${waterY} 240,${waterY - 42} 540,${waterY - 42} 490,${waterY}`}
            fill="#7DD3FC"
            fillOpacity="0.82"
            className="transition-all duration-700"
          />
        )}

        {/* Front Glass Frame */}
        <rect x="190" y="98" width="300" height="180" fill="none" stroke="#0F172A" strokeWidth="3.5" />
        <polygon points="190,98 240,56 540,56 490,98" fill="none" stroke="#0F172A" strokeWidth="3" />
        <line x1="490" y1="278" x2="540" y2="236" stroke="#0F172A" strokeWidth="3" />
        <line x1="540" y1="56" x2="540" y2="236" stroke="#0F172A" strokeWidth="3" />
        <line x1="190" y1="278" x2="240" y2="236" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 4" />

        {/* Scale Ticks on Side */}
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const ty = 278 - tankHeight * t;
          return (
            <g key={t}>
              <line x1="176" y1={ty} x2="190" y2={ty} stroke="#EA580C" strokeWidth="2.5" />
              <text x="168" y={ty + 5} textAnchor="end" fontSize="12" fontWeight="700" fill="#9A3412">
                {Math.round(40 * t)} L
              </text>
            </g>
          );
        })}

        {/* Dimensions */}
        <text x="340" y="306" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">
          p = 50 cm · l = 20 cm · t = 40 cm
        </text>

        {/* Live Calculation Box */}
        <g transform="translate(570, 108)">
          <rect width="196" height="162" rx="12" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="2.5" />
          <text x="98" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#9A3412">
            Volume Air Terisi
          </text>
          <text x="98" y="78" textAnchor="middle" fontSize="30" fontWeight="800" fill="#0284C7">
            {liters} Liter
          </text>
          <text x="98" y="108" textAnchor="middle" fontSize="14" fontWeight="600" fill="#475569">
            = {cm3.toLocaleString('id-ID')} cm³
          </text>
          <text x="98" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EA580C">
            ({Math.round(ratio * 100)}% penuh)
          </text>
        </g>
      </svg>
    );
  }

  if (subjectId === 'bind') {
    const step = stageIndex + 1;
    return (
      <svg viewBox="0 0 800 380" className="w-full h-full select-none" role="img" aria-label="Simulasi Struktur Teks Eksplanasi">
        <rect width="800" height="380" rx="16" fill="#FFF1F2" />

        {/* Sky & Ocean */}
        <rect x="30" y="255" width="740" height="92" rx="12" fill="#38BDF8" fillOpacity="0.28" stroke="#0284C7" strokeWidth="2" />
        <circle cx="115" cy="94" r="34" fill={step >= 1 ? '#FACC15' : '#E2E8F0'} className="transition-colors duration-500" />

        {/* Evaporation Arrows (Step 2+) */}
        <g opacity={step >= 2 ? 1 : 0.2} className="transition-opacity duration-500">
          <path d="M180 245 Q170 205 185 165" fill="none" stroke="#0284C7" strokeWidth="4" className={step >= 2 ? 'animate-flow-dash' : ''} />
          <path d="M230 245 Q220 205 235 165" fill="none" stroke="#0284C7" strokeWidth="4" className={step >= 2 ? 'animate-flow-dash' : ''} />
          <text x="206" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">Penguapan</text>
        </g>

        {/* Cloud & Rain (Step 3+) */}
        <g opacity={step >= 3 ? 1 : 0.25} className="transition-opacity duration-500">
          <ellipse cx="430" cy="112" rx="74" ry="34" fill="#94A3B8" />
          <ellipse cx="476" cy="120" rx="54" ry="28" fill="#64748B" />
          <line x1="400" y1="158" x2="394" y2="232" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 8" className={step >= 3 ? 'animate-flow-dash' : ''} />
          <line x1="440" y1="158" x2="434" y2="232" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 8" className={step >= 3 ? 'animate-flow-dash' : ''} />
          <line x1="480" y1="158" x2="474" y2="232" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 8" className={step >= 3 ? 'animate-flow-dash' : ''} />
          <text x="442" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">Kondensasi & Hujan</text>
        </g>

        {/* Plants thriving (Step 4) */}
        <g opacity={step >= 4 ? 1 : 0.3} className="transition-opacity duration-500">
          <rect x="615" y="210" width="120" height="45" rx="8" fill="#22C55E" />
          <text x="675" y="238" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">Bumi Subur</text>
        </g>

        {/* 3 Structure Cards Overlay at Top Right / Bottom */}
        {[
          { idx: 1, x: 40, label: '1. Pernyataan Umum' },
          { idx: 2, x: 225, label: '2. Deretan Penjelas (Sebab)' },
          { idx: 3, x: 430, label: '2. Deretan Penjelas (Akibat)' },
          { idx: 4, x: 630, label: '3. Interpretasi' },
        ].map((box) => {
          const active = step === box.idx;
          return (
            <g key={box.idx} transform={`translate(${box.x}, 285)`}>
              <rect
                width="142"
                height="44"
                rx="8"
                fill={active ? '#E11D48' : '#FFFFFF'}
                stroke={active ? '#9F1239' : '#FDA4AF'}
                strokeWidth="2.5"
                className="transition-colors duration-300"
              />
              <text
                x="71"
                y="26"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill={active ? '#FFFFFF' : '#881337'}
              >
                {box.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // Bahasa Inggris Analog Clock
  const times = [
    { hAngle: 187.5, mAngle: 90, digital: '06:15', text: 'A quarter past six', period: 'Morning' },
    { hAngle: 225, mAngle: 180, digital: '07:30', text: 'Half past seven', period: 'School Time' },
    { hAngle: 22.5, mAngle: 270, digital: '12:45', text: 'A quarter to one', period: 'Lunch Break' },
    { hAngle: 210, mAngle: 0, digital: '19:00', text: 'Seven o’clock', period: 'Evening Study' },
  ];
  const current = times[stageIndex] ?? times[0];

  return (
    <svg viewBox="0 0 800 380" className="w-full h-full select-none" role="img" aria-label="Simulasi Jam Analog Bahasa Inggris">
      <rect width="800" height="380" rx="16" fill="#ECFDF5" />

      {/* Left: Analog Clock */}
      <g transform="translate(245, 190)">
        {/* Past half (right) vs To half (left) */}
        <path d="M0 -138 A138 138 0 0 1 0 138 Z" fill="#D1FAE5" />
        <path d="M0 -138 A138 138 0 0 0 0 138 Z" fill="#FEF3C7" />
        <circle cx="0" cy="0" r="138" fill="none" stroke="#059669" strokeWidth="6" />
        <circle cx="0" cy="0" r="106" fill="#FFFFFF" fillOpacity="0.88" />

        {/* Labels PAST / TO */}
        <text x="64" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">PAST</text>
        <text x="-64" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B45309">TO</text>

        {/* Clock Numbers */}
        {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n, i) => {
          const rad = ((i * 30 - 90) * Math.PI) / 180;
          const nx = Math.cos(rad) * 120;
          const ny = Math.sin(rad) * 120 + 5;
          return (
            <text key={n} x={nx} y={ny} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0F172A">
              {n}
            </text>
          );
        })}

        {/* Hour Hand */}
        <g style={{ transform: `rotate(${current.hAngle}deg)`, transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <line x1="0" y1="8" x2="0" y2="-66" stroke="#0F172A" strokeWidth="8" strokeLinecap="round" />
        </g>

        {/* Minute Hand */}
        <g style={{ transform: `rotate(${current.mAngle}deg)`, transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <line x1="0" y1="12" x2="0" y2="-96" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="0" r="8" fill="#EA580C" />
      </g>

      {/* Right: Digital & Phrase Readout */}
      <g transform="translate(450, 82)">
        <rect width="290" height="216" rx="16" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="3" />
        <text x="145" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="#059669">
          {current.period}
        </text>
        <text x="145" y="102" textAnchor="middle" fontSize="48" fontWeight="800" fill="#0F172A">
          {current.digital}
        </text>
        <rect x="24" y="128" width="242" height="58" rx="10" fill="#ECFDF5" />
        <text x="145" y="163" textAnchor="middle" fontSize="18" fontWeight="800" fill="#065F46">
          “{current.text}”
        </text>
      </g>
    </svg>
  );
};
