import React from 'react';

interface CornerFlourishProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const POSITION_CLASSES: Record<CornerFlourishProps['position'], string> = {
  'top-left': 'top-4 left-4',
  'top-right': 'top-4 right-4 rotate-90',
  'bottom-left': 'bottom-4 left-4 -rotate-90',
  'bottom-right': 'bottom-4 right-4 rotate-180',
};

export const CornerFlourish: React.FC<CornerFlourishProps> = ({ position }) => {
  return (
    <div
      className={`pointer-events-none absolute text-antique-gold/60 ${POSITION_CLASSES[position]}`}
      aria-hidden="true"
    >
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M2 34V10C2 5.58 5.58 2 10 2H34" stroke="#C6A15B" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="2.5" fill="#C6A15B" />
      </svg>
    </div>
  );
};
