import { useEffect, useRef } from 'react';

interface Particle3D {
  /** Normalized 3D position in [-spread, spread] */
  x: number;
  y: number;
  z: number;
  /** Random seeds for organic 3D float */
  rx: number;
  ry: number;
  rz: number;
  /** Base radius with strong React Bits sizeRandomness distribution */
  size: number;
  color: string;
}

const PALETTE = ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#FFF4E6', '#F7C5D0'];

interface AmbientParticlesProps {
  particleCount?: number;
  spread?: number;
  speed?: number;
  moveParticlesOnHover?: boolean;
  className?: string;
}

/**
 * Authentic React Bits-style 3D Particles background:
 * True 3D spherical distribution with perspective projection, slow 3D rotation,
 * organic sinusoidal drift, high size randomness (sharp distant stars + larger
 * luminous foreground orbs), and smooth cursor parallax.
 */
export function AmbientParticles({
  particleCount = 200,
  spread = 10,
  speed = 0.12,
  moveParticlesOnHover = true,
  className = '',
}: AmbientParticlesProps) {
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

    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    // Generate spherical 3D point cloud matching React Bits Particles math
    const particles: Particle3D[] = [];
    for (let i = 0; i < particleCount; i++) {
      let x = 0;
      let y = 0;
      let z = 0;
      let len = 0;
      do {
        x = Math.random() * 2 - 1;
        y = Math.random() * 2 - 1;
        z = Math.random() * 2 - 1;
        len = x * x + y * y + z * z;
      } while (len > 1 || len === 0);

      const r = Math.cbrt(Math.random());
      // Mix of crisp pinpoint stars + occasional large bright orbs like React Bits
      const sizeRoll = Math.random();
      const size =
        sizeRoll > 0.94
          ? 4.2 + Math.random() * 3.2
          : sizeRoll > 0.78
            ? 2.0 + Math.random() * 1.6
            : 0.75 + Math.random() * 1.1;

      particles.push({
        x: x * r * spread,
        y: y * r * spread * 0.75,
        z: z * r * spread,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        size,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    }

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
    };

    resize();

    const startTime = performance.now();

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = prefersReduced ? 0 : ((now - startTime) * 0.001) * speed;

      smoothMouseX += (mouseX - smoothMouseX) * 0.06;
      smoothMouseY += (mouseY - smoothMouseY) * 0.06;

      // Global slow 3D cloud rotation (matching React Bits Particles shader)
      const rotY = t * 0.45 + (moveParticlesOnHover ? smoothMouseX * 0.25 : 0);
      const rotX = Math.sin(t * 0.35) * 0.16 + (moveParticlesOnHover ? -smoothMouseY * 0.18 : 0);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const cameraZ = 18;
      const fov = Math.max(width, height) * 0.68;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle organic 3D oscillation per particle
        const px0 = p.x + Math.sin(t * 2.2 + p.rx) * 0.35;
        const py0 = p.y + Math.cos(t * 1.9 + p.ry) * 0.35;
        const pz0 = p.z + Math.sin(t * 1.6 + p.rz) * 0.35;

        // Rotate around Y then X
        const x1 = px0 * cosY - pz0 * sinY;
        const z1 = px0 * sinY + pz0 * cosY;
        const y2 = py0 * cosX - z1 * sinX;
        const z2 = py0 * sinX + z1 * cosX;

        const depth = cameraZ - z2;
        if (depth <= 1) continue;

        const persp = fov / depth;
        const sx = cx + x1 * persp + (moveParticlesOnHover ? -smoothMouseX * 32 : 0);
        const sy = cy + y2 * persp + (moveParticlesOnHover ? -smoothMouseY * 24 : 0);

        if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) continue;

        const depthFactor = Math.max(0.22, Math.min(1.6, (cameraZ - z2 > 0 ? 15 / depth : 0.3)));
        const radius = p.size * depthFactor;
        const twinkle = 0.72 + 0.28 * Math.sin(t * 6 + p.rx * 3);
        const alpha = Math.max(0.18, Math.min(0.95, depthFactor * 0.72 * twinkle));

        // Soft glow halo for prominent foreground particles
        if (radius > 2.6) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.32;
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 3.2);
          halo.addColorStop(0, p.color);
          halo.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Crisp circular particle dot
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (now: number) => {
      if (isVisible) {
        drawFrame(now);
      }
      if (!prefersReduced) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!moveParticlesOnHover) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '140px' }
    );
    obs.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    drawFrame(startTime);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [moveParticlesOnHover, particleCount, speed, spread]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
