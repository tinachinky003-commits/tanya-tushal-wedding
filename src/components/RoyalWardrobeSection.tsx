import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FloralThemeKey,
  WARDROBE_LOOKS,
  WARDROBE_ROOM_IMAGE,
  WardrobeLookKey,
} from '../data/wardrobeData';
import { FloralCanopy } from './FloralCanopy';
import { PalaceArchFrame } from './PalaceArchFrame';
import { PalaceSideDecorations } from './PalaceSideDecorations';
import { ScallopedPlaque } from './ScallopedPlaque';

interface RoyalWardrobeSectionProps {
  selectedLook: WardrobeLookKey | null;
  onSelectLook: (look: WardrobeLookKey | null) => void;
  isBursting?: boolean;
}

const LOOK_KEYS: WardrobeLookKey[] = ['mehendi', 'haldi', 'sangeet', 'wedding'];

export const RoyalWardrobeSection: React.FC<RoyalWardrobeSectionProps> = ({
  selectedLook,
  onSelectLook,
  isBursting = false,
}) => {
  const activeLook = selectedLook ? WARDROBE_LOOKS[selectedLook] : null;
  const floralTheme: FloralThemeKey = activeLook ? activeLook.floralTheme : 'royal';

  const stageImg = activeLook ? activeLook.img : WARDROBE_ROOM_IMAGE.url;
  const stageAlt = activeLook
    ? `${activeLook.title} — ${activeLook.bride} & ${activeLook.groom}`
    : WARDROBE_ROOM_IMAGE.alt;

  return (
    <section
      id="wardrobe-chamber"
      className="relative min-h-screen palace-wall flex flex-col items-center justify-center px-9 sm:px-16 lg:px-24 pt-36 sm:pt-44 lg:pt-48 pb-10 lg:pb-16 border-b border-antique-gold/40 overflow-hidden"
    >
      <FloralCanopy theme={floralTheme} isBursting={isBursting} />
      <PalaceSideDecorations theme={floralTheme} />

      <div className="relative z-20 w-full max-w-md lg:max-w-5xl mx-auto flex flex-col lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center justify-between gap-6">
        {/* Left Column on Desktop / Top Plaque on Mobile */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <ScallopedPlaque>
            <header className="flex flex-col items-center gap-1">
              <h2 className="font-headline text-[24px] sm:text-[26px] leading-[32px] tracking-[2.5px] font-semibold uppercase text-deep-maroon text-balance">
                Royal Wardrobe
              </h2>
              <div className="w-16 h-px bg-antique-gold my-1" />
            </header>
            <p className="font-body text-[16px] leading-[24px] tracking-[0.2px] font-medium text-on-champagne text-pretty">
              Select a celebration below to preview its signature ensemble inside the palace dressing room.
            </p>
          </ScallopedPlaque>

          {/* Arch Frame visible here on mobile only, placed in right column on desktop */}
          <div className="lg:hidden">
            <PalaceArchFrame
              src={stageImg}
              alt={stageAlt}
              sillDotsCount={4}
              hasFloralCorners={Boolean(activeLook)}
              archFloralTheme={floralTheme}
              isIlluminated={isBursting}
            />
          </div>

          {/* Interactive Outfit Selectors */}
          <div
            className="w-full grid grid-cols-2 gap-2.5"
            role="tablist"
            aria-label="Wardrobe Ensemble Previews"
          >
            {LOOK_KEYS.map((key) => {
              const look = WARDROBE_LOOKS[key];
              const isSelected = selectedLook === key;
              return (
                <button
                  key={key}
                  id={`wardrobe-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="wardrobe-details-panel"
                  onClick={() => onSelectLook(key)}
                  className={`min-h-[44px] flex items-center justify-center border rounded-[8px] px-3 py-2.5 text-center transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-antique-gold text-on-antique-gold border-gold-light shadow-md'
                      : 'bg-deep-maroon text-antique-gold border-antique-gold hover:bg-velvet-wine'
                  }`}
                >
                  <span className="font-headline text-[12px] leading-[16px] tracking-[1.8px] font-semibold uppercase">
                    {look.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Outfit Details Panel */}
          <div
            id="wardrobe-details-panel"
            role="tabpanel"
            aria-labelledby={selectedLook ? `wardrobe-tab-${selectedLook}` : undefined}
            aria-live="polite"
            className="w-full bg-deep-maroon/90 border border-antique-gold rounded-[20px] px-5 py-5 text-center"
          >
            <span className="font-headline text-[12px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-antique-gold block">
              {activeLook ? activeLook.title : 'The Palace Dressing Room'}
            </span>
            <div className="w-12 h-px bg-antique-gold/60 mx-auto my-2" />
            <p className="font-body text-[17px] leading-[25px] tracking-[0.2px] font-medium text-warm-ivory text-pretty">
              {activeLook
                ? activeLook.sub
                : 'Select Mehendi, Haldi, Sangeet, or Wedding above to reveal the celebration ensemble.'}
            </p>

            {activeLook && (
              <div className="mt-4 pt-4 border-t border-antique-gold/40 flex flex-col gap-2.5 text-center">
                <p className="font-body text-[16px] leading-[24px] text-champagne">
                  <span className="font-headline text-[11px] tracking-[1.8px] font-semibold uppercase text-gold-light mr-1.5">
                    Tanya:
                  </span>
                  <span>{activeLook.bride}</span>
                </p>
                <p className="font-body text-[16px] leading-[24px] text-champagne">
                  <span className="font-headline text-[11px] tracking-[1.8px] font-semibold uppercase text-gold-light mr-1.5">
                    Tushal:
                  </span>
                  <span>{activeLook.groom}</span>
                </p>
                <p className="font-body text-[16px] leading-[24px] text-champagne-muted">
                  <span className="font-headline text-[11px] tracking-[1.8px] font-semibold uppercase text-antique-gold mr-1.5">
                    Guest Dress Code:
                  </span>
                  <span>{activeLook.guest}</span>
                </p>

                {/* Ensemble Colour Palette Swatches */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  {activeLook.swatches.map((swatch) => (
                    <div key={swatch.name} className="flex items-center gap-1.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-antique-gold/70 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="font-body text-[13px] text-champagne-muted">
                        {swatch.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => onSelectLook(null)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-antique-gold/60 text-champagne-muted hover:text-gold-light hover:border-gold-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="font-headline text-[11px] tracking-[1.6px] uppercase">
                      Palace Overview
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column on Desktop: Palace Arch Stage */}
        <div className="hidden lg:flex lg:col-span-6 justify-center">
          <div className="w-full max-w-md">
            <PalaceArchFrame
              src={stageImg}
              alt={stageAlt}
              sillDotsCount={4}
              hasFloralCorners={Boolean(activeLook)}
              archFloralTheme={floralTheme}
              isIlluminated={isBursting}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
