import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Star } from 'lucide-react';
import { REVIEW_PLATFORMS, TESTIMONIALS_DATA, TradeCategory } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function ReviewsPage() {
  const [tradeFilter, setTradeFilter] = useState<'all' | TradeCategory>('all');

  const filtered =
    tradeFilter === 'all'
      ? TESTIMONIALS_DATA
      : TESTIMONIALS_DATA.filter((r) => r.trade === tradeFilter);

  return (
    <>
      <PageMeta
        title="Customer Reviews & Ratings"
        description="Read verified 5-star reviews from Austin homeowners on Google, Yelp, Angi, and the BBB."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Customer Reviews' }]} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                Verified Homeowner Reviews
              </h1>
              <p className="text-base text-[#6B7280] mt-2">
                4.9 average rating across 2,340+ Plumbing, Electrical, and Roofing jobs.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 bg-white rounded-[10px] border border-gray-200 self-start">
              {(
                [
                  { id: 'all', label: 'All Reviews' },
                  { id: 'plumbing', label: 'Plumbing' },
                  { id: 'electrical', label: 'Electrical' },
                  { id: 'roofing', label: 'Roofing' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTradeFilter(tab.id)}
                  className={`px-4 py-2 rounded-[8px] text-xs font-semibold cursor-pointer ${
                    tradeFilter === tab.id
                      ? 'bg-[#D62828] text-white'
                      : 'text-[#262B33] hover:bg-[#EEF1F4]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {REVIEW_PLATFORMS.map((p) => (
              <div
                key={p.name}
                className="bg-white rounded-[10px] border border-gray-200 p-4 flex items-center gap-3"
              >
                <Award className="w-6 h-6 text-[#D62828] shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#1F2937]">{p.name}</p>
                  <p className="text-xs text-[#6B7280] tabular-nums">
                    {p.score} · {p.count}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs flex flex-col justify-between"
            >
              {rev.projectImage && (
                <div className="aspect-[16/9] bg-[#EEF1F4] overflow-hidden">
                  <SafeImage
                    src={rev.projectImage}
                    alt={rev.servicePerformed}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#6B7280]">
                    <div className="flex items-center gap-0.5 text-[#D62828]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span>
                      {rev.platform} · {rev.date}
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase text-[#1F2937]">
                    {rev.tradeLabel} · {rev.servicePerformed}
                  </p>
                  <blockquote className="text-sm text-[#262B33] leading-relaxed">
                    “{rev.quote}”
                  </blockquote>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-sm font-bold text-[#1F2937]">{rev.name}</p>
                  <p className="text-xs text-[#6B7280]">{rev.neighborhood}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 text-center">
          <Link
            to="/request-service"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm"
          >
            Experience 5-Star Service — Book Online
          </Link>
        </div>
      </section>
    </>
  );
}
