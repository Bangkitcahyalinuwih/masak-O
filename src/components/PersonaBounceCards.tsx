import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export interface PersonaCardItem {
  num: string;
  name: string;
  identity: string;
  goal: string;
  pain: string;
}

const PERSONAS: PersonaCardItem[] = [
  {
    num: '01',
    name: 'Raka Pratama',
    identity: '21 th · Mahasiswa Anak Kos',
    goal: 'Memasak menu cepat dari sisa bahan harian tanpa melebihi uang makan mingguan.',
    pain: 'Resep di internet sering mensyaratkan alat rumit atau bumbu mahal yang jarang dipakai lagi.',
  },
  {
    num: '02',
    name: 'Dila Anindya',
    identity: '25 th · Pekerja Muda',
    goal: 'Menyiapkan bekal kantor dan makan malam rumahan dalam waktu di bawah 30 menit.',
    pain: 'Sulit menyentuh layar HP untuk scroll instruksi resep ketika tangan basah atau berminyak.',
  },
  {
    num: '03',
    name: 'Ibu Sari Wulandari',
    identity: '37 th · Ibu Rumah Tangga & Katering',
    goal: 'Mengonversi takaran resep rumahan ke skala besar secara akurat sekaligus berbagi resep andalan.',
    pain: 'Harus menghitung manual perkalian bumbu dan repot mengetik panjang saat ingin mencatat resep.',
  },
];

// Tight overlapping fan at rest (exact React Bits Bounce Cards look), spreading wide on hover
const BASE_TRANSFORMS = [
  { x: -175, y: 12, rotate: -10 },
  { x: 0, y: 0, rotate: 0 },
  { x: 175, y: 12, rotate: 10 },
];

const PUSH_DISTANCE = 155;

export function PersonaBounceCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div ref={containerRef}>
      {/* Desktop: Interactive React Bits Bounce Cards Fan (White cards matching FigJam frame) */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        className="relative mx-auto hidden h-[380px] w-full max-w-[1000px] items-center justify-center md:flex"
      >
        {PERSONAS.map((persona, idx) => {
          const base = BASE_TRANSFORMS[idx];
          const isHovered = hoveredIdx === idx;

          let targetX = base.x;
          let targetY = base.y;
          let targetRotate = base.rotate;
          let targetScale = 1;

          if (hoveredIdx !== null) {
            if (isHovered) {
              targetRotate = 0;
              targetY = -10;
              targetScale = 1.06;
            } else if (idx < hoveredIdx) {
              targetX = base.x - PUSH_DISTANCE;
              targetRotate = base.rotate - 2;
            } else {
              targetX = base.x + PUSH_DISTANCE;
              targetRotate = base.rotate + 2;
            }
          }

          return (
            <motion.button
              key={persona.name}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              initial={{ scale: 0.65, opacity: 0, x: base.x * 0.4, y: 40, rotate: base.rotate }}
              animate={
                inView
                  ? {
                      x: targetX,
                      y: targetY,
                      rotate: targetRotate,
                      scale: targetScale,
                      opacity: 1,
                    }
                  : { scale: 0.65, opacity: 0, x: base.x * 0.4, y: 40, rotate: base.rotate }
              }
              transition={{
                type: 'spring',
                stiffness: 270,
                damping: 17,
                mass: 0.85,
                delay: hoveredIdx === null && !inView ? idx * 0.08 : 0,
              }}
              style={{ zIndex: isHovered ? 30 : idx === 1 ? 15 : 10 }}
              className={`absolute flex min-h-[326px] w-[296px] cursor-pointer flex-col justify-start gap-5 rounded-[26px] border-[5px] border-white bg-white px-6 pt-6 pb-8 text-left text-[#212529] shadow-[0_24px_56px_rgba(0,0,0,0.52)] ring-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A] ${
                isHovered ? 'ring-[#D9385A]/50' : 'ring-[#E9ECEF]'
              }`}
            >
              {/* Header: Name & Identity only (no photo, no portion/equipment tags) */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FCE8EC] px-2.5 py-0.5 text-[11px] font-bold text-[#911832] tabular-nums">
                    Persona {persona.num}
                  </span>
                </div>
                <h4 className="mt-2.5 font-display text-xl font-extrabold leading-tight text-[#212529]">
                  {persona.name}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[#6C757D]">{persona.identity}</p>
              </div>

              {/* Goal & Pain */}
              <div className="space-y-3.5 border-t border-[#E9ECEF] pt-4 text-xs leading-relaxed">
                <div>
                  <p className="font-bold text-[#D9385A]">Tujuan Utama</p>
                  <p className="mt-1 text-[#212529]">{persona.goal}</p>
                </div>
                <div>
                  <p className="font-bold text-[#D9385A]">Hambatan Terbesar</p>
                  <p className="mt-1 text-[#212529]">{persona.pain}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile: Clean responsive vertical stack of the same white cards */}
      <div className="grid gap-4 md:hidden">
        {PERSONAS.map((persona) => (
          <article
            key={persona.name}
            className="rounded-[24px] border-[4px] border-white bg-white p-5 text-[#212529] shadow-[0_16px_38px_rgba(0,0,0,0.4)]"
          >
            <span className="rounded-full bg-[#FCE8EC] px-2.5 py-0.5 text-[11px] font-bold text-[#911832] tabular-nums">
              Persona {persona.num}
            </span>
            <h4 className="mt-2 font-display text-lg font-extrabold text-[#212529]">
              {persona.name}
            </h4>
            <p className="text-xs font-medium text-[#6C757D]">{persona.identity}</p>

            <div className="mt-4 space-y-3 border-t border-[#E9ECEF] pt-4 pb-1 text-xs leading-relaxed">
              <div>
                <p className="font-bold text-[#D9385A]">Tujuan Utama</p>
                <p className="mt-1 text-[#212529]">{persona.goal}</p>
              </div>
              <div>
                <p className="font-bold text-[#D9385A]">Hambatan Terbesar</p>
                <p className="mt-1 text-[#212529]">{persona.pain}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
