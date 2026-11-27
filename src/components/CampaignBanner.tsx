import { Sparkles } from 'lucide-react';

export function CampaignBanner() {
  return (
    <section
      id="campaign"
      className="group relative w-full overflow-hidden border-b border-white/10 bg-[#120F0D]"
    >
      <div className="relative h-[380px] w-full overflow-hidden sm:h-[460px] md:h-[600px]">
        <img
          src="/media/campaign-banner.png"
          alt="Master artisan hands tying microscopic bandhani knots on crimson pure silk beside antique gold zari spools"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/90 via-[#120F0D]/30 to-transparent transition-opacity duration-500 group-hover:opacity-85"
        />

        {/* Subtle inset hairline frame that illuminates on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-[#DFB253]/0 transition-all duration-700 group-hover:inset-6 group-hover:border-[#DFB253]/45"
        />

        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 px-5 py-8 sm:px-6 sm:py-10 md:flex-row md:items-end md:px-14 md:py-14">
          <div className="max-w-[560px]">
            <p className="micro-label inline-flex items-center gap-2 text-[#DFB253]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>The 40,000-Knot Standard</span>
            </p>
            <h2 className="font-editorial mt-2.5 text-3xl leading-[1.04] text-[#FAF6EE] sm:text-4xl md:mt-3 md:text-6xl">
              Nothing machine-stamped.
              <br />
              <em>Every motif tied by hand.</em>
            </h2>
          </div>

          <a
            href="#runway"
            className="knots-gold-cta inline-flex w-fit items-center border border-[#DFB253]/60 bg-[#120F0D]/75 px-7 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#FAF6EE] uppercase backdrop-blur-md transition-colors hover:border-[#DFB253] hover:bg-[#DFB253] hover:text-[#120F0D]"
          >
            Inspect the Collection
          </a>
        </div>
      </div>
    </section>
  );
}
