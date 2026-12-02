'use client';

import React, { useId } from 'react';

interface BrandLogoProps {
  /** Visual size variant for header (`md`) and footer (`sm`). */
  size?: 'sm' | 'md';
}

const LOGO_LETTERS = [
  {
    char: 'O',
    colorClass: 'text-ebayRed',
    motionClass:
      '-translate-y-[1.5px] -rotate-[4deg] group-hover:-translate-y-[3px]',
  },
  {
    char: 'E',
    colorClass: 'text-ebayBlue',
    motionClass:
      'translate-y-[2px] rotate-[3deg] group-hover:translate-y-[3px]',
  },
  {
    char: 'M',
    colorClass: 'text-ebayYellow',
    motionClass:
      '-translate-y-[2px] -rotate-[2deg] group-hover:-translate-y-[3.5px]',
  },
  {
    char: 'e',
    colorClass: 'text-ebayGreen',
    motionClass:
      'translate-y-[1.5px] rotate-[4deg] group-hover:translate-y-[2.5px]',
  },
  {
    char: 'a',
    colorClass: 'text-ebayRed',
    motionClass:
      '-translate-y-[1.5px] -rotate-[3deg] group-hover:-translate-y-[3px]',
  },
  {
    char: 's',
    colorClass: 'text-ebayBlue',
    motionClass:
      'translate-y-[2px] rotate-[3deg] group-hover:translate-y-[3px]',
  },
  {
    char: 'y',
    colorClass: 'text-ebayGreen',
    motionClass:
      '-translate-y-[1px] -rotate-[4deg] group-hover:-translate-y-[2.5px]',
  },
] as const;

/** Renders the OEMeasy.com brand mark with its signature colors and rhythmic curved wave baseline. */
export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const gradId = useId();
  const isSm = size === 'sm';

  return (
    <span className="inline-flex items-center select-none shrink-0 group">
      <span className="relative inline-flex flex-col">
        <span
          className={`inline-flex items-baseline font-black tracking-[-0.04em] leading-none ${isSm ? 'text-xl sm:text-[22px]' : 'text-2xl sm:text-[29px]'
            }`}
        >
          {LOGO_LETTERS.map((letter, idx) => (
            <span
              key={`${letter.char}-${idx}`}
              className={`inline-block transition-transform duration-200 ease-out ${letter.colorClass} ${letter.motionClass}`}
            >
              {letter.char}
            </span>
          ))}
        </span>

        {/* Smooth curved multi-color arc reinforcing the wordmark wave */}
        <svg
          viewBox="0 0 136 10"
          fill="none"
          aria-hidden="true"
          className={`w-full pointer-events-none ${isSm ? 'h-[5px] mt-[1px]' : 'h-[7px] mt-[2px]'
            }`}
        >
          <defs>
            <linearGradient
              id={gradId}
              x1="0"
              y1="0"
              x2="136"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#e53238" />
              <stop offset="32%" stopColor="#3665f3" />
              <stop offset="65%" stopColor="#f5af02" />
              <stop offset="100%" stopColor="#86b817" />
            </linearGradient>
          </defs>
          <path
            d="M3 2.8C38 9.2 98 9.2 133 2.2"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span
        className={`font-bold text-slate-600 bg-slate-100/90 rounded-full border border-slate-200 shadow-2xs transition-colors group-hover:border-ebayBlue group-hover:text-ebayBlue ${isSm
          ? 'text-[10px] px-1.5 py-[1px] ml-1 -translate-y-[1px]'
          : 'text-[11px] px-2 py-0.5 ml-1.5 -translate-y-[2px]'
          }`}
      >
        .com
      </span>
    </span>
  );
}

