import { Link } from 'react-router-dom';
import { Check, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, MAINTENANCE_PLANS, PRICING_CARDS } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function PricingPage() {
  return (
    <>
      <PageMeta
        title="Transparent Pricing & Maintenance Plans"
        description="View upfront starting rates for Austin plumbing, electrical, and roofing services, plus our annual Home Protection Plans."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Pricing & Membership' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Upfront Pricing &amp; Maintenance Plans
          </h1>
          <p className="text-base text-[#6B7280] mt-2 max-w-2xl">
            No hourly surprises. Review our standard starting rates in USD and save up to 20%
            year-round with an Ironclad Maintenance Membership.
          </p>
        </div>
      </section>

      {/* Transparent Starting-At Pricing Cards */}
      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1">
              Standard Residential Guide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
              Transparent &ldquo;Starting At&rdquo; Service Rates
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_CARDS.map((group) => (
              <div
                key={group.trade}
                className="bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs flex flex-col"
              >
                <div className="bg-[#1F2937] text-white px-6 py-4">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                    {group.tradeLabel}
                  </h3>
                </div>
                <div className="p-6 divide-y divide-gray-100 flex-1">
                  {group.items.map((row) => (
                    <div key={row.service} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold text-[#1F2937]">{row.service}</span>
                        <span className="font-display text-xl font-bold text-[#D62828] tabular-nums shrink-0">
                          {row.price}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B7280] mt-0.5">{row.note}</p>
                    </div>
                  ))}
                </div>
                <div className="px-6 py-4 bg-[#EEF1F4] border-t border-gray-200">
                  <Link
                    to={`/request-service?service=${encodeURIComponent(group.tradeLabel)}`}
                    className="block w-full text-center py-2.5 px-4 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white text-sm font-semibold transition-colors"
                  >
                    Book {group.tradeLabel} Visit
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#6B7280] mt-4">
            * All prices shown in USD. Standard $69 diagnostic fee is waived when you approve the
            quoted repair. Final price is confirmed in writing before work begins.
          </p>
        </div>
      </section>

      {/* 3 Maintenance Plan Tiers */}
      <section className="py-16 bg-[#EEF1F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
              Preventative Protection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
              Ironclad Annual Maintenance Plans
            </h2>
            <p className="text-sm text-[#6B7280] mt-2">
              Skip emergency dispatch fees, move to the front of the schedule during storms, and
              catch small wear before it becomes expensive.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {MAINTENANCE_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-[10px] p-7 flex flex-col justify-between transition-all ${
                  plan.recommended
                    ? 'bg-[#1F2937] text-white shadow-xl border-2 border-[#D62828]'
                    : 'bg-white text-[#262B33] border border-gray-200 shadow-xs'
                }`}
              >
                <div className="space-y-5">
                  <div>
                    {plan.recommended && (
                      <p className="text-xs font-bold uppercase tracking-widest text-[#F5E9D3] mb-1">
                        Most Popular Full-Home Tier
                      </p>
                    )}
                    <h3 className="font-display text-3xl font-extrabold uppercase">{plan.name}</h3>
                    <p
                      className={`text-sm mt-1 ${
                        plan.recommended ? 'text-gray-300' : 'text-[#6B7280]'
                      }`}
                    >
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="pb-5 border-b border-current/15">
                    <span className="font-display text-4xl font-extrabold tabular-nums">
                      ${plan.priceAnnual}
                    </span>
                    <span
                      className={`text-sm ml-1.5 ${
                        plan.recommended ? 'text-gray-300' : 'text-[#6B7280]'
                      }`}
                    >
                      / year (${plan.priceMonthly}/mo option)
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#D62828] shrink-0 mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-7">
                  <Link
                    to={`/request-service?plan=${encodeURIComponent(plan.name)}`}
                    className={`block w-full text-center py-3 px-4 rounded-[10px] font-semibold text-sm transition-colors ${
                      plan.recommended
                        ? 'bg-[#D62828] hover:bg-[#B91F1F] text-white'
                        : 'bg-[#1F2937] hover:bg-[#111827] text-white'
                    }`}
                  >
                    Enroll in {plan.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-[10px] bg-white border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-[#1F2937]">
              <ShieldCheck className="w-5 h-5 text-[#D62828] shrink-0" />
              <span>
                <strong>0% APR Financing for 12 Months</strong> available on major installations over
                $1,000. Call {BRAND_CONFIG.phoneDisplay} for details.
              </span>
            </div>
            <Link
              to="/tools"
              className="text-sm font-semibold text-[#D62828] hover:text-[#B91F1F] shrink-0"
            >
              Try Cost Estimator →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
