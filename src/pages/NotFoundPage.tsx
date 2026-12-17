import { Link } from 'react-router-dom';
import { Home, Phone, Wrench } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The page you requested could not be found. Return to Ironclad Home Services."
      />
      <section className="py-20 bg-[#FAFAF7]">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
          <p className="font-display text-6xl font-extrabold text-[#D62828] tabular-nums">404</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Page Not Found
          </h1>
          <p className="text-base text-[#6B7280]">
            Looks like that link took a wrong turn. Use the quick links below to reach our
            services, emergency dispatch, or contact page.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#1F2937] text-white text-sm font-semibold"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white border border-gray-300 text-[#1F2937] text-sm font-semibold"
            >
              <Wrench className="w-4 h-4 text-[#D62828]" />
              <span>Browse Services</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#D62828] text-white text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>Contact ({BRAND_CONFIG.phoneDisplay})</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
