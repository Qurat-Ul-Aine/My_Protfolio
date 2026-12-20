import { useCallback, useEffect, useRef, useState } from 'react';

interface LampPullCordProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

const PULL_THRESHOLD = 18;
const MAX_PULL = 40;

export function LampPullCord({ theme, onToggle }: LampPullCordProps) {
  const [pullY, setPullY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [flashGlow, setFlashGlow] = useState(false);

  const dragStartYRef = useRef<number | null>(null);
  const pulledPastThresholdRef = useRef(false);
  const didDragMoveRef = useRef(false);
  const snapTimerRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);

  const isLight = theme === 'light';

  const triggerToggleWithSpring = useCallback(() => {
    onToggle();
    setFlashGlow(true);
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setFlashGlow(false), 380);
  }, [onToggle]);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current !== null) window.clearTimeout(snapTimerRef.current);
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    pulledPastThresholdRef.current = false;
    didDragMoveRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const delta = e.clientY - dragStartYRef.current;
    if (Math.abs(delta) > 3) {
      didDragMoveRef.current = true;
    }
    const clamped = Math.max(0, Math.min(MAX_PULL, delta));
    setPullY(clamped);

    if (clamped >= PULL_THRESHOLD && !pulledPastThresholdRef.current) {
      pulledPastThresholdRef.current = true;
    }
  };

  const finishPull = () => {
    if (dragStartYRef.current === null) return;
    dragStartYRef.current = null;
    setIsDragging(false);

    if (pulledPastThresholdRef.current) {
      triggerToggleWithSpring();
      setPullY(0);
    } else if (!didDragMoveRef.current) {
      setPullY(24);
      if (snapTimerRef.current !== null) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        triggerToggleWithSpring();
        setPullY(0);
      }, 130);
    } else {
      setPullY(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setPullY(24);
      if (snapTimerRef.current !== null) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        triggerToggleWithSpring();
        setPullY(0);
      }, 130);
    }
  };

  const cordHeight = 52 + pullY;
  const labelText = isLight ? 'Pull cord for dark mode' : 'Pull cord for light mode';

  return (
    <div
      className="fixed top-[72px] sm:top-[78px] right-3 sm:right-6 z-40 flex flex-col items-end select-none no-print"
      aria-label="Theme lamp switch"
    >
      <div className="relative flex flex-col items-center">
        <div aria-hidden="true" className="relative flex flex-col items-center">
          <div className="flex items-center justify-end w-12">
            <div className="h-[2px] w-7 bg-[var(--border-bright)] rounded-full" />
            <div className="h-3 w-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface-solid)]" />
          </div>

          <div className="relative -mt-1 flex flex-col items-center">
            <svg
              width="44"
              height="26"
              viewBox="0 0 44 26"
              fill="none"
              className="overflow-visible drop-shadow-[0_4px_12px_rgba(139,92,246,0.22)]"
            >
              {(isLight || flashGlow) && (
                <polygon
                  points="10,22 34,22 48,68 -4,68"
                  fill="url(#lamp-beam-grad)"
                  className="pointer-events-none transition-opacity duration-300"
                />
              )}
              <defs>
                <linearGradient id="lamp-beam-grad" x1="22" y1="22" x2="22" y2="68" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={isLight ? 'rgba(250, 204, 21, 0.34)' : 'rgba(139, 92, 246, 0.34)'} />
                  <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
                </linearGradient>
              </defs>

              <rect
                x="18"
                y="0"
                width="8"
                height="4"
                rx="1.5"
                fill="var(--accent)"
                stroke="var(--lamp-stroke)"
                strokeWidth="1.4"
              />
              <path
                d="M13 4 H31 L39 21 H5 L13 4 Z"
                fill="var(--lamp-shade)"
                stroke="var(--lamp-stroke)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M15.5 7 L10.5 18"
                stroke={isLight ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.24)'}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle
                cx="22"
                cy="22"
                r="4.2"
                fill={isLight ? '#FDE047' : '#26243D'}
                stroke="var(--lamp-stroke)"
                strokeWidth="1.35"
              />
            </svg>
          </div>
        </div>

        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPull}
          onPointerCancel={finishPull}
          onKeyDown={handleKeyDown}
          aria-label={labelText}
          aria-pressed={isLight}
          title={labelText}
          className="group relative -mt-0.5 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none px-3 pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-xl"
        >
          <div
            className={`relative flex flex-col items-center justify-between ${
              isDragging
                ? ''
                : 'transition-[height] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]'
            } lamp-cord-sway`}
            style={{ height: `${cordHeight}px` }}
          >
            <div
              aria-hidden="true"
              className="w-[2px] flex-1 rounded-full bg-[var(--lamp-cord)]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, var(--lamp-cord) 0px, var(--lamp-cord) 4px, transparent 4px, transparent 6px)',
              }}
            />

            <span
              aria-hidden="true"
              className={`relative flex h-6 w-4 items-center justify-center rounded-full border border-[var(--lamp-stroke)] transition-transform duration-150 ${
                isLight
                  ? 'bg-[#171528] text-white shadow-[0_4px_14px_rgba(109,40,217,0.35)]'
                  : 'bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9] text-white shadow-[0_4px_14px_rgba(139,92,246,0.5)]'
              } ${
                pullY >= PULL_THRESHOLD
                  ? 'scale-110'
                  : 'group-hover:scale-105'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
            </span>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full top-6 mr-1.5 hidden sm:inline-flex items-center rounded-lg border border-[var(--border-bright)]/50 bg-[var(--modal-bg)] backdrop-blur-xl px-2.5 py-1 text-[11px] font-mono text-[var(--text)] opacity-0 shadow-[0_8px_22px_-6px_var(--glass-glow)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 whitespace-nowrap"
          >
            {isLight ? 'Pull → Dark' : 'Pull → Light'}
          </span>
        </button>
      </div>
    </div>
  );
}
