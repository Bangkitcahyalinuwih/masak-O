import { useEffect, useRef } from 'react';

interface Star {
  /** Base position in canvas pixels */
  x: number;
  y: number;
  /** Depth layer (0.25 = distant background, 1.0 = bright foreground) */
  depth: number;
  /** Drift velocity (px/sec) */
  vx: number;
  vy: number;
  /** Visual radius */
  size: number;
  /** Prominent star emits radial glow & 4-point flare */
  isHero: boolean;
  hasFlare: boolean;
  flareAngle: number;
  /** Twinkle phase & speed */
  phase: number;
  twinkleFreq: number;
  /** Elastic cursor repulsion displacement + velocity */
  rx: number;
  ry: number;
  rvx: number;
  rvy: number;
}

interface GalaxyBackgroundProps {
  /** Star density multiplier (1 = dense React Bits Classic starfield) */
  density?: number;
  /** Ambient drift speed */
  speed?: number;
  /** Halo glow intensity (0..1) */
  glowIntensity?: number;
  /** Twinkle strength (0..1) */
  twinkleIntensity?: number;
  /** Cursor repulsion radius in px */
  repulsionRadius?: number;
  className?: string;
}

/**
 * High-visibility React Bits-style Galaxy Starfield (Preset: Classic · Saturation: 0):
 * Dense uniform multi-depth starfield (stays equally lush on tall sections),
 * bright luminous hero clusters, soft radial glow, 4-point diffraction flares,
 * and tactile springy cursor repulsion that visibly parts nearby stars.
 */
