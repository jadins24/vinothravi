import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface BracketTextProps {
  text: string;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Renders text while highlighting any [bracketed] editor notes in maroon italic
 * so verification placeholders stand out clearly before launch.
 */
export function BracketText({ text, variant = 'light', className = '' }: BracketTextProps) {
  const parts = text.split(/(\[[^\]]+\])/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('[') && part.endsWith(']')) {
          return (
            <span
              key={index}
              className={
                variant === 'dark'
                  ? 'italic font-medium text-[#9B1B30] bg-[#FAF7EE] px-1.5 py-0.5 rounded inline-block'
                  : 'italic font-medium text-[#9B1B30] bg-[#9B1B30]/[0.06] px-1.5 py-0.5 rounded'
              }
            >
              {part}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}

interface FigureImageProps {
  src: string;
  alt: string;
  caption: string;
  swapLabel?: string;
  aspectClass?: string;
  naturalAspect?: boolean;
}

export function FigureImage({
  src,
  alt,
  caption,
  swapLabel,
  aspectClass = 'aspect-[16/9]',
  naturalAspect = false,
}: FigureImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative overflow-hidden rounded-2xl border border-[#1F6B3A]/15 ${
          naturalAspect ? 'bg-white shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)]' : `bg-[#E8F1E4] ${aspectClass}`
        }`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={naturalAspect ? 'block h-auto w-full' : 'h-full w-full object-cover'}
          />
        ) : (
          <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E8F1E4] to-[#FAF7EE] p-6 text-center text-[#12442A]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1F6B3A]/10 text-[#1F6B3A]">
              <ImageIcon className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium">{alt}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 flex flex-col gap-1 text-xs leading-relaxed text-[#5E5A52]">
        <span>{caption}</span>
        {swapLabel && (
          <span>
            <BracketText text={swapLabel} />
          </span>
        )}
      </figcaption>
    </figure>
  );
}
