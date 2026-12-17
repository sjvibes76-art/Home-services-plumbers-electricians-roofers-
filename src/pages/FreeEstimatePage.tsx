import { FormEvent, useState } from 'react';
import { CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import { formatUsPhone, isValidEmail, isValidUsPhone, isValidUsZip } from '../utils/validation';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function FreeEstimatePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    zip: '',
    projectType: 'Full Roof Replacement',
    budget: '$5,000 – $12,000',
    timeline: 'Within 2 Weeks',
    details: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Full name is required.';
    if (!isValidEmail(form.email)) errs.email = 'Valid email is required.';
    if (!isValidUsPhone(form.phone)) errs.phone = 'Valid 10-digit US phone required.';
    if (!isValidUsZip(form.zip)) errs.zip = 'Valid 5-digit ZIP code required.';
    if (form.details.trim().length < 8) errs.details = 'Please describe your project scope.';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta
        title="Free Project Estimate & Quote"
        description="Request a no-obligation written quote for water heaters, panel upgrades, whole-home repipes, or roof replacements in Austin, TX."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Free Estimate' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Request a Free Written Project Estimate
          </h1>
          <p className="text-base text-[#6B7280] mt-2 max-w-2xl">
            Planning a major upgrade—like a 200A panel heavy-up, tankless conversion, repipe, or new
            roof? Tell us your goals and timeline for a detailed side-by-side proposal.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#FAFAF7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white rounded-[10px] border border-gray-200 p-6 sm:p-8 shadow-xs">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="est-project" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Project Scope
                    </label>
                    <select
                      id="est-project"
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    >
                      <option>Full Roof Replacement</option>
                      <option>Whole-Home Repiping (PEX / Copper)</option>
                      <option>200A Electrical Panel Upgrade</option>
                      <option>Tankless Water Heater Conversion</option>
                      <option>Standby Generator &amp; Transfer Switch</option>
                      <option>Seamless Gutters &amp; Guards</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="est-budget" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Estimated Budget Range
                    </label>
                    <select
                      id="est-budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    >
                      <option>Under $1,500</option>
                      <option>$1,500 – $5,000</option>
                      <option>$5,000 – $12,000</option>
                      <option>$12,000 – $25,000+</option>
                      <option>Need Financing Options (0% APR)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="est-timeline" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Target Timeline
                    </label>
                    <select
                      id="est-timeline"
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    >
                      <option>As Soon As Possible</option>
                      <option>Within 2 Weeks</option>
                      <option>1–2 Months</option>
                      <option>Just Gathering Quotes</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="est-zip" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Property ZIP Code *
                    </label>
                    <input
                      id="est-zip"
                      type="text"
                      value={form.zip}
                      onChange={(e) => setForm({ ...form, zip: e.target.value })}
                      placeholder="78746"
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm tabular-nums"
                    />
                    {errors.zip && <p className="text-xs text-[#D62828] mt-1">{errors.zip}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="est-details" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                    Project Details &amp; Notes *
                  </label>
                  <textarea
                    id="est-details"
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Approximate square footage, age of home, or specific goals..."
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                  />
                  {errors.details && <p className="text-xs text-[#D62828] mt-1">{errors.details}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="est-name" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="est-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    />
                    {errors.name && <p className="text-xs text-[#D62828] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="est-phone" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="est-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: formatUsPhone(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm tabular-nums"
                    />
                    {errors.phone && <p className="text-xs text-[#D62828] mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="est-email" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="est-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    />
                    {errors.email && <p className="text-xs text-[#D62828] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                >
                  Request Written Estimate
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#D62828] mx-auto" />
                <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                  Estimate Request Received
                </h2>
                <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                  Thank you, <strong>{form.name}</strong>. Our estimator for{' '}
                  <strong>{form.projectType}</strong> ({form.budget}) will contact you at{' '}
                  <span className="tabular-nums font-medium">{form.phone}</span> to schedule your
                  free on-site walk-through.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-[10px] bg-[#EEF1F4] text-[#1F2937] text-sm font-semibold cursor-pointer"
                >
                  Submit Another Quote Request
                </button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-[#1F2937] text-white rounded-[10px] p-6 space-y-4">
              <FileText className="w-7 h-7 text-[#F5E9D3]" />
              <h2 className="font-display text-2xl font-bold uppercase">
                What Your Written Quote Includes
              </h2>
              <ul className="space-y-2 text-sm text-gray-200">
                <li>• Good / Better / Best material options</li>
                <li>• Exact permit &amp; city inspection costs</li>
                <li>• Estimated start date &amp; crew duration</li>
                <li>• Written workmanship &amp; manufacturer warranty</li>
                <li>• Optional 0% APR 12-month payment breakdown</li>
              </ul>
            </div>
            <div className="bg-[#DCEBF7] rounded-[10px] p-5 border border-[#bdd6eb] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1F2937] shrink-0 mt-0.5" />
              <p className="text-xs text-[#1F2937] leading-relaxed">
                Zero high-pressure sales tactics. Quotes remain locked and honored for 30 full
                days.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
