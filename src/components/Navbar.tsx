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
        scrolled ? 'px-4 pt-3 md:px-10 md:pt-4' : 'px-0 pt-0'
      }`}
    >
      <div className="relative mx-auto max-w-[1440px]">
        {/* Ambient golden halo emerging from behind the pill when scrolled */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-4 -inset-y-1.5 rounded-full bg-gradient-to-r from-[#B88728]/0 via-[#DFB253]/35 to-[#B88728]/0 blur-2xl transition-opacity duration-700 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`pointer-events-auto relative flex w-full items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'grand-gold-pill rounded-full px-5 py-2.5 md:px-7'
              : 'rounded-none border-b border-transparent bg-transparent px-6 py-5 md:px-14'
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-3 text-[#FAF6EE] transition-opacity hover:opacity-80"
          >
            <img
              src="/media/logo-mark.png"
              alt=""
              className={`h-8 w-8 border border-[#DFB253]/55 object-cover transition-all duration-500 ${
                scrolled ? 'rounded-full' : 'rounded-none'
              }`}
            />
            <div className="leading-none">
              <span className="font-editorial block text-xl font-medium tracking-[0.03em]">
                {BRAND.name}
              </span>
              <span className="hidden text-[9px] font-medium tracking-[0.24em] text-[#DFB253]/85 uppercase sm:block">
                Bridal Atelier
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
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

          <div className="flex items-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`knots-gold-cta inline-flex items-center gap-2 border border-[#DFB253]/70 bg-[#DFB253] px-5 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#120F0D] uppercase transition-all duration-500 ${
                scrolled ? 'rounded-full' : 'rounded-none'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Consult Atelier</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`inline-flex h-9 w-9 items-center justify-center border border-white/25 text-[#FAF6EE] transition-all duration-500 md:hidden ${
                scrolled ? 'rounded-full' : 'rounded-none'
              }`}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="grand-gold-pill pointer-events-auto mx-auto mt-2 flex max-w-[1440px] flex-col rounded-3xl px-5 py-3 md:hidden">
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
