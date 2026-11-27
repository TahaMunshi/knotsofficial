import { useEffect, useState } from 'react';
import { BRAND } from '../data/showcase';

export function Preloader() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>('visible');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('done');
      return;
    }

    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 850);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1450);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#120F0D] text-[#FAF6EE] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'leaving' ? 'pointer-events-none -translate-y-4 opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#DFB253]/40 p-1.5 shadow-[0_0_40px_rgba(223,178,83,0.18)]">
          <img
            src="/media/logo-mark.png"
            alt=""
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <div>
          <p className="font-editorial text-3xl tracking-[0.04em] text-[#FAF6EE]">
            {BRAND.name}
          </p>
          <p className="micro-label mt-2 text-[#DFB253]/85">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </div>
  );
}
