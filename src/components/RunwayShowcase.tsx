import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageCircle,
} from 'lucide-react';
import {
  COUTURE_LOOKS,
  getWhatsAppUrl,
  type LookCategory,
} from '../data/showcase';

interface RunwayShowcaseProps {
  activeLookIndex: number;
  activeCategory: LookCategory;
  onSelectLook: (index: number) => void;
  onSelectCategory: (cat: LookCategory) => void;
}

const CATEGORIES: LookCategory[] = [
  'All',
  'Bridal',
  'Bandhani',
  'Chikankari',
  'Zardozi',
];

export function RunwayShowcase({
  activeLookIndex,
  activeCategory,
  onSelectLook,
  onSelectCategory,
}: RunwayShowcaseProps) {
  const [lockedMacro, setLockedMacro] = useState(false);

  const filteredIndices = COUTURE_LOOKS.map((look, idx) => ({ look, idx }))
    .filter(
      ({ look }) => activeCategory === 'All' || look.category === activeCategory,
    )
    .map(({ idx }) => idx);

  const currentIdx = filteredIndices.includes(activeLookIndex)
    ? activeLookIndex
    : (filteredIndices[0] ?? 0);

  const look = COUTURE_LOOKS[currentIdx] ?? COUTURE_LOOKS[0];

  useEffect(() => {
    setLockedMacro(false);
  }, [currentIdx]);

  const posInFilter = filteredIndices.indexOf(currentIdx);
  const goPrev = () => {
    if (!filteredIndices.length) return;
    const prevPos =
      (posInFilter - 1 + filteredIndices.length) % filteredIndices.length;
    onSelectLook(filteredIndices[prevPos]);
  };
  const goNext = () => {
    if (!filteredIndices.length) return;
    const nextPos = (posInFilter + 1) % filteredIndices.length;
    onSelectLook(filteredIndices[nextPos]);
  };

  const whatsappPieceUrl = getWhatsAppUrl(
    `Hi Knots Official — I'd love to enquire about "${look.name} (${look.type})".`,
  );

  return (
    <section
      id="runway"
      aria-labelledby="runway-heading"
      className="w-full scroll-mt-16 border-b border-[#1E1916]/12 bg-[#FAF6EE]"
    >
      {/* Full-width edge-to-edge header bar */}
      <div className="flex w-full flex-col justify-between gap-5 border-b border-[#1E1916]/12 px-5 py-8 sm:px-6 sm:py-10 md:px-14 lg:flex-row lg:items-end">
        <div>
          <p className="micro-label text-[#8B1E24]">
            Interactive Couture Runway
          </p>
          <h2
            id="runway-heading"
            className="font-editorial mt-2 text-3xl leading-[1.02] text-[#120F0D] sm:text-4xl md:text-6xl"
          >
            The Atelier Showcase
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter looks by craft"
          className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectCategory(cat)}
                className={`shrink-0 px-4 py-2 text-[10.5px] font-medium tracking-[0.18em] uppercase transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-[11px] ${
                  active
                    ? 'bg-[#120F0D] text-[#FAF6EE]'
                    : 'border border-[#1E1916]/18 bg-transparent text-[#1E1916] hover:border-[#B88728] hover:bg-white/70'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Edge-to-edge 2-column Runway Stage (zero outer padding) */}
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* Left 6 cols: Hover-to-View Macro Craft Portrait */}
        <div
          onClick={() => setLockedMacro((v) => !v)}
          className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden border-b border-[#1E1916]/12 bg-[#120F0D] lg:col-span-6 lg:aspect-auto lg:min-h-[760px] lg:border-r lg:border-b-0"
        >
          {/* Full Silhouette */}
          <img
            src={look.lookImage}
            alt={look.alt}
            className={`h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              lockedMacro
                ? 'scale-105 opacity-0'
                : 'group-hover:scale-105 group-hover:opacity-0'
            }`}
          />

          {/* Macro Craft Detail (Revealed purely on hover or tap) */}
          <img
            src={look.macroImage}
            alt={look.macroAlt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              lockedMacro
                ? 'scale-100 opacity-100'
                : 'scale-110 opacity-0 group-hover:scale-100 group-hover:opacity-100'
            }`}
          />

          {/* Visual-only corner reticle cues */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-6 border transition-all duration-500 ${
              lockedMacro
                ? 'border-[#DFB253]/70'
                : 'border-white/0 group-hover:border-[#DFB253]/65'
            }`}
          />

          {/* Top-left piece tag */}
          <div className="absolute top-6 left-6 z-10">
            <span className="bg-[#120F0D]/80 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-[#DFB253] uppercase backdrop-blur-md">
              {look.tag}
            </span>
          </div>

          {/* Pure visual loupe/layer indicator in bottom-right */}
          <div
            aria-hidden="true"
            className={`absolute right-6 bottom-6 z-10 flex h-12 w-12 items-center justify-center border backdrop-blur-md transition-all duration-500 ${
              lockedMacro
                ? 'border-[#DFB253] bg-[#DFB253] text-[#120F0D]'
                : 'border-white/35 bg-[#120F0D]/60 text-[#FAF6EE] group-hover:border-[#DFB253] group-hover:bg-[#DFB253] group-hover:text-[#120F0D]'
            }`}
          >
            <Layers className="h-4 w-4" />
          </div>
        </div>

        {/* Right 6 cols: Editorial Dossier */}
        <div className="flex flex-col justify-between px-5 py-9 sm:px-6 sm:py-12 md:px-14 md:py-16 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between border-b border-[#1E1916]/12 pb-6">
              <span className="micro-label text-[#B88728]">
                Look {String(posInFilter + 1).padStart(2, '0')} /{' '}
                {String(filteredIndices.length).padStart(2, '0')} · {look.category}
              </span>

              <div className="flex items-center">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous look"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#1E1916]/20 text-[#120F0D] transition-colors hover:bg-[#120F0D] hover:text-[#FAF6EE]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next look"
                  className="-ml-px inline-flex h-11 w-11 items-center justify-center border border-[#1E1916]/20 text-[#120F0D] transition-colors hover:bg-[#120F0D] hover:text-[#FAF6EE]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3 className="font-editorial mt-8 text-5xl leading-[0.96] text-[#120F0D] md:text-7xl">
              {look.name}
            </h3>
            <p className="mt-2 text-lg font-medium text-[#675D54]">
              {look.type}
            </p>

            <p className="mt-6 max-w-[50ch] text-[16px] leading-[1.75] text-[#1E1916]/85">
              {look.story}
            </p>

            {/* Craft Specification Grid */}
            <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-[#1E1916]/12 py-6 sm:mt-10 sm:gap-6 sm:py-7">
              <div>
                <dt className="micro-label text-[#675D54]">Cloth &amp; Weave</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#120F0D]">
                  {look.fabric}
                </dd>
              </div>
              <div>
                <dt className="micro-label text-[#675D54]">Palette</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#120F0D]">
                  {look.colorway}
                </dd>
              </div>
              <div>
                <dt className="micro-label text-[#675D54]">Handwork</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#120F0D]">
                  {look.craftSpec}
                </dd>
              </div>
              <div>
                <dt className="micro-label text-[#675D54]">Atelier Window</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#8B1E24]">
                  {look.timeline}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={whatsappPieceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="knots-gold-cta inline-flex w-full items-center justify-center gap-2.5 bg-[#120F0D] px-8 py-4 text-[11px] font-semibold tracking-[0.2em] text-[#FAF6EE] uppercase sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#DFB253]" />
              <span>Enquire About {look.name}</span>
            </a>

            {/* Visual toggle for touch / keyboard users */}
            <button
              type="button"
              onClick={() => setLockedMacro((v) => !v)}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#1E1916]/25 px-6 py-4 text-[11px] font-medium tracking-[0.18em] text-[#120F0D] uppercase transition-colors hover:border-[#B88728] hover:bg-[#F2EAE0] sm:w-auto"
            >
              <Layers className="h-3.5 w-3.5 text-[#B88728]" />
              <span>{lockedMacro ? 'Silhouette' : 'Macro Weave'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
