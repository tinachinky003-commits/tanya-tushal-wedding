import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { FloralThemeKey } from '../data/wardrobeData';

interface PalaceArchFrameProps {
  src: string;
  alt: string;
  sillDotsCount?: number;
  hasDiyaGlow?: boolean;
  hasFloralCorners?: boolean;
  archFloralTheme?: FloralThemeKey;
  hasPetals?: boolean;
  brightGoldFrame?: boolean;
  flankingDiyas?: boolean;
  isIlluminated?: boolean;
  className?: string;
}

const ARCH_CORNER_COLORS: Record<
  FloralThemeKey,
  { bloomA: string; bloomB: string; bloomC: string; leaf: string }
> = {
  royal: { bloomA: '#9E314D', bloomB: '#D99EA4', bloomC: '#FFF8EE', leaf: '#556B45' },
  mehendi: { bloomA: '#5F7E4D', bloomB: '#B4CCA0', bloomC: '#FFF8EE', leaf: '#48663B' },
  haldi: { bloomA: '#D98617', bloomB: '#F4BE3B', bloomC: '#FFF5CE', leaf: '#53723C' },
  sangeet: { bloomA: '#7B213C', bloomB: '#E9C178', bloomC: '#F2E2D2', leaf: '#586A48' },
  wedding: { bloomA: '#711D36', bloomB: '#DF9EA6', bloomC: '#FFF8EE', leaf: '#4D6340' },
  finale: { bloomA: '#8E2643', bloomB: '#E5AEB3', bloomC: '#FFF8EE', leaf: '#526845' },
};

const ArchCornerFloralSpray: React.FC<{
  side: 'left' | 'right';
  theme: FloralThemeKey;
}> = ({ side, theme }) => {
  const colors = ARCH_CORNER_COLORS[theme];
  const isLeft = side === 'left';

  return (
    <svg
      width="74"
      height="74"
      viewBox="0 0 74 74"
      className={`pointer-events-none absolute -top-2 ${
        isLeft ? '-left-1.5 sm:-left-2.5' : '-right-1.5 sm:-right-2.5 scale-x-[-1]'
      } w-12 h-12 sm:w-16 sm:h-16 z-10`}
      aria-hidden="true"
    >
      {/* Foliage leaves */}
      <ellipse cx="18" cy="40" rx="11" ry="5" transform="rotate(-55 18 40)" fill={colors.leaf} />
      <ellipse cx="42" cy="18" rx="11" ry="5" transform="rotate(-12 42 18)" fill={colors.leaf} />
      <ellipse cx="14" cy="24" rx="9" ry="4.5" transform="rotate(-35 14 24)" fill={colors.leaf} opacity="0.9" />
      <ellipse cx="32" cy="12" rx="9" ry="4" transform="rotate(14 32 12)" fill={colors.leaf} opacity="0.88" />
      {/* Secondary bud */}
      <circle cx="40" cy="20" r="7.5" fill={colors.bloomA} />
      <circle cx="40" cy="20" r="4.5" fill={colors.bloomC} opacity="0.9" />
      {/* Lower trailing bud */}
      <circle cx="19" cy="39" r="7.5" fill={colors.bloomB} />
      <circle cx="19" cy="39" r="3.5" fill={colors.bloomC} />
      {/* Primary lush rose */}
      <circle cx="24" cy="22" r="12" fill={colors.bloomA} />
      <circle cx="21" cy="20" r="8.5" fill={colors.bloomB} />
      <circle cx="26" cy="23" r="6.5" fill={colors.bloomC} opacity="0.9" />
      <circle cx="24" cy="21" r="2.8" fill="#E9C178" />
    </svg>
  );
};

