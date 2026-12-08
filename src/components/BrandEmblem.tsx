import React from 'react';

interface BrandEmblemProps {
  size?: 'sm' | 'md';
  variant?: 'header' | 'footer';
}

/**
 * Custom Delta Harvest crest featuring twin paddy stalks framing a rising sun
 * above delta field furrows, rendered in Deep Field, Paddy Green, Harvest Gold, and Maroon.
 */
export function BrandEmblem({ size = 'sm', variant = 'header' }: BrandEmblemProps) {
  const dimensions = size === 'md' ? 'h-11 w-11' : 'h-10 w-10';
  const bgFill = variant === 'footer' ? '#1F6B3A' : '#12442A';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full shadow-xs ${dimensions}`}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Outer Gold Ring */}
        <circle cx="24" cy="24" r="23" fill={bgFill} stroke="#F2B01E" strokeWidth="1.6" />
        {/* Inner Subtle Hairline */}
        <circle cx="24" cy="24" r="19.5" stroke="#E8F1E4" strokeOpacity="0.22" strokeWidth="0.9" />

        {/* Rising Harvest Sun */}
        <circle cx="24" cy="20.5" r="5" fill="#F2B01E" />
        <path
          d="M24 11.5V13.5M17.6 14.1L19 15.5M30.4 14.1L29 15.5"
          stroke="#F2B01E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Left Arching Paddy Stalk (Nell Kathir) */}
        <path
          d="M21 35C16 31.5 13.5 26 14 18.5"
          stroke="#FAF7EE"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse cx="14.5" cy="20.5" rx="1.6" ry="2.7" transform="rotate(-24 14.5 20.5)" fill="#F2B01E" />
        <ellipse cx="15.7" cy="24.8" rx="1.6" ry="2.7" transform="rotate(-34 15.7 24.8)" fill="#F2B01E" />
        <ellipse cx="18" cy="28.8" rx="1.6" ry="2.6" transform="rotate(-44 18 28.8)" fill="#F2B01E" />

        {/* Right Arching Paddy Stalk (Nell Kathir) */}
        <path
          d="M27 35C32 31.5 34.5 26 34 18.5"
          stroke="#FAF7EE"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse cx="33.5" cy="20.5" rx="1.6" ry="2.7" transform="rotate(24 33.5 20.5)" fill="#F2B01E" />
        <ellipse cx="32.3" cy="24.8" rx="1.6" ry="2.7" transform="rotate(34 32.3 24.8)" fill="#F2B01E" />
        <ellipse cx="30" cy="28.8" rx="1.6" ry="2.6" transform="rotate(44 30 28.8)" fill="#F2B01E" />

        {/* Delta Furrow Base & Maroon Seal Accent */}
        <path
          d="M15.5 33.5C18.5 32 21.2 31.5 24 31.5C26.8 31.5 29.5 32 32.5 33.5"
          stroke="#E8F1E4"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M19.5 36.8H28.5"
          stroke="#9B1B30"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
