import { useEffect, useRef, type ReactNode } from 'react';

interface PixelDot {
  x: number;
  y: number;
  color: string;
  size: number;
  maxSize: number;
  minSize: number;
  sizeStep: number;
  speed: number;
  delay: number;
  counter: number;
  counterStep: number;
  isIdle: boolean;
  isReverse: boolean;
  isShimmer: boolean;
}

interface PixelCardProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  gap?: number;
  speed?: number;
  noFocus?: boolean;
}

const DEFAULT_COLORS = ['#FFFFFF', '#E2E8F0', '#CBD5E1', '#F7C5D0'];

/**
 * Authentic React Bits-style Pixel Card:
 * Dark card that fills with twinkling 2px square pixels on hover/focus,
 * rippling smoothly outward from the cursor entry point and receding on leave.
 */
export function PixelCard({
  children,
  className = '',
  colors = DEFAULT_COLORS,
  gap = 6,
  speed = 35,
  noFocus = false,
}: PixelCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixelsRef = useRef<PixelDot[]>([]);
  const rafRef = useRef<number | null>(null);
  const modeRef = useRef<'appear' | 'disappear' | null>(null);

  const buildPixels = (originX?: number, originY?: number) => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ox = originX ?? w * 0.5;
    const oy = originY ?? h * 0.5;
    const speedNorm = Math.max(10, Math.min(80, speed)) * 0.001;

    const dots: PixelDot[] = [];
    for (let x = 0; x < w; x += gap) {
      for (let y = 0; y < h; y += gap) {
        const dx = x - ox;
        const dy = y - oy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        dots.push({
          x,
          y,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 0,
          minSize: 0.6,
          maxSize: 1.4 + Math.random() * 1.1,
          sizeStep: Math.random() * 0.35 + 0.12,
          speed: (Math.random() * 0.7 + 0.25) * speedNorm * 1.8,
          delay: dist * 0.75,
          counter: 0,
          counterStep: Math.random() * 3.5 + (w + h) * 0.012,
          isIdle: true,
          isReverse: false,
          isShimmer: false,
        });
      }
    }
    pixelsRef.current = dots;
  };

  useEffect(() => {
    buildPixels();
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      buildPixels();
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gap, speed]);

  const startAnimation = (mode: 'appear' | 'disappear', originX?: number, originY?: number) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (mode === 'appear') {
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        const ox = originX ?? rect.width * 0.5;
        const oy = originY ?? rect.height * 0.5;
        // Recompute radial ripple delay from cursor entry point
        for (const p of pixelsRef.current) {
          const dx = p.x - ox;
          const dy = p.y - oy;
          p.delay = Math.sqrt(dx * dx + dy * dy) * 0.65;
          p.counter = 0;
          p.isIdle = false;
        }
      }
    }

    modeRef.current = mode;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    let lastTime = performance.now();
    const interval = 1000 / 60;

    const tick = (now: number) => {
      rafRef.current = requestAnimationFrame(tick);
      if (now - lastTime < interval) return;
      lastTime = now;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      let allIdle = true;
      const dots = pixelsRef.current;
      const currentMode = modeRef.current;

      for (let i = 0; i < dots.length; i++) {
        const p = dots[i];

        if (currentMode === 'appear') {
          p.isIdle = false;
          if (p.counter <= p.delay) {
            p.counter += p.counterStep;
          } else if (p.size >= p.maxSize) {
            p.isShimmer = true;
          } else {
            p.size += p.sizeStep;
          }

          if (p.isShimmer) {
            if (p.size >= p.maxSize) p.isReverse = true;
            else if (p.size <= p.minSize) p.isReverse = false;
            p.size += p.isReverse ? -p.speed : p.speed;
          }
          allIdle = false;
        } else if (currentMode === 'disappear') {
          p.isShimmer = false;
          p.counter = 0;
          if (p.size <= 0) {
            p.size = 0;
            p.isIdle = true;
          } else {
            p.size = Math.max(0, p.size - 0.14);
            allIdle = false;
          }
        }

        if (p.size > 0) {
          const offset = (2.2 - p.size) * 0.5;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(0.42, p.size * 0.19);
          ctx.fillRect(p.x + offset, p.y + offset, p.size, p.size);
        }
      }

      if (allIdle && rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const ox = rect ? e.clientX - rect.left : undefined;
    const oy = rect ? e.clientY - rect.top : undefined;
    startAnimation('appear', ox, oy);
  };

  const handleMouseLeave = () => {
    startAnimation('disappear');
  };

  const handleFocus = () => {
    if (noFocus) return;
    startAnimation('appear');
  };

  const handleBlur = () => {
    if (noFocus) return;
    startAnimation('disappear');
  };

  return (
    <div
      ref={containerRef}
      tabIndex={noFocus ? undefined : 0}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={`group relative overflow-hidden rounded-[24px] border border-[#343A40] bg-gradient-to-b from-[#2B2F36] to-[#212529] text-white shadow-[0_18px_42px_rgba(33,37,41,0.16)] transition-colors hover:border-[#495057] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A] ${className}`}
    >
      {/* Subtle warm charcoal top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08)_0%,transparent_65%)]"
      />

      {/* Twinkling Pixel Ripple Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Crisp White Foreground Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
