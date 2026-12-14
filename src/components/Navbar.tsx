import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#empathize', label: 'Empathize' },
  { href: '#define', label: 'Define' },
  { href: '#ideate', label: 'Ideate' },
  { href: '#prototype', label: 'Prototype' },
  { href: '#test', label: 'Test' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#212529]/10 bg-white/65 text-[#212529] shadow-[0_6px_24px_rgba(33,37,41,0.05)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-0.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9385A]"
        >
          <span
            className={`font-display text-xl font-extrabold tracking-tight ${
              scrolled ? 'text-[#212529]' : 'text-white'
            }`}
          >
            Masak
          </span>
          <img
            src="/images/logo/logo-o-berry.png"
            alt="Masak'O"
            width={24}
            height={24}
            className="-mt-0.5 h-6 w-6 object-contain"
          />
        </a>

        {/* Desktop Nav — Clean minimal links, no CTA clutter */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                scrolled
                  ? 'text-[#495057] hover:text-[#D9385A]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden ${
            scrolled
              ? 'border-[#DEE2E6] bg-white text-[#212529]'
              : 'border-white/20 bg-white/10 text-white'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E9ECEF] bg-white px-5 py-4 text-[#212529] shadow-lg md:hidden">
          <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#212529] hover:bg-[#FCE8EC] hover:text-[#D9385A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#creator"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#495057] hover:bg-[#F8F9FA]"
            >
              Tentang Kreator
            </a>
          </nav>
        </div>
      )}

      {/* Subtle Scroll Progress Hairline — only visible once scrolled */}
      {scrolled && (
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-[#D9385A] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </header>
  );
}
