import { useRef, useState } from 'react';
import { ExternalLink, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut, Move } from 'lucide-react';
import { toFigmaEmbedUrl } from '../data/siteConfig';

interface FigmaBoardEmbedProps {
  title: string;
  subtitle?: string;
  url: string;
  badge?: string;
  darkChrome?: boolean;
}

/**
 * Unified Gallery Frame for live Figma / FigJam embeds
 * Visually identical to FigCraftCanvasViewer so both tools feel cohesive.
 */
export function FigmaBoardEmbed({
  title,
  subtitle,
  url,
  badge = 'Figma Live Embed',
  darkChrome = false,
}: FigmaBoardEmbedProps) {
  const embedSrc = toFigmaEmbedUrl(url);

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        darkChrome
          ? 'border-white/12 bg-[#18181E]/85 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'border-[#E9ECEF] bg-white shadow-[0_12px_36px_rgba(33,37,41,0.06)]'
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 ${
          darkChrome
            ? 'border-white/10 bg-white/[0.03] text-white'
            : 'border-[#E9ECEF] bg-[#F8F9FA] text-[#212529]'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4
              className={`font-display text-base font-bold ${
                darkChrome ? 'text-white' : 'text-[#212529]'
              }`}
            >
              {title}
            </h4>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                darkChrome
                  ? 'border-white/15 bg-white/10 text-white/80'
                  : 'border-[#DEE2E6] bg-white text-[#495057]'
              }`}
            >
              {badge}
            </span>
          </div>
          {subtitle && (
            <p className={`mt-0.5 text-xs ${darkChrome ? 'text-white/60' : 'text-[#6C757D]'}`}>
              {subtitle}
            </p>
          )}
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            darkChrome
              ? 'border-white/15 bg-white/8 text-white hover:border-[#D9385A] hover:bg-[#D9385A]'
              : 'border-[#DEE2E6] bg-white text-[#212529] hover:border-[#D9385A] hover:text-[#D9385A]'
          }`}
        >
          Buka di Figma
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="relative h-[460px] w-full bg-[#F1F3F5] sm:h-[520px]">
        <iframe
          title={title}
          src={embedSrc}
          loading="lazy"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}

interface FigCraftCanvasViewerProps {
  title: string;
  subtitle?: string;
  src: string;
  badge?: string;
  darkCanvas?: boolean;
  darkChrome?: boolean;
}

/**
 * Interactive Zoom + Pan + Fullscreen Canvas Viewer for FigCraft high-res boards.
 * Matches FigmaBoardEmbed chrome so Figma & FigCraft assets present seamlessly.
 */
