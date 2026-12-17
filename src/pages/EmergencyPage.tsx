import { FormEvent, useState } from 'react';
import { AlertOctagon, CheckCircle2, Droplets, Home, Phone, ShieldAlert, Zap } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { formatUsPhone, validateQuickLead } from '../utils/validation';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function EmergencyPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    zip: '',
    service: 'Active Water Leak / Burst Pipe',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dispatched, setDispatched] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateQuickLead(form);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setDispatched(true);
  };

  return (
    <>
      <PageMeta
        title="24/7 Emergency Plumbing, Electrical & Roofing"
        description="Immediate 24/7 emergency dispatch in Austin, TX for burst pipes, electrical hazards, and storm roof damage. Call (555) 123-4567."
      />

      <section className="bg-[#1F2937] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: '24/7 Emergency Service' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5E9D3]">
                <AlertOctagon className="w-4 h-4 text-[#D62828]" />
                <span>Live Austin Emergency Desk · Open 24/7/365</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase">
                Immediate 24/7 Emergency Dispatch
              </h1>
              <p className="text-base text-gray-200 max-w-2xl leading-relaxed">
                Active water leaks, burning breaker odors, and storm roof breaches cannot wait for
                Monday morning. Call now for priority dispatch with an average arrival under 60
                minutes.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-bold text-lg shadow-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Emergency Dispatch: {BRAND_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Quick Emergency Callback Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAFAF7] text-[#262B33] rounded-[10px] p-6 shadow-xl border border-gray-200">
                {!dispatched ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                      Priority Callback Request
                    </h2>

                    <div>
                      <label htmlFor="emg-type" className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Emergency Type *
                      </label>
                      <select
                        id="emg-type"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                      >
                        <option>Active Water Leak / Burst Pipe</option>
                        <option>Main Sewer Line Backup</option>
                        <option>Power Outage / Sparking Breaker</option>
                        <option>Storm Roof Breach / Active Ceiling Leak</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="emg-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Your Name *
                      </label>
                      <input
                        id="emg-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Taylor Brooks"
                        className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                      />
                      {errors.name && <p className="text-xs text-[#D62828] mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="emg-phone" className="block text-xs font-semibold text-[#1F2937] mb-1">
                          Mobile Phone *
                        </label>
                        <input
                          id="emg-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: formatUsPhone(e.target.value) })
                          }
                          placeholder="(512) 555-0144"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm tabular-nums"
                        />
                        {errors.phone && (
                          <p className="text-xs text-[#D62828] mt-1">{errors.phone}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="emg-zip" className="block text-xs font-semibold text-[#1F2937] mb-1">
                          ZIP Code *
                        </label>
                        <input
                          id="emg-zip"
                          type="text"
                          maxLength={10}
                          value={form.zip}
                          onChange={(e) => setForm({ ...form, zip: e.target.value })}
                          placeholder="78704"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm tabular-nums"
                        />
                        {errors.zip && <p className="text-xs text-[#D62828] mt-1">{errors.zip}</p>}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                    >
                      Request Immediate Dispatch
                    </button>
                  </form>
                ) : (
                  <div className="py-4 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-[#D62828] mx-auto" />
                    <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                      Priority Ticket Created
                    </h3>
                    <p className="text-sm text-[#6B7280]">
                      On-call dispatcher notified for <strong>{form.service}</strong> in ZIP{' '}
                      <span className="tabular-nums">{form.zip}</span>. For fastest voice contact,
                      call{' '}
                      <a href={BRAND_CONFIG.phoneHref} className="font-bold text-[#D62828] underline">
                        {BRAND_CONFIG.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Checklists While Waiting */}
      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
              What to Do While Our Technician Is En Route
            </h2>
            <p className="text-sm text-[#6B7280] mt-2">
              Follow these immediate safety steps to protect your family and limit property damage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-[10px] border border-gray-200 p-6 space-y-3">
              <Droplets className="w-7 h-7 text-[#D62828]" />
              <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                Burst Pipe or Active Leak
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[#262B33]">
                <li>Turn your main home water shutoff valve clockwise (or quarter-turn perpendicular).</li>
                <li>Switch off your water heater breaker or turn the gas valve to Pilot.</li>
                <li>Open lowest-level faucets to relieve line pressure.</li>
                <li>Move rugs and electronics away from pooling water.</li>
              </ol>
            </div>

            <div className="bg-white rounded-[10px] border border-gray-200 p-6 space-y-3">
              <Zap className="w-7 h-7 text-[#D62828]" />
              <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                Power Outage or Sparking Panel
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[#262B33]">
                <li>Never touch a wet, buzzing, or hot electrical panel.</li>
                <li>If you smell burning plastic or ozone, evacuate and call 911 first if smoke appears.</li>
                <li>Unplug sensitive appliances during partial brownouts.</li>
                <li>Keep portable generators at least 20 feet outdoors away from windows.</li>
              </ol>
            </div>

            <div className="bg-white rounded-[10px] border border-gray-200 p-6 space-y-3">
              <Home className="w-7 h-7 text-[#D62828]" />
              <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                Storm Roof Breach
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[#262B33]">
                <li>Stay off ladders and wet roofs—wait for our harnessed crew.</li>
                <li>Place a large tub under active drips and lay down bath towels.</li>
                <li>If ceiling drywall bulges with trapped water, move furniture clear below.</li>
                <li>Snap safe ground-level photos of fallen limbs or shingles for insurance.</li>
              </ol>
            </div>
          </div>

          <div className="mt-8 p-5 rounded-[10px] bg-[#DCEBF7] border border-[#bdd6eb] flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#1F2937] shrink-0 mt-0.5" />
            <p className="text-sm text-[#1F2937]">
              <strong>Gas Leak Warning:</strong> If you smell rotten eggs (natural gas), leave the
              building immediately without flipping light switches, then call 911 and Texas Gas
              Service before calling a plumber.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
