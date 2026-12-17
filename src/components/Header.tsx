import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

const PRIMARY_NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Emergency', to: '/emergency' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Projects', to: '/projects' },
  { label: 'Service Areas', to: '/service-areas' },
];

const MORE_NAV = [
  { label: 'Free Estimate', to: '/free-estimate' },
  { label: 'About Us', to: '/about' },
  { label: 'Customer Reviews', to: '/reviews' },
  { label: 'Cost Estimator & Tools', to: '/tools' },
  { label: 'Home Tips Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  // Close menus when route changes
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!moreOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [moreOpen]);

  const isMoreActive = MORE_NAV.some((item) => pathname.startsWith(item.to));

  return (
    <header className="sticky top-0 z-40 w-full no-print">
      {/* Thin top utility bar (desktop/tablet) */}
      <div className="hidden md:block bg-[#1F2937] text-white text-xs border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <p className="text-gray-300 truncate">
            Serving {BRAND_CONFIG.serviceAreaHeadline} · {BRAND_CONFIG.insuranceStatement}
          </p>
          <a
            href={BRAND_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F5E9D3] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#D62828]" aria-hidden="true" />
            <span>24/7 Emergency Service: {BRAND_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="bg-[#FAFAF7]/95 backdrop-blur border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo */}
          <Link to="/" aria-label={`${BRAND_CONFIG.businessName} Home`} className="shrink-0">
            <BrandLogo variant="light" size="sm" />
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#D62828] border-[#D62828] font-semibold'
                      : 'text-[#262B33] border-transparent hover:text-[#111827] hover:border-gray-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Clean More Resources Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isMoreActive
                    ? 'text-[#D62828] border-[#D62828] font-semibold'
                    : 'text-[#262B33] border-transparent hover:text-[#111827]'
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-56 rounded-[10px] bg-white border border-gray-200 shadow-xl py-2 z-50"
                >
                  {MORE_NAV.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-[#EEF1F4] text-[#D62828] font-semibold'
                            : 'text-[#262B33] hover:bg-[#FAFAF7] hover:text-[#111827]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Click-to-call & Primary Red CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BRAND_CONFIG.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-bold text-[#1F2937] hover:text-[#D62828] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D62828]" aria-hidden="true" />
              <span>{BRAND_CONFIG.phoneDisplay}</span>
            </a>

            <Link
              to="/request-service"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              Request Service
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-gray-300 bg-white text-[#1F2937] hover:bg-[#EEF1F4] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Height Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-[#FAFAF7] overflow-y-auto pb-20 border-t border-gray-200">
          <div className="px-4 py-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <BrandLogo variant="light" size="sm" />
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D62828]"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
              {[...PRIMARY_NAV, ...MORE_NAV].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-[10px] text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF1F4] text-[#D62828] font-semibold'
                        : 'text-[#262B33] hover:bg-[#EEF1F4]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-3 border-t border-gray-200 space-y-2.5">
              <Link
                to="/request-service"
                className="block w-full text-center py-3 px-4 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm"
              >
                Request Service Online
              </Link>
              <a
                href={BRAND_CONFIG.smsHref}
                className="block w-full text-center py-2.5 px-4 rounded-[10px] bg-[#1F2937] text-white font-semibold text-sm"
              >
                Text Dispatch: {BRAND_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
