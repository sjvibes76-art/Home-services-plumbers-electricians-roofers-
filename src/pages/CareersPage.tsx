import { FormEvent, useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { CAREERS_OPENINGS } from '../data/siteData';
import { formatUsPhone, isValidEmail, isValidUsPhone } from '../utils/validation';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(CAREERS_OPENINGS[0].title);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '3–5 Years',
    licenseInfo: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Full name is required.';
    if (!isValidEmail(form.email)) errs.email = 'Valid email is required.';
    if (!isValidUsPhone(form.phone)) errs.phone = 'Valid 10-digit US phone required.';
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
        title="Careers & Trade Apprenticeships"
        description="Join Ironclad Home Services in Austin, TX. Hiring licensed plumbers, electricians, roofers, apprentices, and dispatch coordinators."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Careers' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Build a Long-Term Career With Ironclad
          </h1>
          <p className="text-base text-[#6B7280] mt-2 max-w-2xl">
            Stocked late-model trucks, paid license CEUs, full health/dental/401(k) match, and a
            supportive dispatch team that respects your family time.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Open Positions */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl font-bold uppercase text-[#1F2937] mb-2">
              Current Austin Openings
            </h2>
            {CAREERS_OPENINGS.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-[10px] border border-gray-200 p-6 space-y-2.5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7280]">
                  <span className="font-bold uppercase text-[#D62828]">{job.department}</span>
                  <span className="tabular-nums font-semibold text-[#1F2937]">{job.pay}</span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                  {job.title}
                </h3>
                <p className="text-xs font-medium text-[#6B7280]">{job.type}</p>
                <p className="text-sm text-[#262B33] leading-relaxed">{job.summary}</p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole(job.title);
                      setSubmitted(false);
                      document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#1F2937] hover:bg-[#111827] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Apply for This Role</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className="lg:col-span-5">
            <div
              id="apply-form"
              className="sticky top-28 bg-white rounded-[10px] border border-gray-200 p-6 sm:p-7 shadow-sm"
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                    Quick Job Application
                  </h2>

                  <div>
                    <label htmlFor="car-role" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Position Applying For
                    </label>
                    <select
                      id="car-role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm bg-white"
                    >
                      {CAREERS_OPENINGS.map((j) => (
                        <option key={j.id} value={j.title}>
                          {j.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="car-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    />
                    {errors.name && <p className="text-xs text-[#D62828] mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="car-phone" className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Phone *
                      </label>
                      <input
                        id="car-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: formatUsPhone(e.target.value) })}
                        className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm tabular-nums"
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#D62828] mt-1">{errors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="car-email" className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Email *
                      </label>
                      <input
                        id="car-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#D62828] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="car-exp" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Years of Trade / Industry Experience
                    </label>
                    <select
                      id="car-exp"
                      value={form.experience}
                      onChange={(e) => setForm({ ...form, experience: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm bg-white"
                    >
                      <option>Entry Level / Apprentice</option>
                      <option>1–3 Years</option>
                      <option>3–5 Years</option>
                      <option>5–10+ Years</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="car-lic" className="block text-xs font-semibold text-[#1F2937] mb-1">
                      Active License / Certifications (Optional)
                    </label>
                    <textarea
                      id="car-lic"
                      rows={3}
                      value={form.licenseInfo}
                      onChange={(e) => setForm({ ...form, licenseInfo: e.target.value })}
                      placeholder="e.g. TX Journeyman Plumber #J-12345, clean driving record..."
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm cursor-pointer"
                  >
                    Submit Application
                  </button>
                </form>
              ) : (
                <div className="py-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#D62828] mx-auto" />
                  <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                    Application Submitted
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Thanks, <strong>{form.name}</strong>! Our hiring manager will review your
                    application for <strong>{selectedRole}</strong> and contact you at{' '}
                    <span className="tabular-nums">{form.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-[8px] bg-[#EEF1F4] text-xs font-semibold text-[#1F2937] cursor-pointer"
                  >
                    Apply for Another Role
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
