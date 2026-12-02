import { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  caption = '예시 사진',
  className = '',
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showFallback = !src || hasError;

  return (
    <figure className={`w-full ${className}`}>
      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFE6DA] border border-[#EAE0D5]">
        {showFallback ? (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#EFE6DA] text-[#9C623E] p-4"
          >
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12"
              aria-hidden="true"
            >
              {/* 따뜻한 공방 작업대와 도자기/공예 모티프 아이콘 */}
              <path
                d="M22 20C22 16 25 13 32 13C39 13 42 16 42 20"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M19 25H45L42 44C41.6 46.8 39.2 49 36.4 49H27.6C24.8 49 22.4 46.8 22 44L19 25Z"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
                fill="#FAF6F0"
                fillOpacity="0.65"
              />
              <path
                d="M26 33C28 31 30 31 32 33C34 35 36 35 38 33"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M14 53H50"
                stroke="#6E5645"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <figcaption className="mt-1.5 text-xs text-[#8C7362]">
        {caption}
      </figcaption>
    </figure>
  );
}
