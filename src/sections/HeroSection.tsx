import { useRef } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { SideRays } from '../components/SideRays';
import { SplashCursor } from '../components/SplashCursor';

const SHOWCASE_PHONES = [
  {
    src: '/images/emulator/s01-splash.png',
    alt: "Layar Splash Masak'O",
    label: 'Splash',
    offset: 'lg:translate-y-8',
  },
  {
    src: '/images/emulator/s06-beranda.png',
    alt: "Layar Beranda Masak'O",
    label: 'Beranda',
    offset: 'lg:-translate-y-4',
  },
  {
    src: '/images/emulator/s11-detail.png',
    alt: 'Layar Detail Resep & Kalkulator Porsi',
    label: 'Kalkulator Porsi',
    offset: 'lg:translate-y-3',
  },
  {
    src: '/images/emulator/s12b-masak-besar.png',
    alt: 'Layar Mode Memasak Teks Besar',
    label: 'Mode Memasak',
    offset: 'lg:translate-y-10',
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-[#121215] pt-28 pb-20 text-white sm:pt-36 sm:pb-28"
    >
      {/* Warm Culinary Side Rays (toned gently so fluid Splash Cursor shines cleanly) */}
      <SideRays intensity={0.65} />

      {/* React Bits WebGL Fluid Splash Cursor — scoped EXCLUSIVELY to Hero */}
      <SplashCursor containerRef={heroRef} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean, minimal Hero copy modeled on Gonceng */}
        <div className="mx-auto max-w-3xl text-center">
          {/* <p className="text-xs font-semibold text-white/60 sm:text-sm">
            UI/UX Case Study · Mobile App
          </p> */}

          <div className="mt-4 flex items-center justify-center gap-1.5">
            <h1 className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
              Masak
            </h1>
            <img
              src="/images/logo/logo-o-berry.png"
              alt="O"
              width={64}
              height={64}
              className="-mt-1 h-11 w-11 object-contain sm:h-16 sm:w-16"
            />
          </div>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Resep rumahan hemat dengan{' '}
            <strong className="font-semibold text-white">estimasi biaya per porsi</strong>, filter
            alat kos, &amp; panduan memasak bersuara.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#prototype"
              className="inline-flex items-center gap-2 rounded-full bg-[#D9385A] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_rgba(0,0,0,0.38)] transition-colors hover:bg-[#B82545]"
            >
              <Play className="h-4 w-4 fill-current" />
              Coba Prototype
            </a>
            <a
              href="#overview"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/12"
            >
              Lihat Studi Kasus
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* 4-Screen Mobile Showcase */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-20 lg:grid-cols-4">
          {SHOWCASE_PHONES.map((phone) => (
            <a
              key={phone.label}
              href="#prototype"
              className={`group flex flex-col items-center ${phone.offset}`}
            >
              <div className="w-full max-w-[235px] overflow-hidden rounded-[30px] border-[5px] border-[#2C2C33] bg-[#0B0B0D] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 transition-colors group-hover:border-[#D9385A]/70">
                <img
                  src={phone.src}
                  alt={phone.alt}
                  width={390}
                  height={844}
                  className="block aspect-[390/844] w-full object-cover"
                />
              </div>
              <span className="mt-3 text-xs font-medium text-white/55 transition-colors group-hover:text-[#F7C5D0]">
                {phone.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
