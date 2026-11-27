import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { COUTURE_LOOKS, HERO_SLIDES, getWhatsAppUrl } from '../data/showcase';

interface HeroProps {
  onSelectLook: (index: number) => void;
}

const SLIDE_INTERVAL_MS = 5800;

export function Hero({ onSelectLook }: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSlide = HERO_SLIDES[slideIndex] ?? HERO_SLIDES[0];
  const featuredLook =
    COUTURE_LOOKS[activeSlide.featuredLookIndex] ?? COUTURE_LOOKS[0];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="top"
      aria-label="Knots Official Bridal Couture Hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#120F0D]"
    >
      {/* Crossfading full-bleed campaign slides (right-biased focal point on mobile so bride stays framed) */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.src}
          alt={slide.alt}
          fetchPriority={idx === 0 ? 'high' : 'low'}
          decoding={idx === 0 ? 'sync' : 'async'}
          className={`hero-slide object-[68%_20%] md:object-[center_22%] ${
            idx === slideIndex ? 'is-active' : ''
          }`}
        />
      ))}

      {/* Editorial scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#120F0D]/90 via-[#120F0D]/42 to-transparent max-md:from-[#120F0D]/82 max-md:via-[#120F0D]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-64 bg-gradient-to-t from-[#120F0D]/95 via-[#120F0D]/55 to-transparent md:h-44 md:from-[#120F0D]/90 md:via-[#120F0D]/30"
      />

      {/* Full-width edge-to-edge editorial copy */}
      <div className="relative z-10 flex h-full w-full flex-col justify-end px-5 pb-8 pt-24 sm:px-6 sm:pb-12 md:justify-center md:px-14 md:pb-16 md:pt-28">
        <div className="max-w-[580px]">
          <p className="micro-label mb-3 text-[#DFB253] drop-shadow-sm md:mb-4">
            {activeSlide.kicker}
          </p>

          <h1 className="font-editorial text-[clamp(2.5rem,9vw,5.6rem)] font-normal leading-[0.96] tracking-[-0.015em] text-[#FAF6EE]">
            {activeSlide.title}
          </h1>

          <p className="mt-4 max-w-[44ch] text-[14px] leading-[1.65] text-[#FAF6EE]/85 sm:text-[15px] md:mt-5 md:text-[16px]">
            {activeSlide.subtitle}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#runway"
              className="knots-gold-cta inline-flex w-full items-center justify-center gap-2.5 bg-[#DFB253] px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-[#120F0D] uppercase sm:w-auto"
            >
              <span>Enter the Runway</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 border border-[#FAF6EE]/35 bg-[#120F0D]/45 px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#FAF6EE] uppercase backdrop-blur-md transition-colors hover:border-[#DFB253] hover:bg-[#120F0D]/70 sm:w-auto"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#DFB253]" />
              <span>Book Consultation</span>
            </a>
          </div>

          {/* Slide selector + Mobile Featured Piece shortcut */}
          <div className="mt-6 flex items-center justify-between gap-4 md:mt-10 md:justify-start">
            <div className="flex items-center gap-2.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show campaign slide ${idx + 1}`}
                  className="group flex items-center py-1"
                >
                  <span
                    className={`block h-[2px] transition-all duration-500 ${
                      idx === slideIndex
                        ? 'w-11 bg-[#DFB253] sm:w-14'
                        : 'w-5 bg-[#FAF6EE]/35 group-hover:bg-[#FAF6EE]/75 sm:w-6'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-1.5 text-[10px] tracking-[0.2em] text-[#FAF6EE]/70 uppercase sm:text-[11px]">
                0{slideIndex + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            {/* Compact Featured Look pill for mobile */}
            <button
              type="button"
              onClick={() => onSelectLook(activeSlide.featuredLookIndex)}
              className="inline-flex items-center gap-2 border border-white/25 bg-[#120F0D]/70 px-3 py-1.5 text-left backdrop-blur-md md:hidden"
            >
              <img
                src={featuredLook.lookImage}
                alt=""
                className="h-7 w-6 object-cover object-top"
              />
              <span className="font-editorial text-base leading-none text-[#FAF6EE]">
                {featuredLook.name}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFB253]" />
            </button>
          </div>
        </div>
      </div>

      {/* Sharp architectural Featured Look Pin Card (Desktop) */}
      <button
        type="button"
        onClick={() => onSelectLook(activeSlide.featuredLookIndex)}
        className="group absolute right-0 bottom-10 z-10 hidden items-center gap-4 border border-r-0 border-white/25 bg-[#120F0D]/70 p-3.5 pr-8 text-left backdrop-blur-xl transition-all duration-500 hover:border-[#DFB253] hover:bg-[#120F0D]/90 md:flex"
      >
        <div className="relative h-24 w-20 overflow-hidden bg-[#1E1916]">
          <img
            src={featuredLook.lookImage}
            alt={featuredLook.alt}
            className="h-full w-full object-cover object-top transition-opacity duration-500 group-hover:opacity-0"
          />
          <img
            src={featuredLook.macroImage}
            alt={featuredLook.macroAlt}
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
          />
        </div>
        <div>
          <p className="text-[10px] font-medium tracking-[0.22em] text-[#DFB253] uppercase">
            Featured Piece
          </p>
          <p className="font-editorial mt-0.5 text-2xl leading-none text-[#FAF6EE]">
            {featuredLook.name}
          </p>
          <p className="mt-1 text-xs text-[#FAF6EE]/70">{featuredLook.type}</p>
        </div>
        <ArrowUpRight className="ml-3 h-4 w-4 text-[#DFB253] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </button>
    </section>
  );
}
