'use client';

import React, { useId } from 'react';

interface ChatbotMascotProps {
  className?: string;
}

/**
 * Bold 3D glossy waving blue chat-bubble robot mascot with glowing antenna,
 * luminous cyan facial display, heart/exclamation badge, and transparent background.
 */
export function ChatbotMascot({ className = 'w-20 h-20' }: ChatbotMascotProps) {
  const uid = useId().replace(/:/g, '');
  const shellGrad = `shell-${uid}`;
  const shellRim = `rim-${uid}`;
  const visorGrad = `visor-${uid}`;
  const antennaAura = `antaura-${uid}`;
  const antennaOrb = `antorb-${uid}`;
  const cuffGrad = `cuff-${uid}`;
  const heartGrad = `heart-${uid}`;
  const eyeGlow = `eyeglow-${uid}`;
  const cheekPink = `cheek-${uid}`;

  return (
    <svg
      viewBox="0 0 140 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* 3D Vibrant Cyan-to-Cobalt Body Shell */}
        <linearGradient id={shellGrad} x1="28" y1="30" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="28%" stopColor="#0EA5E9" />
          <stop offset="68%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient> 

        <linearGradient id={shellRim} x1="68" y1="30" x2="68" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        {/* Deep Glossy Navy Screen */}
        <linearGradient id={visorGrad} x1="40" y1="42" x2="96" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#111C3A" />
          <stop offset="55%" stopColor="#080F24" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>

        {/* Antenna Golden Aura + Orb */}
        <radialGradient id={antennaAura} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FB923C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={antennaOrb} cx="42%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </radialGradient>

        {/* Glossy Forearm Cuff */}
        <linearGradient id={cuffGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A5F3FC" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        {/* Glowing Heart + Exclamation */}
        <linearGradient id={heartGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0ABFC" />
          <stop offset="55%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>

        {/* Soft Neon Eye Glow */}
        <filter id={eyeGlow} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Cheek Blush */}
        <radialGradient id={cheekPink} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Motion Arcs & Sparkles (Top Left & Bottom Right) */}
      <path
        d="M11 60C12 46 19 37 29 33"
        stroke="#38BDF8"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M16 62C17 50 23 42 32 39"
        stroke="#3B82F6"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M95 113C108 111 119 104 125 93"
        stroke="#38BDF8"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M107 116C118 113 127 106 132 97"
        stroke="#FACC15"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Tiny 4-Point Sparkles */}
      <path d="M102 22L104 26.5L108.5 28.5L104 30.5L102 35L100 30.5L95.5 28.5L100 26.5Z" fill="#67E8F9" />
      <path d="M110 29L111.3 32L114.3 33.3L111.3 34.6L110 37.6L108.7 34.6L105.7 33.3L108.7 32Z" fill="#FDE047" />
      <path d="M13 98L14.8 102L18.8 103.8L14.8 105.6L13 109.6L11.2 105.6L7.2 103.8L11.2 102Z" fill="#67E8F9" opacity="0.9" />

      {/* Glowing Heart & Exclamation Badge */}
      <g filter={`url(#${eyeGlow})`}>
        <path
          d="M115 41.5C115 38.8 117.3 37 119.5 37C121.2 37 122.4 38 123 39.2C123.6 38 124.8 37 126.5 37C128.7 37 131 38.8 131 41.5C131 45.4 126.4 48.2 123 50.8C119.6 48.2 115 45.4 115 41.5Z"
          fill={`url(#${heartGrad})`}
        />
        <path
          d="M134 36L132.5 45.5"
          stroke={`url(#${heartGrad})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="132" cy="49.5" r="1.7" fill="#E0F2FE" />
      </g>

      {/* Left Arm + Glossy Cuff + Hand */}
      <g>
        <path
          d="M27 83C19 88 18 96 22 103"
          stroke="#0F172A"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <rect
          x="13"
          y="96"
          width="17"
          height="13"
          rx="6"
          transform="rotate(-28 13 96)"
          fill={`url(#${cuffGrad})`}
          stroke="#E0F2FE"
          strokeWidth="1"
        />
        {/* 3D Fingers */}
        <circle cx="29" cy="108" r="5.5" fill="#0F172A" />
        <path
          d="M32 107L37 109M30 110L35 114M27 112L30 117"
          stroke="#1E293B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>

      {/* Right Waving Arm + Glossy Cuff + Raised Hand */}
      <g className="animate-mascot-wave">
        <path
          d="M101 82C111 81 117 75 120 67"
          stroke="#0F172A"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <rect
          x="109"
          y="67"
          width="17"
          height="13"
          rx="6"
          transform="rotate(-38 109 67)"
          fill={`url(#${cuffGrad})`}
          stroke="#E0F2FE"
          strokeWidth="1"
        />
        {/* Palm + Waving Fingers */}
        <ellipse cx="123" cy="60" rx="6" ry="5.5" fill="#0F172A" />
        <path
          d="M117 58L114 51M120 55L119 47M124 55L125 47M127 57L131 51"
          stroke="#0F172A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse cx="122" cy="59" rx="2.5" ry="2" fill="#38BDF8" opacity="0.45" />
      </g>

      {/* Glowing Antenna */}
      <circle cx="67" cy="14" r="14" fill={`url(#${antennaAura})`} />
      <rect x="64.5" y="19" width="5" height="14" rx="2.5" fill="#1E3A8A" />
      <ellipse cx="67" cy="32" rx="11" ry="4" fill="url(#${shellRim})" />
      <ellipse cx="67" cy="32" rx="11" ry="4" fill="#38BDF8" />
      <ellipse cx="67" cy="33" rx="11" ry="3.5" fill="#1E40AF" opacity="0.55" />
      <circle cx="67" cy="14" r="7" fill={`url(#${antennaOrb})`} stroke="#E0F2FE" strokeWidth="1.2" />
      <circle cx="64.5" cy="11.5" r="2" fill="#FFFFFF" opacity="0.7" />

      {/* 3D Side Ear Pods */}
      <g>
        <rect x="17" y="55" width="9" height="22" rx="4.5" fill="#1E3A8A" />
        <ellipse cx="19.5" cy="66" rx="3" ry="7.5" fill={`url(#${cuffGrad})`} />
        <rect x="108" y="55" width="9" height="22" rx="4.5" fill="#1E3A8A" />
        <ellipse cx="114.5" cy="66" rx="3" ry="7.5" fill={`url(#${cuffGrad})`} />
      </g>

      {/* Bottom Chat Tail */}
      <path
        d="M54 96L51 114C50.4 117 53.5 118.6 55.8 116.5L76 97Z"
        fill="#1E40AF"
        stroke="#38BDF8"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Wide Bold 3D Speech-Bubble Head */}
      <rect
        x="22"
        y="32"
        width="90"
        height="68"
        rx="24"
        fill={`url(#${shellGrad})`}
        stroke={`url(#${shellRim})`}
        strokeWidth="2.4"
      />

      {/* Specular Top-Left Glossy Highlight */}
      <path
        d="M36 37H98C103 37 107 40 107 44C91 40 43 40 27 44C27 40 31 37 36 37Z"
        fill="#FFFFFF"
        opacity="0.48"
      />

      {/* Inner Dark Curved Visor Screen */}
      <rect
        x="31"
        y="41"
        width="72"
        height="50"
        rx="18"
        fill={`url(#${visorGrad})`}
        stroke="#0F172A"
        strokeWidth="2"
      />

      {/* Glossy Glass Reflection Inside Visor */}
      <path
        d="M54 45H86C93 45 98 49 98 56C93 51 87 49 78 49H54C51 49 51 45 54 45Z"
        fill="#FFFFFF"
        opacity="0.18"
      />

      {/* Glowing Cheek Blushes */}
      <ellipse cx="44" cy="75" rx="9" ry="5.5" fill={`url(#${cheekPink})`} />
      <ellipse cx="90" cy="75" rx="9" ry="5.5" fill={`url(#${cheekPink})`} />

      {/* Big Bright Luminous Cyan Joyful Eyes */}
      <g filter={`url(#${eyeGlow})`}>
        <path
          d="M42 66C42 56.5 55 56.5 55 66C51 64.2 46 64.2 42 66Z"
          fill="#38BDF8"
        />
        <path
          d="M43.5 64C44.5 58.5 52.5 58.5 53.5 64C50.5 62.8 46.5 62.8 43.5 64Z"
          fill="#A5F3FC"
        />
        <circle cx="51" cy="60.5" r="2" fill="#FFFFFF" />

        <path
          d="M79 66C79 56.5 92 56.5 92 66C88 64.2 83 64.2 79 66Z"
          fill="#38BDF8"
        />
        <path
          d="M80.5 64C81.5 58.5 89.5 58.5 90.5 64C87.5 62.8 83.5 62.8 80.5 64Z"
          fill="#A5F3FC"
        />
        <circle cx="88" cy="60.5" r="2" fill="#FFFFFF" />
      </g>

      {/* Big Happy Open Smile + Cyan Tongue */}
      <path
        d="M58 72C62 73.8 72 73.8 76 72C75.2 79 71.2 82 67 82C62.8 82 58.8 79 58 72Z"
        fill="#020617"
        stroke="#38BDF8"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M61 77.5C63.8 75.5 70.2 75.5 73 77.5C71.5 80.2 69.2 81.2 67 81.2C64.8 81.2 62.5 80.2 61 77.5Z"
        fill="#38BDF8"
      />
    </svg>
  );
}
