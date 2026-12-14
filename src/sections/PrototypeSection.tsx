import { PhoneEmulator } from '../components/PhoneEmulator';
import { SideRays } from '../components/SideRays';

export function PrototypeSection() {
  return (
    <section
      id="prototype"
      className="relative overflow-hidden bg-[#0D0D10] pt-16 pb-24 text-white sm:pt-24 sm:pb-32"
    >
      {/* Matching Warm Side Rays */}
      <SideRays intensity={0.62} className="-scale-x-100" />

      {/* Smooth top gradient blend so Side Rays fade in gently below the Text Loop Ribbon with ZERO hard cut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 z-[5] h-44 bg-gradient-to-b from-[#0D0D10] via-[#0D0D10]/75 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-display text-xl font-extrabold tracking-tight text-[#FF6B8A] sm:text-2xl">
            04 — Prototype
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Coba Langsung Prototype Masak&apos;O
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Seluruh 24 layar final dan 2 overlay frosted glass dapat dijelajahi langsung di dalam
            emulator iPhone 15 Pro di bawah ini—lengkap dengan geser horizontal carousel, gulir
            vertikal Beranda, dan Floating Bottom Navigation Bar.
          </p>
        </div>

        <PhoneEmulator />
      </div>
    </section>
  );
}
