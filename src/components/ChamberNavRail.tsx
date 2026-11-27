import React from 'react';
import { CHAMBERS, ChamberId } from '../data/wardrobeData';

interface ChamberNavRailProps {
  activeChamber: ChamberId;
  onSelectChamber: (id: ChamberId) => void;
}

export const ChamberNavRail: React.FC<ChamberNavRailProps> = ({
  activeChamber,
  onSelectChamber,
}) => {
  return (
    <nav
      aria-label="Palace Chambers"
      className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {CHAMBERS.map((chamber) => {
        const isActive = activeChamber === chamber.id;
        return (
          <button
            key={chamber.id}
            type="button"
            onClick={() => onSelectChamber(chamber.id)}
            aria-current={isActive ? 'step' : undefined}
            className="group flex items-center gap-3 py-1 px-2 min-h-[36px] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light transition-colors"
          >
            <span
              className={`font-headline text-[11px] uppercase tracking-[1.8px] transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? 'text-gold-light opacity-100 translate-x-0'
                  : 'text-champagne-muted opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {chamber.label}
            </span>
            <span
              className={`block rounded-full border transition-all duration-200 ${
                isActive
                  ? 'w-3 h-3 bg-antique-gold border-gold-light shadow-[0_0_10px_rgba(233,193,120,0.65)]'
                  : 'w-2 h-2 bg-deep-maroon/80 border-antique-gold/60 group-hover:border-gold-light group-hover:bg-velvet-wine'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};
