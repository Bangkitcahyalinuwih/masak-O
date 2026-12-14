import type { LucideIcon } from 'lucide-react';

export interface GlassIconItem {
  label: string;
  href: string;
  icon: LucideIcon;
  plateGradient: string;
}

interface GlassIconsProps {
  items: GlassIconItem[];
}

/**
 * React Bits-inspired Glass Icons (Plate: Tilt · Labels: On Hover):
 * Tilted vibrant color backing plate layered behind a beveled liquid-glass squircle.
 */
export function GlassIcons({ items }: GlassIconsProps) {
  return (
    <div className="flex flex-wrap items-center gap-7 pt-2 pb-6">
      {items.map((item) => {
        const Icon = item.icon;
        const isMail = item.href.startsWith('mailto:');

        return (
          <a
            key={item.label}
            href={item.href}
            target={isMail ? undefined : '_blank'}
            rel={isMail ? undefined : 'noopener noreferrer'}
            aria-label={item.label}
            className="group relative flex h-[64px] w-[64px] items-center justify-center rounded-[20px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121215]"
          >
            {/* Tilted Vibrant Color Plate Behind Glass */}
            <span
              aria-hidden="true"
              style={{ background: item.plateGradient }}
              className="pointer-events-none absolute inset-0 rounded-[20px] translate-x-[5px] -translate-y-[3px] rotate-[16deg] shadow-[0_12px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover:translate-x-[8px] group-hover:-translate-y-[5px] group-hover:rotate-[24deg] group-active:scale-95"
            />

            {/* Front Liquid Glass Squircle with Specular Bevel */}
            <span
              aria-hidden="true"
              className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden rounded-[20px] border border-white/30 bg-[#1B1B22]/45 text-white shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.52),inset_0_-2px_4px_rgba(0,0,0,0.35),0_10px_24px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-transform duration-300 ease-out group-hover:-translate-x-[2px] group-hover:translate-y-[1px] group-hover:scale-[1.03] group-active:scale-95"
            >
              {/* Soft liquid glass top-left specular refraction */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -left-6 h-16 w-16 rounded-full bg-white/25 blur-md transition-opacity duration-300 group-hover:opacity-90"
              />
              <Icon className="relative z-10 h-6 w-6 text-white" strokeWidth={1.85} />
            </span>

            {/* Floating Label Revealed Smoothly on Hover / Focus */}
            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap text-xs font-semibold text-white/80 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              {item.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
