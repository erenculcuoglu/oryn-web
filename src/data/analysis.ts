export interface CustomerBreakdownRow {
  customer: string;
  segment: string;
  octSalesK: number;
  novSalesK: number;
  diffK: number;
  pctChange: number;
  shareOfDropPct: number;
}

export interface RegionAnalysis {
  id: 'west' | 'northeast' | 'midwest' | 'south';
  name: string;
  /** Distinct wayfinding trace accent carried from chart selection to follow-up breakdown */
  traceHex: string;
  traceSoftHex: string;
  traceBorderHex: string;
  octSalesM: number;
  novSalesM: number;
  diffK: number;
  pctChange: number;
  followUpQuestion: string;
  followUpSummary: string;
  topThreeSharePct: number;
  topThreeDiffK: number;
  customers: readonly CustomerBreakdownRow[];
}

export interface MetricDefinition {
  id: string;
  name: string;
  owner: string;
  usedBy: readonly string[];
  formula: string;
  inclusions: readonly string[];
  exclusions: readonly string[];
  sourceTables: readonly string[];
  lastReviewed: string;
}

export const SAMPLE_ANALYSIS_META = {
  isSampleData: true as const,
  sampleLabel: 'Sample data',
  year: 2025,
  comparisonPeriod: 'Oct 2025 vs. Nov 2025',
  periodNote: 'Two completed months · FY 2025',
  currency: 'USD',
  currencySymbol: '$',
  metricName: 'Net Sales',
  assistantName: 'Sales Assistant',
  primaryQuestion:
    'Which region had the largest drop in net sales in November compared to October?',
  companyTotalOctM: 4.24,
  companyTotalNovM: 3.89,
  companyTotalDiffK: -350,
  companyTotalPctChange: -8.3,
  defaultRegionId: 'west' as const,
};

export const NET_SALES_DEFINITION: MetricDefinition = {
  id: 'net-sales',
  name: 'Net Sales',
  owner: 'Finance & RevOps',
  usedBy: ['Sales Assistant', 'Finance Assistant'],
  formula: 'SUM(gross_order_amount - line_discount_amount - approved_returns)',
  inclusions: [
    'Invoiced and fulfilled B2B orders within the selected fiscal month',
    'Credit memos tied to approved returns in the same posting period',
  ],
  exclusions: [
    'Canceled orders, draft quotes, and internal test accounts',
    'Pass-through freight charges and sales tax',
  ],
  sourceTables: ['sales.orders', 'sales.order_items', 'finance.credit_memos', 'core.regions'],
  lastReviewed: 'Nov 2025',
};

