import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface DesignGoalItem {
  num: string;
  docTitle: string;
  title: string;
  desc: string;
  highlight: string;
  badgeClass: string;
}

const DESIGN_GOALS: DesignGoalItem[] = [
  {
    num: '01',
    docTitle: 'Biaya & Alat',
    title: 'Biaya & Alat Transparan',
    desc: 'Estimasi biaya per porsi langsung terlihat sejak kartu beranda, dilengkapi filter bahan tersedia dan alat masak nyata seperti rice cooker atau satu wajan.',
    highlight: 'Filter budget ≤ Rp 10.000 & alat kos',
    badgeClass: 'bg-[#FCE8EC] text-[#911832]',
  },
  {
    num: '02',
    docTitle: 'Takaran & Suara',
    title: 'Takaran & Panduan Suara',
    desc: 'Kalkulator porsi otomatis (1, 5, 20, 50, hingga kustom) lengkap dengan saran bahan pengganti lokal dan Mode Memasak teks besar bersuara bebas sentuh layar.',
    highlight: 'Kalkulator porsi + Hands-free audio',
    badgeClass: 'bg-[#EBFBEE] text-[#237032]',
  },
  {
    num: '03',
    docTitle: 'Berbagi Resep',
    title: 'Berbagi Resep Lebih Mudah',
    desc: 'Mode Dikte Suara memangkas hambatan mengetik panjang bagi penulis resep, didukung statistik nyata jumlah dilihat, disimpan, dan dimasak ulang.',
    highlight: 'Dikte suara + Statistik penulis',
    badgeClass: 'bg-[#FFF4E6] text-[#B85400]',
  },
];

// Exact React Bits Folder "Classic · Flap · Spread" card geometry (scaled ~1.35x)
const DOC_POSES = [
  {
    closed: { x: -42, y: -14, rotate: -3.5, scale: 0.94 },
    open: { x: -124, y: -116, rotate: -6, scale: 1 },
    selected: { x: -130, y: -134, rotate: -4, scale: 1.06 },
  },
  {
    closed: { x: 4, y: -22, rotate: -1, scale: 0.95 },
    open: { x: 0, y: -124, rotate: 0, scale: 1 },
    selected: { x: 0, y: -142, rotate: 0, scale: 1.06 },
  },
  {
    closed: { x: 42, y: -10, rotate: 2.5, scale: 0.94 },
    open: { x: 124, y: -116, rotate: 6, scale: 1 },
    selected: { x: 130, y: -134, rotate: 4, scale: 1.06 },
  },
];

