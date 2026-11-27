import React, { memo, useId } from 'react';
import { FloralThemeKey } from '../data/wardrobeData';

interface PalaceSideDecorationsProps {
  theme: FloralThemeKey;
  showProminentDiyas?: boolean;
}

interface SidePalette {
  flowerMain: string;
  flowerHighlight: string;
  flowerDeep: string;
  foliage: string;
  tasselSilk: string;
  mogra: string;
}

const SIDE_THEMES: Record<FloralThemeKey, SidePalette> = {
  royal: {
    flowerMain: '#C98489',
    flowerHighlight: '#F2E2D2',
    flowerDeep: '#711D36',
    foliage: '#586E47',
    tasselSilk: '#8B223E',
    mogra: '#FFF8EE',
  },
  mehendi: {
    flowerMain: '#A6C08E',
    flowerHighlight: '#FFF8EE',
    flowerDeep: '#5C774B',
    foliage: '#4C6B3D',
    tasselSilk: '#6A8354',
    mogra: '#FFF8EE',
  },
  haldi: {
    flowerMain: '#E8A825',
    flowerHighlight: '#FFF1B8',
    flowerDeep: '#C47714',
    foliage: '#56743E',
    tasselSilk: '#D98A1B',
    mogra: '#FFF7D6',
  },
  sangeet: {
    flowerMain: '#E9C178',
    flowerHighlight: '#FFF8EE',
    flowerDeep: '#8A2B46',
    foliage: '#586847',
    tasselSilk: '#711D36',
    mogra: '#FFF8EE',
  },
  wedding: {
    flowerMain: '#A8324E',
    flowerHighlight: '#F4C6C9',
    flowerDeep: '#5A1226',
    foliage: '#4D6340',
    tasselSilk: '#8E1D39',
    mogra: '#FFF8EE',
  },
  finale: {
    flowerMain: '#CC7E88',
    flowerHighlight: '#FFF8EE',
    flowerDeep: '#711D36',
    foliage: '#546845',
    tasselSilk: '#8B223E',
    mogra: '#FFF8EE',
  },
};

