import { DesignGoalsFolder } from '../components/DesignGoalsFolder';

export function OverviewSection() {
  return (
    <section id="overview" className="bg-white bg-grid-light py-24 text-[#212529] sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered punchy headline */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xl font-extrabold tracking-tight text-[#D9385A] sm:text-2xl">
            Design Goals &amp; Fokus Utama
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#212529] sm:text-5xl">
            Hemat, Praktis, <span className="text-[#D9385A]">Terpandu.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#495057] sm:text-lg">
            Masak&apos;O menjawab kendala dapur harian lewat{' '}
            <strong className="font-semibold text-[#212529]">3 fokus utama perancangan</strong>—pilih
            tiap lembar di dalam folder untuk melihat detailnya.
          </p>
        </div>

        {/* Interactive React Bits Folder for 3 Design Goals */}
        <DesignGoalsFolder />
      </div>
    </section>
  );
}