export const REGION_ANALYSES: readonly RegionAnalysis[] = [
  {
    id: 'west',
    name: 'West Region',
    traceHex: '#2451BA',
    traceSoftHex: '#EAF0FF',
    traceBorderHex: '#FDBA74',
    octSalesM: 1.2,
    novSalesM: 0.9,
    diffK: -300,
    pctChange: -25.0,
    followUpQuestion:
      'How much of the drop in West Region comes from the top three customers?',
    followUpSummary:
      'Three accounts represent -$248K (82.7%) of West Region’s -$300K net sales decline between Oct 2025 and Nov 2025.',
    topThreeSharePct: 82.7,
    topThreeDiffK: -248,
    customers: [
      {
        customer: 'Northstar Supply Co.',
        segment: 'Enterprise',
        octSalesK: 286,
        novSalesK: 162,
        diffK: -124,
        pctChange: -43.4,
        shareOfDropPct: 41.3,
      },
      {
        customer: 'Harborline Retail Group',
        segment: 'Mid-Market',
        octSalesK: 214,
        novSalesK: 132,
        diffK: -82,
        pctChange: -38.3,
        shareOfDropPct: 27.3,
      },
      {
        customer: 'Pacific Crest Goods',
        segment: 'Enterprise',
        octSalesK: 168,
        novSalesK: 126,
        diffK: -42,
        pctChange: -25.0,
        shareOfDropPct: 14.0,
      },
      {
        customer: 'All other West accounts (38)',
        segment: 'Combined',
        octSalesK: 532,
        novSalesK: 480,
        diffK: -52,
        pctChange: -9.8,
        shareOfDropPct: 17.3,
      },
    ],
  },
  {
    id: 'northeast',
    name: 'Northeast',
    traceHex: '#484FA4',
    traceSoftHex: '#EEEFFF',
    traceBorderHex: '#93C5FD',
    octSalesM: 1.18,
    novSalesM: 1.12,
    diffK: -60,
    pctChange: -5.1,
    followUpQuestion:
      'How much of the drop in Northeast comes from the top three customers?',
    followUpSummary:
      'Three accounts represent -$49K (81.7%) of Northeast’s -$60K decline in Nov 2025, while the remaining base stayed broadly flat.',
    topThreeSharePct: 81.7,
    topThreeDiffK: -49,
    customers: [
      {
        customer: 'Beacon Industrial Ltd.',
        segment: 'Enterprise',
        octSalesK: 240,
        novSalesK: 216,
        diffK: -24,
        pctChange: -10.0,
        shareOfDropPct: 40.0,
      },
      {
        customer: 'Hudson Valley Distributors',
        segment: 'Mid-Market',
        octSalesK: 195,
        novSalesK: 180,
        diffK: -15,
        pctChange: -7.7,
        shareOfDropPct: 25.0,
      },
      {
        customer: 'Merrimack Commerce',
        segment: 'Mid-Market',
        octSalesK: 148,
        novSalesK: 138,
        diffK: -10,
        pctChange: -6.8,
        shareOfDropPct: 16.7,
      },
      {
        customer: 'All other Northeast accounts (44)',
        segment: 'Combined',
        octSalesK: 597,
        novSalesK: 586,
        diffK: -11,
        pctChange: -1.8,
        shareOfDropPct: 18.3,
      },
    ],
  },
  {
    id: 'midwest',
    name: 'Midwest',
    traceHex: '#0F766E',
    traceSoftHex: '#F0FDFA',
    traceBorderHex: '#5EEAD4',
    octSalesM: 0.96,
    novSalesM: 0.93,
    diffK: -30,
    pctChange: -3.1,
    followUpQuestion:
      'How much of the drop in Midwest comes from the top three customers?',
    followUpSummary:
      'Midwest slipped by -$30K in Nov 2025; the top three declining accounts account for -$26K (86.7%) of the shift.',
    topThreeSharePct: 86.7,
    topThreeDiffK: -26,
    customers: [
      {
        customer: 'Great Lakes Hardware',
        segment: 'Enterprise',
        octSalesK: 182,
        novSalesK: 170,
        diffK: -12,
        pctChange: -6.6,
        shareOfDropPct: 40.0,
      },
      {
        customer: 'Heartland Components',
        segment: 'Mid-Market',
        octSalesK: 154,
        novSalesK: 146,
        diffK: -8,
        pctChange: -5.2,
        shareOfDropPct: 26.7,
      },
      {
        customer: 'Prairie Line Supply',
        segment: 'Mid-Market',
        octSalesK: 121,
        novSalesK: 115,
        diffK: -6,
        pctChange: -5.0,
        shareOfDropPct: 20.0,
      },
      {
        customer: 'All other Midwest accounts (31)',
        segment: 'Combined',
        octSalesK: 503,
        novSalesK: 499,
        diffK: -4,
        pctChange: -0.8,
        shareOfDropPct: 13.3,
      },
    ],
  },
  {
    id: 'south',
    name: 'South',
    traceHex: '#6D28D9',
    traceSoftHex: '#F5F3FF',
    traceBorderHex: '#C4B5FD',
    octSalesM: 0.9,
    novSalesM: 0.94,
    diffK: 40,
    pctChange: 4.4,
    followUpQuestion:
      'Which three customers contributed most to the change in South?',
    followUpSummary:
      'South was the only region to grow in Nov 2025 (+$40K, +4.4%), led by seasonal restocking across three accounts.',
    topThreeSharePct: 85.0,
    topThreeDiffK: 34,
    customers: [
      {
        customer: 'Red River Logistics',
        segment: 'Enterprise',
        octSalesK: 164,
        novSalesK: 182,
        diffK: 18,
        pctChange: 11.0,
        shareOfDropPct: 45.0,
      },
      {
        customer: 'Gulf Coast Builders',
        segment: 'Mid-Market',
        octSalesK: 142,
        novSalesK: 152,
        diffK: 10,
        pctChange: 7.0,
        shareOfDropPct: 25.0,
      },
      {
        customer: 'Sunbelt Distribution',
        segment: 'Mid-Market',
        octSalesK: 118,
        novSalesK: 124,
        diffK: 6,
        pctChange: 5.1,
        shareOfDropPct: 15.0,
      },
      {
        customer: 'All other South accounts (29)',
        segment: 'Combined',
        octSalesK: 476,
        novSalesK: 482,
        diffK: 6,
        pctChange: 1.3,
        shareOfDropPct: 15.0,
      },
    ],
  },
] as const;
