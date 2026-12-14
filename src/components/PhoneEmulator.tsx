import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BarChart3,
  Bookmark,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Home,
  PenSquare,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  QUICK_JUMP_FLOWS,
  SCREENS,
  type OverlayId,
  type ScreenId,
  type TransitionKind,
} from '../data/emulatorData';

const NATIVE_W = 390;
const NATIVE_H = 844;

const POPULER_CARDS = [
  { id: 'nasgor', src: '/images/emulator/pop-1-nasgor.png', title: 'Nasi Goreng Telur' },
  { id: 'ayam', src: '/images/emulator/pop-2-ayam.png', title: 'Ayam Kecap Rumahan' },
  { id: 'soto', src: '/images/emulator/pop-3-soto.png', title: 'Soto Ayam Kuah Bening' },
];

const NAV_TABS: {
  key: 'beranda' | 'tulis' | 'statistik' | 'koleksi' | 'profil';
  label: string;
  target: ScreenId;
  icon: typeof Home;
}[] = [
  { key: 'beranda', label: 'Beranda', target: 's06', icon: Home },
  { key: 'tulis', label: 'Tulis', target: 's16', icon: PenSquare },
  { key: 'statistik', label: 'Statistik', target: 's19', icon: BarChart3 },
  { key: 'koleksi', label: 'Koleksi', target: 's20', icon: Bookmark },
  { key: 'profil', label: 'Profil', target: 's21', icon: User },
];

function getVariants(kind: TransitionKind) {
  switch (kind) {
    case 'push-left':
      return {
        initial: { x: 64, opacity: 0.35 },
        animate: { x: 0, opacity: 1 },
        exit: { x: -40, opacity: 0.2 },
      };
    case 'push-right':
      return {
        initial: { x: -64, opacity: 0.35 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 40, opacity: 0.2 },
      };
    case 'slide-up':
      return {
        initial: { y: 48, opacity: 0.2 },
        animate: { y: 0, opacity: 1 },
        exit: { y: 24, opacity: 0 },
      };
    case 'dissolve':
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };
  }
}

