import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, SERVICES_DATA } from '../data/siteData';
import { formatUsd } from '../utils/estimator';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="py-20 max-w-3xl mx-auto px-4 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold uppercase text-[#1F2937]">
          Service Not Found
        </h1>
        <p className="text-sm text-[#6B7280]">
          We couldn&apos;t find that specific service page. Browse all available services below.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#D62828] text-white text-sm font-semibold"
        >
          View All Services
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta title={service.title} description={service.shortDesc} />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D62828]">
                {service.tradeLabel} Division · {service.warranty}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                {service.title}
              </h1>
              <p className="text-base text-[#262B33] leading-relaxed">{service.shortDesc}</p>

              {/* In-page anchor links */}
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold">
                <a href="#included" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937] hover:border-[#D62828]">
                  What&apos;s Included
                </a>
                <a href="#signs" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937] hover:border-[#D62828]">
                  Warning Signs
                </a>
                <a href="#process" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937] hover:border-[#D62828]">
                  Our Process
                </a>
                <a href="#faq" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937] hover:border-[#D62828]">
                  Service FAQs
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-[10px] overflow-hidden border border-gray-200 shadow-md">
                <SafeImage
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Detail Content */}
          <div className="lg:col-span-8 space-y-12">
            <div id="included" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                What&apos;s Included With Every {service.tradeLabel} Visit
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.included.map((item) => (
                  <div
                    key={item}
                    className="p-4 rounded-[10px] bg-white border border-gray-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#D62828] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#262B33]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="signs" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                Signs You Need {service.title}
              </h2>
              <div className="bg-[#F5E9D3] rounded-[10px] border border-[#e3d2b3] p-6 space-y-3">
                {service.warningSigns.map((sign) => (
                  <div key={sign} className="flex items-start gap-3 text-sm text-[#262B33]">
                    <AlertTriangle className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
                    <span>{sign}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="process" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                Step-by-Step Repair &amp; Installation Process
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.process.map((step) => (
                  <div
                    key={step.step}
                    className="p-5 rounded-[10px] bg-white border border-gray-200 space-y-1.5"
                  >
                    <h3 className="font-display text-xl font-bold uppercase text-[#D62828]">
                      {step.step}
                    </h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                Common Questions About {service.title}
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="p-5 rounded-[10px] bg-white border border-gray-200 space-y-1.5"
                  >
                    <h3 className="font-bold text-[#1F2937]">{faq.q}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Pricing & CTA */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 bg-[#1F2937] text-white rounded-[10px] p-6 sm:p-7 space-y-5 shadow-lg">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F5E9D3]">
                  Transparent Starting Rate
                </p>
                <p className="font-display text-4xl font-extrabold tabular-nums mt-1">
                  From {formatUsd(service.startingPrice)}
                </p>
                <p className="text-xs text-gray-300 mt-1">
                  Typical completion: {service.estimatedDuration}
                </p>
              </div>

              <div className="p-3.5 rounded-[10px] bg-white/10 border border-white/15 text-xs space-y-1">
                <p className="font-semibold text-white inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#D62828]" />
                  <span>{service.warranty}</span>
                </p>
                <p className="text-gray-300">
                  Use code <strong>SAVE50</strong> for $50 off qualifying repairs over $250.
                </p>
              </div>

              <div className="space-y-2.5">
                <Link
                  to={`/request-service?service=${encodeURIComponent(service.title)}`}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm transition-colors"
                >
                  <span>Schedule {service.tradeLabel} Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-[10px] bg-white text-[#1F2937] hover:bg-gray-100 font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D62828]" />
                  <span>Call {BRAND_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
