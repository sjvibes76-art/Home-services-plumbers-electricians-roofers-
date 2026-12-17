import { Link } from 'react-router-dom';
import { Award, HeartHandshake, ShieldCheck, Wrench } from 'lucide-react';
import { BRAND_CONFIG, SITE_IMAGES, TEAM_MEMBERS } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us & Licensed Master Team"
        description="Learn about Ironclad Home Services, our Austin leadership team, state trade licenses, safety culture, and community involvement."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D62828]">
                Established 2004 · Austin Owned &amp; Operated
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                Craftsmanship, Straight Talk, and One Number for Every Trade
              </h1>
              <p className="text-base text-[#262B33] leading-relaxed">
                {BRAND_CONFIG.businessName} started with two service trucks in South Austin and a
                simple rule: treat every homeowner’s house like our own parents live there. Today,
                our licensed plumbers, master electricians, and certified roofers solve thousands of
                repairs every year with zero high-pressure sales scripts.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-[10px] overflow-hidden border border-gray-200 shadow-md">
                <SafeImage
                  src={SITE_IMAGES.heroTechnician}
                  alt="Ironclad Home Services Austin technician team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technician Team */}
      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
              Meet Our Master Division Leads
            </h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Background-checked, drug-tested, and directly licensed by the State of Texas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs"
              >
                <div className="aspect-[4/3] bg-[#EEF1F4] overflow-hidden">
                  <SafeImage
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-bold uppercase text-[#D62828]">{member.role}</p>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#1F2937]">{member.credentials}</p>
                  <p className="text-sm text-[#6B7280] pt-1 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses, Insurance, Safety & Community */}
      <section className="py-14 bg-[#EEF1F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Active State Licenses',
              body: BRAND_CONFIG.licenseNumber,
            },
            {
              icon: ShieldCheck,
              title: 'Bonded & $2M Insured',
              body: 'Full general liability, commercial auto, and statutory workers’ compensation protecting your home.',
            },
            {
              icon: Wrench,
              title: 'OSHA Safety & Clean Care',
              body: 'Weekly toolbox safety audits, fall-arrest roofing harnesses, LOTO electrical lockouts, and floor protection.',
            },
            {
              icon: HeartHandshake,
              title: 'Central Texas Community',
              body: 'Proud annual donor to Austin Habitat for Humanity and sponsor of local trade school scholarships.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[10px] border border-gray-200 p-6 space-y-2.5"
            >
              <card.icon className="w-7 h-7 text-[#D62828]" />
              <h3 className="font-display text-xl font-bold uppercase text-[#1F2937]">
                {card.title}
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 flex flex-wrap items-center justify-between gap-4 bg-[#1F2937] text-white rounded-[10px] p-7">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase">
              Looking to Build a Career in the Trades?
            </h2>
            <p className="text-sm text-gray-300 mt-1">
              We sponsor apprentices and pay industry-leading wages for Journeymen and Master techs.
            </p>
          </div>
          <Link
            to="/careers"
            className="px-5 py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white text-sm font-semibold"
          >
            View Open Positions
          </Link>
        </div>
      </section>
    </>
  );
}
