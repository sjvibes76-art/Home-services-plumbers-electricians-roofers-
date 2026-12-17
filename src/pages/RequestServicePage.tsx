import { ChangeEvent, FormEvent, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, ImagePlus, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, SERVICES_DATA } from '../data/siteData';
import { formatUsPhone, isValidUsZip, validateBookingContact } from '../utils/validation';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function RequestServicePage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES_DATA[0].title;
  const initialPromo = searchParams.get('promo') || '';
  const initialPlan = searchParams.get('plan') || '';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmationId] = useState(() => `IC-${Math.floor(100000 + Math.random() * 900000)}`);

  const [form, setForm] = useState({
    trade: 'Plumbing',
    service: initialService,
    urgency: 'Today (Same-Day)',
    description: initialPlan
      ? `Interested in enrolling in the ${initialPlan} plan + initial inspection.`
      : '',
    propertyType: 'Single-Family Home',
    address: '',
    zip: '',
    preferredDate: '2026-12-18',
    preferredWindow: '8:00 AM – 10:00 AM',
    name: '',
    phone: '',
    email: '',
    promoCode: initialPromo,
  });

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const nextFromStep1 = () => {
    const nextErrs: Record<string, string> = {};
    if (form.description.trim().length < 6) {
      nextErrs.description = 'Please briefly describe what needs attention (at least a few words).';
    }
    if (Object.keys(nextErrs).length > 0) {
      setErrors(nextErrs);
      return;
    }
    setErrors({});
    setStep(2);
  };

  const nextFromStep2 = () => {
    const nextErrs: Record<string, string> = {};
    if (form.address.trim().length < 5) nextErrs.address = 'Please enter your street address.';
    if (!isValidUsZip(form.zip)) nextErrs.zip = 'Please enter a valid 5-digit US ZIP code.';
    if (Object.keys(nextErrs).length > 0) {
      setErrors(nextErrs);
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateBookingContact({
      name: form.name,
      phone: form.phone,
      email: form.email,
      address: form.address,
      zip: form.zip,
    });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setConfirmed(true);
  };

  return (
    <>
      <PageMeta
        title="Request Service & Book Online"
        description="Book licensed Austin plumbing, electrical, or roofing service online in 3 easy steps."
      />

      <section className="bg-[#EEF1F4] py-10 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Request Service' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Book Your Service Visit Online
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] mt-2">
            Upfront flat-rate quote before any work starts. Need immediate emergency help? Call{' '}
            <a href={BRAND_CONFIG.phoneHref} className="font-bold text-[#D62828] underline">
              {BRAND_CONFIG.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#FAFAF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {!confirmed ? (
            <div className="bg-white rounded-[10px] border border-gray-200 shadow-sm overflow-hidden">
              {/* Step Indicator */}
              <div className="grid grid-cols-3 border-b border-gray-200 bg-[#EEF1F4] text-xs sm:text-sm font-semibold">
                {[
                  { num: 1, label: '1. Issue & Urgency' },
                  { num: 2, label: '2. Property & Photos' },
                  { num: 3, label: '3. Schedule & Contact' },
                ].map((s) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      if (s.num < step) setStep(s.num as 1 | 2 | 3);
                    }}
                    className={`py-3.5 px-3 text-center border-b-2 transition-colors ${
                      step === s.num
                        ? 'bg-white text-[#D62828] border-[#D62828]'
                        : step > s.num
                          ? 'text-[#1F2937] border-transparent cursor-pointer'
                          : 'text-[#6B7280] border-transparent cursor-default'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="req-trade" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Service Trade
                        </label>
                        <select
                          id="req-trade"
                          value={form.trade}
                          onChange={(e) => setForm({ ...form, trade: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                        >
                          <option>Plumbing</option>
                          <option>Electrical</option>
                          <option>Roofing &amp; Gutters</option>
                          <option>Multiple Trades</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="req-service" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Specific Service
                        </label>
                        <select
                          id="req-service"
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                        >
                          {SERVICES_DATA.map((item) => (
                            <option key={item.slug} value={item.title}>
                              {item.title}
                            </option>
                          ))}
                          <option value="General Diagnostic / Other">General Diagnostic / Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#1F2937] mb-2">
                        How Urgent Is This Visit?
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {['Emergency (ASAP)', 'Today (Same-Day)', 'This Week', 'Flexible'].map(
                          (option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setForm({ ...form, urgency: option })}
                              className={`py-2.5 px-3 rounded-[10px] text-xs font-semibold border transition-colors cursor-pointer ${
                                form.urgency === option
                                  ? 'bg-[#D62828] text-white border-[#D62828]'
                                  : 'bg-[#FAFAF7] text-[#1F2937] border-gray-300 hover:bg-[#EEF1F4]'
                              }`}
                            >
                              {option}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="req-desc" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                        Problem Description *
                      </label>
                      <textarea
                        id="req-desc"
                        rows={4}
                        value={form.description}
                        onChange={(e) => {
                          setForm({ ...form, description: e.target.value });
                          if (errors.description) setErrors({ ...errors, description: '' });
                        }}
                        placeholder="Describe symptoms, location in the home, or model/age of equipment..."
                        className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                      />
                      {errors.description && (
                        <p className="text-xs text-[#D62828] mt-1">{errors.description}</p>
                      )}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={nextFromStep1}
                        className="px-6 py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                      >
                        Continue to Property Details →
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <span className="block text-xs font-semibold text-[#1F2937] mb-2">
                        Property Type
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {['Single-Family Home', 'Townhome / Condo', 'Light Commercial'].map(
                          (type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setForm({ ...form, propertyType: type })}
                              className={`py-2.5 px-3 rounded-[10px] text-xs font-semibold border cursor-pointer ${
                                form.propertyType === type
                                  ? 'bg-[#1F2937] text-white border-[#1F2937]'
                                  : 'bg-[#FAFAF7] text-[#1F2937] border-gray-300'
                              }`}
                            >
                              {type}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="req-address" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Service Street Address *
                        </label>
                        <input
                          id="req-address"
                          type="text"
                          value={form.address}
                          onChange={(e) => {
                            setForm({ ...form, address: e.target.value });
                            if (errors.address) setErrors({ ...errors, address: '' });
                          }}
                          placeholder="1408 Barton Springs Rd"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                        />
                        {errors.address && (
                          <p className="text-xs text-[#D62828] mt-1">{errors.address}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="req-zip" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          ZIP Code *
                        </label>
                        <input
                          id="req-zip"
                          type="text"
                          maxLength={10}
                          value={form.zip}
                          onChange={(e) => {
                            setForm({ ...form, zip: e.target.value });
                            if (errors.zip) setErrors({ ...errors, zip: '' });
                          }}
                          placeholder="78704"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm tabular-nums"
                        />
                        {errors.zip && <p className="text-xs text-[#D62828] mt-1">{errors.zip}</p>}
                      </div>
                    </div>

                    {/* Optional Photo Upload Preview */}
                    <div className="p-4 rounded-[10px] bg-[#EEF1F4] border border-dashed border-gray-300 space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-[#1F2937]">
                            Optional Issue Photo (Helps Tech Bring Exact Parts)
                          </p>
                          <p className="text-xs text-[#6B7280]">
                            Preview locally before submitting—JPG, PNG, or HEIC.
                          </p>
                        </div>
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-white border border-gray-300 text-xs font-semibold text-[#1F2937] cursor-pointer hover:bg-gray-50 shrink-0">
                          <ImagePlus className="w-4 h-4 text-[#D62828]" />
                          <span>Choose Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="sr-only"
                          />
                        </label>
                      </div>
                      {photoPreview && (
                        <div className="flex items-center gap-3 pt-1">
                          <img
                            src={photoPreview}
                            alt="Uploaded issue preview"
                            className="w-20 h-16 object-cover rounded-[8px] border border-gray-300"
                          />
                          <div className="text-xs">
                            <p className="font-medium text-[#1F2937]">{photoName}</p>
                            <button
                              type="button"
                              onClick={() => {
                                setPhotoPreview(null);
                                setPhotoName('');
                              }}
                              className="text-[#D62828] underline mt-0.5 cursor-pointer"
                            >
                              Remove photo
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-5 py-2.5 rounded-[10px] bg-[#EEF1F4] text-[#1F2937] font-semibold text-sm cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={nextFromStep2}
                        className="px-6 py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                      >
                        Continue to Schedule →
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="req-date" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Preferred Date
                        </label>
                        <input
                          id="req-date"
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm tabular-nums"
                        />
                      </div>
                      <div>
                        <label htmlFor="req-window" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Arrival Window
                        </label>
                        <select
                          id="req-window"
                          value={form.preferredWindow}
                          onChange={(e) => setForm({ ...form, preferredWindow: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                        >
                          <option>8:00 AM – 10:00 AM</option>
                          <option>10:00 AM – 12:00 PM</option>
                          <option>12:00 PM – 2:00 PM</option>
                          <option>2:00 PM – 4:00 PM</option>
                          <option>4:00 PM – 6:30 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="req-name" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="req-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: '' });
                          }}
                          placeholder="Jordan Hayes"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                        />
                        {errors.name && <p className="text-xs text-[#D62828] mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="req-phone" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="req-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: formatUsPhone(e.target.value) });
                            if (errors.phone) setErrors({ ...errors, phone: '' });
                          }}
                          placeholder="(512) 555-0199"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm tabular-nums"
                        />
                        {errors.phone && <p className="text-xs text-[#D62828] mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="req-email" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="req-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: '' });
                          }}
                          placeholder="jordan@example.com"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm"
                        />
                        {errors.email && <p className="text-xs text-[#D62828] mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="req-promo" className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                          Promo Code (Optional)
                        </label>
                        <input
                          id="req-promo"
                          type="text"
                          value={form.promoCode}
                          onChange={(e) => setForm({ ...form, promoCode: e.target.value.toUpperCase() })}
                          placeholder="SAVE50"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm uppercase"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-5 py-2.5 rounded-[10px] bg-[#EEF1F4] text-[#1F2937] font-semibold text-sm cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        <span>Confirm Service Request</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          ) : (
            <div className="bg-white rounded-[10px] border border-gray-200 shadow-sm p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBF7] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7 text-[#D62828]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D62828] tabular-nums">
                    Request Reference #{confirmationId}
                  </p>
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#1F2937]">
                    Your Appointment Request Is Confirmed
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-1">
                    Our dispatch coordinator will confirm your technician assignment by phone or text
                    shortly.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-[10px] bg-[#EEF1F4] text-sm">
                <div>
                  <span className="text-xs text-[#6B7280] block">Service &amp; Urgency</span>
                  <strong className="text-[#1F2937]">
                    {form.trade} · {form.service} ({form.urgency})
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#6B7280] block">Requested Window</span>
                  <strong className="text-[#1F2937] tabular-nums">
                    {form.preferredDate} · {form.preferredWindow}
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#6B7280] block">Property Address</span>
                  <strong className="text-[#1F2937]">
                    {form.address}, ZIP {form.zip} ({form.propertyType})
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#6B7280] block">Contact</span>
                  <strong className="text-[#1F2937]">
                    {form.name} · {form.phone}
                  </strong>
                </div>
                {form.promoCode && (
                  <div className="sm:col-span-2">
                    <span className="text-xs text-[#6B7280] block">Applied Promo Code</span>
                    <strong className="text-[#D62828]">{form.promoCode}</strong>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="inline-flex items-center gap-2 text-xs text-[#6B7280]">
                  <ShieldCheck className="w-4 h-4 text-[#D62828]" />
                  No charge until you approve the on-site written quote.
                </span>
                <div className="flex gap-3">
                  <a
                    href={BRAND_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#1F2937] text-white text-sm font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Dispatch</span>
                  </a>
                  <Link
                    to="/"
                    className="px-4 py-2.5 rounded-[10px] bg-[#EEF1F4] text-[#1F2937] text-sm font-semibold"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
