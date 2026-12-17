import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, Search } from 'lucide-react';
import { BRAND_CONFIG, FAQ_ITEMS } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function FaqPage() {
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = FAQ_ITEMS.filter(
    (item) =>
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions"
        description="Answers about upfront pricing, warranties, 24/7 emergency dispatch, permits, and financing at Ironclad Home Services."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
          <Breadcrumbs items={[{ label: 'FAQ' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Frequently Asked Questions
          </h1>
          <div className="relative max-w-lg">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pricing, warranty, permits, emergency..."
              aria-label="Search FAQs"
              className="w-full pl-10 pr-4 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-3">
          {filtered.length === 0 ? (
            <div className="p-8 bg-white rounded-[10px] border border-gray-200 text-center space-y-2">
              <p className="text-sm font-semibold text-[#1F2937]">No matching FAQ found.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-semibold text-[#D62828] underline cursor-pointer"
              >
                Reset search
              </button>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-[10px] border border-gray-200 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAF7] cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-semibold uppercase text-[#D62828] block">
                        {item.category}
                      </span>
                      <span className="text-base font-bold text-[#1F2937]">{item.q}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1F2937] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#262B33] leading-relaxed border-t border-gray-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })
          )}

          <div className="mt-10 p-6 rounded-[10px] bg-[#1F2937] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase">Still Have a Question?</h2>
              <p className="text-xs text-gray-300 mt-1">
                Call our Austin office directly or send us a message online.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#D62828] text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="px-4 py-2.5 rounded-[10px] bg-white text-[#1F2937] text-sm font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
