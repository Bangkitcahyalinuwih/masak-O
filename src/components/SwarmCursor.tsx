import { useEffect, useRef } from 'react';

interface SwarmCursorProps {
  /** Ref to the Hero section container — swarm is ONLY active inside this box */
  containerRef: React.RefObject<HTMLElement | null>;
  count?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  angleOffset: number;
  radiusOffset: number;
  speed: number;
}

const PALETTE = ['#FFFFFF', '#FFFFFF', '#FFD8A8', '#FFA94D', '#F096AA', '#D9385A'];

/**
 * React Bits-inspired Swarm Cursor (scoped exclusively to the Hero section):
 * Fine swarm of particles that trails the cursor, curls into gentle eddies,
 * and pours cleanly around hovered CTA buttons (`[data-swarm-target]`).
 */
export function SwarmCursor({ containerRef, count = 240 }: SwarmCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: width * 0.5 + (Math.random() - 0.5) * 160,
      y: height * 0.35 + (Math.random() - 0.5) * 120,
      vx: 0,
      vy: 0,
      size: 1.4 + Math.random() * 1.4,
      color: PALETTE[i % PALETTE.length],
      angleOffset: Math.random() * Math.PI * 2,
      radiusOffset: 10 + Math.random() * 58,
      speed: 0.04 + Math.random() * 0.045,
    }));

    let mouseX = width * 0.5;
    let mouseY = height * 0.35;
    let active = false;
    let fadeAlpha = 0;
    let hoveredRect: DOMRect | null = null;
    let containerRect = container.getBoundingClientRect();
    let time = 0;
    let raf = 0;

    const onPointerMove = (e: PointerEvent) => {
      containerRect = container.getBoundingClientRect();
      const inside =
        e.clientX >= containerRect.left &&
        e.clientX <= containerRect.right &&
        e.clientY >= containerRect.top &&
        e.clientY <= containerRect.bottom;

      active = inside;
      if (!inside) {
        hoveredRect = null;
        return;
      }

      mouseX = e.clientX - containerRect.left;
      mouseY = e.clientY - containerRect.top;

      // Check if hovering a CTA target so swarm pours around button perimeter
      const target = (e.target as HTMLElement | null)?.closest('[data-swarm-target]');
      hoveredRect = target ? target.getBoundingClientRect() : null;
    };

    const onClick = () => {
      if (!active) return;
      for (const p of particles) {
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 130) {
          const force = (1 - dist / 130) * 6.5;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    };

    const tick = () => {
      time += 0.025;
      fadeAlpha += ((active ? 0.82 : 0) - fadeAlpha) * 0.08;

      ctx.clearRect(0, 0, width, height);

      if (fadeAlpha > 0.01) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          let tx: number;
          let ty: number;

          if (hoveredRect) {
            // Pour dots smoothly along the pill perimeter of the hovered CTA button
            const bx = hoveredRect.left - containerRect.left;
            const by = hoveredRect.top - containerRect.top;
            const bw = hoveredRect.width;
            const bh = hoveredRect.height;
            const t = ((i / particles.length) + time * 0.14) % 1;
            const perim = 2 * (bw + bh);
            const d = t * perim;
            if (d < bw) {
              tx = bx + d;
              ty = by - 4;
            } else if (d < bw + bh) {
              tx = bx + bw + 4;
              ty = by + (d - bw);
            } else if (d < 2 * bw + bh) {
              tx = bx + bw - (d - bw - bh);
              ty = by + bh + 4;
            } else {
              tx = bx - 4;
              ty = by + bh - (d - 2 * bw - bh);
            }
            tx += Math.cos(time * 2 + p.angleOffset) * 3;
            ty += Math.sin(time * 2 + p.angleOffset) * 3;
          } else {
            const angle = p.angleOffset + time * (0.9 + (i % 5) * 0.15);
            const swirl = p.radiusOffset * (0.7 + 0.3 * Math.sin(time + i));
            tx = mouseX + Math.cos(angle) * swirl;
            ty = mouseY + Math.sin(angle) * swirl;
          }

          p.vx += (tx - p.x) * p.speed;
          p.vy += (ty - p.y) * p.speed;
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;

          ctx.globalAlpha = fadeAlpha * (0.35 + (p.size / 2.8) * 0.55);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('click', onClick);
    raf = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
    };
  }, [containerRef, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    />
  );
}