export function PhoneEmulator() {
  const [currentId, setCurrentId] = useState<ScreenId>('s01');
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [transition, setTransition] = useState<TransitionKind>('dissolve');
  const [activeOverlay, setActiveOverlay] = useState<OverlayId | null>(null);
  const [showHotspots, setShowHotspots] = useState(false);
  const [flashHints, setFlashHints] = useState(false);
  const [savedCards, setSavedCards] = useState<Record<string, boolean>>({});
  const [toastRecipeTitle, setToastRecipeTitle] = useState('Ayam Kecap Rumahan');
  const [scale, setScale] = useState(0.86);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const flashTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const screen = SCREENS[currentId];

  // Responsive scale so iPhone bezel fits smoothly on small mobile screens
  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      if (w < 380) setScale(0.74);
      else if (w < 460) setScale(0.8);
      else setScale(0.87);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // Auto-dismiss Toast O-02 after 4.2s
  useEffect(() => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    if (activeOverlay === 'o02') {
      toastTimerRef.current = window.setTimeout(() => {
        setActiveOverlay((prev) => (prev === 'o02' ? null : prev));
      }, 4200);
    }
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [activeOverlay]);

  // Reset vertical scroll position on screen change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [currentId]);

  const navigateTo = (target: ScreenId, kind: TransitionKind = 'push-left', pushHistory = true) => {
    if (target === currentId) {
      setActiveOverlay(null);
      return;
    }
    setActiveOverlay(null);
    setTransition(kind);
    if (pushHistory) {
      setHistory((prev) => [...prev.slice(-19), currentId]);
    }
    setCurrentId(target);
  };

  const goBack = () => {
    if (activeOverlay) {
      setActiveOverlay(null);
      return;
    }
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setTransition('push-right');
    setCurrentId(prev);
  };

  const resetToSplash = () => {
    setActiveOverlay(null);
    setHistory([]);
    setTransition('dissolve');
    setCurrentId('s01');
  };

  const triggerHintFlash = () => {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    setFlashHints(true);
    flashTimerRef.current = window.setTimeout(() => setFlashHints(false), 950);
  };

  const toggleSavePopuler = (cardId: string, cardTitle: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedCards((prev) => {
      const nextSaved = !prev[cardId];
      if (nextSaved) {
        setToastRecipeTitle(cardTitle);
        setActiveOverlay('o02');
      }
      return { ...prev, [cardId]: nextSaved };
    });
  };

  const viewportW = Math.round(NATIVE_W * scale);
  const viewportH = Math.round(NATIVE_H * scale);
  const variants = getVariants(transition);
  const hintsVisible = showHotspots || flashHints;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
      {/* Left Panel: Live Screen Status + Controls */}
      <div className="order-2 flex flex-col gap-5 lg:order-1">
        <div className="rounded-2xl border border-white/10 bg-[#1B1B20] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#D9385A]/40 bg-[#D9385A]/15 px-3 py-1 text-xs font-bold text-[#F7C5D0] tabular-nums">
              {screen.code} · {screen.flowGroup}
            </span>
            <span className="text-xs text-white/50 tabular-nums">24 Layar Aktif</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-white">{screen.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/65">
            Klik langsung elemen di layar iPhone untuk menelusuri alur nyata. Klik area kosong untuk
            melihat kilatan area yang dapat ditekan.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={goBack}
              disabled={history.length === 0 && !activeOverlay}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali
            </button>
            <button
              type="button"
              onClick={resetToSplash}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#D9385A] hover:bg-[#D9385A]/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset ke S-01
            </button>
            <button
              type="button"
              onClick={() => setShowHotspots((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                showHotspots
                  ? 'border-[#D9385A] bg-[#D9385A] text-white'
                  : 'border-white/15 bg-white/8 text-white/85 hover:bg-white/15'
              }`}
            >
              {showHotspots ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showHotspots ? 'Sembunyikan Hotspot' : 'Sorot Area Klik'}
            </button>
          </div>
        </div>

        {/* Interactive Tips */}
        <div className="rounded-2xl border border-white/10 bg-[#18181D] p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFA94D]">
            <Compass className="h-4 w-4" />
            Coba Interaksi Unggulan
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/70">
            <li>
              1. Di <strong className="text-white">Beranda (S-06)</strong>, geser kartu{' '}
              <em>Resep Populer</em> ke kiri, gulir ke bawah, atau klik ikon Bookmark.
            </li>
            <li>
              2. Di <strong className="text-white">Mode Memasak</strong>, klik pill{' '}
              <em>Normal / Besar</em> di kanan atas untuk mengganti skala teks dapur.
            </li>
            <li>
              3. Di <strong className="text-white">Tulis Resep</strong>, tekan{' '}
              <em>Terbitkan Resep</em> untuk melihat modal frosted glass{' '}
              <em>&ldquo;Resep Berhasil Diunggah!&rdquo;</em>.
            </li>
          </ul>
        </div>
      </div>

      {/* Center: Ultra-Real iPhone 15 Pro Titanium Bezel */}
      <div className="order-1 mx-auto flex flex-col items-center lg:order-2">
        <div
          className="relative rounded-[56px] border-[3px] border-[#3E3E46] bg-[#16161A] p-[11px] shadow-[0_32px_90px_rgba(0,0,0,0.68),inset_0_0_0_2px_rgba(255,255,255,0.08)]"
          style={{ width: viewportW + 28, height: viewportH + 28 }}
        >
          {/* Titanium Hardware Side Buttons */}
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[110px] h-[28px] w-[3px] rounded-l-sm bg-[#4A4A54]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[156px] h-[54px] w-[3px] rounded-l-sm bg-[#4A4A54]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[222px] h-[54px] w-[3px] rounded-l-sm bg-[#4A4A54]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[5px] top-[178px] h-[78px] w-[3px] rounded-r-sm bg-[#4A4A54]"
          />

          {/* Inner Screen Cutout */}
          <div
            ref={stageWrapRef}
            className="relative overflow-hidden rounded-[44px] bg-[#121215]"
            style={{ width: viewportW, height: viewportH }}
          >
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[10px] left-1/2 z-40 flex h-[28px] w-[108px] -translate-x-1/2 items-center justify-end rounded-full bg-[#09090B] px-3 shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
            />

            {/* Scaled 390x844 Native Screen Stage */}
            <div
              className="origin-top-left"
              style={{
                width: NATIVE_W,
                height: NATIVE_H,
                transform: `scale(${scale})`,
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={screen.id}
                  initial={variants.initial}
                  animate={variants.animate}
                  exit={variants.exit}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={triggerHintFlash}
                  className="relative h-[844px] w-[390px] overflow-hidden bg-white select-none"
                >
                  {/* Scrollable Content Viewport */}
                  <div
                    ref={scrollRef}
                    className={`emulator-scroll relative h-[844px] w-[390px] ${
                      screen.extraScrollCards ? 'overflow-y-auto' : 'overflow-hidden'
                    }`}
                  >
                    <div
                      className="relative w-[390px]"
                      style={{
                        minHeight: screen.extraScrollCards ? 1090 : NATIVE_H,
                      }}
                    >
                      {/* Base Screen Screenshot */}
                      {screen.extraScrollCards ? (
                        <div className="h-[770px] w-[390px] overflow-hidden">
                          <img
                            src={screen.image}
                            alt={`${screen.code} ${screen.title}`}
                            width={390}
                            height={844}
                            draggable={false}
                            className="block w-[390px] max-w-none"
                          />
                        </div>
                      ) : (
                        <img
                          src={screen.image}
                          alt={`${screen.code} ${screen.title}`}
                          width={390}
                          height={844}
                          draggable={false}
                          className="block h-[844px] w-[390px] max-w-none"
                        />
                      )}

                      {/* Live Horizontal Scrollable Carousel on Beranda S-06 */}
                      {screen.hasLivePopulerCarousel && (
                        <div className="absolute left-0 top-[262px] z-10 h-[230px] w-[390px] bg-white">
                          <div className="emulator-scroll flex h-full w-full snap-x snap-mandatory gap-[14px] overflow-x-auto px-[20px] py-[4px]">
                            {POPULER_CARDS.map((card) => {
                              const isSaved = Boolean(savedCards[card.id]);
                              return (
                                <div
                                  key={card.id}
                                  className="relative h-[218px] w-[290px] shrink-0 snap-start overflow-hidden rounded-[22px] shadow-[0_8px_22px_rgba(33,37,41,0.12)]"
                                >
                                  <button
                                    type="button"
                                    aria-label={`Buka detail resep ${card.title}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigateTo('s11', 'push-left');
                                    }}
                                    className="block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A]"
                                  >
                                    <img
                                      src={card.src}
                                      alt={card.title}
                                      draggable={false}
                                      className="h-full w-full object-cover"
                                    />
                                  </button>

                                  {/* Interactive Bookmark Toggle Button */}
                                  <button
                                    type="button"
                                    aria-label={
                                      isSaved ? `Hapus ${card.title} dari koleksi` : `Simpan ${card.title}`
                                    }
                                    onClick={(e) => toggleSavePopuler(card.id, card.title, e)}
                                    className={`absolute top-[12px] right-[12px] flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition active:scale-90 ${
                                      isSaved
                                        ? 'border-[#D9385A] bg-[#D9385A] text-white'
                                        : 'border-white/35 bg-[#212529]/50 text-white hover:bg-[#D9385A]/85'
                                    }`}
                                  >
                                    <Bookmark
                                      className="h-[17px] w-[17px]"
                                      fill={isSaved ? 'currentColor' : 'none'}
                                      strokeWidth={1.8}
                                    />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Extra Below-the-Fold Cards for Real Vertical Scroll on S-06 */}
                      {screen.extraScrollCards && (
                        <div className="space-y-[12px] bg-white px-[20px] pt-[12px] pb-[118px]">
                          {screen.extraScrollCards.map((card) => (
                            <button
                              key={card.label}
                              type="button"
                              aria-label={`Buka detail resep ${card.label}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                navigateTo(card.target, 'push-left');
                              }}
                              className="block w-full cursor-pointer overflow-hidden rounded-[20px] transition active:scale-[0.98]"
                            >
                              <img
                                src={card.src}
                                alt={card.label}
                                draggable={false}
                                className="block w-full"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Interactive Hotspots (Exact 390x844 coordinates) */}
                      {screen.hotspots.map((hs) => (
                        <button
                          key={hs.id}
                          type="button"
                          aria-label={hs.label}
                          title={hs.label}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (hs.overlay) {
                              if (hs.overlay === 'o02') setToastRecipeTitle('Ayam Kecap Rumahan');
                              setActiveOverlay(hs.overlay);
                            } else if (hs.target) {
                              navigateTo(hs.target, hs.transition ?? 'push-left');
                            }
                          }}
                          style={{
                            left: hs.x,
                            top: hs.y,
                            width: hs.w,
                            height: hs.h,
                            borderRadius: hs.rounded ? 999 : 16,
                          }}
                          className={`absolute z-20 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A] ${
                            hintsVisible
                              ? 'border-2 border-[#D9385A] bg-[#D9385A]/22 animate-hotspot-pulse motion-reduce:animate-none'
                              : 'border border-transparent bg-transparent hover:bg-[#D9385A]/8'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Real Fixed CSS Frosted-Glass Floating Bottom Navigation Bar */}
                  {screen.bottomNavTab && (
                    <nav
                      aria-label="Navigasi Bawah Aplikasi Masak'O"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-[16px] bottom-[16px] left-[16px] z-30 flex h-[66px] items-center justify-around rounded-[33px] border border-white/70 bg-white/80 px-[8px] shadow-[0_12px_30px_rgba(33,37,41,0.14)]"
                      style={{ backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)' }}
                    >
                      {NAV_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const active = screen.bottomNavTab === tab.key;
                        return (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => navigateTo(tab.target, 'dissolve')}
                            className={`flex h-[50px] min-w-[62px] cursor-pointer flex-col items-center justify-center gap-[3px] rounded-full px-[6px] transition ${
                              active
                                ? 'bg-[#FCE8EC] text-[#D9385A]'
                                : 'text-[#6C757D] hover:text-[#212529]'
                            }`}
                          >
                            <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.1 : 1.65} />
                            <span className="text-[10px] font-semibold leading-none">{tab.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  )}

                  {/* Overlay O-01: Frosted Glass Publish Success Modal */}
                  <AnimatePresence>
                    {activeOverlay === 'o01' && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveOverlay(null);
                        }}
                        className="absolute inset-0 z-40 flex items-center justify-center bg-[#212529]/55 px-[28px]"
                        style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
                      >
                        <motion.div
                          initial={{ scale: 0.92, y: 12, opacity: 0 }}
                          animate={{ scale: 1, y: 0, opacity: 1 }}
                          exit={{ scale: 0.94, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          onClick={(e) => e.stopPropagation()}
                          className="relative w-[334px] overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
                        >
                          <img
                            src="/images/emulator/o01-modal.png"
                            alt="Resep Berhasil Diunggah"
                            draggable={false}
                            className="block w-full"
                          />
                          {/* Hotspot: Lihat Resep Saya → */}
                          <button
                            type="button"
                            aria-label="Lihat Resep Saya"
                            onClick={() => navigateTo('s20b', 'dissolve')}
                            className={`absolute right-[24px] bottom-[70px] left-[24px] h-[52px] cursor-pointer rounded-full ${
                              hintsVisible ? 'border-2 border-[#D9385A] bg-[#D9385A]/20' : ''
                            }`}
                          />
                          {/* Hotspot: Kembali ke Beranda */}
                          <button
                            type="button"
                            aria-label="Kembali ke Beranda"
                            onClick={() => navigateTo('s06', 'dissolve')}
                            className={`absolute right-[40px] bottom-[16px] left-[40px] h-[44px] cursor-pointer rounded-full ${
                              hintsVisible ? 'border-2 border-[#D9385A] bg-[#D9385A]/20' : ''
                            }`}
                          />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Overlay O-02: Saved to Collection Toast (Dynamic title, safely above CTA & Navbar) */}
                  <AnimatePresence>
                    {activeOverlay === 'o02' && (
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 12, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                        className="absolute right-[20px] bottom-[98px] left-[20px] z-40 flex items-center justify-between gap-[12px] rounded-[20px] border border-white/15 bg-[#212529]/92 px-[16px] py-[13px] text-white shadow-[0_14px_34px_rgba(0,0,0,0.35)]"
                        style={{ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}
                      >
                        <div className="flex min-w-0 items-center gap-[11px]">
                          <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#37B24D]/22 text-[#69DB7C]">
                            <Bookmark className="h-[16px] w-[16px]" fill="currentColor" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-bold leading-tight text-white">
                              Disimpan ke Koleksi Saya!
                            </p>
                            <p className="mt-[2px] truncate text-[11px] text-white/70">
                              {toastRecipeTitle} tersimpan
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateTo('s20', 'dissolve')}
                          className="shrink-0 cursor-pointer rounded-full bg-[#D9385A] px-[12px] py-[6px] text-[11px] font-bold text-white transition-colors hover:bg-[#B82545]"
                        >
                          Lihat →
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Quick Jump 6 Flows */}
      <div className="order-3 flex flex-col gap-3">
        <p className="text-xs font-semibold text-white/60">Lompat cepat ke alur</p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {QUICK_JUMP_FLOWS.map((flow) => {
            const isCurrentGroup =
              currentId === flow.screen ||
              (flow.screen === 's01' && ['s01', 's02', 's03', 's04'].includes(currentId)) ||
              (flow.screen === 's06' && ['s06', 's07', 's09', 's10'].includes(currentId)) ||
              (flow.screen === 's11' && ['s11', 's12a', 's12b', 's14', 's15', 's14b'].includes(currentId)) ||
              (flow.screen === 's16' && ['s16', 's18'].includes(currentId)) ||
              (flow.screen === 's20' && ['s19', 's20', 's20b'].includes(currentId)) ||
              (flow.screen === 's21' && ['s21', 's22', 's23', 's24', 's25'].includes(currentId));

            return (
              <button
                key={flow.screen}
                type="button"
                onClick={() => navigateTo(flow.screen, 'dissolve')}
                className={`group flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                  isCurrentGroup
                    ? 'border-[#D9385A] bg-[#D9385A]/15 text-white'
                    : 'border-white/10 bg-[#18181D] text-white/80 hover:border-white/25 hover:bg-[#222228]'
                }`}
              >
                <div>
                  <div className="text-sm font-bold">{flow.label}</div>
                  <div className="mt-0.5 text-xs text-white/55">{flow.desc}</div>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                    isCurrentGroup ? 'text-[#F7C5D0]' : 'text-white/40'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
