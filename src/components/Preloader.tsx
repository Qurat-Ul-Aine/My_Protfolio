import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';

export function Preloader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setGone(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1200);

    const removeTimer = window.setTimeout(() => {
      setGone(true);
    }, 1700);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#07070D] transition-opacity duration-500 ease-out pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center px-6">
        <p className="font-display-anton text-4xl sm:text-6xl uppercase tracking-wide gradient-text">
          {profile.name}
        </p>
      </div>
    </div>
  );
}