export function DesignGoalsFolder() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeGoal = DESIGN_GOALS[activeIndex];

  const handlePickDoc = (idx: number) => {
    if (!isOpen) setIsOpen(true);
    setActiveIndex(idx);
  };

  return (
    <div className="mt-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Large React Bits-style Interactive Folder */}
      <div className="flex flex-col items-center lg:col-span-6">
        <div className="relative flex h-[270px] w-full max-w-[480px] items-end justify-center overflow-visible pb-3 select-none sm:h-[285px]">
          {/* Responsive scaling wrapper so mobile never clips the wide spread */}
          <div
            className="relative h-[232px] w-[320px] origin-bottom scale-[0.82] sm:scale-[0.95] xl:scale-100"
            style={{ perspective: '1000px' }}
          >
          {/* SVG Folder Back Plate with iconic smooth curved top-right tab */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 232"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_20px_38px_rgba(33,37,41,0.16)]"
          >
            <path
              d="M 22 30 H 168 C 180 30 185 20 191 12 C 197 4 204 0 215 0 H 276 C 287 0 293 6 297 14 L 303 26 C 305 29 307 30 310 30 C 316 30 320 35 320 42 V 210 C 320 222 310 232 298 232 H 22 C 10 232 0 222 0 210 V 52 C 0 40 10 30 22 30 Z"
              fill="#C72C4E"
            />
          </svg>

          {/* Crisp Tab Label on Top-Right Tab (exact React Bits "Tab: Right") */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[7px] right-[26px] z-10 text-xs font-bold tracking-tight text-white/95"
          >
            Design Goals
          </span>

          {/* 3 Large Pickable Document Sheets */}
          {DESIGN_GOALS.map((goal, idx) => {
            const isSelected = isOpen && activeIndex === idx;
            const pose = !isOpen
              ? DOC_POSES[idx].closed
              : isSelected
                ? DOC_POSES[idx].selected
                : DOC_POSES[idx].open;

            return (
              <motion.button
                key={goal.num}
                type="button"
                aria-label={`Pilih Fokus ${goal.num}: ${goal.title}`}
                aria-pressed={isSelected}
                onClick={() => handlePickDoc(idx)}
                animate={pose}
                whileHover={isOpen ? { y: pose.y - 10 } : { y: pose.y - 6 }}
                transition={{ type: 'spring', stiffness: 250, damping: 21 }}
                style={{ zIndex: isSelected ? 24 : 12 + idx }}
                className={`absolute top-[42px] left-1/2 -ml-[78px] flex h-[196px] w-[156px] cursor-pointer flex-col justify-between rounded-[16px] border bg-white p-4 text-left shadow-[0_14px_32px_rgba(33,37,41,0.14)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A] ${
                  isSelected ? 'border-[#D9385A] ring-2 ring-[#FCE8EC]' : 'border-[#E9ECEF]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate font-display text-[13px] font-extrabold text-[#212529]">
                      {goal.docTitle}
                    </p>
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${goal.badgeClass}`}
                    >
                      {goal.num}
                    </span>
                  </div>

                  {/* Clean React Bits-style document wireframe lines */}
                  <div aria-hidden="true" className="mt-3 space-y-2">
                    <div className="h-[5px] w-full rounded-full bg-[#E9ECEF]" />
                    <div className="h-[5px] w-[86%] rounded-full bg-[#E9ECEF]" />
                    <div className="h-[5px] w-[62%] rounded-full bg-[#E9ECEF]" />
                  </div>
                </div>

                {/* Clean document preview block */}
                <div
                  aria-hidden="true"
                  className={`h-[68px] w-full rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-[#F7C5D0] bg-[#FCE8EC]/55'
                      : 'border-[#F1F3F5] bg-[#F1F3F5]/85'
                  }`}
                />
              </motion.button>
            );
          })}

          {/* Iconic Blank Solid Front Flap (drops forward in 3D when open!) */}
          <motion.button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Tutup folder Design Goals' : 'Buka folder Design Goals'}
            animate={{
              rotateX: isOpen ? -64 : 0,
              y: isOpen ? 6 : 0,
            }}
            whileHover={{ rotateX: isOpen ? -68 : -10 }}
            transition={{ type: 'spring', stiffness: 210, damping: 20 }}
            style={{
              transformOrigin: 'bottom center',
              transformStyle: 'preserve-3d',
              zIndex: 35,
            }}
            className="absolute inset-x-0 bottom-0 h-[162px] cursor-pointer rounded-[22px] border-t border-white/25 bg-gradient-to-b from-[#E64568] to-[#D9385A] shadow-[0_14px_30px_rgba(33,37,41,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#212529]"
          />
        </div>
      </div>

        {/* Subtle Interactive Hint + Toggle */}
        <div className="mt-1 flex items-center gap-3 text-xs text-[#6C757D]">
          <span>{isOpen ? 'Klik lembar di atas untuk memilih fokus' : 'Klik folder untuk membuka'}</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="font-bold text-[#D9385A] hover:text-[#911832]"
          >
            {isOpen ? 'Tutup Folder' : 'Buka Folder'}
          </button>
        </div>
      </div>

      {/* Right: Active Design Goal Detail Card */}
      <div className="lg:col-span-6">
        <div className="rounded-3xl border border-[#E9ECEF] bg-white p-6 shadow-[0_14px_38px_rgba(33,37,41,0.06)] sm:p-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#F1F3F5] pb-4">
            {DESIGN_GOALS.map((goal, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={goal.num}
                  type="button"
                  onClick={() => handlePickDoc(idx)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#D9385A] text-white'
                      : 'bg-[#F8F9FA] text-[#495057] hover:bg-[#FCE8EC] hover:text-[#911832]'
                  }`}
                >
                  {goal.num} · {goal.docTitle}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGoal.num}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="pt-5"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${activeGoal.badgeClass}`}
                >
                  Fokus {activeGoal.num}
                </span>
                <span className="text-xs font-semibold text-[#6C757D]">{activeGoal.highlight}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#212529]">
                {activeGoal.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#495057] sm:text-base">
                {activeGoal.desc}
              </p>

              <div className="mt-5 flex justify-end border-t border-[#F1F3F5] pt-4">
                <button
                  type="button"
                  onClick={() => handlePickDoc((activeIndex + 1) % DESIGN_GOALS.length)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#D9385A] hover:text-[#911832]"
                >
                  Fokus berikutnya
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
