import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Construcciones Flores EIRL',
  fallbackIcon = 'architecture',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-container-low text-on-surface-variant p-gutter-md text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-3xl text-primary mb-2"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="font-label text-label-md uppercase text-on-surface-variant">
          {fallbackLabel}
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
    />
  );
}
