import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-video',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#e8e8e8] to-[#d8d8d8] text-[#555555] ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Newspaper className="h-7 w-7 opacity-60" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#eaeaea] ${aspectClass}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
