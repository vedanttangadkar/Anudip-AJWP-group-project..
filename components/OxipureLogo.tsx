'use client';

import React from 'react';

interface OxipureLogoProps {
  width?: number;
  height?: number;
  variant?: 'full' | 'icon' | 'minimal';
  className?: string;
}

export const OxipureLogo: React.FC<OxipureLogoProps> = ({
  width = 300,
  height = 200,
  variant = 'full',
  className = '',
}) => {
  if (variant === 'icon') {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="leafGradientIcon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00C853" stopOpacity="1" />
          </linearGradient>
        </defs>

        <g transform="translate(50, 40) scale(1.2)">
          <path
            d="M50,100 C20,80 10,40 50,10 C70,40 80,80 50,100 Z"
            fill="url(#leafGradientIcon)"
          />
          <path
            d="M50,100 C80,120 90,160 50,190 C30,160 20,120 50,100 Z"
            fill="url(#leafGradientIcon)"
            transform="rotate(180, 50, 100)"
          />
        </g>
      </svg>
    );
  }

  if (variant === 'minimal') {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 400 100"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="leafGradientMin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00C853" stopOpacity="1" />
          </linearGradient>
        </defs>

        <g transform="translate(10, 20) scale(0.5)">
          <path
            d="M50,100 C20,80 10,40 50,10 C70,40 80,80 50,100 Z"
            fill="url(#leafGradientMin)"
          />
          <path
            d="M50,100 C80,120 90,160 50,190 C30,160 20,120 50,100 Z"
            fill="url(#leafGradientMin)"
            transform="rotate(180, 50, 100)"
          />
        </g>

        <text
          x="120"
          y="55"
          fontFamily="'Times New Roman', serif"
          fontSize="48"
          fill="black"
          fontWeight="bold"
          textAnchor="start"
        >
          Oxipure
        </text>
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="1" />
          <stop offset="100%" stopColor="#00C853" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4FC3F7" stopOpacity="1" />
          <stop offset="100%" stopColor="#0288D1" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* The Leaf Symbol */}
      <g transform="translate(140, 40) scale(0.8)">
        <path
          d="M50,100 C20,80 10,40 50,10 C70,40 80,80 50,100 Z"
          fill="url(#leafGradient)"
        />
        <path
          d="M50,100 C80,120 90,160 50,190 C30,160 20,120 50,100 Z"
          fill="url(#leafGradient)"
          transform="rotate(180, 50, 100) translate(10, 10)"
        />
      </g>

      {/* Main Text */}
      <text
        x="50%"
        y="220"
        fontFamily="'Times New Roman', serif"
        fontSize="80"
        fill="black"
        fontWeight="bold"
        textAnchor="middle"
      >
        Oxipure
      </text>

      {/* Tagline */}
      <text
        x="35%"
        y="250"
        fontFamily="Arial, sans-serif"
        fontSize="20"
        fill="#444"
        textAnchor="middle"
      >
        WaterPurification
      </text>

      {/* Waves */}
      <path
        d="M220,250 Q260,230 300,250 T380,240"
        fill="none"
        stroke="url(#waveGradient)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M240,260 Q280,240 320,260 T390,250"
        fill="none"
        stroke="url(#waveGradient)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
};

export default OxipureLogo;