export const PalaceArchFrame: React.FC<PalaceArchFrameProps> = ({
  src,
  alt,
  sillDotsCount = 4,
  hasDiyaGlow = false,
  hasFloralCorners = false,
  archFloralTheme = 'royal',
  hasPetals = false,
  brightGoldFrame = false,
  flankingDiyas = false,
  isIlluminated = false,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const imgRef = React.useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  const outerBorderClass = brightGoldFrame
    ? 'border-2 border-antique-gold bg-deep-maroon/80'
    : 'border border-antique-gold/70 bg-deep-maroon/70';

  const innerBorderClass = brightGoldFrame
    ? 'border-2 border-gold-light bg-deep-maroon'
    : 'border-2 border-antique-gold bg-deep-maroon';

  const dotColorClass = brightGoldFrame ? 'bg-gold-light' : 'bg-antique-gold';

  return (
    <div
      className={`w-full p-1 rounded-[32px] ${outerBorderClass} arch-frame relative ${
        isIlluminated ? 'arch-illuminated' : ''
      } ${className}`}
    >
      {/* Subtle golden reveal aura when illuminated */}
      {isIlluminated && (
        <div
          className="pointer-events-none absolute -inset-3 rounded-[38px] bg-[radial-gradient(circle,rgba(233,193,120,0.34)_0%,transparent_70%)] z-0"
          aria-hidden="true"
        />
      )}

      {hasFloralCorners && (
        <>
          <ArchCornerFloralSpray side="left" theme={archFloralTheme} />
          <ArchCornerFloralSpray side="right" theme={archFloralTheme} />
        </>
      )}

      {hasPetals && (
        <>
          <div
            className="pointer-events-none absolute top-4 left-4 w-2 h-2 rounded-full bg-dusty-rose/70 petal-drift z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-6 right-5 w-2 h-2 rounded-full bg-gold-light/70 petal-drift z-10"
            style={{ animationDelay: '1.5s' }}
            aria-hidden="true"
          />
        </>
      )}

      <div className={`cusped-arch-clip overflow-hidden ${innerBorderClass} relative aspect-[3/4] z-[1]`}>
        {hasError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center palace-wall">
            <div className="w-16 h-16 rounded-full border border-antique-gold/70 bg-deep-maroon flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-gold-light" aria-hidden="true" />
            </div>
            <p className="font-display text-3xl text-gold-light mb-2">Tushal &amp; Tanya</p>
            <p className="font-body text-base text-champagne-muted max-w-[24ch] text-pretty">
              {alt}
            </p>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            onLoad={() => setLoadedSrc(src)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover object-top block transition-opacity duration-300 ease-out ${
              loadedSrc === src ? 'opacity-100' : 'opacity-95'
            }`}
          />
        )}

        {hasDiyaGlow && (
          <>
            <div
              className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 rounded-full bg-gold-light/75 blur-[2px] diya-glow"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 rounded-full bg-gold-light/75 blur-[2px] diya-glow"
              aria-hidden="true"
            />
          </>
        )}
      </div>

      {/* Flanking Brass Diya Pedestals (Opening & Finale screens) */}
      {flankingDiyas && (
        <>
          <div className="pointer-events-none absolute -bottom-2 -left-1 sm:-left-2 z-10" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 34 34">
              <circle cx="17" cy="12" r="11" fill="#E9C178" opacity="0.24" className="diya-glow" />
              <path
                d="M17 4 C20 10, 20.5 15, 17 17 C13.5 15, 14 10, 17 4 Z"
                fill="#FFE29A"
                className="flame-flicker"
              />
              <path d="M6 17 Q17 27 28 17 Z" fill="#C6A15B" stroke="#E9C178" strokeWidth="1" />
              <rect x="12" y="23" width="10" height="4" rx="1" fill="#9A7638" />
            </svg>
          </div>
          <div className="pointer-events-none absolute -bottom-2 -right-1 sm:-right-2 z-10" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 34 34">
              <circle cx="17" cy="12" r="11" fill="#E9C178" opacity="0.24" className="diya-glow" />
              <path
                d="M17 4 C20 10, 20.5 15, 17 17 C13.5 15, 14 10, 17 4 Z"
                fill="#FFE29A"
                className="flame-flicker"
              />
              <path d="M6 17 Q17 27 28 17 Z" fill="#C6A15B" stroke="#E9C178" strokeWidth="1" />
              <rect x="12" y="23" width="10" height="4" rx="1" fill="#9A7638" />
            </svg>
          </div>
        </>
      )}

      {/* Carved Jharokha Sill */}
      <div
        className="h-3 mt-1 rounded-[4px] border-t border-b border-antique-gold/60 bg-velvet-wine/80 flex items-center justify-around px-4 relative z-[1]"
        aria-hidden="true"
      >
        {Array.from({ length: sillDotsCount }).map((_, idx) => (
          <span key={idx} className={`w-1.5 h-1.5 rounded-full ${dotColorClass}`} />
        ))}
      </div>
    </div>
  );
};
