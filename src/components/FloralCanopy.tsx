import React, { memo, useEffect, useId, useState } from 'react';
import { FLORAL_CANOPY_IMAGES, FloralThemeKey } from '../data/wardrobeData';

interface FloralCanopyProps {
  theme: FloralThemeKey;
  isBursting?: boolean;
}

const ACCENT_PALETTES: Record<
  FloralThemeKey,
  { glow: string; bead: string; petalPrimary: string; petalSecondary: string; leaf: string }
> = {
  royal: {
    glow: 'rgba(233, 193, 120, 0.22)',
    bead: '#E9C178',
    petalPrimary: '#D99B9F',
    petalSecondary: '#FFF8EE',
    leaf: '#5F714C',
  },
  mehendi: {
    glow: 'rgba(157, 177, 140, 0.22)',
    bead: '#E9C178',
    petalPrimary: '#B8CFA4',
    petalSecondary: '#FFF8EE',
    leaf: '#4E6B42',
  },
  haldi: {
    glow: 'rgba(240, 185, 58, 0.26)',
    bead: '#F3C759',
    petalPrimary: '#E8A825',
    petalSecondary: '#FFF4CE',
    leaf: '#55733D',
  },
  sangeet: {
    glow: 'rgba(233, 193, 120, 0.26)',
    bead: '#E9C178',
    petalPrimary: '#E3B2AE',
    petalSecondary: '#F2E2D2',
    leaf: '#5B6A49',
  },
  wedding: {
    glow: 'rgba(233, 193, 120, 0.28)',
    bead: '#E9C178',
    petalPrimary: '#9E314D',
    petalSecondary: '#EBBEC2',
    leaf: '#4F6342',
  },
  finale: {
    glow: 'rgba(233, 193, 120, 0.26)',
    bead: '#E9C178',
    petalPrimary: '#C96D7B',
    petalSecondary: '#FFF8EE',
    leaf: '#556847',
  },
};

export const FloralCanopy: React.FC<FloralCanopyProps> = memo(
  ({ theme, isBursting = false }) => {
    const [imgFailed, setImgFailed] = useState(false);
    const gradientId = useId();
    const canopy = FLORAL_CANOPY_IMAGES[theme];
    const palette = ACCENT_PALETTES[theme];

    useEffect(() => {
      setImgFailed(false);
    }, [canopy.url]);

    return (
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-0 z-10 overflow-hidden h-[185px] sm:h-[230px] lg:h-[265px]"
        aria-hidden="true"
      >
        {/* Warm golden overhead mandap glow */}
        <div
          className="absolute inset-x-0 top-0 h-full"
          style={{
            background: `radial-gradient(ellipse 75% 85% at 50% 0%, ${palette.glow} 0%, transparent 72%)`,
          }}
        />

        {/* Photorealistic Luxury Floral Canopy Installation */}
        {!imgFailed ? (
          <div
            className={`relative w-full h-full flex justify-center ${
              isBursting ? 'canopy-reveal-burst' : 'canopy-breeze'
            }`}
          >
            <img
              src={canopy.url}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full max-w-[1440px] h-full object-cover object-top canopy-mask opacity-95 transition-opacity duration-300"
            />
          </div>
        ) : (
          /* Graceful Layered Botanical SVG Fallback */
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="xMidYMin slice"
            className={`w-full h-full ${isBursting ? 'canopy-reveal-burst' : 'canopy-breeze'}`}
          >
            <defs>
              <radialGradient id={gradientId} cx="50%" cy="0%" r="85%">
                <stop offset="0%" stopColor={palette.petalSecondary} stopOpacity="0.9" />
                <stop offset="55%" stopColor={palette.petalPrimary} stopOpacity="0.85" />
                <stop offset="100%" stopColor="#32101F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M0,0 L1200,0 L1200,150 Q1020,210 860,120 Q600,175 340,120 Q180,210 0,150 Z"
              fill={`url(#${gradientId})`}
            />
          </svg>
        )}

        {/* Hanging Delicate Jasmine & Gold Bead Strands extending down from corners */}
        <div className="absolute top-0 left-2 sm:left-8 lg:left-16 flex gap-2 sm:gap-4 garland-sway">
          {[122, 160, 108].map((len, idx) => (
            <svg
              key={`l-mogra-${idx}`}
              width="14"
              height={len}
              viewBox={`0 0 14 ${len}`}
              className="opacity-90"
            >
              <line
                x1="7"
                y1="0"
                x2="7"
                y2={len - 10}
                stroke={palette.bead}
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />
              {Array.from({ length: Math.floor((len - 24) / 14) }).map((_, bIdx) => (
                <g key={bIdx} transform={`translate(7, ${14 + bIdx * 14})`}>
                  <ellipse cx="-2.2" cy="0" rx="2.3" ry="3.4" fill="#FFF8EE" opacity="0.92" />
                  <ellipse cx="2.2" cy="0" rx="2.3" ry="3.4" fill="#F2E2D2" opacity="0.92" />
                  <circle cx="0" cy="4.2" r="1.4" fill={palette.bead} />
                </g>
              ))}
              <circle cx="7" cy={len - 7} r="3.2" fill={palette.bead} />
            </svg>
          ))}
        </div>

        <div
          className="absolute top-0 right-2 sm:right-8 lg:right-16 flex gap-2 sm:gap-4 garland-sway"
          style={{ animationDelay: '1.2s' }}
        >
          {[108, 160, 122].map((len, idx) => (
            <svg
              key={`r-mogra-${idx}`}
              width="14"
              height={len}
              viewBox={`0 0 14 ${len}`}
              className="opacity-90"
            >
              <line
                x1="7"
                y1="0"
                x2="7"
                y2={len - 10}
                stroke={palette.bead}
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />
              {Array.from({ length: Math.floor((len - 24) / 14) }).map((_, bIdx) => (
                <g key={bIdx} transform={`translate(7, ${14 + bIdx * 14})`}>
                  <ellipse cx="-2.2" cy="0" rx="2.3" ry="3.4" fill="#FFF8EE" opacity="0.92" />
                  <ellipse cx="2.2" cy="0" rx="2.3" ry="3.4" fill="#F2E2D2" opacity="0.92" />
                  <circle cx="0" cy="4.2" r="1.4" fill={palette.bead} />
                </g>
              ))}
              <circle cx="7" cy={len - 7} r="3.2" fill={palette.bead} />
            </svg>
          ))}
        </div>
      </div>
    );
  }
);

FloralCanopy.displayName = 'FloralCanopy';
