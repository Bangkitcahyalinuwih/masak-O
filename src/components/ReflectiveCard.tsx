import { useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

interface ReflectiveCardProps {
  name: string;
  segment: string;
  participantId: string;
  status: string;
  susScore: string;
  photo: string;
  sessionPhoto?: string;
}

/**
 * React Bits-inspired Reflective Card (Full-Bleed Documentary Metallic Sheen Edition):
 * 3D perspective tilt + dynamic chrome specular reflection over real UT documentation photos.
 */
export function ReflectiveCard({
  name,
  segment,
  participantId,
  status,
  susScore,
  photo,
  sessionPhoto,
}: ReflectiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, hovering: false });
  const [activePhoto, setActivePhoto] = useState<'portrait' | 'session'>('portrait');

  const currentSrc = activePhoto === 'session' && sessionPhoto ? sessionPhoto : photo;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 30, hovering: false });
  };

  return (
    <div className="mx-auto w-full max-w-[340px] lg:mx-0">
      <div className="perspective-[1000px] w-full">
        <div
          ref={cardRef}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            transition: tilt.hovering
              ? 'transform 80ms linear'
              : 'transform 420ms cubic-bezier(0.22,1,0.36,1)',
          }}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] border border-white/25 bg-[#18191D] text-white shadow-[0_24px_60px_rgba(18,18,21,0.32)] select-none will-change-transform"
        >
          {/* Full-bleed real UT documentation photo */}
          <img
            src={currentSrc}
            alt={
              activePhoto === 'session'
                ? `Dokumentasi sesi usability testing ${name}`
                : `Responden usability testing ${name} bersama prototype Masak'O`
            }
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Editorial dark gradient scrim for sharp legibility top & bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/88"
          />

          {/* Subtle brushed metal micro-texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                'repeating-linear-gradient(125deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 4px)',
            }}
          />

          {/* Dynamic metallic specular sheen following cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 230px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.34) 0%, rgba(255,169,77,0.14) 38%, rgba(217,56,90,0.10) 60%, transparent 78%)`,
              opacity: tilt.hovering ? 1 : 0.45,
            }}
          />

          {/* Diagonal chrome reflection band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-16 opacity-30 mix-blend-screen"
            style={{
              background:
                'linear-gradient(118deg, transparent 36%, rgba(255,255,255,0.5) 48%, rgba(255,255,255,0.08) 55%, transparent 66%)',
              transform: `translate3d(${(tilt.gx - 50) * 0.45}px, ${(tilt.gy - 50) * 0.35}px, 0)`,
              transition: tilt.hovering ? 'transform 80ms linear' : 'transform 420ms ease-out',
            }}
          />

          {/* Card content overlay */}
          <div className="relative z-10 flex h-full flex-col justify-between p-5">
            {/* Top bar */}
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-2.5 py-1 text-white backdrop-blur-md">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#69DB7C]" />
                Verified Tester
              </span>
              <span className="rounded-full border border-[#69DB7C]/35 bg-[#237032]/75 px-2.5 py-1 text-[11px] font-bold text-[#D3F9D8] backdrop-blur-md">
                {status}
              </span>
            </div>

            {/* Bottom identity */}
            <div className="flex items-end justify-between border-t border-white/20 pt-3.5">
              <div>
                <p className="font-display text-lg font-extrabold leading-tight text-white">
                  {name}
                </p>
                <p className="mt-0.5 text-xs text-white/80">{segment}</p>
                <p className="mt-1.5 font-mono text-[10px] tracking-widest text-white/65 tabular-nums">
                  {participantId} · SUS {susScore}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#D9385A]/80 text-white backdrop-blur-md">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo switcher so visitors can view both real UT documentation photos */}
      {sessionPhoto && (
        <div className="mt-3.5 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActivePhoto('portrait')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              activePhoto === 'portrait'
                ? 'bg-[#212529] text-white'
                : 'border border-[#DEE2E6] bg-white text-[#495057] hover:border-[#D9385A] hover:text-[#D9385A]'
            }`}
          >
            Foto Responden
          </button>
          <button
            type="button"
            onClick={() => setActivePhoto('session')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              activePhoto === 'session'
                ? 'bg-[#212529] text-white'
                : 'border border-[#DEE2E6] bg-white text-[#495057] hover:border-[#D9385A] hover:text-[#D9385A]'
            }`}
          >
            Dokumentasi Uji
          </button>
        </div>
      )}
    </div>
  );
}
