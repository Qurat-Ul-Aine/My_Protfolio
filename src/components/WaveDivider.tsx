import { useId } from 'react';

interface WaveDividerProps {
  direction: 'dark-to-light' | 'light-to-dark';
}

export function WaveDivider({ direction }: WaveDividerProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `wave-grad-${uid}`;

  if (direction === 'dark-to-light') {
    return (
      <div aria-hidden="true" className="relative w-full overflow-hidden leading-none select-none -mb-px">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-14 sm:h-20 lg:h-24 w-full"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#7C5CFF" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#F472B6" stopOpacity="0.26" />
            </linearGradient>
          </defs>

          {/* Translucent gradient accent wave */}
          <path
            d="M0,48 C260,98 520,8 840,56 C1080,92 1280,26 1440,42 L1440,110 L0,110 Z"
            fill={`url(#${gradId})`}
          />

          {/* Primary #F4F1FF foreground wave */}
          <path
            d="M0,66 C300,14 600,104 940,52 C1160,18 1320,76 1440,58 L1440,110 L0,110 Z"
            fill="#F4F1FF"
          />
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="relative w-full overflow-hidden leading-none select-none -mt-px">
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block h-14 sm:h-20 lg:h-24 w-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.26" />
            <stop offset="50%" stopColor="#7C5CFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Translucent gradient shadow ribbon underneath the light wave */}
        <path
          d="M0,0 L1440,0 L1440,56 C1220,100 980,22 680,74 C400,122 180,32 0,68 Z"
          fill={`url(#${gradId})`}
        />

        {/* #F4F1FF top wave */}
        <path
          d="M0,0 L1440,0 L1440,40 C1180,84 900,8 620,58 C360,104 160,18 0,48 Z"
          fill="#F4F1FF"
        />
      </svg>
    </div>
  );
}
