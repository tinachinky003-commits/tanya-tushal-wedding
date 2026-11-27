import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronsDown, RotateCcw } from 'lucide-react';
import {
  CEREMONY_CHAMBERS,
  CHAMBERS,
  ChamberId,
  FINAL_IMAGE,
  FloralThemeKey,
  INTRO_IMAGE,
  OPENING_IMAGE,
  WARDROBE_LOOKS,
  WardrobeLookKey,
} from './data/wardrobeData';
import { ChamberDivider } from './components/ChamberDivider';
import { ChamberNavRail } from './components/ChamberNavRail';
import { CornerFlourish } from './components/CornerFlourish';
import { FloralCanopy } from './components/FloralCanopy';
import { PalaceArchFrame } from './components/PalaceArchFrame';
import { PalaceSideDecorations } from './components/PalaceSideDecorations';
import { PetalBurstSignal, PetalShowerCanvas } from './components/PetalShowerCanvas';
import { RoyalWardrobeSection } from './components/RoyalWardrobeSection';
import { ScallopedPlaque } from './components/ScallopedPlaque';

function getChamberFloralTheme(
  chamberId: ChamberId,
  wardrobeLook: WardrobeLookKey | null
): FloralThemeKey {
  switch (chamberId) {
    case 'mehendi-chamber':
      return 'mehendi';
    case 'haldi-chamber':
      return 'haldi';
    case 'sangeet-chamber':
      return 'sangeet';
    case 'wedding-chamber':
      return 'wedding';
    case 'wardrobe-chamber':
      return wardrobeLook ? WARDROBE_LOOKS[wardrobeLook].floralTheme : 'royal';
    case 'final-chamber':
      return 'finale';
    default:
      return 'royal';
  }
}

function getScrollBehavior(): ScrollBehavior {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'auto';
  }
  return 'smooth';
}

