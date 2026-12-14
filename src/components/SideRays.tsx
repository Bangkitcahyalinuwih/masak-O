import { useEffect, useRef } from 'react';

interface SideRaysProps {
  /** Primary warm beam color */
  rayColor1?: string;
  /** Secondary subtle accent beam color */
  rayColor2?: string;
  /** Overall opacity (0-1) */
  intensity?: number;
  className?: string;
}

/**
 * React Bits-inspired Side Rays background:
 * Luminous shafts of warm light fanning diagonally from the top-right corner,
 * shimmering gently and leaning subtly toward the cursor.
 */
export function SideRays({
  rayColor1 = '#FFE4B5',
  rayColor2 = '#D9385A',
  intensity = 0.95,
  className = '',
}: SideRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    const rays = raysRef.current;
    if (!el || !rays) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    let targetAngle = 0;
    let currentAngle = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
      targetAngle = (nx - 0.5) * 6 + (ny - 0.5) * 3.5;
    };

    const tick = () => {
      currentAngle += (targetAngle - currentAngle) * 0.05;
      rays.style.transform = `translate3d(0,0,0) rotate(${currentAngle.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Top-right bright studio light source core */}
      <div
        className="absolute -top-36 -right-28 h-[620px] w-[620px] rounded-full mix-blend-screen blur-[95px]"
        style={{
          opacity: intensity * 0.95,
          background: `radial-gradient(circle, rgba(255,248,235,0.92) 0%, ${rayColor1}B3 24%, ${rayColor2}66 52%, transparent 74%)`,
        }}
      />

      {/* Luminous diagonal light shafts fanning from top-right */}
      <div
        ref={raysRef}
        className="absolute -top-[18%] -right-[8%] h-[155%] w-[125%] origin-top-right mix-blend-screen will-change-transform"
        style={{ opacity: intensity }}
      >
        {/* Crisp primary shafts */}
        <div
          className="absolute inset-0"
          style={{
            background: `conic-gradient(
              from 196deg at 95% 4%,
              transparent 0deg,
              rgba(255, 245, 224, 0.34) 4deg,
              rgba(255, 210, 148, 0.14) 9deg,
              transparent 14deg,
              rgba(255, 248, 234, 0.42) 20deg,
              rgba(255, 169, 77, 0.20) 27deg,
              transparent 34deg,
              rgba(255, 240, 216, 0.32) 41deg,
              rgba(217, 56, 90, 0.22) 49deg,
              transparent 56deg,
              rgba(255, 246, 228, 0.26) 64deg,
              rgba(217, 56, 90, 0.14) 72deg,
              transparent 84deg,
              transparent 360deg
            )`,
            maskImage:
              'radial-gradient(ellipse 92% 88% at 95% 4%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 46%, rgba(0,0,0,0.18) 72%, transparent 92%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 88% at 95% 4%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 46%, rgba(0,0,0,0.18) 72%, transparent 92%)',
            filter: 'blur(12px)',
          }}
        />

        {/* Soft volumetric atmosphere wash */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 75% 65% at 92% 6%, rgba(255, 232, 198, 0.32) 0%, rgba(217, 56, 90, 0.20) 42%, transparent 78%)`,
            filter: 'blur(28px)',
          }}
        />
      </div>

      {/* Warm subtle Berry ambient glow at bottom-left for depth */}
      <div
        className="absolute -bottom-44 -left-32 h-[500px] w-[500px] rounded-full mix-blend-screen blur-[125px]"
        style={{
          opacity: intensity * 0.48,
          background: `radial-gradient(circle, ${rayColor2}78 0%, rgba(255,169,77,0.25) 45%, transparent 72%)`,
        }}
      />
    </div>
  );
}
