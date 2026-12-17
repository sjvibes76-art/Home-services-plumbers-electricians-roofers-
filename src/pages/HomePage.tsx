import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Tag,
  Zap,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BRAND_CONFIG,
  PROJECTS_DATA,
  REVIEW_PLATFORMS,
  SERVICE_AREAS_DATA,
  SERVICES_DATA,
  SITE_IMAGES,
  STATS_COUNTERS,
  TESTIMONIALS_DATA,
  TradeCategory,
} from '../data/siteData';
import { formatUsPhone, validateQuickLead } from '../utils/validation';
import { formatUsd } from '../utils/estimator';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { RevealSection } from '../components/RevealSection';

export function HomePage() {
  const [quickLead, setQuickLead] = useState({
    name: '',
    phone: '',
    zip: '',
    service: 'Plumbing Repair / Leak',
  });
  const [leadErrors, setLeadErrors] = useState<Record<string, string>>({});
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const [serviceTab, setServiceTab] = useState<'all' | TradeCategory>('all');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleQuickLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateQuickLead(quickLead);
    if (!res.valid) {
      setLeadErrors(res.errors);
      return;
    }
    setLeadErrors({});
    setLeadSubmitted(true);
  };

  const visibleServices =
    serviceTab === 'all'
      ? SERVICES_DATA.slice(0, 6)
      : SERVICES_DATA.filter((s) => s.trade === serviceTab);

  const currentReview = TESTIMONIALS_DATA[activeTestimonial];

  return (
    <>
      <PageMeta
        title="Plumbing, Electrical & Roofing in Austin, TX"
        description="Fast. Fair. Fixed Right. Licensed 24/7 Austin plumbing, electrical, and roofing specialists with upfront pricing and a 1-year workmanship warranty."
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#1F2937] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_IMAGES.heroTechnician}
            alt="Ironclad Home Services master technician inspecting a residential utility system in Austin, TX"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F2937]/95 via-[#1F2937]/85 to-[#1F2937]/65" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#F5E9D3]">
                {BRAND_CONFIG.businessTypeLabel} · Serving {BRAND_CONFIG.cityState}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.02] text-white">
                Need a Plumber, Electrician, or Roofer Today?
              </h1>

              <p className="text-base sm:text-lg text-gray-200 max-w-2xl leading-relaxed">
                {BRAND_CONFIG.tagline} Our background-checked master technicians arrive on time in
                fully stocked trucks, give you an upfront flat-rate quote, and back every repair
                in writing.
              </p>

              {/* Trust Points (unboxed clean grid, zero pills) */}
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-2 text-xs sm:text-sm text-gray-100 pt-1">
                {[
                  'State Licensed Techs',
                  'Bonded & $2M Insured',
                  'Upfront Flat Pricing',
                  'Same-Day Dispatch',
                  '1-Year Work Warranty',
                  '24/7 Emergency Crew',
                ].map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-[#D62828] shrink-0" aria-hidden="true" />
                    <span className="truncate">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-base transition-colors shadow-md"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>Call {BRAND_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[10px] bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-base transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Floating Quick Estimate Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAFAF7] text-[#262B33] rounded-[10px] shadow-2xl border border-gray-200 p-6 sm:p-7">
                {!leadSubmitted ? (
                  <form onSubmit={handleQuickLeadSubmit} noValidate className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#D62828]">
                        Fast Dispatch · Zero Obligation
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#1F2937] mt-0.5">
                        Get My Free Estimate
                      </h2>
                    </div>

                    <div>
                      <label htmlFor="hero-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Full Name *
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        value={quickLead.name}
                        onChange={(e) => {
                          setQuickLead({ ...quickLead, name: e.target.value });
                          if (leadErrors.name) setLeadErrors({ ...leadErrors, name: '' });
                        }}
                        placeholder="Jordan Hayes"
                        className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#D62828]"
                      />
                      {leadErrors.name && (
                        <p className="mt-1 text-xs text-[#D62828] font-medium">{leadErrors.name}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="hero-phone" className="block text-xs font-semibold text-[#1F2937] mb-1">
                          Phone Number *
                        </label>
                        <input
                          id="hero-phone"
                          type="tel"
                          value={quickLead.phone}
                          onChange={(e) => {
                            setQuickLead({ ...quickLead, phone: formatUsPhone(e.target.value) });
                            if (leadErrors.phone) setLeadErrors({ ...leadErrors, phone: '' });
                          }}
                          placeholder="(512) 555-0199"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm text-[#1F2937] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D62828]"
                        />
                        {leadErrors.phone && (
                          <p className="mt-1 text-xs text-[#D62828] font-medium">{leadErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="hero-zip" className="block text-xs font-semibold text-[#1F2937] mb-1">
                          ZIP Code *
                        </label>
                        <input
                          id="hero-zip"
                          type="text"
                          inputMode="numeric"
                          maxLength={10}
                          value={quickLead.zip}
                          onChange={(e) => {
                            setQuickLead({ ...quickLead, zip: e.target.value });
                            if (leadErrors.zip) setLeadErrors({ ...leadErrors, zip: '' });
                          }}
                          placeholder="78745"
                          className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm text-[#1F2937] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D62828]"
                        />
                        {leadErrors.zip && (
                          <p className="mt-1 text-xs text-[#D62828] font-medium">{leadErrors.zip}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="hero-service" className="block text-xs font-semibold text-[#1F2937] mb-1">
                        Service Needed *
                      </label>
                      <select
                        id="hero-service"
                        value={quickLead.service}
                        onChange={(e) => setQuickLead({ ...quickLead, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#D62828]"
                      >
                        <option>Plumbing Repair / Leak</option>
                        <option>Drain Cleaning / Sewer Backup</option>
                        <option>Water Heater / Tankless</option>
                        <option>Electrical Panel / Wiring</option>
                        <option>EV Charger / Generator</option>
                        <option>Roof Repair / Storm Inspection</option>
                        <option>Full Roof Replacement / Gutters</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Get My Free Estimate
                    </button>

                    <p className="text-xs text-center text-[#6B7280]">
                      Same-day slots available · Code <strong className="text-[#1F2937]">SAVE50</strong> applies $50 off repairs $250+
                    </p>
                  </form>
                ) : (
                  <div className="py-4 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#DCEBF7] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7 text-[#D62828]" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                        Estimate Request Logged
                      </h2>
                      <p className="text-sm text-[#6B7280] mt-1">
                        Thank you, <strong className="text-[#1F2937]">{quickLead.name}</strong>. Our
                        Austin dispatch team is reviewing your request for{' '}
                        <strong className="text-[#1F2937]">{quickLead.service}</strong> in ZIP{' '}
                        <span className="tabular-nums font-medium">{quickLead.zip}</span> and will
                        reach out at <span className="tabular-nums font-medium">{quickLead.phone}</span>.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                      <Link
                        to="/request-service"
                        className="flex-1 py-2.5 px-4 rounded-[10px] bg-[#1F2937] hover:bg-[#111827] text-white text-sm font-semibold text-center"
                      >
                        Pick Exact Time Window
                      </Link>
                      <button
                        type="button"
                        onClick={() => setLeadSubmitted(false)}
                        className="py-2.5 px-4 rounded-[10px] bg-[#EEF1F4] hover:bg-gray-200 text-[#1F2937] text-sm font-semibold cursor-pointer"
                      >
                        Edit Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 24/7 EMERGENCY BANNER */}
      <section className="bg-[#D62828] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <Clock className="w-7 h-7 shrink-0 text-[#F5E9D3]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide">
                Burst Pipe, Power Outage, or Storm Leak? Live Dispatch 24/7
              </h2>
              <p className="text-sm text-white/90">
                Average Austin arrival under 60 minutes. Zero extra midnight surprise fees for Plus members.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BRAND_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#1F2937] hover:bg-[#111827] text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>Emergency Call {BRAND_CONFIG.phoneDisplay}</span>
            </a>
            <Link
              to="/emergency"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-[10px] bg-white text-[#1F2937] hover:bg-[#FAFAF7] font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <span>Safety Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="py-16 lg:py-20 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
                Licensed Across Three Core Trades
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                Complete Home Systems, One Dependable Team
              </h2>
            </div>

            {/* Interactive filter tabs (allowed per design rules) */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-[#EEF1F4] border border-gray-200 self-start">
              {(
                [
                  { id: 'all', label: 'Featured' },
                  { id: 'plumbing', label: 'Plumbing' },
                  { id: 'electrical', label: 'Electrical' },
                  { id: 'roofing', label: 'Roofing' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setServiceTab(tab.id)}
                  className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    serviceTab === tab.id
                      ? 'bg-[#1F2937] text-white shadow-xs'
                      : 'text-[#262B33] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <RevealSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EEF1F4]">
                  <SafeImage
                    src={service.heroImage}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-1.5">
                      <span className="font-semibold text-[#D62828] uppercase tracking-wider">
                        {service.tradeLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">From {formatUsd(service.startingPrice)}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937] group-hover:text-[#D62828] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-sm font-semibold text-[#1F2937]">
                    <span>View Scope &amp; Pricing</span>
                    <ArrowRight className="w-4 h-4 text-[#D62828] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </RevealSection>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#262B33]">
              <span className="inline-flex items-center gap-2 font-medium">
                <Droplets className="w-4 h-4 text-[#D62828]" /> Plumbing &amp; Drains
              </span>
              <span className="inline-flex items-center gap-2 font-medium">
                <Zap className="w-4 h-4 text-[#D62828]" /> Panels, EV &amp; Generators
              </span>
              <span className="inline-flex items-center gap-2 font-medium">
                <Home className="w-4 h-4 text-[#D62828]" /> Roofs &amp; Seamless Gutters
              </span>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D62828] hover:text-[#B91F1F]"
            >
              <span>See All {SERVICES_DATA.length} Specialized Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (4 STEPS) */}
      <section className="py-16 bg-[#EEF1F4] angled-top angled-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
              Zero Surprises From Call to Cleanup
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
              How Ironclad Works in 4 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Call or Book Online',
                desc: 'Choose a convenient 2-hour arrival window or request immediate 24/7 emergency dispatch.',
              },
              {
                num: '02',
                title: 'Free On-Site Diagnosis',
                desc: 'Your licensed technician inspects the problem, takes photos, and explains the root cause clearly.',
              },
              {
                num: '03',
                title: 'Upfront Flat-Rate Quote',
                desc: 'Review exact options in writing before any work begins—zero hourly clock-watching.',
              },
              {
                num: '04',
                title: 'Job Done & Guaranteed',
                desc: 'Tidy workmanship, shoe covers, magnetic nail sweep, and a written 1-year warranty.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-[10px] border border-gray-200 p-6 space-y-3 shadow-xs"
              >
                <span className="font-display text-3xl font-extrabold text-[#D62828] tabular-nums block">
                  {step.num}
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-[#1F2937]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + ANIMATED COUNTERS */}
      <section className="py-16 lg:py-20 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
                  The Ironclad Standard
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                  Built on Straight Answers and Respect for Your Home
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    title: 'Licensed Master Techs',
                    desc: 'State-certified specialists in plumbing, electrical, and roofing—never unvetted day labor.',
                  },
                  {
                    title: 'No Hidden Fees',
                    desc: 'Flat-rate menu pricing approved on-screen before we turn a wrench or pull a wire.',
                  },
                  {
                    title: 'On-Time Guarantee',
                    desc: 'Live arrival text alerts with your technician’s photo and exact ETA window.',
                  },
                  {
                    title: 'Clean Workmanship',
                    desc: 'Boot covers, drop cloths, shop-vac cleanup, and magnetic driveway nail sweeps every visit.',
                  },
                ].map((item) => (
                  <div key={item.title} className="p-4 rounded-[10px] bg-white border border-gray-200">
                    <h3 className="font-display text-lg font-bold uppercase text-[#1F2937]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#1F2937] text-white rounded-[10px] p-8 sm:p-10 shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#F5E9D3] mb-6">
                  Proven Across Central Texas Since 2004
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {STATS_COUNTERS.map((stat) => (
                    <div key={stat.label} className="p-4 rounded-[10px] bg-white/5 border border-white/10">
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-gray-300">{BRAND_CONFIG.licenseNumber}</span>
                  <Link
                    to="/about"
                    className="text-sm font-semibold text-[#F5E9D3] hover:text-white inline-flex items-center gap-1"
                  >
                    <span>Meet Our Team</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED BEFORE & AFTER PROJECTS */}
      <section className="py-16 bg-[#EEF1F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
                Real Austin Installations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                Featured Before &amp; After Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2937] hover:text-[#D62828]"
            >
              <span>Explore Full Project Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS_DATA.slice(0, 2).map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-[10px] border border-gray-200 p-6 shadow-xs space-y-4"
              >
                <BeforeAfterSlider
                  beforeImage={project.beforeImage}
                  afterImage={project.afterImage}
                  beforeLabel={project.beforeLabel}
                  afterLabel={project.afterLabel}
                  title={project.title}
                />
                <div className="pt-2">
                  <div className="flex items-center gap-2 text-xs text-[#6B7280] mb-1">
                    <span className="font-semibold text-[#D62828] uppercase">{project.tradeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.neighborhood}</span>
                    <span aria-hidden="true">·</span>
                    <span>Completed in {project.duration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] mt-1.5">{project.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINANCING & PROMOTIONS */}
      <section className="py-16 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[10px] bg-[#F5E9D3] border border-[#e3d2b3] p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D62828]">
                  <Tag className="w-4 h-4" />
                  <span>New Customer Special</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                  {BRAND_CONFIG.promoBanner.discountTitle}
                </h2>
                <p className="text-sm text-[#262B33] leading-relaxed">
                  {BRAND_CONFIG.promoBanner.discountDetails} Mention code{' '}
                  <strong className="font-bold">{BRAND_CONFIG.promoBanner.discountCode}</strong> when
                  you book online or call our office.
                </p>
              </div>
              <div>
                <Link
                  to="/request-service?promo=SAVE50"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm transition-colors"
                >
                  <span>Claim $50 Off Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-[10px] bg-[#DCEBF7] border border-[#bdd6eb] p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                  <ShieldCheck className="w-4 h-4 text-[#D62828]" />
                  <span>Flexible Monthly Payments</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                  {BRAND_CONFIG.promoBanner.financingHeadline}
                </h2>
                <p className="text-sm text-[#262B33] leading-relaxed">
                  {BRAND_CONFIG.promoBanner.financingDetails}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/free-estimate"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#1F2937] hover:bg-[#111827] text-white font-semibold text-sm transition-colors"
                >
                  <span>Request Financing Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-[10px] bg-white hover:bg-gray-50 text-[#1F2937] font-semibold text-sm border border-gray-300 transition-colors"
                >
                  <span>See Price Guide</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SERVICE AREAS */}
      <section className="py-16 bg-[#EEF1F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
                Local Crews Stationed Across the Metro
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                Central Texas Communities We Serve
              </h2>
            </div>
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2937] hover:text-[#D62828]"
            >
              <span>Check All ZIP Codes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_AREAS_DATA.map((area) => (
              <div
                key={area.city}
                className="bg-white rounded-[10px] border border-gray-200 p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-bold uppercase text-[#1F2937] inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#D62828] shrink-0" />
                    <span>{area.city}</span>
                  </h3>
                  <span className="text-xs font-semibold text-[#6B7280] tabular-nums whitespace-nowrap">
                    {area.responseTime}
                  </span>
                </div>
                <p className="text-xs text-[#6B7280]">{area.highlights}</p>
                <p className="text-xs font-medium text-[#1F2937] tabular-nums pt-1">
                  ZIPs: {area.zips.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SLIDER & VERIFIED PLATFORM STRIP */}
      <section className="py-16 lg:py-20 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
              2,340+ Verified Five-Star Homeowners
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
              What Your Austin Neighbors Say
            </h2>
          </div>

          {/* Interactive Testimonial Slider */}
          <div className="max-w-4xl mx-auto bg-white rounded-[10px] border border-gray-200 shadow-sm p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-1 text-[#D62828]" aria-label="5 out of 5 stars">
                {Array.from({ length: currentReview.rating }).map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length
                    )
                  }
                  aria-label="Previous customer review"
                  className="w-9 h-9 rounded-[8px] border border-gray-200 hover:bg-[#EEF1F4] flex items-center justify-center text-[#1F2937] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS_DATA.length)
                  }
                  aria-label="Next customer review"
                  className="w-9 h-9 rounded-[8px] border border-gray-200 hover:bg-[#EEF1F4] flex items-center justify-center text-[#1F2937] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <blockquote className="text-lg sm:text-xl text-[#262B33] leading-relaxed font-medium">
              “{currentReview.quote}”
            </blockquote>

            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#1F2937]">{currentReview.name}</p>
                <p className="text-xs text-[#6B7280]">
                  {currentReview.neighborhood} · {currentReview.servicePerformed} · Verified on{' '}
                  {currentReview.platform}
                </p>
              </div>
              <Link
                to="/reviews"
                className="text-sm font-semibold text-[#D62828] hover:text-[#B91F1F]"
              >
                Read All Reviews →
              </Link>
            </div>
          </div>

          {/* Review Platform Summary Strip */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {REVIEW_PLATFORMS.map((plat) => (
              <div
                key={plat.name}
                className="bg-[#EEF1F4] rounded-[10px] p-4 flex items-center gap-3 border border-gray-200"
              >
                <Award className="w-6 h-6 text-[#D62828] shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#1F2937]">{plat.name}</p>
                  <p className="text-xs text-[#6B7280] tabular-nums">
                    {plat.score} · {plat.count}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LATEST BLOG POSTS */}
      <section className="py-16 bg-[#EEF1F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D62828] mb-1.5">
                Prevent Costly Breakdowns
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1F2937]">
                Latest Homeowner Guides &amp; Tips
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2937] hover:text-[#D62828]"
            >
              <span>All Homeowner Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EEF1F4]">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-xs text-[#6B7280] mb-1.5">
                      <span className="font-semibold text-[#D62828]">{post.category}</span> ·{' '}
                      {post.readTime}
                    </p>
                    <h3 className="font-display text-xl font-bold uppercase text-[#1F2937] group-hover:text-[#D62828] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mt-2 line-clamp-2">{post.excerpt}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#1F2937]">Read Guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA BANNER */}
      <section className="bg-[#1F2937] text-white py-14 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
            Don&apos;t Wait on Repairs—Call Us Today
          </h2>
          <p className="text-base text-gray-300 max-w-2xl mx-auto">
            Small leaks, warm breakers, and lifted shingles only grow more expensive over time.
            Speak directly with our Austin dispatch desk or lock in your arrival window online.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={BRAND_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-base transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>Call {BRAND_CONFIG.phoneDisplay}</span>
            </a>
            <Link
              to="/request-service"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-white hover:bg-[#FAFAF7] text-[#1F2937] font-semibold text-base transition-colors"
            >
              <span>Schedule Service Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
