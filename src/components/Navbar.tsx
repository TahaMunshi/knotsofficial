import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/showcase';

const NAV_LINKS = [
  { label: 'Campaign', href: '#campaign' },
  { label: 'Runway', href: '#runway' },
  { label: 'Categories', href: '#categories' },
  { label: 'Atelier', href: '#atelier' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? 'px-4 pt-0 md:px-12' : 'px-0 pt-0'
      }`}
    >
      <div className="relative mx-auto max-w-[1440px]">
        {/* Ambient golden halo emerging from behind the bottom of the half-pill when scrolled */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-6 top-4 bottom-[-10px] rounded-b-[48px] bg-gradient-to-r from-[#B88728]/0 via-[#DFB253]/38 to-[#B88728]/0 blur-2xl transition-opacity duration-700 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`pointer-events-auto relative grid w-full grid-cols-3 items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'grand-gold-pill rounded-t-none rounded-b-[36px] border-t-0 px-6 pt-4 pb-3.5 md:rounded-b-[48px] md:px-10 md:pt-5 md:pb-4'
              : 'rounded-none border-b border-transparent bg-transparent px-6 py-5 md:px-14'
          }`}
        >
          {/* Left: Logo with Golden Glow (top only) + Desktop Nav / Mobile Menu */}
          <div className="flex items-center justify-start gap-6">
            {!scrolled && (
              <a
                href="#top"
                aria-label={`${BRAND.name} Home`}
                className="relative hidden shrink-0 items-center justify-center sm:inline-flex"
              >
                <img
                  src="/media/logo-sub.png"
                  alt=""
                  className="relative h-16 w-auto object-contain md:h-20"
                />
              </a>
            )}

            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative py-1 text-[11px] font-medium tracking-[0.2em] text-[#FAF6EE]/90 uppercase transition-colors hover:text-[#DFB253]"
                >
                  <span>{item.label}</span>
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#DFB253] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`inline-flex h-9 w-9 items-center justify-center border border-white/25 text-[#FAF6EE] transition-all duration-500 lg:hidden ${
                scrolled ? 'rounded-full' : 'rounded-none'
              }`}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Center: Larger Gold Calligraphic Wordmark */}
          <div className="flex items-center justify-center">
            <a
              href="#top"
              className="transition-opacity hover:opacity-85"
            >
              <span
                className={`font-calligraphic text-gold-foil-light block whitespace-nowrap leading-[0.95] drop-shadow-[0_2px_14px_rgba(223,178,83,0.34)] transition-all duration-500 ${
                  scrolled
                    ? 'text-[30px] sm:text-[36px]'
                    : 'text-[34px] sm:text-[44px] md:text-[48px]'
                }`}
              >
                {BRAND.name}
              </span>
            </a>
          </div>

          {/* Right: Consult Atelier CTA */}
          <div className="flex items-center justify-end">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`knots-gold-cta inline-flex items-center gap-2 border border-[#DFB253]/70 bg-[#DFB253] px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#120F0D] uppercase transition-all duration-500 sm:px-5 ${
                scrolled ? 'rounded-full' : 'rounded-none'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Consult Atelier</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {open && (
        <div className="grand-gold-pill pointer-events-auto mx-auto mt-2 flex max-w-[1440px] flex-col rounded-3xl px-5 py-3 lg:hidden">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-[#DFB253]/20 py-3.5 text-xs font-medium tracking-[0.2em] text-[#FAF6EE] uppercase last:border-b-0 hover:text-[#DFB253]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
