import { RefObject } from 'react';

export interface AvatarProps {
  headPivotRef?: RefObject<SVGGElement | null>;
  pupilsRef?: RefObject<SVGGElement | null>;
  eyelidsRef?: RefObject<SVGGElement | null>;
  armWaveRef?: RefObject<SVGGElement | null>;
  mouthClosedRef?: RefObject<SVGPathElement | null>;
  mouthOpenRef?: RefObject<SVGGElement | null>;
  isWaving?: boolean;
  isGesturing?: boolean;
  isBlinking?: boolean;
  isNodding?: boolean;
  className?: string;
}

export function Avatar({
  headPivotRef,
  pupilsRef,
  eyelidsRef,
  armWaveRef,
  mouthClosedRef,
  mouthOpenRef,
  isWaving = false,
  isGesturing = false,
  isBlinking = false,
  isNodding = false,
  className = '',
}: AvatarProps) {
  return (
    <svg
      viewBox="0 0 320 340"
      width="320"
      height="340"
      role="img"
      aria-label="Illustrated flat vector portrait of Qurat Ul Ain, Full Stack Developer, wearing a dark charcoal hijab and tailored black blazer"
      className={`select-none overflow-visible ${className}`}
    >
      <defs>
        <clipPath id="avatar-left-eye-clip">
          <ellipse cx="137" cy="140" rx="11.5" ry="7.5" />
        </clipPath>
        <clipPath id="avatar-right-eye-clip">
          <ellipse cx="183" cy="140" rx="11.5" ry="7.5" />
        </clipPath>
        <radialGradient id="avatar-bg-glow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#7C5CFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle ambient backdrop disc */}
      <circle cx="160" cy="168" r="144" fill="url(#avatar-bg-glow)" aria-hidden="true" />
      <circle
        cx="160"
        cy="170"
        r="122"
        fill="#12151C"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1.25"
        aria-hidden="true"
      />

      {/* Half-body tailored blazer & torso */}
      <g id="body" aria-hidden="true">
        {/* Left & right shoulders */}
        <path
          d="M72 326 C74 268, 96 238, 128 230 L192 230 C224 238, 246 268, 248 326 Z"
          fill="#181C26"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.2"
        />
        {/* Inner dark blouse */}
        <path d="M132 230 L188 230 L178 326 L142 326 Z" fill="#0B0D12" />
        {/* Blazer lapels */}
        <path
          d="M126 231 L147 298 L131 298 L114 246 Z"
          fill="#222836"
        />
        <path
          d="M194 231 L173 298 L189 298 L206 246 Z"
          fill="#222836"
        />
        {/* Subtle violet accent pin on lapel */}
        <circle cx="195" cy="264" r="3.2" fill="#7C5CFF" />
        {/* Resting left forearm */}
        <path
          d="M72 326 C74 294, 86 274, 102 276 L112 326 Z"
          fill="#151923"
        />
      </g>

      {/* Waving arm & hand */}
      <g
        id="arm-wave"
        ref={armWaveRef}
        aria-hidden="true"
        className={
          isWaving
            ? 'avatar-arm-wave'
            : isGesturing
              ? 'avatar-arm-gesture'
              : 'avatar-arm-rest'
        }
        style={{ transformOrigin: '232px 268px', transformBox: 'view-box' }}
      >
        {/* Sleeve */}
        <path
          d="M214 266 C234 264, 250 246, 258 214 L276 218 C270 262, 248 286, 222 288 Z"
          fill="#181C26"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1.2"
        />
        {/* Cuff */}
        <path
          d="M256 214 L277 219 L275 227 L254 222 Z"
          fill="#262C3B"
        />
        {/* Hand */}
        <path
          d="M258 215 C256 202, 260 190, 265 188 C268 187, 270 194, 269 201 C271 190, 275 183, 279 185 C282 186, 281 196, 279 203 C282 194, 286 190, 289 192 C292 194, 288 205, 285 212 C282 218, 276 221, 267 220 Z"
          fill="#F5D3C0"
        />
        {/* Thumb */}
        <path
          d="M259 212 C254 206, 251 199, 255 196 C258 194, 262 201, 264 207 Z"
          fill="#ECC2AC"
        />
      </g>

      {/* Head & Hijab tilt pivot */}
      <g
        ref={headPivotRef}
        className={isNodding ? 'avatar-head-nod' : undefined}
        style={{
          transformOrigin: '160px 212px',
          transformBox: 'view-box',
          transform:
            'rotate(var(--avatar-head-rot, 0deg)) translate3d(var(--avatar-head-tx, 0px), var(--avatar-head-ty, 0px), 0)',
        }}
      >
        {/* Hijab / Hair outer wrap and shoulder drape */}
        <g id="hair" aria-hidden="true">
          {/* Outer silhouette */}
          <path
            d="M160 56 C112 56, 88 96, 90 152 C91 186, 96 214, 114 236 C128 248, 146 254, 162 254 C180 254, 198 246, 210 232 C226 212, 229 184, 230 152 C232 96, 208 56, 160 56 Z"
            fill="#1E232E"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.2"
          />
          {/* Inner hijab wrap folds */}
          <path
            d="M108 106 C100 138, 102 184, 122 222 C136 244, 178 248, 198 228 C172 232, 146 224, 130 202 C116 182, 112 142, 118 108 Z"
            fill="#151923"
          />
          {/* Top crown fold highlight */}
          <path
            d="M120 82 C138 68, 182 68, 200 84 C184 78, 138 78, 120 82 Z"
            fill="#2B3140"
          />
          {/* Right drape fold */}
          <path
            d="M210 120 C216 154, 212 198, 192 230 C206 222, 218 196, 220 154 Z"
            fill="#151923"
          />
        </g>

        {/* Face, features, brows, eyes, mouth */}
        <g id="head">
          {/* Subtle neck shadow */}
          <path d="M142 194 L178 194 L174 222 L146 222 Z" fill="#E4B8A2" aria-hidden="true" />

          {/* Hijab inner under-cap rim */}
          <path
            d="M114 128 C114 90, 206 90, 206 128 C194 108, 126 108, 114 128 Z"
            fill="#12151C"
            aria-hidden="true"
          />

          {/* Face shape */}
          <path
            d="M115 130 C115 102, 205 102, 205 130 C205 168, 186 202, 160 204 C134 202, 115 168, 115 130 Z"
            fill="#F6D5C3"
          />

          {/* Subtle cheekbone warmth */}
          <ellipse cx="131" cy="160" rx="10" ry="5.5" fill="#EA9E92" opacity="0.28" aria-hidden="true" />
          <ellipse cx="189" cy="160" rx="10" ry="5.5" fill="#EA9E92" opacity="0.28" aria-hidden="true" />

          {/* Subtle nose */}
          <path
            d="M160 144 C159 154, 158 159, 162 162 C164 163, 166 162, 166 160"
            fill="none"
            stroke="#D6A28B"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          />

          {/* Brows */}
          <g id="brows" aria-hidden="true">
            <path
              d="M124 127 Q137 122 149 127"
              fill="none"
              stroke="#262A36"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M171 127 Q183 122 196 127"
              fill="none"
              stroke="#262A36"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>

          {/* Eye whites */}
          <g id="eye-whites" aria-hidden="true">
            <ellipse cx="137" cy="140" rx="11.5" ry="7.5" fill="#F8FAFC" />
            <ellipse cx="183" cy="140" rx="11.5" ry="7.5" fill="#F8FAFC" />
          </g>

          {/* Pupils (clipped inside eye whites, shifted up to ~4px via CSS vars) */}
          <g id="pupils" aria-hidden="true">
            <g clipPath="url(#avatar-left-eye-clip)">
              <g
                ref={pupilsRef}
                style={{
                  transform:
                    'translate3d(var(--avatar-pupil-x, 0px), var(--avatar-pupil-y, 0px), 0)',
                }}
              >
                <circle cx="137" cy="140" r="5.3" fill="#1F2430" />
                <circle cx="137" cy="140" r="2.6" fill="#0B0D12" />
                <circle cx="139" cy="138.2" r="1.4" fill="#FFFFFF" />
              </g>
            </g>

            <g clipPath="url(#avatar-right-eye-clip)">
              <g
                style={{
                  transform:
                    'translate3d(var(--avatar-pupil-x, 0px), var(--avatar-pupil-y, 0px), 0)',
                }}
              >
                <circle cx="183" cy="140" r="5.3" fill="#1F2430" />
                <circle cx="183" cy="140" r="2.6" fill="#0B0D12" />
                <circle cx="185" cy="138.2" r="1.4" fill="#FFFFFF" />
              </g>
            </g>
          </g>

          {/* Upper lash lines */}
          <path
            d="M125 138 Q137 131 149 138"
            fill="none"
            stroke="#1A1D26"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          />
          <path
            d="M171 138 Q183 131 195 138"
            fill="none"
            stroke="#1A1D26"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          />

          {/* Eyelids for random 3-5s blink */}
          <g
            id="eyelids"
            ref={eyelidsRef}
            aria-hidden="true"
            style={{
              opacity: isBlinking ? 1 : 0,
              transition: 'opacity 60ms linear',
            }}
          >
            <g clipPath="url(#avatar-left-eye-clip)">
              <rect x="124" y="131" width="26" height="18" fill="#F0C7B3" />
              <path
                d="M125 141 Q137 145 149 141"
                fill="none"
                stroke="#1A1D26"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
            <g clipPath="url(#avatar-right-eye-clip)">
              <rect x="170" y="131" width="26" height="18" fill="#F0C7B3" />
              <path
                d="M171 141 Q183 145 195 141"
                fill="none"
                stroke="#1A1D26"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Mouth: closed smile + open speaking shapes */}
          <g id="mouth" aria-hidden="true">
            <path
              ref={mouthClosedRef}
              d="M148 175 Q160 183 172 175"
              fill="none"
              stroke="#9E4A52"
              strokeWidth="2.6"
              strokeLinecap="round"
              style={{ opacity: 1 }}
            />

            <g
              ref={mouthOpenRef}
              style={{
                opacity: 0,
                transformOrigin: '160px 176px',
                transformBox: 'view-box',
                transform: 'scaleY(0.2)',
              }}
            >
              <path
                d="M148 174 Q160 172 172 174 Q170 186 160 186 Q150 186 148 174 Z"
                fill="#7D2E38"
              />
              <path
                d="M151 175 Q160 174 169 175 L167 177.5 Q160 178 153 177.5 Z"
                fill="#F8FAFC"
              />
              <ellipse cx="160" cy="183.5" rx="5.5" ry="2.2" fill="#C25964" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