export default function App() {
  const [isOpeningDissolving, setIsOpeningDissolving] = useState(false);
  const [selectedWardrobeLook, setSelectedWardrobeLook] = useState<WardrobeLookKey | null>(null);
  const [activeChamber, setActiveChamber] = useState<ChamberId>('opening-chamber');
  const [burstSignal, setBurstSignal] = useState<PetalBurstSignal | null>(null);
  const [isRevealBurstActive, setIsRevealBurstActive] = useState(false);

  const selectedLookRef = useRef<WardrobeLookKey | null>(selectedWardrobeLook);
  selectedLookRef.current = selectedWardrobeLook;

  const prevCeremonyRef = useRef<ChamberId>('opening-chamber');
  const burstTimeoutRef = useRef<number | null>(null);

  const triggerFloralTransition = useCallback(
    (intensity: 'grand' | 'gentle', theme: FloralThemeKey) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      setBurstSignal({
        id: Date.now() + Math.random(),
        intensity,
        theme,
      });
      setIsRevealBurstActive(true);
      if (burstTimeoutRef.current !== null) {
        window.clearTimeout(burstTimeoutRef.current);
      }
      burstTimeoutRef.current = window.setTimeout(() => {
        setIsRevealBurstActive(false);
      }, 1500);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current !== null) {
        window.clearTimeout(burstTimeoutRef.current);
      }
    };
  }, []);

  const scrollToChamber = useCallback(
    (id: ChamberId) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      }
      const targetTheme = getChamberFloralTheme(id, selectedLookRef.current);
      if (id !== 'opening-chamber') {
        triggerFloralTransition('gentle', targetTheme);
      }
    },
    [triggerFloralTransition]
  );

  const handleTapToBegin = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const el = document.getElementById('intro-chamber');
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    setIsOpeningDissolving(true);
    triggerFloralTransition('grand', 'royal');
    window.setTimeout(() => {
      const el = document.getElementById('intro-chamber');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => {
        setIsOpeningDissolving(false);
      }, 650);
    }, 360);
  };

  const handlePreviewInWardrobe = (lookKey: WardrobeLookKey) => {
    setSelectedWardrobeLook(lookKey);
    triggerFloralTransition('gentle', WARDROBE_LOOKS[lookKey].floralTheme);
    const el = document.getElementById('wardrobe-chamber');
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  };

  const handleSelectWardrobeLook = useCallback(
    (lookKey: WardrobeLookKey | null) => {
      setSelectedWardrobeLook(lookKey);
      const theme = lookKey ? WARDROBE_LOOKS[lookKey].floralTheme : 'royal';
      triggerFloralTransition('gentle', theme);
    },
    [triggerFloralTransition]
  );

  // Register IntersectionObserver once on mount to avoid re-creating on tab changes
  useEffect(() => {
    const ceremonyIds: ChamberId[] = [
      'mehendi-chamber',
      'haldi-chamber',
      'sangeet-chamber',
      'wedding-chamber',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = CHAMBERS.find((c) => c.id === entry.target.id);
            if (matched) {
              setActiveChamber(matched.id);
              if (
                matched.id !== prevCeremonyRef.current &&
                ceremonyIds.includes(matched.id)
              ) {
                triggerFloralTransition(
                  'gentle',
                  getChamberFloralTheme(matched.id, selectedLookRef.current)
                );
              }
              prevCeremonyRef.current = matched.id;
            }
          }
        }
      },
      { threshold: 0.4 }
    );

    CHAMBERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [triggerFloralTransition]);

  const activeFloralTheme = getChamberFloralTheme(activeChamber, selectedWardrobeLook);

  return (
    <main className="w-full min-h-screen palace-wall flex flex-col relative overflow-x-clip">
      {/* Continuous Multi-Depth Rose Petal & Golden Dust Overlay */}
      <PetalShowerCanvas activeTheme={activeFloralTheme} burstSignal={burstSignal} />

      <ChamberNavRail activeChamber={activeChamber} onSelectChamber={scrollToChamber} />

      {/* 0. OPENING SCREEN: RADHA & KRISHNA */}
      <section
        id="opening-chamber"
        className={`relative min-h-screen palace-wall flex flex-col items-center justify-between px-9 sm:px-16 lg:px-24 pt-28 sm:pt-36 lg:pt-40 pb-8 border-b border-antique-gold/40 overflow-hidden transition-all duration-500 ${
          isOpeningDissolving ? 'zoom-dissolve' : ''
        }`}
      >
        <FloralCanopy
          theme="royal"
          isBursting={isRevealBurstActive && activeChamber === 'opening-chamber'}
        />
        <PalaceSideDecorations theme="royal" showProminentDiyas />
        <CornerFlourish position="top-left" />
        <CornerFlourish position="top-right" />

        {/* Top T&T Monogram */}
        <header className="relative z-20 flex flex-col items-center gap-1 pt-1">
          <div className="w-16 h-16 rounded-full border border-antique-gold bg-deep-maroon flex items-center justify-center shadow-lg">
            <span className="font-display text-[32px] leading-[38px] tracking-[0.25px] text-gold-light">
              T&amp;T
            </span>
          </div>
          <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-champagne text-center">
            A Celebration of Love
          </span>
        </header>

        {/* Central Mughal Arch with Radha & Krishna */}
        <div className="relative z-20 w-full max-w-md my-4 flex flex-col items-center">
          <PalaceArchFrame
            src={OPENING_IMAGE.url}
            alt={OPENING_IMAGE.alt}
            sillDotsCount={5}
            hasDiyaGlow
            hasFloralCorners
            archFloralTheme="royal"
            flankingDiyas
            isIlluminated={isOpeningDissolving || (isRevealBurstActive && activeChamber === 'opening-chamber')}
          />
        </div>

        {/* Couple Names & Tap to Begin */}
        <footer className="relative z-20 flex flex-col items-center gap-2 pb-2 text-center">
          <h1 className="font-display text-[34px] lg:text-[46px] leading-[40px] lg:leading-[54px] tracking-[0.25px] text-gold-light text-balance">
            Tushal &amp; Tanya
          </h1>
          <button
            type="button"
            onClick={handleTapToBegin}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-antique-gold text-on-antique-gold border border-gold-light shadow-lg transition-colors duration-200 ease-out hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-ivory whitespace-nowrap shrink-0"
          >
            <span className="font-headline text-[14px] leading-[20px] tracking-[2px] font-semibold uppercase">
              Tap to Begin
            </span>
            <ArrowDown className="w-[18px] h-[18px] arrow-float" aria-hidden="true" />
          </button>
        </footer>
      </section>

      {/* 1. MAIN INTRODUCTION SCREEN */}
      <section
        id="intro-chamber"
        className="relative min-h-screen palace-wall flex flex-col items-center justify-between px-9 sm:px-16 lg:px-24 pt-36 sm:pt-44 lg:pt-48 pb-8 lg:pb-14 border-b border-antique-gold/40 overflow-hidden"
      >
        <FloralCanopy
          theme="royal"
          isBursting={isRevealBurstActive && activeChamber === 'intro-chamber'}
        />
        <PalaceSideDecorations theme="royal" />

        <div className="relative z-20 w-full max-w-md lg:max-w-5xl mx-auto flex-1 flex flex-col lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center justify-between gap-4">
          <div className="lg:col-span-6 flex flex-col items-center gap-6">
            <ScallopedPlaque>
              <header className="flex flex-col items-center gap-1">
                <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-velvet-wine">
                  The Wedding Wardrobe
                </span>
                <h2 className="font-display text-[32px] lg:text-[42px] leading-[38px] lg:leading-[48px] tracking-[0.25px] text-deep-maroon text-balance">
                  Tushal &amp; Tanya
                </h2>
                <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-velvet-wine">
                  12 December 2026
                </span>
                <div className="w-16 h-px bg-antique-gold my-1" />
              </header>
              <p className="font-body text-[17px] leading-[26px] tracking-[0.2px] font-medium text-on-champagne text-pretty">
                “Every celebration has its own colours, every moment its own magic. Welcome to our little world of wedding celebrations.”
              </p>
            </ScallopedPlaque>

            <a
              href="#mehendi-chamber"
              onClick={(e) => {
                e.preventDefault();
                scrollToChamber('mehendi-chamber');
              }}
              className="hidden lg:inline-flex min-h-[44px] flex-col items-center justify-center gap-1 px-4 py-2 text-champagne hover:text-gold-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light rounded-lg"
            >
              <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase">
                Scroll to Explore
              </span>
              <ChevronsDown className="w-5 h-5 arrow-float text-antique-gold" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            <PalaceArchFrame
              src={INTRO_IMAGE.url}
              alt={INTRO_IMAGE.alt}
              sillDotsCount={4}
              hasFloralCorners
              archFloralTheme="royal"
              isIlluminated={isRevealBurstActive && activeChamber === 'intro-chamber'}
            />
          </div>

          <a
            href="#mehendi-chamber"
            onClick={(e) => {
              e.preventDefault();
              scrollToChamber('mehendi-chamber');
            }}
            className="lg:hidden min-h-[44px] flex flex-col items-center justify-center gap-1 px-4 py-1 text-champagne hover:text-gold-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light rounded-lg"
          >
            <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase">
              Scroll to Explore
            </span>
            <ChevronsDown className="w-5 h-5 arrow-float text-antique-gold" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 2–5. CEREMONY CHAMBERS (MEHENDI, HALDI, SANGEET, THE WEDDING) */}
      {CEREMONY_CHAMBERS.map((chamber, index) => {
        const isEvenDesktop = index % 2 === 1;
        const isChamberBursting = isRevealBurstActive && activeChamber === chamber.id;
        return (
          <section
            key={chamber.id}
            id={chamber.id}
            className="relative min-h-screen palace-wall flex flex-col items-center justify-between px-9 sm:px-16 lg:px-24 pt-36 sm:pt-44 lg:pt-48 pb-8 lg:pb-14 border-b border-antique-gold/40 overflow-hidden"
          >
            <FloralCanopy theme={chamber.floralTheme} isBursting={isChamberBursting} />
            <PalaceSideDecorations
              theme={chamber.floralTheme}
              showProminentDiyas={chamber.id === 'wedding-chamber'}
            />

            <div className="relative z-20 w-full max-w-md lg:max-w-5xl mx-auto flex-1 flex flex-col lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center justify-between gap-4">
              {/* Scalloped Plaque Column */}
              <div
                className={`lg:col-span-6 flex flex-col items-center gap-5 ${
                  isEvenDesktop ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <ScallopedPlaque>
                  <header className="flex flex-col items-center gap-1">
                    {chamber.dateLabel && (
                      <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-velvet-wine">
                        {chamber.dateLabel}
                      </span>
                    )}
                    <h2 className="font-headline text-[24px] sm:text-[26px] lg:text-[34px] leading-[32px] lg:leading-[42px] tracking-[2.5px] font-semibold uppercase text-deep-maroon text-balance">
                      {chamber.title}
                    </h2>
                    <div className="w-16 h-px bg-antique-gold my-1" />
                  </header>
                  <p className="font-body text-[19px] sm:text-[20px] leading-[27px] sm:leading-[28px] tracking-[0.25px] font-medium text-on-champagne text-pretty">
                    {chamber.quote}
                  </p>
                  <div className="w-12 h-px bg-antique-gold/70 mx-auto my-2" />
                  <p className="font-body text-[16px] leading-[24px] tracking-[0.2px] font-medium text-deep-maroon text-pretty">
                    <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-velvet-wine mr-1.5">
                      Guest Dress Code:
                    </span>
                    {chamber.dressCode}
                  </p>
                  {chamber.etiquetteNote && (
                    <p className="font-body text-[16px] leading-[24px] tracking-[0.2px] italic font-medium text-velvet-wine text-pretty mt-1">
                      {chamber.etiquetteNote}
                    </p>
                  )}
                </ScallopedPlaque>

                <div className="hidden lg:flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handlePreviewInWardrobe(chamber.lookKey)}
                    className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-deep-maroon/90 text-gold-light border border-antique-gold/80 hover:bg-velvet-wine hover:border-gold-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light whitespace-nowrap shrink-0"
                  >
                    <span className="font-headline text-[11px] tracking-[1.8px] font-semibold uppercase">
                      Preview in Royal Wardrobe
                    </span>
                  </button>
                  <ChamberDivider iconType={chamber.iconType} />
                </div>
              </div>

              {/* Palace Arch Portrait Column */}
              <div
                className={`lg:col-span-6 w-full max-w-md mx-auto ${
                  isEvenDesktop ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <PalaceArchFrame
                  src={chamber.imageUrl}
                  alt={chamber.imageAlt}
                  sillDotsCount={4}
                  hasFloralCorners={chamber.hasFloralCorners}
                  archFloralTheme={chamber.floralTheme}
                  brightGoldFrame={chamber.brightGoldFrame}
                  flankingDiyas={chamber.id === 'wedding-chamber'}
                  isIlluminated={isChamberBursting}
                />
              </div>

              {/* Mobile Bottom Preview Action & Divider */}
              <div className="lg:hidden flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePreviewInWardrobe(chamber.lookKey)}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded-full bg-deep-maroon/90 text-gold-light border border-antique-gold/80 hover:bg-velvet-wine hover:border-gold-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light whitespace-nowrap shrink-0"
                >
                  <span className="font-headline text-[11px] tracking-[1.6px] font-semibold uppercase">
                    Preview in Wardrobe
                  </span>
                </button>
                <ChamberDivider iconType={chamber.iconType} />
              </div>
            </div>
          </section>
        );
      })}

      {/* 6. ROYAL WARDROBE (INTERACTIVE DRESSING ROOM) */}
      <RoyalWardrobeSection
        selectedLook={selectedWardrobeLook}
        onSelectLook={handleSelectWardrobeLook}
        isBursting={isRevealBurstActive && activeChamber === 'wardrobe-chamber'}
      />

      {/* 7. FINAL SCREEN */}
      <section
        id="final-chamber"
        className="relative min-h-screen palace-wall flex flex-col items-center justify-between px-9 sm:px-16 lg:px-24 pt-36 sm:pt-44 lg:pt-48 pb-10 overflow-hidden"
      >
        <FloralCanopy
          theme="finale"
          isBursting={isRevealBurstActive && activeChamber === 'final-chamber'}
        />
        <PalaceSideDecorations theme="finale" showProminentDiyas />

        <div className="relative z-20 w-full max-w-md mx-auto flex-1 flex flex-col items-center justify-between gap-4">
          <header className="flex flex-col items-center gap-1.5 text-center">
            <div className="w-12 h-12 rounded-full border border-antique-gold bg-deep-maroon flex items-center justify-center shadow-lg">
              <span className="font-body text-[20px] leading-[28px] tracking-[0.25px] font-medium text-gold-light">
                T&amp;T
              </span>
            </div>
            <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-antique-gold">
              And So, Our Forever Begins…
            </span>
          </header>

          <PalaceArchFrame
            src={FINAL_IMAGE.url}
            alt={FINAL_IMAGE.alt}
            sillDotsCount={4}
            hasPetals
            hasFloralCorners
            archFloralTheme="finale"
            brightGoldFrame
            flankingDiyas
            isIlluminated={isRevealBurstActive && activeChamber === 'final-chamber'}
          />

          <footer className="flex flex-col items-center gap-2 text-center pb-2">
            <h2 className="font-display text-[34px] lg:text-[42px] leading-[40px] lg:leading-[48px] tracking-[0.25px] text-gold-light text-balance">
              Tushal &amp; Tanya
            </h2>
            <span className="font-headline text-[11px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-champagne">
              12 December 2026
            </span>
            <p className="font-body text-[17px] leading-[24px] tracking-[0.2px] font-medium text-champagne-muted">
              With love, from our families.
            </p>
            <button
              type="button"
              onClick={() => scrollToChamber('opening-chamber')}
              className="mt-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-deep-maroon text-champagne border border-antique-gold transition-colors duration-200 ease-out hover:bg-velvet-wine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-headline text-[14px] leading-[20px] tracking-[2px] font-semibold uppercase">
                Revisit
              </span>
            </button>
          </footer>
        </div>
      </section>
    </main>
  );
}
