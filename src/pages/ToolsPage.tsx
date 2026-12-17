import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, CheckSquare, Printer, Square } from 'lucide-react';
import { MAINTENANCE_CHECKLIST_ITEMS, TradeCategory } from '../data/siteData';
import {
  calculateRepairEstimate,
  ESTIMATOR_ISSUES,
  formatUsd,
  HomeSizeTier,
  UrgencyTier,
} from '../utils/estimator';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ToolsPage() {
  const [trade, setTrade] = useState<TradeCategory>('plumbing');
  const tradeIssues = ESTIMATOR_ISSUES.filter((i) => i.trade === trade);
  const [issueId, setIssueId] = useState<string>(ESTIMATOR_ISSUES[0].id);
  const [homeSize, setHomeSize] = useState<HomeSizeTier>('1500to2800');
  const [urgency, setUrgency] = useState<UrgencyTier>('standard');

  const [checkedIds, setCheckedIds] = useState<string[]>(['chk-1', 'chk-6']);

  const handleTradeChange = (nextTrade: TradeCategory) => {
    setTrade(nextTrade);
    const firstIssue = ESTIMATOR_ISSUES.find((i) => i.trade === nextTrade);
    if (firstIssue) setIssueId(firstIssue.id);
  };

  const estimate = calculateRepairEstimate({ issueId, homeSize, urgency });

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <PageMeta
        title="Repair Cost Estimator & Maintenance Checklist"
        description="Estimate plumbing, electrical, and roofing costs in Austin, TX and print our seasonal home maintenance checklist."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Tools & Calculators' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
            Homeowner Repair Estimator &amp; Maintenance Checklist
          </h1>
          <p className="text-base text-[#6B7280] mt-2 max-w-2xl">
            Budget upcoming repairs in seconds using realistic Austin market ranges, then print
            our 10-point seasonal checklist to prevent emergencies.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* 1. REPAIR COST ESTIMATOR */}
          <div className="bg-white rounded-[10px] border border-gray-200 shadow-xs overflow-hidden no-print">
            <div className="bg-[#1F2937] text-white px-6 py-4 flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-[#F5E9D3]" />
              <h2 className="font-display text-2xl font-bold uppercase">
                Interactive Repair &amp; Upgrade Cost Estimator (USD)
              </h2>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="block text-xs font-semibold uppercase text-[#1F2937] mb-2">
                    1. Select Trade
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'plumbing', label: 'Plumbing' },
                        { id: 'electrical', label: 'Electrical' },
                        { id: 'roofing', label: 'Roofing' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleTradeChange(t.id)}
                        className={`py-2.5 px-3 rounded-[10px] text-xs sm:text-sm font-semibold border cursor-pointer transition-colors ${
                          trade === t.id
                            ? 'bg-[#D62828] text-white border-[#D62828]'
                            : 'bg-[#FAFAF7] text-[#1F2937] border-gray-300 hover:bg-[#EEF1F4]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="est-issue" className="block text-xs font-semibold uppercase text-[#1F2937] mb-2">
                    2. Select Repair or Project
                  </label>
                  <select
                    id="est-issue"
                    value={issueId}
                    onChange={(e) => setIssueId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm bg-white"
                  >
                    {tradeIssues.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="est-size" className="block text-xs font-semibold uppercase text-[#1F2937] mb-2">
                      3. Home Size
                    </label>
                    <select
                      id="est-size"
                      value={homeSize}
                      onChange={(e) => setHomeSize(e.target.value as HomeSizeTier)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm bg-white"
                    >
                      <option value="under1500">Under 1,500 sq ft</option>
                      <option value="1500to2800">1,500 – 2,800 sq ft</option>
                      <option value="over2800">Over 2,800 sq ft</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="est-urgency" className="block text-xs font-semibold uppercase text-[#1F2937] mb-2">
                      4. Scheduling Urgency
                    </label>
                    <select
                      id="est-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as UrgencyTier)}
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-gray-300 text-sm bg-white"
                    >
                      <option value="standard">Standard Scheduled Visit</option>
                      <option value="same-day">Same-Day Priority</option>
                      <option value="emergency">After-Hours / 24-7 Emergency</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Result Panel */}
              <div className="lg:col-span-5 bg-[#EEF1F4] rounded-[10px] p-6 border border-gray-200 space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
                    Estimated Austin Price Range
                  </p>
                  <p className="text-sm font-semibold text-[#1F2937] mt-1">
                    {estimate.issueLabel}
                  </p>
                  <p
                    data-testid="estimator-range"
                    className="font-display text-4xl font-extrabold text-[#1F2937] tabular-nums mt-2"
                  >
                    {formatUsd(estimate.minUsd)} – {formatUsd(estimate.maxUsd)}
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Typical completion time: {estimate.typicalTime}
                  </p>
                </div>

                <div className="p-3.5 rounded-[8px] bg-[#F5E9D3] border border-[#e3d2b3] text-xs text-[#1F2937]">
                  <strong>Ironclad Plus Member Rate (15% Off):</strong>{' '}
                  <span className="tabular-nums font-bold">
                    {formatUsd(estimate.memberMinUsd)} – {formatUsd(estimate.memberMaxUsd)}
                  </span>
                </div>

                <Link
                  to={`/request-service?service=${encodeURIComponent(estimate.issueLabel)}`}
                  className="block w-full text-center py-3 px-4 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white text-sm font-semibold transition-colors"
                >
                  Lock In Exact Written Quote
                </Link>
              </div>
            </div>
          </div>

          {/* 2. PRINTABLE HOME MAINTENANCE CHECKLIST */}
          <div className="bg-white rounded-[10px] border border-gray-200 shadow-xs p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
                  Printable Homeowner Guide
                </p>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#1F2937]">
                  Annual Plumbing, Electrical &amp; Roofing Checklist
                </h2>
                <p className="text-xs text-[#6B7280] mt-1 tabular-nums">
                  {checkedIds.length} of {MAINTENANCE_CHECKLIST_ITEMS.length} tasks checked off
                </p>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#1F2937] hover:bg-[#111827] text-white text-xs font-semibold cursor-pointer self-start sm:self-auto"
              >
                <Printer className="w-4 h-4" />
                <span>Print Checklist</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MAINTENANCE_CHECKLIST_ITEMS.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    aria-pressed={checked}
                    className={`text-left p-4 rounded-[10px] border flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#DCEBF7]/50 border-[#1F2937]/30'
                        : 'bg-[#FAFAF7] border-gray-200 hover:bg-[#EEF1F4]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-[#D62828] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-[#6B7280] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280]">
                        {item.season} · {item.trade}
                      </p>
                      <p
                        className={`text-sm font-medium mt-0.5 ${
                          checked ? 'line-through text-[#6B7280]' : 'text-[#1F2937]'
                        }`}
                      >
                        {item.task}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
