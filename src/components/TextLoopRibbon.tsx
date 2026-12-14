import { useEffect, useId, useRef, useState } from 'react';

interface TextLoopRibbonProps {
  phrases?: string[];
  ribbonColor?: string;
  textColor?: string;
  accentColor?: string;
  speed?: number;
}

const DEFAULT_PHRASES = [
  "MASAK'O",
  'INTERACTIVE PROTOTYPE',
  '24 LAYAR MOBILE',
  'COBA SEKARANG',
];

/**
 * React Bits-inspired Curved Wave Text Loop Ribbon:
 * Seamless marquee text flowing continuously along a sinusoidal SVG ribbon path.
 * Pauses gently on hover, pauses offscreen, and respects prefers-reduced-motion.
 */
export function TextLoopRibbon({
  phrases = DEFAULT_PHRASES,
  ribbonColor = '#D9385A',
  textColor = '#FFFFFF',
  accentColor = '#FFE8CC',
  speed = 46,
}: TextLoopRibbonProps) {
  const pathId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = wrapperRef.current;
    const tp = textPathRef.current;
    if (!el || !tp) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      tp.setAttribute('startOffset', '0px');
      return;
    }

    let isVisible = true;
    let rafId = 0;
    let offset = 0;
    let lastTime = performance.now();

    // Exact loop wrap distance (measured once from one repeated cycle of the phrases)
    const cycleSpan = 1040;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisible && !pausedRef.current) {
        offset -= speed * dt;
        if (offset <= -cycleSpan) {
          offset += cycleSpan;
        }
        tp.setAttribute('startOffset', `${offset.toFixed(1)}px`);
      }
      rafId = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '120px' }
    );
    obs.observe(el);

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, [speed]);

  // Repeat phrases enough times to fill the wide 3600px wave smoothly with zero gaps
  const repeatedUnits = Array.from({ length: 8 }, (_, idx) => idx);

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Masak'O Interactive Prototype — 24 Layar Mobile"
      className="relative w-full overflow-hidden bg-[#0D0D10] py-4 select-none sm:py-6"
    >
      <svg
        viewBox="0 0 1440 210"
        preserveAspectRatio="xMidYMid slice"
        className="block h-[118px] w-full sm:h-[168px] lg:h-[196px]"
      >
        <defs>
          {/* Continuous multi-cycle sinusoidal wave extending past both horizontal edges */}
          <path
            id={pathId}
            d="M -720 105 Q -540 18 -360 105 T 0 105 T 360 105 T 720 105 T 1080 105 T 1440 105 T 1800 105 T 2160 105 T 2520 105 T 2880 105"
          />
        </defs>

        {/* Thick Solid Berry Ribbon Following the Wave */}
        <use
          href={`#${pathId}`}
          fill="none"
          stroke={ribbonColor}
          strokeWidth="58"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Crisp Animated Marquee Text Flowing Along the Wave Centerline */}
        <text
          fill={textColor}
          fontSize="24"
          fontWeight="800"
          letterSpacing="1.8"
          dominantBaseline="central"
          className="font-display"
        >
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0px">
            {repeatedUnits.map((unitIdx) =>
              phrases.map((phrase, pIdx) => (
                <tspan key={`${unitIdx}-${pIdx}`}>
                  {phrase}
                  <tspan fill={accentColor} dx="14">
                    ✦
                  </tspan>
                  <tspan dx="14">{' '}</tspan>
                </tspan>
              ))
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
