import { ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, CalendarCheck, MessageSquare, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { Header } from './Header';
import { Footer } from './Footer';
import { DiscountModal } from './DiscountModal';

export function Layout({ children }: { children: ReactNode }) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [discountModalOpen, setDiscountModalOpen] = useState(false);
  const [hasShownPromoSession, setHasShownPromoSession] = useState(false);
  const { pathname } = useLocation();

  // Back-to-top visibility + 40% scroll trigger for once-per-session discount modal
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 420);

      if (!hasShownPromoSession && pathname !== '/request-service' && pathname !== '/emergency') {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable > 300 && scrollY / scrollable >= 0.4) {
          setHasShownPromoSession(true);
          setDiscountModalOpen(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasShownPromoSession, pathname]);

  // 20-second fallback timer for once-per-session discount modal
  useEffect(() => {
    if (hasShownPromoSession) return;
    const timer = window.setTimeout(() => {
      if (!hasShownPromoSession && pathname !== '/request-service' && pathname !== '/emergency') {
        setHasShownPromoSession(true);
        setDiscountModalOpen(true);
      }
    }, 20000);

    return () => window.clearTimeout(timer);
  }, [hasShownPromoSession, pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#262B33] overflow-x-clip">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer />

      {/* Desktop Floating Action Buttons: Request Service & Back to Top */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-30 items-center gap-2.5 no-print">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-[10px] bg-[#1F2937] hover:bg-[#111827] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        {pathname !== '/request-service' && (
          <Link
            to="/request-service"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white text-sm font-semibold shadow-lg transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Request Service</span>
          </Link>
        )}
      </div>

      {/* Mobile Compact Floating Call / Text Bar (48px tall so sticky total stays <= 13.5% of 844px viewport) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-12 bg-[#1F2937] border-t border-gray-700 grid grid-cols-2 no-print">
        <a
          href={BRAND_CONFIG.phoneHref}
          className="flex items-center justify-center gap-2 bg-[#D62828] text-white text-sm font-semibold"
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
        <a
          href={BRAND_CONFIG.smsHref}
          className="flex items-center justify-center gap-2 bg-[#1F2937] text-white text-sm font-semibold"
        >
          <MessageSquare className="w-4 h-4 text-[#F5E9D3]" />
          <span>Text Dispatch</span>
        </a>
      </div>

      <DiscountModal
        isOpen={discountModalOpen}
        onClose={() => setDiscountModalOpen(false)}
      />
    </div>
  );
}