const SideGarlandColumn: React.FC<{
  side: 'left' | 'right';
  palette: SidePalette;
  showProminentDiyas: boolean;
}> = ({ side, palette, showProminentDiyas }) => {
  const isLeft = side === 'left';
  const patternId = useId();

  return (
    <div
      className={`pointer-events-none select-none absolute top-0 bottom-0 z-10 flex flex-col justify-between py-24 sm:py-28 ${
        isLeft ? 'left-0 pl-1 sm:pl-2.5 lg:pl-4' : 'right-0 pr-1 sm:pr-2.5 lg:pr-4'
      } w-9 sm:w-16 lg:w-24 overflow-hidden`}
      aria-hidden="true"
    >
      {/* Intricate Gold Jaali Lattice Pilaster Rail */}
      <div
        className={`absolute top-20 bottom-12 ${
          isLeft ? 'left-0.5 sm:left-2 lg:left-4' : 'right-0.5 sm:right-2 lg:right-4'
        } w-3 sm:w-5 lg:w-7 border-x border-antique-gold/35 bg-deep-maroon/35 opacity-80`}
      >
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id={patternId} width="16" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M8 2 L14 12 L8 22 L2 12 Z"
                fill="none"
                stroke="#C6A15B"
                strokeWidth="0.7"
                strokeOpacity="0.45"
              />
              <circle cx="8" cy="12" r="1.4" fill="#E9C178" fillOpacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      {/* Upper Cascading Floral Toran, Rose Rosette & Hanging Brass Diya */}
      <div className={`relative flex flex-col ${isLeft ? 'items-start' : 'items-end'}`}>
        <svg
          width="64"
          height="210"
          viewBox="0 0 64 210"
          className="w-7 sm:w-11 lg:w-14 h-auto garland-sway"
          style={{ animationDelay: isLeft ? '0s' : '0.9s' }}
        >
          {/* Gold chain */}
          <line
            x1="32"
            y1="0"
            x2="32"
            y2="118"
            stroke="#C6A15B"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />

          {/* Leaf foliage cluster */}
          <ellipse cx="20" cy="24" rx="10" ry="5" transform="rotate(-28 20 24)" fill={palette.foliage} />
          <ellipse cx="44" cy="24" rx="10" ry="5" transform="rotate(28 44 24)" fill={palette.foliage} />
          <ellipse
            cx="22"
            cy="40"
            rx="9"
            ry="4.5"
            transform="rotate(18 22 40)"
            fill={palette.foliage}
            opacity="0.9"
          />
          <ellipse
            cx="42"
            cy="40"
            rx="9"
            ry="4.5"
            transform="rotate(-18 42 40)"
            fill={palette.foliage}
            opacity="0.9"
          />

          {/* Layered Dimensional Rose / Marigold Rosette */}
          <circle cx="32" cy="26" r="13" fill={palette.flowerDeep} />
          <circle cx="28" cy="24" r="9.5" fill={palette.flowerMain} />
          <circle cx="36" cy="27" r="9" fill={palette.flowerMain} />
          <circle cx="32" cy="25" r="6.5" fill={palette.flowerHighlight} opacity="0.92" />
          <circle cx="32" cy="25" r="2.8" fill="#E9C178" />

          {/* Cascading Jasmine Mogra Beads */}
          {[48, 60, 72].map((y) => (
            <g key={y}>
              <ellipse cx="29" cy={y} rx="3" ry="4" fill={palette.mogra} />
              <ellipse cx="35" cy={y} rx="3" ry="4" fill="#F2E2D2" />
              <circle cx="32" cy={y + 5} r="1.6" fill="#C6A15B" />
            </g>
          ))}

          {/* Antique Gold Temple Bell (Ghanti) */}
          <g transform="translate(32, 86)">
            <circle cx="0" cy="0" r="3" fill="#E9C178" />
            <path
              d="M-9 18 C-9 6, 9 6, 9 18 L12 22 L-12 22 Z"
              fill="#C6A15B"
              stroke="#E9C178"
              strokeWidth="0.9"
            />
            <ellipse cx="0" cy="22" rx="12" ry="2.2" fill="#9A7638" />
            <circle cx="0" cy="24.5" r="2.2" fill="#FFF8EE" />
          </g>

          {/* Hanging Brass Diya with Warm Glowing Flame */}
          <g transform="translate(32, 145)">
            {showProminentDiyas && (
              <circle cx="0" cy="-4" r="22" fill="#E9C178" opacity="0.22" className="diya-glow" />
            )}
            <line x1="-12" y1="-28" x2="-10" y2="0" stroke="#C6A15B" strokeWidth="1" />
            <line x1="12" y1="-28" x2="10" y2="0" stroke="#C6A15B" strokeWidth="1" />
            {/* Flame */}
            <path
              d="M0 -14 C4 -7, 4.5 -1, 0 1 C-4.5 -1, -4 -7, 0 -14 Z"
              fill="#FFE29A"
              className="flame-flicker"
            />
            <path
              d="M0 -9 C2.2 -5, 2.2 -1, 0 0.5 C-2.2 -1, -2.2 -5, 0 -9 Z"
              fill="#FFF8EE"
              className="flame-flicker"
            />
            {/* Brass bowl */}
            <path d="M-13 0 Q0 12 13 0 Z" fill="#C6A15B" stroke="#E9C178" strokeWidth="0.9" />
            <path d="M-6 8 L6 8 L4 13 L-4 13 Z" fill="#9A7638" />
            {/* Gold Latkan Tassel underneath diya */}
            <circle cx="0" cy="18" r="2.5" fill="#E9C178" />
            <path
              d="M-5 36 L0 21 L5 36 Z"
              fill={palette.tasselSilk}
              stroke="#C6A15B"
              strokeWidth="0.8"
            />
          </g>
        </svg>
      </div>

      {/* Mid-Height Floral Garland Medallion */}
      <div className={`hidden sm:flex flex-col ${isLeft ? 'items-start' : 'items-end'}`}>
        <svg width="48" height="120" viewBox="0 0 48 120" className="w-9 lg:w-12 h-auto">
          <ellipse cx="14" cy="28" rx="9" ry="4" transform="rotate(-35 14 28)" fill={palette.foliage} />
          <ellipse cx="34" cy="28" rx="9" ry="4" transform="rotate(35 34 28)" fill={palette.foliage} />
          <circle cx="24" cy="28" r="10.5" fill={palette.flowerDeep} />
          <circle cx="21" cy="27" r="7" fill={palette.flowerMain} />
          <circle cx="27" cy="29" r="6.5" fill={palette.flowerHighlight} opacity="0.9" />
          <circle cx="24" cy="28" r="2.2" fill="#E9C178" />
          <line x1="24" y1="39" x2="24" y2="86" stroke="#C6A15B" strokeWidth="1" />
          <circle cx="24" cy="52" r="2.2" fill={palette.mogra} />
          <circle cx="24" cy="64" r="2.2" fill={palette.mogra} />
          <circle cx="24" cy="76" r="2.2" fill="#E9C178" />
          <path
            d="M18 100 L24 85 L30 100 Z"
            fill={palette.tasselSilk}
            stroke="#E9C178"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      {/* Lower Wedding Latkan & Jasmine Toran Anchor */}
      <div className={`relative flex flex-col ${isLeft ? 'items-start' : 'items-end'}`}>
        <svg
          width="54"
          height="135"
          viewBox="0 0 54 135"
          className="w-6 sm:w-10 lg:w-12 h-auto garland-sway"
          style={{ animationDelay: isLeft ? '1.6s' : '0.4s' }}
        >
          <line x1="27" y1="0" x2="27" y2="62" stroke="#C6A15B" strokeWidth="1.2" />
          <ellipse cx="16" cy="20" rx="8" ry="4" transform="rotate(-25 16 20)" fill={palette.foliage} />
          <ellipse cx="38" cy="20" rx="8" ry="4" transform="rotate(25 38 20)" fill={palette.foliage} />
          <circle cx="27" cy="22" r="10" fill={palette.flowerDeep} />
          <circle cx="27" cy="21" r="6.5" fill={palette.flowerMain} />
          <circle cx="27" cy="21" r="2.5" fill="#FFF8EE" />
          {/* Latkan dome */}
          <path d="M19 66 C19 56, 35 56, 35 66 Z" fill="#C6A15B" stroke="#E9C178" strokeWidth="0.9" />
          <path
            d="M16 96 L20 67 L34 67 L38 96 Z"
            fill={palette.tasselSilk}
            stroke="#C6A15B"
            strokeWidth="0.8"
          />
          {[20, 27, 34].map((x, i) => (
            <g key={i}>
              <line x1={x} y1="96" x2={x} y2="112" stroke="#E9C178" strokeWidth="1" />
              <circle cx={x} cy="115" r="2.4" fill="#FFF8EE" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export const PalaceSideDecorations: React.FC<PalaceSideDecorationsProps> = memo(
  ({ theme, showProminentDiyas = false }) => {
    const palette = SIDE_THEMES[theme];
    return (
      <>
        <SideGarlandColumn side="left" palette={palette} showProminentDiyas={showProminentDiyas} />
        <SideGarlandColumn side="right" palette={palette} showProminentDiyas={showProminentDiyas} />
      </>
    );
  }
);

PalaceSideDecorations.displayName = 'PalaceSideDecorations';
