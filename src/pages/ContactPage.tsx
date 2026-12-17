import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { formatUsPhone, isValidEmail, isValidUsPhone } from '../utils/validation';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Plumbing',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Full name is required.';
    if (!isValidEmail(form.email)) errs.email = 'Valid email is required.';
    if (!isValidUsPhone(form.phone)) errs.phone = 'Valid 10-digit US phone required.';
    if (form.message.trim().length < 6) errs.message = 'Please enter your message.';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <>
      <PageMeta
        title="Contact Us & Austin Office"
        description="Call, text, or message Ironclad Home Services in Austin, TX. Office open Mon-Sat 7 AM - 7 PM, Emergency dispatch 24/7."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Contact Austin Dispatch &amp; Office
          </h1>
          <p className="text-base text-[#6B7280] mt-2">
            Speak with a local coordinator—never an automated overseas call tree.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-[10px] border border-gray-200 p-6 sm:p-8 shadow-xs">
            {!sent ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                  Send a Message
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="con-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="con-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    />
                    {errors.name && <p className="text-xs text-[#D62828] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="con-phone" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Phone *
                    </label>
                    <input
                      id="con-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: formatUsPhone(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm tabular-nums"
                    />
                    {errors.phone && <p className="text-xs text-[#D62828] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="con-email" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Email *
                    </label>
                    <input
                      id="con-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    />
                    {errors.email && <p className="text-xs text-[#D62828] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="con-service" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Service Needed
                    </label>
                    <select
                      id="con-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm bg-white"
                    >
                      <option>Plumbing</option>
                      <option>Electrical</option>
                      <option>Roofing &amp; Gutters</option>
                      <option>Maintenance Plan Inquiry</option>
                      <option>Billing / Warranty Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="con-msg" className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Message *
                  </label>
                  <textarea
                    id="con-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                  />
                  {errors.message && (
                    <p className="text-xs text-[#D62828] mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#D62828] mx-auto" />
                <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937]">
                  Message Received
                </h2>
                <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                  Thank you, <strong>{form.name}</strong>. Our office coordinator will respond via
                  phone (<span className="tabular-nums">{form.phone}</span>) or email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-4 py-2 rounded-[8px] bg-[#EEF1F4] text-xs font-semibold text-[#1F2937] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Office Details & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1F2937] text-white rounded-[10px] p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold uppercase">Direct Lines &amp; Hours</h2>
              <div className="space-y-3 text-sm">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 text-white font-semibold hover:text-[#F5E9D3]"
                >
                  <Phone className="w-4 h-4 text-[#D62828]" />
                  <span>Call 24/7: {BRAND_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_CONFIG.smsHref}
                  className="flex items-center gap-2.5 text-gray-200 hover:text-white"
                >
                  <MessageSquare className="w-4 h-4 text-[#D62828]" />
                  <span>Text Dispatch: {BRAND_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_CONFIG.emailHref}
                  className="flex items-center gap-2.5 text-gray-200 hover:text-white break-all"
                >
                  <Mail className="w-4 h-4 text-[#D62828]" />
                  <span>{BRAND_CONFIG.email}</span>
                </a>
                <div className="flex items-start gap-2.5 text-gray-200">
                  <Clock className="w-4 h-4 text-[#D62828] mt-0.5 shrink-0" />
                  <div>
                    <p>{BRAND_CONFIG.officeHours}</p>
                    <p className="font-semibold text-white">{BRAND_CONFIG.emergencyHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Architectural Map Card (no broken iframe dependencies) */}
            <div className="bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs">
              <div className="bg-[#DCEBF7] p-6 border-b border-gray-200 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#D62828] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#1F2937]">
                      South Congress Operations HQ
                    </p>
                    <p className="text-sm font-medium text-[#262B33] mt-0.5">
                      {BRAND_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>
                <a
                  href={BRAND_CONFIG.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#1F2937] hover:bg-[#111827] text-white text-xs font-semibold transition-colors"
                >
                  Open in Google Maps →
                </a>
              </div>
              <div className="p-4 text-xs text-[#6B7280]">
                Dispatches covering Central Austin, South Austin, Westlake, Round Rock, Cedar Park,
                Dripping Springs, Buda &amp; Kyle.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
