import React from 'react';

interface ScallopedPlaqueProps {
  children: React.ReactNode;
  className?: string;
}

export const ScallopedPlaque: React.FC<ScallopedPlaqueProps> = ({ children, className = '' }) => {
  return (
    <article
      className={`w-full plaque-scallop text-on-champagne border-2 border-antique-gold rounded-[20px] px-6 py-4 text-center ${className}`}
    >
      {children}
    </article>
  );
};
