import { Instagram, MessageCircle } from 'lucide-react';
import {
  ATELIER_STEPS,
  BRAND,
  getInstagramUrl,
  getWhatsAppUrl,
} from '../data/showcase';

export function AtelierStory() {
  return (
    <>
      {/* Full-width edge-to-edge 50/50 Atelier Split */}
      <section
        id="atelier"
        aria-labelledby="atelier-heading"
        className="w-full scroll-mt-16 bg-[#120F0D] text-[#FAF6EE]"
      >
        <div className="grid w-full grid-cols-1 lg:grid-cols-12">
          <div className="group relative min-h-[300px] overflow-hidden sm:min-h-[380px] lg:col-span-6 lg:min-h-[640px]">
            <img
              src="/media/craft-atelier-story.png"
              alt="Sunlit heritage embroidery atelier with crimson silk stretched on a wooden adda zardozi frame"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-5 border border-[#DFB253]/0 transition-all duration-700 group-hover:inset-7 group-hover:border-[#DFB253]/50"
            />
          </div>

          <div className="flex flex-col justify-center px-5 py-12 sm:px-6 sm:py-16 md:px-14 md:py-20 lg:col-span-6">
            <p className="micro-label text-[#DFB253]">The 90-Day Ritual</p>
            <h2
              id="atelier-heading"
              className="font-editorial mt-2 text-4xl leading-[1.04] text-[#FAF6EE] md:text-5xl"
            >
              Bridal, made to one woman’s measure
            </h2>

            <ol className="mt-10 space-y-7 border-l border-[#DFB253]/30 pl-6">
              {ATELIER_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="group/step transition-transform duration-300 hover:translate-x-1.5"
                >
                  <span className="micro-label text-[#DFB253]">
                    {step.num} · {step.title}
                  </span>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#FAF6EE]/78 transition-colors group-hover/step:text-[#FAF6EE]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Full-width Founder Quote + Private Consultation Finale */}
      <section className="w-full bg-[#FAF6EE] px-6 py-20 text-center md:px-14 md:py-28">
        <div className="mx-auto max-w-[820px]">
          <blockquote className="font-quote text-3xl leading-[1.22] italic text-[#120F0D] md:text-5xl">
            {BRAND.quote}
          </blockquote>
          <p className="micro-label mt-5 text-[#675D54]">{BRAND.founders}</p>

          <div className="mx-auto my-12 h-px w-24 bg-[#B88728]/45" />

          <h2 className="font-editorial text-3xl text-[#120F0D] md:text-4xl">
            Begin your bespoke piece
          </h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-[15px] leading-relaxed text-[#675D54]">
            Send us a reference photograph, a family heirloom, or simply a
            colour you love. Our studio replies the same day.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="knots-gold-cta inline-flex w-full items-center justify-center gap-2.5 bg-[#120F0D] px-8 py-4 text-[11px] font-semibold tracking-[0.18em] text-[#FAF6EE] uppercase sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#DFB253]" />
              <span>WhatsApp the Atelier</span>
            </a>

            <a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 border border-[#1E1916]/25 px-8 py-4 text-[11px] font-medium tracking-[0.18em] text-[#120F0D] uppercase transition-colors hover:border-[#B88728] hover:bg-[#F2EAE0] sm:w-auto"
            >
              <Instagram className="h-4 w-4 text-[#8B1E24]" />
              <span>@{BRAND.instagram}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Full-width Minimal Luxury Footer */}
      <footer className="w-full border-t border-[#1E1916]/12 bg-[#F2EAE0] px-5 py-10 text-center text-[#1E1916] md:px-14 md:text-left">
        <div className="flex w-full flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <img
              src="/media/logo-sub.png"
              alt=""
              className="h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(125,86,16,0.25)]"
            />
            <div>
              <p className="font-calligraphic text-gold-foil-dark text-[30px] leading-none">
                {BRAND.name}
              </p>
              <p className="mt-1.5 text-xs text-[#675D54]">
                {BRAND.headline} · {BRAND.leadTime}
              </p>
            </div>
          </div>

          <p className="text-xs tracking-[0.12em] text-[#675D54] uppercase">
            © 2026 {BRAND.name} · Handcrafted in Tradition
          </p>
        </div>
      </footer>
    </>
  );
}
