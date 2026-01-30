/**
 * Oxipure Logo Utility Functions
 * Helper functions for logo usage throughout the application
 */

export const logoColors = {
  primary: '#00E5FF',
  secondary: '#00C853',
  wave1: '#4FC3F7',
  wave2: '#0288D1',
  text: '#000000',
  textAlt: '#444444',
};

export const logoDimensions = {
  full: { width: 400, height: 300 },
  icon: { width: 200, height: 200 },
  minimal: { width: 400, height: 100 },
  headerSmall: { width: 64, height: 64 },
  headerMedium: { width: 120, height: 120 },
  favicon: { width: 32, height: 32 },
  socialMedia: { width: 200, height: 200 },
};

export const getLogoSize = (
  context: 'header' | 'footer' | 'hero' | 'favicon' | 'social' | 'custom',
  customSize?: { width: number; height: number }
) => {
  switch (context) {
    case 'header':
      return logoDimensions.headerMedium;
    case 'footer':
      return logoDimensions.minimal;
    case 'hero':
      return logoDimensions.full;
    case 'favicon':
      return logoDimensions.favicon;
    case 'social':
      return logoDimensions.socialMedia;
    case 'custom':
      return customSize || logoDimensions.icon;
    default:
      return logoDimensions.full;
  }
};

/**
 * Generate data URL for favicon
 * Useful for dynamic favicon generation
 */
export const generateFaviconDataUrl = (): string => {
  const svgString = `
    <svg width="32" height="32" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#00E5FF;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#00C853;stop-opacity:1" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 40) scale(1.2)">
        <path d="M50,100 C20,80 10,40 50,10 C70,40 80,80 50,100 Z" fill="url(#grad)" />
        <path d="M50,100 C80,120 90,160 50,190 C30,160 20,120 50,100 Z" fill="url(#grad)" transform="rotate(180, 50, 100)" />
      </g>
    </svg>
  `;

  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
};

/**
 * Brand color palette for consistent theming
 */
export const brandPalette = {
  primary: {
    light: '#00E5FF',
    dark: '#00C853',
  },
  secondary: {
    light: '#4FC3F7',
    dark: '#0288D1',
  },
  neutral: {
    white: '#FFFFFF',
    black: '#000000',
    gray: '#444444',
  },
};
