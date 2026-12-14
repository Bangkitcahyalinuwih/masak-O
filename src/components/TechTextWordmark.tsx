import { useLayoutEffect, useRef, useState } from 'react';

interface TechLetterProps {
  char: string;
}

function TechLetter({ char }: TechLetterProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setDims({ w: Math.round(r.width), h: Math.round(r.height * 0.74) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span
      ref={wrapRef}
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative inline-block cursor-crosshair rounded-sm px-[1px] align-baseline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A]"
    >
      {/* Hidden sizing glyph that guarantees exact native kerning & line box */}
      <span aria-hidden="true" className="invisible select-none">
        {char}
      </span>

      {/* Crisp Dual-State Vector SVG Letter (Solid White → Dashed Vector Path on hover) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <text
          x="50%"
          y="78%"
          textAnchor="middle"
          fill={hovered ? 'transparent' : '#FFFFFF'}
          stroke={hovered ? '#FFFFFF' : 'transparent'}
          strokeWidth={hovered ? 1.65 : 0}
          strokeDasharray={hovered ? '5 4' : undefined}
          strokeLinejoin="round"
          className={hovered ? 'tech-text-dash' : ''}
          style={{
            font: 'inherit',
            letterSpacing: 'inherit',
            transition: 'fill 160ms ease, stroke 160ms ease',
          }}
        >
          {char}
        </text>
      </svg>

      {/* Vector Bounding Box + Corner Anchor Nodes + Dimension Readout (Exact React Bits Tech Text HUD) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-[3px] -left-[3px] top-[14%] bottom-[13%] transition-opacity duration-150 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Top-left monospace glyph readout: e.g. M 104 × 132 */}
        <span className="absolute -top-5 left-0 whitespace-nowrap font-mono text-[10px] font-medium tracking-normal text-white/75 tabular-nums sm:text-[11px]">
          {char} {dims.w} × {dims.h}
        </span>

        {/* Hairline bounding box */}
        <span className="absolute inset-0 border border-white/55" />

        {/* 4 solid white corner anchor squares */}
        <span className="absolute -top-[3px] -left-[3px] h-[5px] w-[5px] bg-white" />
        <span className="absolute -top-[3px] -right-[3px] h-[5px] w-[5px] bg-white" />
        <span className="absolute -bottom-[3px] -left-[3px] h-[5px] w-[5px] bg-white" />
        <span className="absolute -right-[3px] -bottom-[3px] h-[5px] w-[5px] bg-white" />

        {/* Subtle vector control handle squares (top-center & bottom-center) */}
        <span className="absolute -top-[14px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 border border-white/70 bg-[#121215]" />
        <span className="absolute -bottom-[14px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 border border-white/70 bg-[#121215]" />
      </span>
    </span>
  );
}

interface TechTextWordmarkProps {
  text?: string;
}

/**
 * React Bits-inspired Tech Text wordmark:
 * Oversized white wordmark whose letters turn into animated dashed vector paths
 * with bounding box, anchor handles, and live pixel dimensions on hover.
 */
export function TechTextWordmark({ text = "Masak'O" }: TechTextWordmarkProps) {
  const chars = Array.from(text);

  return (
    <div
      aria-label={text}
      className="flex flex-col items-center justify-center py-6 select-none sm:py-10"
    >
      <div className="font-display text-[clamp(4.2rem,14vw,9.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white">
        {chars.map((char, idx) => (
          <TechLetter key={`${char}-${idx}`} char={char} />
        ))}
      </div>
      <p className="mt-4 text-xs font-medium text-white/40">
        Arahkan kursor ke tiap huruf untuk melihat garis vektor
      </p>
    </div>
  );
}
