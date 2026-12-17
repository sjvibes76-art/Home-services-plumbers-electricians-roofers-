import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BRAND_CONFIG, SERVICES_DATA, TradeCategory } from '../data/siteData';
import { formatUsd } from '../utils/estimator';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function ServicesPage() {
  const [filter, setFilter] = useState<'all' | TradeCategory>('all');

  const filtered =
    filter === 'all' ? SERVICES_DATA : SERVICES_DATA.filter((s) => s.trade === filter);

  return (
    <>
      <PageMeta
        title="Plumbing, Electrical & Roofing Services"
        description="Explore upfront-priced plumbing, electrical panel, EV charger, and roofing services in Austin, TX."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                Residential Plumbing, Electrical &amp; Roofing Services
              </h1>
              <p className="text-base text-[#262B33] mt-3 leading-relaxed">
                Every service includes a written flat-rate quote before work begins, state-licensed
                master oversight, and our written workmanship guarantee.
              </p>
            </div>
            <div className="inline-flex flex-wrap gap-1 p-1 bg-white rounded-[10px] border border-gray-200 self-start">
              {(
                [
                  { id: 'all', label: 'All Trades' },
                  { id: 'plumbing', label: 'Plumbing' },
                  { id: 'electrical', label: 'Electrical' },
                  { id: 'roofing', label: 'Roofing' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#D62828] text-white'
                      : 'text-[#262B33] hover:bg-[#EEF1F4]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((service) => (
              <div
                key={service.slug}
                className="bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#EEF1F4] overflow-hidden">
                  <SafeImage
                    src={service.heroImage}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                      <span className="font-bold uppercase text-[#D62828]">
                        {service.tradeLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold text-[#1F2937]">
                        Starting at {formatUsd(service.startingPrice)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.estimatedDuration}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#1F2937]">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{service.shortDesc}</p>

                    <ul className="space-y-1.5 pt-1">
                      {service.included.slice(0, 3).map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-xs text-[#262B33]">
                          <CheckCircle2 className="w-4 h-4 text-[#D62828] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#1F2937] hover:bg-[#111827] text-white text-sm font-semibold transition-colors"
                    >
                      <span>Service Details &amp; FAQs</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/request-service?service=${encodeURIComponent(service.title)}`}
                      className="text-sm font-semibold text-[#D62828] hover:text-[#B91F1F]"
                    >
                      Book This Service →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[10px] bg-[#1F2937] text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                Not Sure Which Trade or Repair You Need?
              </h2>
              <p className="text-sm text-gray-300 mt-1">
                Call our dispatch desk or try our Repair Cost Estimator to narrow down options.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white text-[#1F2937] text-sm font-semibold"
              >
                <span>Open Cost Estimator</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
