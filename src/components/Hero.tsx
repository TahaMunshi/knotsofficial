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
      className="relative h-[100svh] min-h-[660px] w-full overflow-hidden bg-[#120F0D]"
    >
      {/* Crossfading full-bleed campaign slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.src}
          alt={slide.alt}
          fetchPriority={idx === 0 ? 'high' : 'low'}
          decoding={idx === 0 ? 'sync' : 'async'}
          className={`hero-slide ${idx === slideIndex ? 'is-active' : ''}`}
        />
      ))}

      {/* Editorial scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#120F0D]/90 via-[#120F0D]/42 to-transparent max-md:from-[#120F0D]/86 max-md:via-[#120F0D]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-44 bg-gradient-to-t from-[#120F0D]/90 via-[#120F0D]/30 to-transparent"
      />

      {/* Full-width edge-to-edge editorial copy */}
      <div className="relative z-10 flex h-full w-full flex-col justify-end px-6 pb-14 pt-28 md:justify-center md:px-14 md:pb-16">
        <div className="max-w-[580px]">
          <p className="micro-label mb-4 text-[#DFB253] drop-shadow-sm">
            {activeSlide.kicker}
          </p>

          <h1 className="font-editorial text-[clamp(3rem,6.6vw,5.6rem)] font-normal leading-[0.96] tracking-[-0.015em] text-[#FAF6EE]">
            {activeSlide.title}
          </h1>

          <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.65] text-[#FAF6EE]/82 md:text-[16px]">
            {activeSlide.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#runway"
              className="knots-gold-cta inline-flex items-center gap-2.5 bg-[#DFB253] px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-[#120F0D] uppercase"
            >
              <span>Enter the Runway</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#FAF6EE]/35 bg-[#120F0D]/35 px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#FAF6EE] uppercase backdrop-blur-md transition-colors hover:border-[#DFB253] hover:bg-[#120F0D]/70"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#DFB253]" />
              <span>Book Consultation</span>
            </a>
          </div>

          {/* Slide selector */}
          <div className="mt-10 flex items-center gap-3">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Show campaign slide ${idx + 1}`}
                className="group flex items-center gap-2 py-1"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    idx === slideIndex
                      ? 'w-14 bg-[#DFB253]'
                      : 'w-6 bg-[#FAF6EE]/35 group-hover:bg-[#FAF6EE]/75'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-[11px] tracking-[0.2em] text-[#FAF6EE]/65 uppercase">
              0{slideIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>
      </div>

      {/* Sharp architectural Featured Look Pin Card with hover-to-peek macro */}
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
