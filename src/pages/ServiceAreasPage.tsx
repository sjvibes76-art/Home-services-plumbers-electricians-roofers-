import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Phone, Search } from 'lucide-react';
import { BRAND_CONFIG, SERVICE_AREAS_DATA } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ServiceAreasPage() {
  const [zipQuery, setZipQuery] = useState('');

  const cleanZip = zipQuery.trim().slice(0, 5);
  const matchedArea =
    cleanZip.length === 5
      ? SERVICE_AREAS_DATA.find((area) => area.zips.includes(cleanZip))
      : null;

  return (
    <>
      <PageMeta
        title="Service Areas & Covered ZIP Codes"
        description="Check dispatch coverage and response times across Austin, Round Rock, Cedar Park, West Lake Hills, Pflugerville, Dripping Springs, Buda, and Kyle."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Service Areas' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                Greater Austin &amp; Central Texas Service Areas
              </h1>
              <p className="text-base text-[#6B7280] mt-2">
                GPS-routed service trucks staged across Travis, Williamson, and Hays counties for
                fast same-day and 24/7 emergency response.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white p-4 rounded-[10px] border border-gray-200">
              <label htmlFor="zip-check" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                Check Your 5-Digit ZIP Code
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="zip-check"
                  type="text"
                  maxLength={5}
                  inputMode="numeric"
                  value={zipQuery}
                  onChange={(e) => setZipQuery(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter ZIP (e.g. 78704)"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm tabular-nums"
                />
              </div>
              {cleanZip.length === 5 && (
                <div className="mt-2.5 text-xs">
                  {matchedArea ? (
                    <p className="text-[#1F2937] font-medium inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D62828] shrink-0" />
                      <span>
                        Yes! We serve <strong>{cleanZip}</strong> ({matchedArea.city}) —{' '}
                        {matchedArea.responseTime}.
                      </span>
                    </p>
                  ) : (
                    <p className="text-[#6B7280]">
                      ZIP <strong>{cleanZip}</strong> may be eligible for extended dispatch. Call{' '}
                      <a href={BRAND_CONFIG.phoneHref} className="text-[#D62828] font-semibold underline">
                        {BRAND_CONFIG.phoneDisplay}
                      </a>{' '}
                      to confirm.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS_DATA.map((area) => (
            <div
              key={area.city}
              className="bg-white rounded-[10px] border border-gray-200 p-6 flex flex-col justify-between space-y-4 shadow-xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937] flex items-center gap-1.5">
                    <MapPin className="w-5 h-5 text-[#D62828] shrink-0" />
                    <span>{area.city}</span>
                  </h2>
                  <span className="text-xs font-semibold text-[#D62828] tabular-nums whitespace-nowrap">
                    {area.responseTime}
                  </span>
                </div>
                <p className="text-sm text-[#6B7280]">
                  <strong>Neighborhoods:</strong> {area.highlights}
                </p>
                <p className="text-xs font-medium text-[#1F2937] bg-[#EEF1F4] p-3 rounded-[8px] tabular-nums">
                  ZIP Codes: {area.zips.join(', ')}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-semibold">
                <Link to="/request-service" className="text-[#D62828] hover:underline">
                  Book in This Area →
                </Link>
                <a href={BRAND_CONFIG.phoneHref} className="text-[#1F2937] inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Dispatch</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
