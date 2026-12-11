import { BUSINESS_CONFIG } from '../config/BusinessConfig';

interface IsloWeddingLogoProps {
  variant?: 'light' | 'dark' | 'compact';
  showTagline?: boolean;
  className?: string;
}

export function IsloWeddingLogo({
  variant = 'dark',
  showTagline = true,
  className = '',
}: IsloWeddingLogoProps) {
  if (BUSINESS_CONFIG.customLogoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
        <img
          src={BUSINESS_CONFIG.customLogoUrl}
          alt={BUSINESS_CONFIG.businessName}
          className="h-10 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  const textColor = variant === 'light' ? 'text-[#FAF7F0]' : 'text-[#211C19]';
  const taglineColor = variant === 'light' ? 'text-[#E5D3A5]/80' : 'text-[#81766B]';

  if (variant === 'compact') {
    return (
      <span
        dir="ltr"
        className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0 text-[#C6A46A]"
        >
          <path
            d="M18 3C20.5 8.5 25.5 11.5 31 12C25.5 13 21 17 18 23C15 17 10.5 13 5 12C10.5 11.5 15.5 8.5 18 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="18" r="14.5" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45" />
          <circle cx="18" cy="27.5" r="1.4" fill="currentColor" />
        </svg>
        <span className="font-display text-xl tracking-[0.2em] font-semibold text-[#211C19]">
          ISLO <span className="text-[#A8874E] italic font-normal">WEDDING</span>
        </span>
      </span>
    );
  }

  return (
    <div
      dir="ltr"
      className={`inline-flex flex-col items-center text-center select-none ${className}`}
    >
      {/* Delicate floral crescent emblem */}
      <svg
        width="38"
        height="24"
        viewBox="0 0 48 28"
        fill="none"
        aria-hidden="true"
        className="mb-1.5 text-[#C6A46A]"
      >
        <path
          d="M24 3C25.8 7.5 29 10.2 34 11C29 11.8 25.8 14.5 24 19C22.2 14.5 19 11.8 14 11C19 10.2 22.2 7.5 24 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M6 16C11 16 14 13 16 11M42 16C37 16 34 13 32 11"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <circle cx="24" cy="24" r="1.5" fill="currentColor" />
      </svg>

      <span
        className={`font-display text-2xl sm:text-3xl tracking-[0.26em] font-semibold leading-none ${textColor}`}
      >
        ISLO <span className="text-[#C6A46A] italic font-normal">WEDDING</span>
      </span>

      {showTagline && (
        <span
          className={`mt-2 font-sans-body text-[10px] tracking-[0.34em] uppercase ${taglineColor}`}
        >
          {BUSINESS_CONFIG.tagline}
        </span>
      )}
    </div>
  );
}
