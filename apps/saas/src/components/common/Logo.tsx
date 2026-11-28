import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

interface LogoProps {
  theme?: 'light' | 'dark' | 'white'; // 'dark' = dark text for light bg; 'white' / 'light' = white text for dark bg
  variant?: 'full' | 'mark' | 'horizontal' | 'image' | 'monogram';
  className?: string;
  to?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  theme = 'dark',
  variant = 'horizontal',
  className = 'h-8 sm:h-9 w-auto',
  to = '/',
  onClick
}) => {
  const { websiteCMS } = useApp();
  const branding = websiteCMS?.branding;

  const studioName = branding?.studioName || 'Pratik Wani';
  const studioSubtitle = branding?.studioSubtitle || 'Architects';
  const monogram = branding?.monogramText || 'PW';
  const accentColor = branding?.primaryAccentColor || '#b5532a';

  const isWhiteText = theme === 'white' || theme === 'light';

  // Mark asset
  const markSrc = isWhiteText 
    ? (branding?.markLogoWhite || '/pratik-wani-mark-white.png') 
    : (branding?.markLogoDark || '/pratik-wani-mark-dark.png');

  // Full image asset
  const fullSrc = isWhiteText 
    ? (branding?.markLogoWhite || '/pratik-wani-logo-white.png') 
    : (branding?.fullLogoImage || '/pratik-wani-logo-cropped.png');

  let content: React.ReactNode;

  if (variant === 'image' || variant === 'full') {
    content = (
      <img
        src={fullSrc}
        alt={`${studioName} ${studioSubtitle}`}
        className={`${className} object-contain transition-transform duration-300 group-hover:scale-105`}
        onError={(e) => {
          (e.target as HTMLImageElement).src = '/pratik-wani-logo.jpg';
        }}
      />
    );
  } else if (variant === 'monogram') {
    content = (
      <div className="w-8 h-8 rounded-full border border-current flex items-center justify-center font-display text-xs font-bold tracking-widest">
        {monogram}
      </div>
    );
  } else if (variant === 'mark') {
    content = (
      <img
        src={markSrc}
        alt={`${studioName} Mark`}
        className={`${className} object-contain transition-transform duration-300 group-hover:scale-105`}
        onError={(e) => {
          (e.target as HTMLImageElement).src = '/pratik-wani-mark-dark.png';
        }}
      />
    );
  } else {
    // Default: 'horizontal' lockup (mark + crisp typography)
    content = (
      <div className="flex items-center gap-2.5">
        <img
          src={markSrc}
          alt={`${studioName} Mark`}
          className={`${className} object-contain transition-transform duration-300 group-hover:scale-105`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/pratik-wani-logo.jpg';
          }}
        />
        <div className="flex flex-col">
          <span 
            className={`font-display text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase leading-none transition-colors ${
              isWhiteText ? 'text-white' : 'text-[#0e0e10]'
            }`}
          >
            {studioName}
          </span>
          {studioSubtitle && (
            <span 
              className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase font-semibold mt-1 leading-none"
              style={{ color: accentColor }}
            >
              {studioSubtitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (to) {
    return (
      <Link to={to} onClick={onClick} className="inline-flex items-center group cursor-pointer" aria-label={`${studioName} ${studioSubtitle}`}>
        {content}
      </Link>
    );
  }

  return (
    <div onClick={onClick} className="inline-flex items-center group cursor-pointer">
      {content}
    </div>
  );
};
