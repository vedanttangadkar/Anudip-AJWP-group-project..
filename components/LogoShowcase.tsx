'use client';

import React from 'react';
import OxipureLogo from './OxipureLogo';

export const LogoShowcase: React.FC = () => {
  return (
    <div className="w-full bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          Oxipure Logo Variants
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Full Logo */}
          <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Full Logo</h2>
            <OxipureLogo width={280} height={200} variant="full" />
          </div>

          {/* Icon Only */}
          <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Icon Variant</h2>
            <div className="flex gap-4">
              <OxipureLogo width={80} height={80} variant="icon" />
              <OxipureLogo width={120} height={120} variant="icon" />
              <OxipureLogo width={160} height={160} variant="icon" />
            </div>
          </div>

          {/* Minimal Logo */}
          <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Minimal Variant</h2>
            <OxipureLogo width={350} height={90} variant="minimal" />
          </div>

          {/* Responsive Test */}
          <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Small (Mobile)</h2>
            <OxipureLogo width={150} height={100} variant="full" />
          </div>

          {/* Dark Background */}
          <div className="bg-slate-900 rounded-lg shadow-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-200 mb-4">Dark Background</h2>
            <OxipureLogo width={280} height={200} variant="full" />
          </div>

          {/* Icon for Header */}
          <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Header Icon</h2>
            <OxipureLogo width={64} height={64} variant="icon" />
            <p className="text-sm text-slate-600 mt-4">Perfect for navigation bars</p>
          </div>
        </div>

        {/* Usage Guide */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Usage Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-slate-700 mb-2">Full Variant</h3>
              <p className="text-slate-600 text-sm">
                Use the full logo with leaf, text, and waves for primary branding materials, landing pages, and marketing.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-700 mb-2">Icon Variant</h3>
              <p className="text-slate-600 text-sm">
                Perfect for favicons, app icons, social media avatars, and small header icons.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-700 mb-2">Minimal Variant</h3>
              <p className="text-slate-600 text-sm">
                Great for navigation bars, headers, footers, and horizontal layouts where space is limited.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoShowcase;
