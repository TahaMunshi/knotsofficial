import { ArrowUpRight } from 'lucide-react';
import { BENTO_PILLARS, type LookCategory } from '../data/showcase';

interface CategoryBentoProps {
  onExplorePillar: (category: LookCategory, lookIndex: number) => void;
}

export function CategoryBento({ onExplorePillar }: CategoryBentoProps) {
  return (
    <section
      id="categories"
      aria-labelledby="bento-heading"
      className="w-full scroll-mt-16 border-b border-[#1E1916]/12 bg-[#F2EAE0]"
    >
      <div className="flex w-full flex-col justify-between gap-4 border-b border-[#1E1916]/12 px-5 py-8 sm:px-6 sm:py-10 md:flex-row md:items-end md:px-14">
        <div>
          <p className="micro-label text-[#8B1E24]">
            Curated Craft Architecture
          </p>
          <h2
            id="bento-heading"
            className="font-editorial mt-2 text-4xl leading-[1.04] text-[#120F0D] md:text-5xl"
          >
            Four Pillars of the Atelier
          </h2>
        </div>
        <p className="max-w-[40ch] text-sm leading-relaxed text-[#675D54]">
          Each discipline is executed by dedicated master artisans in small
          seasonal runs.
        </p>
      </div>

      {/* Full-bleed edge-to-edge 12-col bento grid, zero outer padding, sharp 1px hairlines */}
      <div className="grid w-full grid-cols-1 gap-px bg-[#1E1916]/15 md:grid-cols-12">
        {BENTO_PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => onExplorePillar(pillar.category, pillar.lookIndex)}
            className={`group relative isolate min-h-[260px] overflow-hidden bg-[#120F0D] text-left sm:min-h-[320px] md:min-h-[420px] ${pillar.spanClass}`}
          >
            <img
              src={pillar.image}
              alt={pillar.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />

            {/* Default dark gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120F0D]/88 via-[#120F0D]/28 to-transparent transition-opacity duration-500 group-hover:opacity-0"
            />

            {/* Frosted glass overlay on hover */}
            <div
              aria-hidden="true"
              className="bento-frost-glass pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Gold hairline inset on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-[#DFB253]/0 transition-all duration-500 group-hover:inset-5 group-hover:border-[#DFB253]/55"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-8 md:p-11">
              <div className="flex items-center justify-between">
                <span className="micro-label border border-white/25 bg-[#120F0D]/55 px-3.5 py-1 text-[#DFB253] backdrop-blur-md">
                  {pillar.category}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-white/10 text-[#FAF6EE] backdrop-blur-md transition-all duration-300 group-hover:border-[#DFB253] group-hover:bg-[#DFB253] group-hover:text-[#120F0D]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div>
                <h3 className="font-editorial text-3xl text-[#FAF6EE] md:text-5xl">
                  {pillar.title}
                </h3>
                <p className="mt-2 max-w-[38ch] text-sm text-[#FAF6EE]/80">
                  {pillar.subtitle}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
