'use client';

import { useEffect } from 'react';

export default function Confetti() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameId;
    let cancelled = false;
    let confetti;

    import('canvas-confetti').then((module) => {
      if (cancelled) return;
      confetti = module.default;
      const end = Date.now() + 3000;

      (function frame() {
        confetti({ particleCount: 4, angle: 60, spread: 70, origin: { x: 0 } });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 70,
          origin: { x: 1 },
        });
        if (Date.now() < end) frameId = requestAnimationFrame(frame);
      })();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      confetti?.reset();
    };
  }, []);

  return null;
}
