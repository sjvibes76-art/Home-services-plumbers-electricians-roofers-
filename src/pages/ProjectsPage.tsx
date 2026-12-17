import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, X } from 'lucide-react';
import { PROJECTS_DATA, ProjectItem, TradeCategory } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SafeImage } from '../components/SafeImage';

export function ProjectsPage() {
  const [filter, setFilter] = useState<'all' | TradeCategory>('all');
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProject]);

  const items =
    filter === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.trade === filter);

  return (
    <>
      <PageMeta
        title="Projects & Before/After Gallery"
        description="Browse real Austin plumbing, electrical, and roofing transformations with interactive before and after comparisons."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Projects & Gallery' }]} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                Completed Austin Projects &amp; Before / After Gallery
              </h1>
              <p className="text-base text-[#6B7280] mt-2 max-w-2xl">
                Drag the comparison sliders or click Inspect Photos to view detailed specs from
                recent installations.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 bg-white rounded-[10px] border border-gray-200 self-start">
              {(
                [
                  { id: 'all', label: 'All Projects' },
                  { id: 'plumbing', label: 'Plumbing' },
                  { id: 'electrical', label: 'Electrical' },
                  { id: 'roofing', label: 'Roofing' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-[8px] text-xs font-semibold cursor-pointer transition-colors ${
                    filter === tab.id
                      ? 'bg-[#D62828] text-white'
                      : 'text-[#262B33] hover:bg-[#EEF1F4]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {items.map((proj) => (
              <article
                key={proj.id}
                className="bg-white rounded-[10px] border border-gray-200 p-6 shadow-xs space-y-4"
              >
                <BeforeAfterSlider
                  beforeImage={proj.beforeImage}
                  afterImage={proj.afterImage}
                  beforeLabel={proj.beforeLabel}
                  afterLabel={proj.afterLabel}
                  title={proj.title}
                />

                <div className="pt-2 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7280]">
                    <span>
                      <strong className="text-[#D62828] uppercase">{proj.tradeLabel}</strong> ·{' '}
                      {proj.neighborhood} · {proj.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxProject(proj)}
                      className="inline-flex items-center gap-1 font-semibold text-[#1F2937] hover:text-[#D62828] cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Open Lightbox</span>
                    </button>
                  </div>

                  <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{proj.summary}</p>

                  <p className="text-xs font-medium text-[#1F2937] pt-1">
                    Specs: {proj.specs.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/free-estimate"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm"
            >
              Request an Estimate for a Similar Upgrade
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-50 bg-black/80 p-4 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[10px] max-w-4xl w-full overflow-hidden shadow-2xl"
          >
            <div className="bg-[#1F2937] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#F5E9D3] uppercase font-semibold">
                  {lightboxProject.tradeLabel} · {lightboxProject.neighborhood}
                </p>
                <h2 className="font-display text-2xl font-bold uppercase">
                  {lightboxProject.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close project lightbox"
                onClick={() => setLightboxProject(null)}
                className="w-9 h-9 rounded-[8px] bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FAFAF7]">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase text-[#6B7280]">
                  Before: {lightboxProject.beforeLabel}
                </span>
                <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-gray-200">
                  <SafeImage
                    src={lightboxProject.beforeImage}
                    alt={lightboxProject.beforeLabel}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase text-[#D62828]">
                  After: {lightboxProject.afterLabel}
                </span>
                <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-gray-200">
                  <SafeImage
                    src={lightboxProject.afterImage}
                    alt={lightboxProject.afterLabel}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-white border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#262B33]">{lightboxProject.summary}</p>
              <Link
                to="/request-service"
                className="px-4 py-2 rounded-[8px] bg-[#D62828] text-white text-xs font-semibold shrink-0"
              >
                Book Similar Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