export function FigCraftCanvasViewer({
  title,
  subtitle,
  src,
  badge = 'FigCraft Interactive Board',
  darkCanvas = false,
  darkChrome = false,
}: FigCraftCanvasViewerProps) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const startRef = useRef({ x: 0, y: 0, px: 0, py: 0 });

  const zoomIn = () => setScale((s) => Math.min(3, Number((s + 0.35).toFixed(2))));
  const zoomOut = () => {
    setScale((s) => {
      const next = Math.max(0.85, Number((s - 0.35).toFixed(2)));
      if (next <= 1) setPos({ x: 0, y: 0 });
      return next;
    });
  };
  const reset = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    setDragging(true);
    startRef.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPos({
      x: startRef.current.px + (e.clientX - startRef.current.x),
      y: startRef.current.py + (e.clientY - startRef.current.y),
    });
  };

  const onPointerUp = () => setDragging(false);

  const canvasViewport = (isModal: boolean) => (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDoubleClick={() => (scale > 1 ? reset() : setScale(1.85))}
      className={`relative w-full overflow-hidden select-none ${
        isModal ? 'h-[calc(100vh-88px)]' : 'h-[460px] sm:h-[540px]'
      } ${darkCanvas ? 'bg-[#18181B]' : 'bg-[#F8F9FA] bg-editorial-dots'} ${
        scale > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
      }`}
    >
      <div
        className="flex h-full w-full items-center justify-center p-4 sm:p-6"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
          transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <img
          src={src}
          alt={title}
          loading="lazy"
          draggable={false}
          className="max-h-full max-w-full rounded-xl object-contain shadow-[0_12px_32px_rgba(0,0,0,0.14)]"
        />
      </div>

      {/* Subtle bottom-left interaction hint */}
      <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#212529]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
        <Move className="h-3 w-3 text-[#FFA94D]" />
        {scale > 1 ? 'Seret untuk menggeser · Klik 2× untuk reset' : 'Klik 2× atau tombol + untuk perbesar'}
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`overflow-hidden rounded-2xl border ${
          darkChrome
            ? 'border-white/12 bg-[#18181E]/85 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md'
            : 'border-[#E9ECEF] bg-white shadow-[0_12px_36px_rgba(33,37,41,0.06)]'
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 ${
            darkChrome
              ? 'border-white/10 bg-white/[0.03] text-white'
              : 'border-[#E9ECEF] bg-[#F8F9FA] text-[#212529]'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4
                className={`font-display text-base font-bold ${
                  darkChrome ? 'text-white' : 'text-[#212529]'
                }`}
              >
                {title}
              </h4>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  darkChrome
                    ? 'border-[#D9385A]/45 bg-[#D9385A]/20 text-[#F7C5D0]'
                    : 'border-[#F7C5D0] bg-[#FCE8EC] text-[#911832]'
                }`}
              >
                {badge}
              </span>
            </div>
            {subtitle && (
              <p className={`mt-0.5 text-xs ${darkChrome ? 'text-white/60' : 'text-[#6C757D]'}`}>
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={zoomOut}
              aria-label="Perkecil papan"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                darkChrome
                  ? 'border-white/15 bg-white/8 text-white hover:border-[#D9385A] hover:text-[#F7C5D0]'
                  : 'border-[#DEE2E6] bg-white text-[#212529] hover:border-[#D9385A] hover:text-[#D9385A]'
              }`}
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span
              className={`min-w-[46px] text-center text-xs font-bold tabular-nums ${
                darkChrome ? 'text-white/85' : 'text-[#495057]'
              }`}
            >
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={zoomIn}
              aria-label="Perbesar papan"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                darkChrome
                  ? 'border-white/15 bg-white/8 text-white hover:border-[#D9385A] hover:text-[#F7C5D0]'
                  : 'border-[#DEE2E6] bg-white text-[#212529] hover:border-[#D9385A] hover:text-[#D9385A]'
              }`}
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset zoom"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                darkChrome
                  ? 'border-white/15 bg-white/8 text-white hover:border-[#D9385A] hover:text-[#F7C5D0]'
                  : 'border-[#DEE2E6] bg-white text-[#212529] hover:border-[#D9385A] hover:text-[#D9385A]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              aria-label="Layar penuh"
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-white transition-colors ${
                darkChrome
                  ? 'bg-[#D9385A] hover:bg-[#B82545]'
                  : 'bg-[#212529] hover:bg-[#D9385A]'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        {canvasViewport(false)}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen ${title}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#121215]/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 text-white">
            <div>
              <h4 className="font-display text-base font-bold">{title}</h4>
              {subtitle && <p className="text-xs text-white/60">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={zoomOut}
                aria-label="Perkecil"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[48px] text-center text-xs font-bold tabular-nums">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={zoomIn}
                aria-label="Perbesar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={reset}
                aria-label="Reset"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setFullscreen(false);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#D9385A] px-4 text-xs font-bold text-white hover:bg-[#B82545]"
              >
                <Minimize2 className="h-4 w-4" />
                Tutup
              </button>
            </div>
          </div>
          {canvasViewport(true)}
        </div>
      )}
    </>
  );
}
