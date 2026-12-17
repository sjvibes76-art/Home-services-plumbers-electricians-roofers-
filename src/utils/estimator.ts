import type { TradeCategory } from '../data/siteData';

export type HomeSizeTier = 'under1500' | '1500to2800' | 'over2800';
export type UrgencyTier = 'standard' | 'same-day' | 'emergency';

export interface EstimatorIssue {
  id: string;
  trade: TradeCategory;
  label: string;
  baseMin: number;
  baseMax: number;
  scalesWithHomeSize: boolean;
  typicalTime: string;
}

export const ESTIMATOR_ISSUES: EstimatorIssue[] = [
  {
    id: 'drain-clear',
    trade: 'plumbing',
    label: 'Drain Cleaning / Main Line Clearing',
    baseMin: 129,
    baseMax: 395,
    scalesWithHomeSize: false,
    typicalTime: '1–2 hours',
  },
  {
    id: 'leak-repair',
    trade: 'plumbing',
    label: 'Slab or Supply Pipe Leak Repair',
    baseMin: 195,
    baseMax: 680,
    scalesWithHomeSize: false,
    typicalTime: '2–3 hours',
  },
  {
    id: 'water-heater',
    trade: 'plumbing',
    label: 'Water Heater Replacement (Tank / Tankless)',
    baseMin: 1650,
    baseMax: 3950,
    scalesWithHomeSize: true,
    typicalTime: '3–5 hours',
  },
  {
    id: 'whole-repipe',
    trade: 'plumbing',
    label: 'Whole-Home PEX-A / Copper Repipe',
    baseMin: 4200,
    baseMax: 9800,
    scalesWithHomeSize: true,
    typicalTime: '2–4 days',
  },
  {
    id: 'outlet-gfci',
    trade: 'electrical',
    label: 'GFCI / Circuit Troubleshooting & Repair',
    baseMin: 135,
    baseMax: 360,
    scalesWithHomeSize: false,
    typicalTime: '1–2 hours',
  },
  {
    id: 'ev-charger',
    trade: 'electrical',
    label: 'Level 2 EV Charger Circuit Install',
    baseMin: 695,
    baseMax: 1450,
    scalesWithHomeSize: false,
    typicalTime: '2–4 hours',
  },
  {
    id: 'panel-200a',
    trade: 'electrical',
    label: '200-Amp Main Electrical Panel Upgrade',
    baseMin: 1950,
    baseMax: 3650,
    scalesWithHomeSize: true,
    typicalTime: '5–7 hours',
  },
  {
    id: 'roof-repair',
    trade: 'roofing',
    label: 'Targeted Roof Leak / Flashing Repair',
    baseMin: 325,
    baseMax: 890,
    scalesWithHomeSize: false,
    typicalTime: '2–3 hours',
  },
  {
    id: 'gutters-6in',
    trade: 'roofing',
    label: 'Seamless 6-Inch Gutters & Downspouts',
    baseMin: 1250,
    baseMax: 2950,
    scalesWithHomeSize: true,
    typicalTime: '4–6 hours',
  },
  {
    id: 'roof-replace',
    trade: 'roofing',
    label: 'Full Class 4 Architectural Roof Replacement',
    baseMin: 8900,
    baseMax: 16500,
    scalesWithHomeSize: true,
    typicalTime: '1–2 days',
  },
];

export interface EstimateOutput {
  minUsd: number;
  maxUsd: number;
  memberMinUsd: number;
  memberMaxUsd: number;
  typicalTime: string;
  issueLabel: string;
}

export function calculateRepairEstimate(params: {
  issueId: string;
  homeSize: HomeSizeTier;
  urgency: UrgencyTier;
}): EstimateOutput {
  const issue =
    ESTIMATOR_ISSUES.find((item) => item.id === params.issueId) ?? ESTIMATOR_ISSUES[0];

  const sizeMultiplier = !issue.scalesWithHomeSize
    ? 1
    : params.homeSize === 'under1500'
      ? 0.9
      : params.homeSize === '1500to2800'
        ? 1.05
        : 1.32;

  const urgencyAdder =
    params.urgency === 'emergency' ? 95 : params.urgency === 'same-day' ? 0 : 0;

  const round5 = (n: number) => Math.round(n / 5) * 5;

  const minUsd = round5(issue.baseMin * sizeMultiplier + urgencyAdder);
  const maxUsd = round5(issue.baseMax * sizeMultiplier + urgencyAdder);

  return {
    minUsd,
    maxUsd,
    memberMinUsd: round5(minUsd * 0.85),
    memberMaxUsd: round5(maxUsd * 0.85),
    typicalTime: issue.typicalTime,
    issueLabel: issue.label,
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
