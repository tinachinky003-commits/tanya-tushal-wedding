import React from 'react';
import { Flower2, Heart, Music, Sun } from 'lucide-react';

interface ChamberDividerProps {
  iconType: 'spa' | 'sun' | 'music' | 'heart';
}

export const ChamberDivider: React.FC<ChamberDividerProps> = ({ iconType }) => {
  const renderIcon = () => {
    switch (iconType) {
      case 'spa':
        return <Flower2 className="w-[18px] h-[18px]" aria-hidden="true" />;
      case 'sun':
        return <Sun className="w-[18px] h-[18px]" aria-hidden="true" />;
      case 'music':
        return <Music className="w-[18px] h-[18px]" aria-hidden="true" />;
      case 'heart':
        return <Heart className="w-[18px] h-[18px]" aria-hidden="true" />;
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 text-antique-gold py-1">
      <span className="w-8 h-px bg-antique-gold/60" />
      {renderIcon()}
      <span className="w-8 h-px bg-antique-gold/60" />
    </div>
  );
};