export function GalaxyBackground({
  density = 1.25,
  speed = 14,
  glowIntensity = 0.52,
  twinkleIntensity = 0.34,
  repulsionRadius = 210,
  className = '',
}: GalaxyBackgroundProps) {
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

    const pointer = { x: -9999, y: -9999, active: false };
    const stars: Star[] = [];

    const makeStar = (clusterOrigin?: { x: number; y: number }): Star => {
      const roll = Math.random();
      const isHero = roll > 0.91;
      const isMid = roll > 0.58;
      const depth = isHero
        ? 0.8 + Math.random() * 0.2
        : isMid
          ? 0.48 + Math.random() * 0.35
          : 0.22 + Math.random() * 0.3;

      const x = clusterOrigin
        ? (clusterOrigin.x + (Math.random() - 0.5) * 140 + width) % Math.max(1, width)
        : Math.random() * width;
      const y = clusterOrigin
        ? (clusterOrigin.y + (Math.random() - 0.5) * 120 + height) % Math.max(1, height)
        : Math.random() * height;

      // Gentle upward-diagonal cosmic drift scaled by depth (true parallax!)
      const angle = -Math.PI * 0.38 + (Math.random() - 0.5) * 0.45;
      const drift = speed * (0.35 + depth * 0.85);

      return {
        x,
        y,
        depth,
        vx: Math.cos(angle) * drift,
        vy: Math.sin(angle) * drift,
        size: isHero
          ? 2.4 + Math.random() * 1.8
          : isMid
            ? 1.25 + Math.random() * 0.9
            : 0.65 + Math.random() * 0.65,
        isHero,
        hasFlare: isHero && Math.random() > 0.35,
        flareAngle: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        twinkleFreq: 1.4 + Math.random() * 2.4,
        rx: 0,
        ry: 0,
        rvx: 0,
        rvy: 0,
      };
    };

    const buildStars = () => {
      const area = Math.max(1, width * height);
      // Scales evenly with section height so tall sections (Ideate/Empathize) stay lush everywhere
      const targetCount = Math.max(180, Math.min(920, Math.round((area / 3200) * density)));
      stars.length = 0;

      // Seed bright natural star clusters matching React Bits Galaxy screenshot
      const clusterCount = Math.max(10, Math.floor(targetCount * 0.06));
      const clusters = Array.from({ length: clusterCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
      }));

      for (let i = 0; i < targetCount; i++) {
        const useCluster = i < clusterCount * 4;
        const origin = useCluster ? clusters[i % clusterCount] : undefined;
        stars.push(makeStar(origin));
      }
    };

    const resize = () => {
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
      buildStars();
    };

    resize();

    let lastTime = performance.now();
    const repSq = repulsionRadius * repulsionRadius;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        let cursorBoost = 0;

        if (!prefersReduced) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.phase += s.twinkleFreq * dt;

          // Seamless edge wrap
          if (s.x < -30) s.x = width + 30;
          else if (s.x > width + 30) s.x = -30;
          if (s.y < -30) s.y = height + 30;
          else if (s.y > height + 30) s.y = -30;

          // Strong, tactile springy cursor repulsion
          let targetRx = 0;
          let targetRy = 0;
          if (pointer.active) {
            const dx = s.x - pointer.x;
            const dy = s.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < repSq && d2 > 0.01) {
              const dist = Math.sqrt(d2);
              const falloff = 1 - dist / repulsionRadius;
              cursorBoost = falloff;
              const push = falloff * falloff * 78 * (0.55 + s.depth * 0.75);
              targetRx = (dx / dist) * push;
              targetRy = (dy / dist) * push;
            }
          }

          // Elastic spring interpolation toward target repulsion offset
          s.rvx = (s.rvx + (targetRx - s.rx) * 0.16) * 0.76;
          s.rvy = (s.rvy + (targetRy - s.ry) * 0.16) * 0.76;
          s.rx += s.rvx;
          s.ry += s.rvy;
        }

        const sx = s.x + s.rx;
        const sy = s.y + s.ry;

        const twinkle = 1 - twinkleIntensity * (0.5 + 0.5 * Math.sin(s.phase));
        const baseAlpha = (0.38 + s.depth * 0.62) * twinkle;
        const alpha = Math.min(1, baseAlpha + cursorBoost * 0.38);
        const radius = s.size * (1 + cursorBoost * 0.35);

        // 1. Tight, crisp monochrome starlight halo (fast falloff, zero oversized hazy orbs)
        if (s.isHero || radius > 1.2 || cursorBoost > 0.15) {
          const glowMult = s.isHero ? 4.2 : 2.6;
          const glowR = radius * glowMult * (0.8 + glowIntensity * 0.45);
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          const haloAlpha = alpha * glowIntensity * (s.isHero ? 0.85 : 0.55);
          grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.75, haloAlpha).toFixed(3)})`);
          grad.addColorStop(0.22, `rgba(240, 242, 248, ${(haloAlpha * 0.28).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(240, 242, 248, ${(haloAlpha * 0.06).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Delicate 4-point diffraction star spikes on hero stars (and cursor-lit stars)
        if ((s.hasFlare || cursorBoost > 0.55) && alpha > 0.4) {
          const spikeLen = radius * (s.isHero ? 5.6 : 3.8) * (0.88 + 0.12 * Math.sin(s.phase));
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(s.flareAngle);
          ctx.lineWidth = 0.95;

          const hGrad = ctx.createLinearGradient(-spikeLen, 0, spikeLen, 0);
          hGrad.addColorStop(0, 'rgba(255,255,255,0)');
          hGrad.addColorStop(0.5, `rgba(255,255,255,${(alpha * 0.85).toFixed(3)})`);
          hGrad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = hGrad;
          ctx.beginPath();
          ctx.moveTo(-spikeLen, 0);
          ctx.lineTo(spikeLen, 0);
          ctx.stroke();

          const vGrad = ctx.createLinearGradient(0, -spikeLen, 0, spikeLen);
          vGrad.addColorStop(0, 'rgba(255,255,255,0)');
          vGrad.addColorStop(0.5, `rgba(255,255,255,${(alpha * 0.85).toFixed(3)})`);
          vGrad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = vGrad;
          ctx.beginPath();
          ctx.moveTo(0, -spikeLen);
          ctx.lineTo(0, spikeLen);
          ctx.stroke();
          ctx.restore();
        }

        // 3. Bright crisp star core
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (isVisible) drawFrame(now);
      if (!prefersReduced) rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (
        nx >= -repulsionRadius &&
        nx <= rect.width + repulsionRadius &&
        ny >= -repulsionRadius &&
        ny <= rect.height + repulsionRadius
      ) {
        pointer.x = nx;
        pointer.y = ny;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '160px' }
    );
    obs.observe(canvas);

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    drawFrame(lastTime);
    if (!prefersReduced) rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [density, glowIntensity, repulsionRadius, speed, twinkleIntensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
