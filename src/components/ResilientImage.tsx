import { useState } from 'react';
import { Croissant } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE4] via-[#DCCAB5]/60 to-[#80998F]/25 text-[#3D362F] p-6 text-center ${className}`}
      >
        <Croissant className="w-7 h-7 text-[#A45B41] mb-2" strokeWidth={1.5} />
        <span className="font-display text-lg font-medium leading-tight">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
