import React from 'react';

interface CatholicCrossLogoProps {
  className?: string;
  size?: number;
}

export const CatholicCrossLogo: React.FC<CatholicCrossLogoProps> = ({ className = '', size = 32 }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* Glowing Halo / Nimbus */}
        <circle cx="50" cy="35" r="24" stroke="url(#goldGradient)" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.8" />
        <circle cx="50" cy="35" r="28" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.4" />

        {/* Rays of divine light */}
        <line x1="50" y1="5" x2="50" y2="15" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="35" x2="10" y2="35" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="80" y1="35" x2="90" y2="35" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="28" y1="13" x2="22" y2="7" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="72" y1="13" x2="78" y2="7" stroke="url(#goldGradient)" strokeWidth="1.5" strokeLinecap="round" />

        {/* Latin Cross Shape */}
        {/* Vertical Beam */}
        <rect x="44" y="12" width="12" height="76" rx="2" fill="url(#crossGradient)" stroke="#8B6508" strokeWidth="1.2" />
        {/* Horizontal Beam */}
        <rect x="20" y="29" width="60" height="12" rx="2" fill="url(#crossGradient)" stroke="#8B6508" strokeWidth="1.2" />

        {/* Beveled Center Detail */}
        <polygon points="50,26 55,35 50,44 45,35" fill="#FFF8E7" opacity="0.9" />

        {/* Gradients */}
        <defs>
          <linearGradient id="crossGradient" x1="20" y1="12" x2="80" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6C665" />
            <stop offset="40%" stopColor="#D4AF37" />
            <stop offset="80%" stopColor="#9A7720" />
            <stop offset="100%" stopColor="#5C1D24" />
          </linearGradient>
          <linearGradient id="goldGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFDF73" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8B6508" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
