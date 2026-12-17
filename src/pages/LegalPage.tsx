import { BRAND_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function LegalPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy, Terms, Warranty & CCPA Notice"
        description="Privacy Policy, Terms of Service, Workmanship Warranty Policy, and US State Privacy Notice for Ironclad Home Services."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Legal & Policies' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Legal Notices, Privacy &amp; Warranty Policy
          </h1>
          <div className="flex flex-wrap gap-2.5 mt-4 text-xs font-semibold">
            <a href="#privacy" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937]">
              Privacy Policy
            </a>
            <a href="#terms" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937]">
              Terms of Service
            </a>
            <a href="#warranty" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937]">
              Warranty Policy
            </a>
            <a href="#ccpa" className="px-3 py-1.5 rounded-[8px] bg-white border border-gray-200 text-[#1F2937]">
              US Privacy / CCPA Notice
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#FAFAF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10 text-sm text-[#262B33] leading-relaxed">
          <article id="privacy" className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-[10px] border border-gray-200 space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
              1. Privacy Policy
            </h2>
            <p>
              {BRAND_CONFIG.businessName} collects only the contact and property details you
              voluntarily submit when requesting a plumbing, electrical, or roofing estimate (such
              as your name, US phone number, street address, ZIP code, and email address).
            </p>
            <p>
              We use this information solely to schedule technician dispatch, provide written
              quotes, file municipal permits, and honor service warranties. We never sell homeowner
              phone numbers or email addresses to third-party lead brokers.
            </p>
          </article>

          <article id="terms" className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-[10px] border border-gray-200 space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
              2. Terms of Service
            </h2>
            <p>
              All online estimates and cost calculator ranges are non-binding planning figures
              until a licensed {BRAND_CONFIG.businessName} technician completes an on-site
              inspection and issues a written flat-rate work order signed by the property owner or
              authorized representative.
            </p>
            <p>
              Permits required by the City of Austin or surrounding municipalities are documented on
              your written proposal prior to commencement.
            </p>
          </article>

          <article id="warranty" className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-[10px] border border-gray-200 space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
              3. Written Workmanship Warranty Policy
            </h2>
            <p>
              Standard plumbing, electrical, and roof repairs performed by{' '}
              {BRAND_CONFIG.businessName} carry a minimum <strong>1-Year Parts &amp; Labor
              Workmanship Warranty</strong> from the date of invoice completion. Extended
              warranties (5-year panel upgrades, 10-year roof replacements, 25-year PEX/copper
              repipes) are specified in writing on your invoice.
            </p>
            <p>
              Drain cabling includes a 90-day clear-flow guarantee when verified clear via sewer
              camera inspection. Warranty excludes damage caused by third-party alterations, severe
              acts of nature exceeding rated wind/hail limits, or pre-existing hidden structural
              defects.
            </p>
          </article>

          <article id="ccpa" className="scroll-mt-24 bg-[#DCEBF7]/50 p-6 sm:p-8 rounded-[10px] border border-[#bdd6eb] space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
              4. US Visitor &amp; CCPA-Style State Privacy Notice
            </h2>
            <p>
              Under US state privacy frameworks including the California Consumer Privacy Act
              (CCPA/CPRA) and the Texas Data Privacy and Security Act (TDPSA), visitors have the
              right to request access to personal details held on file, request correction or
              deletion of contact records, and opt out of promotional communications.
            </p>
            <p>
              {BRAND_CONFIG.businessName} does not sell or share personal information for
              cross-context behavioral advertising. To exercise privacy rights, email{' '}
              <a href={BRAND_CONFIG.emailHref} className="font-semibold text-[#D62828] underline">
                {BRAND_CONFIG.email}
              </a>{' '}
              or call{' '}
              <a href={BRAND_CONFIG.phoneHref} className="font-semibold text-[#D62828] underline">
                {BRAND_CONFIG.phoneDisplay}
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
