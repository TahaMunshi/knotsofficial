import { useEffect, useState } from 'react';

export function Preloader() {
  const [phase, setPhase] = useState<'forming' | 'final' | 'leaving' | 'done'>('forming');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('done');
      return;
    }

    // 0 -> 1.25s: logo forms; 1.25s -> 1.95s: holds final state; 1.95s -> 2.65s: opens site
    const finalTimer = window.setTimeout(() => setPhase('final'), 1250);
    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 1950);
    const doneTimer = window.setTimeout(() => setPhase('done'), 2650);

    return () => {
      window.clearTimeout(finalTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#120F0D] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'leaving'
          ? 'pointer-events-none -translate-y-6 scale-[1.02] opacity-0'
          : 'opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center px-8">
        {/* Soft golden radial aura behind the forming logo */}
        <div
          className={`pointer-events-none absolute inset-0 rounded-full bg-[#DFB253]/25 blur-3xl transition-all duration-1000 ${
            phase === 'final' ? 'scale-110 opacity-90' : 'scale-75 opacity-45'
          }`}
        />

        {/* Delicate gold ring tracing into place */}
        <div className="animate-logo-ring pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#DFB253]/35 md:h-[340px] md:w-[340px]" />

        {/* Main transparent gold logo forming and locking into final state */}
        <img
          src="/media/logo-main.png"
          alt="Knots Official"
          className={`animate-logo-form relative h-[230px] w-auto object-contain transition-all duration-700 md:h-[290px] ${
            phase === 'final'
              ? 'drop-shadow-[0_0_36px_rgba(223,178,83,0.45)]'
              : 'drop-shadow-[0_0_16px_rgba(223,178,83,0.2)]'
          }`}
        />
      </div>
    </div>
  );
}
