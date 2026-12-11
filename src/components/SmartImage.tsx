import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
  aspectClass?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle = 'Islo Wedding',
  aspectClass = '',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE7D6] via-[#FAF7F0] to-[#EEDBD7] text-[#40352F] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#C6A46A] mb-2" aria-hidden="true" />
        <span className="font-display italic text-lg text-[#40352F]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE7D6]/40 ${aspectClass}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-sm scale-[1.02]'
        } ${className}`}
      />
    </div>
  );
}
