import { COUTURE_LOOKS } from '../data/showcase';

interface LookbookFilmstripProps {
  activeLookIndex: number;
  onSelectLook: (index: number) => void;
}

export function LookbookFilmstrip({
  activeLookIndex,
  onSelectLook,
}: LookbookFilmstripProps) {
  return (
    <section
      aria-label="Couture Lookbook Filmstrip"
      className="w-full border-b border-[#1E1916]/12 bg-[#FAF6EE]"
    >
      <div className="flex w-full items-end justify-between border-b border-[#1E1916]/12 px-5 py-7 sm:px-6 sm:py-8 md:px-14">
        <div>
          <p className="micro-label text-[#B88728]">Lookbook Index</p>
          <h2 className="font-editorial mt-1 text-3xl text-[#120F0D] md:text-4xl">
            Every Silhouette at a Glance
          </h2>
        </div>
        <span className="micro-label text-[#675D54]">
          01 — 0{COUTURE_LOOKS.length}
        </span>
      </div>

      {/* Edge-to-edge sharp filmstrip: horizontal snap-scroll on mobile, 6-col grid on desktop */}
      <div className="no-scrollbar flex w-full snap-x snap-mandatory gap-px overflow-x-auto bg-[#1E1916]/15 lg:grid lg:grid-cols-6 lg:overflow-visible">
        {COUTURE_LOOKS.map((look, idx) => {
          const active = idx === activeLookIndex;
          return (
            <button
              key={look.id}
              type="button"
              onClick={() => onSelectLook(idx)}
              className="group relative flex w-[66vw] shrink-0 snap-start flex-col overflow-hidden bg-[#FAF6EE] text-left sm:w-[40vw] lg:w-auto lg:shrink"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#120F0D]">
                <img
                  src={look.lookImage}
                  alt={look.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                />
                <img
                  src={look.macroImage}
                  alt={look.macroAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
                />
              </div>

              <div className="relative bg-[#FAF6EE] p-4 transition-colors duration-300 group-hover:bg-[#120F0D] group-hover:text-[#FAF6EE]">
                <p className="text-[10px] font-medium tracking-[0.2em] text-[#8B1E24] uppercase transition-colors group-hover:text-[#DFB253]">
                  0{idx + 1} · {look.category}
                </p>
                <p className="font-editorial mt-0.5 text-2xl leading-tight">
                  {look.name}
                </p>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-all duration-300 ${
                    active
                      ? 'bg-[#B88728]'
                      : 'bg-transparent group-hover:bg-[#DFB253]'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
