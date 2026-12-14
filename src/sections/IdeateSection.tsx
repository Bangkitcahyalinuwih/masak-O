import { useState } from 'react';
import { FigCraftCanvasViewer, FigmaBoardEmbed } from '../components/BoardShowcase';
import { GalaxyBackground } from '../components/GalaxyBackground';
import { siteConfig } from '../data/siteConfig';

const PALETTE_SWATCHES = [
  { name: 'Merah Berry', hex: '#D9385A', role: 'Primary CTA & Aksen Aktif', lightText: true },
  { name: 'Berry Soft', hex: '#FCE8EC', role: 'Surface Pill & Highlight', lightText: false },
  { name: 'Hijau Herbal', hex: '#37B24D', role: 'Status Hemat & Sukses', lightText: true },
  { name: 'Oranye Hangat', hex: '#FD7E14', role: 'Rating & Waktu Masak', lightText: true },
  { name: 'Charcoal', hex: '#212529', role: 'Teks Utama & Dark Canvas', lightText: true },
];

export function IdeateSection() {
  const [flowView, setFlowView] = useState<'userflow' | 'hifi'>('userflow');

  return (
    <section
      id="ideate"
      className="relative overflow-hidden border-t border-white/10 bg-[#15151B] py-24 text-white sm:py-32"
    >
      {/* Matching React Bits Galaxy Starfield Background (same as 01 Empathize) */}
      <GalaxyBackground density={1.3} speed={14} glowIntensity={0.54} twinkleIntensity={0.34} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header — matched to 01 Empathize & 02 Define scale */}
        <div className="max-w-2xl">
          <p className="font-display text-xl font-extrabold tracking-tight text-[#FF6B8A] sm:text-2xl">
            03 — Ideate
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Dari Eksplorasi Ide Hingga Design System Utuh
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Proses perancangan disusun berurutan dari sketsa cepat <em>Crazy 8&apos;s</em>,
            eksplorasi <em>Low-Fidelity</em>, pemetaan <em>User Flow &amp; High-Fidelity Flow</em>,
            <em> Information Architecture</em>, hingga komponen <em>UI Kit</em> resmi Masak&apos;O.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {/* 3.1 Crazy 8's & Brainstorming */}
          <div>
            <div className="mb-4 max-w-2xl">
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                3.1 Crazy 8&apos;s &amp; Brainstorming
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                Eksplorasi cepat berbagai alternatif tata letak Beranda hemat, filter alat kos,
                kalkulator porsi dinamis, dan kontrol Mode Memasak sebelum dikerucutkan ke struktur
                paling ringkas.
              </p>
            </div>
            <FigmaBoardEmbed
              title={siteConfig.figmaEmbeds.crazy8.title}
              subtitle="Papan ideasi cepat & pengelompokan gagasan fitur inti di FigJam."
              url={siteConfig.figmaEmbeds.crazy8.url}
              darkChrome
            />
          </div>

          {/* 3.2 Low-Fidelity Sketches */}
          <div>
            <div className="mb-4 max-w-2xl">
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                3.2 Low-Fidelity Sketches
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                Kerangka kasar seluruh alur utama untuk memvalidasi hierarki informasi—memastikan
                estimasi biaya per porsi, alat masak, dan CTA utama langsung terbaca sebelum masuk
                tahap visual.
              </p>
            </div>
            <FigmaBoardEmbed
              title={siteConfig.figmaEmbeds.lowFidelity.title}
              subtitle="Rangkaian sketsa wireframe & alur layar awal di FigJam."
              url={siteConfig.figmaEmbeds.lowFidelity.url}
              darkChrome
            />
          </div>

          {/* 3.3 User Flow & High-Fidelity Flow (FigCraft Dark Boards) */}
          <div>
            <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                  3.3 User Flow &amp; High-Fidelity Flow
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  Pemetaan 3 alur logika utama (Autentikasi, Cari &amp; Memasak Terpandu, serta
                  Tulis &amp; Publikasi Resep) beserta peta koneksi menyeluruh 24 layar High-Fidelity
                  Masak&apos;O.
                </p>
              </div>

              {/* Board Switcher */}
              <div
                role="tablist"
                aria-label="Pilih papan User Flow atau High-Fidelity Flow"
                className="inline-flex shrink-0 rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={flowView === 'userflow'}
                  onClick={() => setFlowView('userflow')}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    flowView === 'userflow'
                      ? 'bg-[#D9385A] text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  (Main) User Flow
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={flowView === 'hifi'}
                  onClick={() => setFlowView('hifi')}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    flowView === 'hifi'
                      ? 'bg-[#D9385A] text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  High-Fidelity Flow (24 Layar)
                </button>
              </div>
            </div>

            {flowView === 'userflow' ? (
              <FigCraftCanvasViewer
                key="userflow"
                title={siteConfig.figcraftBoards.userFlow.title}
                subtitle={siteConfig.figcraftBoards.userFlow.subtitle}
                src={siteConfig.figcraftBoards.userFlow.src}
                darkCanvas
                darkChrome
              />
            ) : (
              <FigCraftCanvasViewer
                key="hifi"
                title={siteConfig.figcraftBoards.hifiFlow.title}
                subtitle={siteConfig.figcraftBoards.hifiFlow.subtitle}
                src={siteConfig.figcraftBoards.hifiFlow.src}
                darkCanvas
                darkChrome
              />
            )}
          </div>

          {/* 3.4 Information Architecture */}
          <div>
            <div className="mb-4 max-w-2xl">
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                3.4 Information Architecture
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                Struktur hierarki 5 tab navigasi utama (<em>Beranda, Tulis, Statistik, Koleksi,
                Profil</em>) yang memisahkan alur konsumsi resep, produksi resep, dan manajemen akun
                tanpa tumpang tindih.
              </p>
            </div>
            <FigmaBoardEmbed
              title={siteConfig.figmaEmbeds.informationArchitecture.title}
              subtitle="Peta struktur menu, sub-layar, dan relasi antar fitur Masak'O di FigJam."
              url={siteConfig.figmaEmbeds.informationArchitecture.url}
              darkChrome
            />
          </div>

          {/* 3.5 UI Kit & Design System */}
          <div>
            <div className="mb-5 max-w-2xl">
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                3.5 UI Kit &amp; Design System
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                Mengusung gaya editorial kuliner dengan fotografi <em>full-bleed</em>, permukaan{' '}
                <em>frosted glass</em> asli, tipografi <strong className="text-white">Roboto Slab</strong>{' '}
                + <strong className="text-white">Plus Jakarta Sans</strong>, dan palet Merah Berry +
                Hijau Herbal yang kontras tinggi.
              </p>
            </div>

            {/* Crisp White-Framed Palette Swatches */}
            <div className="mb-6 grid grid-cols-2 gap-3.5 sm:grid-cols-5">
              {PALETTE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="overflow-hidden rounded-2xl border-[3px] border-white bg-white text-[#212529] shadow-[0_14px_32px_rgba(0,0,0,0.42)]"
                >
                  <div
                    className="flex h-14 items-end justify-between rounded-t-xl px-3 py-2"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        swatch.lightText ? 'text-white' : 'text-[#911832]'
                      }`}
                    >
                      {swatch.hex}
                    </span>
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="text-xs font-bold text-[#212529]">{swatch.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#6C757D]">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <FigCraftCanvasViewer
              title={siteConfig.figcraftBoards.uiKit.title}
              subtitle={siteConfig.figcraftBoards.uiKit.subtitle}
              src={siteConfig.figcraftBoards.uiKit.src}
              darkChrome
            />
          </div>
        </div>
      </div>
    </section>
  );
}
