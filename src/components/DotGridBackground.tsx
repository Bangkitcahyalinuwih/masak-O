import { useEffect, useRef } from 'react';

interface DotPoint {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

interface DotGridBackgroundProps {
  dotSize?: number;
  gap?: number;
  proximity?: number;
  baseColor?: string;
  activeColor?: string;
  className?: string;
}

/**
 * React Bits-inspired Jelly Dot Grid background:
 * Springy geometric dot grid that flicks & bends around cursor movement like jelly,
 * brightening near the pointer and pulsing radial shockwaves on click.
 */
export function DotGridBackground({
  dotSize = 3.2,
  gap = 24,
  proximity = 150,
  baseColor = '#34363E',
  activeColor = '#FFFFFF',
  className = '',
}: DotGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    const dots: DotPoint[] = [];
    const shockwaves: Shockwave[] = [];

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

    const parseHex = (hex: string) => {
      const clean = hex.replace('#', '');
      return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16),
      };
    };

    const baseRgb = parseHex(baseColor);
    const activeRgb = parseHex(activeColor);

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots.length = 0;
      const offsetX = ((width % gap) / 2) + gap * 0.5;
      const offsetY = ((height % gap) / 2) + gap * 0.5;
      for (let y = offsetY; y < height; y += gap) {
        for (let x = offsetX; x < width; x += gap) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    buildGrid();

    const springStiffness = 0.085;
    const damping = 0.8;
    const proxSq = proximity * proximity;
    const radiusBase = dotSize * 0.5;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Update active click shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += 11;
        sw.strength *= 0.94;
        if (sw.radius > sw.maxRadius || sw.strength < 0.05) {
          shockwaves.splice(s, 1);
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let glow = 0;

        if (!prefersReduced) {
          // Cursor proximity jelly flick + push
          if (pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < proxSq) {
              const dist = Math.sqrt(distSq) || 1;
              const falloff = 1 - dist / proximity;
              glow = falloff;

              // Subtle jelly drag + outward displacement
              const push = falloff * falloff * 2.4;
              d.vx += (dx / dist) * push + pointer.vx * falloff * 0.16;
              d.vy += (dy / dist) * push + pointer.vy * falloff * 0.16;
            }
          }

          // Click shockwave impulse
          for (let s = 0; s < shockwaves.length; s++) {
            const sw = shockwaves[s];
            const dx = d.x - sw.x;
            const dy = d.y - sw.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const ringDiff = Math.abs(dist - sw.radius);
            if (ringDiff < 46) {
              const ringFactor = (1 - ringDiff / 46) * sw.strength;
              d.vx += (dx / dist) * ringFactor * 6.5;
              d.vy += (dy / dist) * ringFactor * 6.5;
              glow = Math.max(glow, ringFactor * 0.9);
            }
          }

          // Elastic spring return to home grid coordinate
          d.vx += (d.ox - d.x) * springStiffness;
          d.vy += (d.oy - d.y) * springStiffness;
          d.vx *= damping;
          d.vy *= damping;
          d.x += d.vx;
          d.y += d.vy;
        }

        // Interpolate dot color & size smoothly based on proximity/velocity
        const disp = Math.min(1, Math.hypot(d.x - d.ox, d.y - d.oy) / 22);
        const t = Math.min(1, Math.max(glow, disp * 0.85));

        const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
        const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
        const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radiusBase + t * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.82;
      pointer.vy *= 0.82;
    };

    const loop = () => {
      if (isVisible) drawFrame();
      if (!prefersReduced) rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx >= -proximity && nx <= rect.width + proximity && ny >= -proximity && ny <= rect.height + proximity) {
        if (pointer.active) {
          pointer.vx = Math.max(-24, Math.min(24, nx - pointer.x));
          pointer.vy = Math.max(-24, Math.min(24, ny - pointer.y));
        }
        pointer.x = nx;
        pointer.y = ny;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onClick = (e: MouseEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height) {
        shockwaves.push({
          x: nx,
          y: ny,
          radius: 8,
          maxRadius: 340,
          strength: 1,
        });
      }
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '120px' }
    );
    obs.observe(canvas);

    const ro = new ResizeObserver(buildGrid);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    drawFrame();
    if (!prefersReduced) rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
    };
  }, [activeColor, baseColor, dotSize, gap, proximity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
