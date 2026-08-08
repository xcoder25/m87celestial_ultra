'use client';

import { useEffect, useState } from 'react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

  useEffect(() => {
    // Phase 1: fade in (0 → 0.6s)
    const holdTimer = setTimeout(() => setPhase('hold'), 600);
    // Phase 2: hold (0.6s → 2.4s)
    const outTimer = setTimeout(() => setPhase('out'), 2400);
    // Phase 3: fade out (2.4s → 3.2s), then call onComplete
    const doneTimer = setTimeout(() => onComplete(), 3300);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(outTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-space-black transition-opacity duration-700 ${
        phase === 'in' ? 'opacity-0' : phase === 'hold' ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Radial glow behind logo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-energy/10 rounded-full blur-[120px]" />
      </div>

      {/* Animated ring */}
      <div
        className={`relative w-40 h-40 rounded-full transition-all duration-700 ${
          phase === 'hold' ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-2 border-orange-energy/30 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-2 rounded-full border border-orange-energy/15 animate-spin" style={{ animationDuration: '5s', animationDirection: 'reverse' }} />

        {/* Logo */}
        <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-orange-energy/40 shadow-[0_0_40px_rgba(255,122,26,0.3)]">
          <img
            src="/m87deep.jpg"
            alt="M87 Intelligence"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Brand text */}
      <div
        className={`mt-8 text-center transition-all duration-700 delay-200 ${
          phase === 'hold' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="text-3xl font-display font-bold tracking-[0.3em] text-cosmic-white uppercase">
          M87
        </div>
        <div className="text-xs font-mono tracking-[0.5em] text-cosmic-white/50 uppercase mt-1">
          Intelligence
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="w-1 h-1 rounded-full bg-orange-energy animate-pulse" />
          <span className="text-[10px] font-mono text-orange-energy/70 tracking-widest uppercase">
            Initializing Sovereign Systems
          </span>
          <span className="w-1 h-1 rounded-full bg-orange-energy animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
      </div>

      {/* Bottom progress bar */}
      <div
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 w-48 h-px bg-white/5 overflow-hidden transition-opacity duration-300 ${
          phase === 'hold' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-full bg-orange-energy transition-all ease-linear"
          style={{ width: phase === 'hold' ? '100%' : '0%', transitionDuration: '1800ms' }}
        />
      </div>
    </div>
  );
}
