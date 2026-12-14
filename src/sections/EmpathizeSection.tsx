import { FigmaBoardEmbed } from '../components/BoardShowcase';
import { GalaxyBackground } from '../components/GalaxyBackground';
import { PersonaBounceCards } from '../components/PersonaBounceCards';
import { siteConfig } from '../data/siteConfig';

const SURVEY_TOTAL = 42;

const INSIGHTS = [
  {
    count: 34,
    total: SURVEY_TOTAL,
    text: 'Responden membatalkan niat memasak setelah melihat bahan yang tidak tersedia dan tidak tahu penggantinya.',
  },
  {
    count: 32,
    total: SURVEY_TOTAL,
    text: 'Pengguna ingin melihat perkiraan biaya per porsi sejak daftar resep di beranda sebelum membuka detail.',
  },
  {
    count: 30,
    total: SURVEY_TOTAL,
    text: 'Merasa terbantu jika instruksi memasak memiliki mode teks besar dan bisa dibacakan lewat audio.',
  },
  {
    count: 27,
    total: SURVEY_TOTAL,
    text: 'Anak kos membutuhkan filter alat dapur agar tidak membuang waktu membuka resep yang butuh oven/mixer.',
  },
  {
    count: 6,
    total: 9,
    text: 'Partisipan wawancara berhenti di tengah jalan saat mengetik form resep panjang; menginginkan dikte suara.',
  },
];

export function EmpathizeSection() {
  return (
    <section
      id="empathize"
      className="relative overflow-hidden border-t border-white/10 bg-[#15151B] py-24 text-white sm:py-32"
    >
      {/* React Bits Galaxy Starfield Background (Preset: Classic · Saturation: 0) */}
      <GalaxyBackground density={1.3} speed={14} glowIntensity={0.54} twinkleIntensity={0.34} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Section Header (No counter column, larger bold 01 — Empathize label) */}
        <div className="max-w-2xl">
          <p className="font-display text-xl font-extrabold tracking-tight text-[#FF6B8A] sm:text-2xl">
            01 — Empathize
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Memahami Kebiasaan &amp; Kendala Dapur Harian
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Riset dilakukan melalui survei, wawancara mendalam, serta analisis kompetitor untuk
            menemukan hambatan paling nyata saat memasak sehari-hari.
          </p>
        </div>

        {/* Live FigJam Empathize Embed (Dark Smoked Glass Chrome) */}
        <div className="mt-12">
          <FigmaBoardEmbed
            title={siteConfig.figmaEmbeds.empathize.title}
            subtitle="Dokumentasi riset pengguna, peta empati, dan sintesis temuan wawancara di FigJam."
            url={siteConfig.figmaEmbeds.empathize.url}
            darkChrome
          />
        </div>

        {/* User Personas — React Bits Bounce Cards */}
        <div className="mt-20">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              User Personas
            </h3>
            <p className="hidden text-xs font-medium text-white/50 md:block">
              Arahkan kursor ke salah satu kartu untuk memfokuskan persona
            </p>
          </div>
          <PersonaBounceCards />
        </div>

        {/* Key Interview Insights — Crisp White Cards matching User Personas */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-extrabold text-white">
            Temuan Kunci Wawancara &amp; Survei
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INSIGHTS.map((item) => {
              const pct = Math.round((item.count / item.total) * 100);
              return (
                <div
                  key={item.text}
                  className="rounded-[22px] border-[4px] border-white bg-white p-5 text-[#212529] shadow-[0_18px_42px_rgba(0,0,0,0.42)] ring-1 ring-[#E9ECEF] transition-colors hover:ring-[#D9385A]/50"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-3xl font-extrabold text-[#D9385A] tabular-nums">
                      {pct}%
                    </p>
                    <span className="text-[11px] font-semibold text-[#6C757D] tabular-nums">
                      {item.count}/{item.total}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#212529]">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
