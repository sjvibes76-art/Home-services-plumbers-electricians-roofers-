import { BRAND_CONFIG } from '../data/siteData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * ============================================================================
 * REUSABLE BRAND LOGO COMPONENT
 * ============================================================================
 * To replace this SVG logo with your own company logo image file:
 *   1. Place your logo file in /public/logo.svg (or /src/assets/logo.png).
 *   2. Replace the <svg> block below with:
 *      <img src="/logo.svg" alt={BRAND_CONFIG.businessName} className="h-9 w-auto" />
 *   3. Use `variant === 'dark'` to swap to a white logo file on dark footers.
 * ============================================================================
 */
export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDark = variant === 'dark';
  const primaryColor = isDark ? '#FFFFFF' : '#1F2937';
  const accentColor = '#D62828';
  const iconDims = size === 'sm' ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg sm:text-xl' : 'text-2xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        className={`${iconDims} shrink-0`}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* House roof & walls */}
        <path
          d="M7 22.5L24 8.5L41 22.5"
          stroke={primaryColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 19.5V38.5H35.5V19.5"
          stroke={primaryColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Wrench silhouette (Plumbing) on left */}
        <path
          d="M18.5 23.5C17.2 23.5 16.2 24.5 16.2 25.8C16.2 26.8 16.8 27.6 17.6 28V33.5C17.6 34.1 18.1 34.6 18.7 34.6C19.3 34.6 19.8 34.1 19.8 33.5V28C20.6 27.6 21.2 26.8 21.2 25.8C21.2 25.2 21 24.7 20.6 24.3L19.4 25.6L18 24.3L19.2 23.6C19 23.5 18.7 23.5 18.5 23.5Z"
          fill={primaryColor}
        />
        {/* Lightning Bolt (Electrical) + Accent peak */}
        <path
          d="M28.2 19L23.2 27.2H27.4L25 35L31.4 25.6H27L28.2 19Z"
          fill={accentColor}
        />
      </svg>
      <span
        className={`font-display ${textSize} font-extrabold uppercase tracking-tight leading-none`}
        style={{ color: primaryColor }}
      >
        {BRAND_CONFIG.businessName}
      </span>
    </span>
  );
}
