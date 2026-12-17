import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, SERVICE_AREAS_DATA } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1F2937] text-gray-200 pt-14 pb-20 md:pb-10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-700">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            <Link to="/" aria-label={BRAND_CONFIG.businessName}>
              <BrandLogo variant="dark" size="sm" />
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed">
              {BRAND_CONFIG.tagline} Full-service residential plumbing, electrical, and roofing
              serving {BRAND_CONFIG.cityState} homeowners with upfront pricing and written warranties.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="flex items-center gap-2 text-white font-semibold hover:text-[#F5E9D3] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D62828] shrink-0" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_CONFIG.smsHref}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#D62828] shrink-0" />
                <span>Text Us: {BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_CONFIG.emailHref}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#D62828] shrink-0" />
                <span>{BRAND_CONFIG.email}</span>
              </a>
              <a
                href={BRAND_CONFIG.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.officeAddress}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services & Tools */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white mb-4">
              Services &amp; Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="text-gray-300 hover:text-white">All Services</Link></li>
              <li><Link to="/emergency" className="text-gray-300 hover:text-white">24/7 Emergency Service</Link></li>
              <li><Link to="/request-service" className="text-gray-300 hover:text-white">Book Online</Link></li>
              <li><Link to="/free-estimate" className="text-gray-300 hover:text-white">Free Project Estimate</Link></li>
              <li><Link to="/pricing" className="text-gray-300 hover:text-white">Pricing &amp; Maintenance Plans</Link></li>
              <li><Link to="/projects" className="text-gray-300 hover:text-white">Before &amp; After Gallery</Link></li>
              <li><Link to="/tools" className="text-gray-300 hover:text-white">Cost Estimator &amp; Checklist</Link></li>
            </ul>
          </div>

          {/* Column 3: Company & Service Areas */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white mb-4">
              Company &amp; Areas
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-300 hover:text-white">About Our Team</Link></li>
              <li><Link to="/reviews" className="text-gray-300 hover:text-white">Verified Customer Reviews</Link></li>
              <li><Link to="/service-areas" className="text-gray-300 hover:text-white">Austin Service Areas</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white">Homeowner Tips Blog</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-white">Frequently Asked Questions</Link></li>
              <li><Link to="/careers" className="text-gray-300 hover:text-white">Careers &amp; Apprenticeships</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Contact Dispatch</Link></li>
            </ul>
            <p className="mt-4 text-xs text-gray-400">
              Serving {SERVICE_AREAS_DATA.map((a) => a.city.split(' & ')[0]).join(', ')}
            </p>
          </div>

          {/* Column 4: Hours, Licensing & Social */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white mb-4">
              Hours &amp; Credentials
            </h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
                <span className="space-y-0.5">
                  <span className="block">{BRAND_CONFIG.officeHours}</span>
                  <strong className="block text-white">{BRAND_CONFIG.emergencyHours}</strong>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
                <span className="space-y-0.5">
                  <span className="block">{BRAND_CONFIG.insuranceStatement}</span>
                  <span className="block text-xs text-gray-400">{BRAND_CONFIG.licenseNumber}</span>
                </span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Follow &amp; Review Us
              </p>
              <div className="flex flex-wrap gap-2">
                {BRAND_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[8px] bg-gray-800 hover:bg-[#D62828] text-xs font-medium text-gray-200 hover:text-white transition-colors"
                  >
                    <span>{social.short}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © {currentYear} {BRAND_CONFIG.businessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/legal#privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/legal#terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/legal#warranty" className="hover:text-white">Warranty Policy</Link>
            <Link to="/legal#ccpa" className="hover:text-white">Your US Privacy Choices (CCPA)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
