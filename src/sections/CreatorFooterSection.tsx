import { lazy, Suspense, useEffect, useState } from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { DotGridBackground } from '../components/DotGridBackground';
import { GlassIcons, type GlassIconItem } from '../components/GlassIcons';
import { TechTextWordmark } from '../components/TechTextWordmark';
import { siteConfig } from '../data/siteConfig';

const Lanyard3D = lazy(() =>
  import('../components/Lanyard3D').then((m) => ({ default: m.Lanyard3D }))
);

export function CreatorFooterSection() {
  const { creator } = siteConfig;
  const [isDesktop, setIsDesktop] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true)
  );
  const [draggingLanyard, setDraggingLanyard] = useState(false);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const socialItems: GlassIconItem[] = [
    {
      label: 'GitHub',
      href: creator.socials.github,
      icon: Github,
      plateGradient: 'linear-gradient(135deg, #6B7280 0%, #374151 100%)',
    },
    {
      label: 'LinkedIn',
      href: creator.socials.linkedin,
      icon: Linkedin,
      plateGradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    },
    {
      label: 'Instagram',
      href: creator.socials.instagram,
      icon: Instagram,
      plateGradient: 'linear-gradient(135deg, #D9385A 0%, #E64980 55%, #FD7E14 100%)',
    },
    {
      label: 'Email',
      href: creator.socials.email,
      icon: Mail,
      plateGradient: 'linear-gradient(135deg, #51CF66 0%, #2B8A3E 100%)',
    },
  ];

  return (
    <div className="relative overflow-hidden bg-[#101014] text-white">
      {/* React Bits Jelly Dot Grid spanning seamlessly across Creator Profile & Footer */}
      <DotGridBackground
        dotSize={3.2}
        gap={24}
        proximity={150}
        baseColor="#33353E"
        activeColor="#FFFFFF"
      />

      {/* Creator Profile Section — No top border gap so white lanyard strap flows straight out of white Test section above */}
      <section
        id="creator"
        className="relative z-10 overflow-hidden py-14 lg:min-h-[650px] lg:py-0"
      >
        {/* Desktop: Full-Section Free-Roam 3D Lanyard Layer (drag & throw freely anywhere inside #creator, stops above Footer!) */}
        {isDesktop && (
          <div
            className={`absolute inset-0 ${draggingLanyard ? 'z-40' : 'z-20'}`}
          >
            <Suspense fallback={null}>
              <Lanyard3D
                info={{
                  name: creator.name,
                  handle: creator.handle,
                  nim: creator.nim,
                  role: creator.role,
                  photo: creator.photo,
                }}
                anchorSide="left"
                onDraggingChange={setDraggingLanyard}
              />
            </Suspense>
          </div>
        )}

        <div className="pointer-events-none relative z-30 mx-auto max-w-6xl px-5 sm:px-8 lg:flex lg:min-h-[650px] lg:items-center">
          <div className="grid w-full items-center gap-8 lg:grid-cols-12">
            {/* Mobile: Centered Lanyard Stage stacked cleanly above bio */}
            {!isDesktop ? (
              <div className="pointer-events-auto h-[540px] w-full">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-xs text-white/50">
                      Memuat kartu ID 3D...
                    </div>
                  }
                >
                  <Lanyard3D
                    info={{
                      name: creator.name,
                      handle: creator.handle,
                      nim: creator.nim,
                      role: creator.role,
                      photo: creator.photo,
                    }}
                    anchorSide="center"
                  />
                </Suspense>
              </div>
            ) : (
              /* Desktop spacer column — actual Lanyard roams freely across entire section above */
              <div className="hidden lg:col-span-6 lg:block" />
            )}

            {/* Right: Creator Story & Interactive React Bits Glass Icons */}
            <div className="lg:col-span-6 lg:pl-4">
              <p className="font-display text-lg font-extrabold tracking-tight text-[#FF6B8A] sm:text-xl">
                Tentang Kreator
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {creator.name}
              </h2>

              {/* Glassmorphism NIM & Role pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                <span className="rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md tabular-nums">
                  NIM · {creator.nim}
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
                  {creator.role}
                </span>
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">{creator.bio}</p>

              <p className="mt-3 text-sm text-white/50">{creator.institution}</p>

              {/* React Bits Glass Icons — pointer-events-auto so social links stay 100% clickable */}
              <div className="pointer-events-auto mt-8 inline-block">
                <GlassIcons items={socialItems} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer + Interactive React Bits Tech Text Display Wordmark */}
      <footer className="relative z-10 overflow-hidden border-t border-white/10 pt-14 pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 text-sm text-white/60 sm:flex-row sm:items-center">
            <p>
              Dirancang oleh <strong className="text-white">{creator.name}</strong> ({creator.nim})
              — Studi Kasus UI/UX Masak&apos;O.
            </p>
            <a
              href="#hero"
              className="text-xs font-semibold text-white/70 transition-colors hover:text-[#F7C5D0]"
            >
              Kembali ke atas ↑
            </a>
          </div>

          {/* Interactive React Bits Tech Text Display Wordmark */}
          <div className="mt-10">
            <TechTextWordmark text="Masak'O" />
          </div>
        </div>
      </footer>
    </div>
  );
}
