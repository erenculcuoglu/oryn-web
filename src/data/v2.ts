export interface V2MonthlyYoY {
  month: string;
  sales2024M: number;
  sales2025M: number;
  diffK: number;
  pctChange: number;
  note?: 'amount-drop' | 'pct-drop';
}

export interface V2CustomerRow {
  customer: string;
  segment: string;
  octSalesK: number;
  novSalesK: number;
  diffK: number;
  pctChange: number;
  sharePct: number;
}

export interface V2Region {
  id: 'west' | 'northeast' | 'midwest' | 'south';
  label: string;
  inPhrase: string;
  octSalesM: number;
  novSalesM: number;
  diffK: number;
  pctChange: number;
  topThreeSharePct: number;
  topThreeDiffK: number;
  customers: readonly V2CustomerRow[];
}

export interface V2UseCase {
  id: 'sales' | 'finance' | 'operations';
  team: string;
  assistantName: string;
  question: string;
  outputHeadline: string;
  period: string;
  tables: readonly string[];
  definitions: readonly string[];
  followUp: string;
  columns: readonly [string, string, string, string];
  rows: readonly {
    label: string;
    sublabel: string;
    colA: string;
    colB: string;
    delta: string;
    tone: 'danger' | 'warn' | 'neutral';
  }[];
}

export const V2_APP_URL = 'https://app.orynbi.com';

/**
 * Verified numbers grounded in Oryn's built-in `Demo company data` (oryn_sample, as of 2025-12-30).
 * Used as a single continuous thread across Hero -> 01 Ask -> 02 Dashboard -> 03 Track -> 04 Privacy.
 */
export const V2_YOY_META = {
  sampleBadge: 'Demo company data',
  period: '2024 vs. 2025 (through Dec 30)',
  rollingPreset: 'Last 12 completed months',
  currency: 'USD',
  metricName: 'Net Sales',
  assistant: 'Sales Assistant',
  connection: 'MySQL · oryn_sample',
  primaryQuestion: 'Compare 2024 vs. 2025 monthly net sales — where did we drop most?',
  total2024M: 24.1,
  total2025M: 24.97,
  totalYoYPct: 3.6,
  biggestAmountDrop: { month: 'May', diffK: -387, pctChange: -14.9, sales2024M: 2.6, sales2025M: 2.21 },
  biggestPctDrop: { month: 'Jan', diffK: -362, pctChange: -18.7, sales2024M: 1.94, sales2025M: 1.58 },
} as const;

export const V2_YOY_MONTHS: readonly V2MonthlyYoY[] = [
  { month: 'Jan', sales2024M: 1.94, sales2025M: 1.58, diffK: -362, pctChange: -18.7, note: 'pct-drop' },
  { month: 'Feb', sales2024M: 1.82, sales2025M: 1.95, diffK: 130, pctChange: 7.1 },
  { month: 'Mar', sales2024M: 2.04, sales2025M: 2.21, diffK: 170, pctChange: 8.3 },
  { month: 'Apr', sales2024M: 2.12, sales2025M: 2.28, diffK: 160, pctChange: 7.5 },
  { month: 'May', sales2024M: 2.6, sales2025M: 2.21, diffK: -387, pctChange: -14.9, note: 'amount-drop' },
  { month: 'Jun', sales2024M: 1.98, sales2025M: 2.16, diffK: 180, pctChange: 9.1 },
  { month: 'Jul', sales2024M: 1.91, sales2025M: 2.08, diffK: 170, pctChange: 8.9 },
  { month: 'Aug', sales2024M: 1.88, sales2025M: 2.04, diffK: 160, pctChange: 8.5 },
  { month: 'Sep', sales2024M: 2.02, sales2025M: 2.19, diffK: 170, pctChange: 8.4 },
  { month: 'Oct', sales2024M: 2.08, sales2025M: 2.24, diffK: 160, pctChange: 7.7 },
  { month: 'Nov', sales2024M: 1.92, sales2025M: 2.11, diffK: 190, pctChange: 9.9 },
  { month: 'Dec', sales2024M: 1.79, sales2025M: 1.92, diffK: 133, pctChange: 7.4 },
] as const;

export const V2_ANALYSIS_META = {
  sampleBadge: 'Sample data',
  period: '2024 vs. 2025 (through Dec 30)',
  rollingPreset: 'Last 12 completed months',
  currency: 'USD',
  metricName: 'Net Sales',
  assistant: 'Sales Assistant',
  connection: 'MySQL · oryn_sample',
  primaryQuestion: V2_YOY_META.primaryQuestion,
  totalOctM: 24.1,
  totalNovM: 24.97,
  totalDiffK: 874,
  totalPct: 3.6,
} as const;

export const V2_NET_SALES_DEF = {
  name: 'Net Sales',
  owner: 'Finance & RevOps',
  sharedBy: ['Sales Assistant', 'Finance Assistant', 'Operations Assistant'],
  formula: 'SUM(gross_order_amount - line_discount_amount - approved_returns)',
  inclusions: [
    'Invoiced and fulfilled B2B orders posted in the selected fiscal month',
    'Approved return credit memos within the same posting period',
  ],
  exclusions: [
    'Canceled orders, open draft quotes, and internal test accounts',
    'Pass-through freight charges and sales tax',
  ],
  tables: ['sales.orders', 'sales.order_items', 'finance.credit_memos', 'core.customers'],
} as const;

export const V2_LOOP_STEPS = [
  {
    num: '01',
    label: 'Ask & verify',
    short: 'Ask a question and check how the number was calculated',
    href: '#ask',
  },
  {
    num: '02',
    label: 'Keep on a dashboard',
    short: 'Live charts, in-dashboard Assistant, PDF & Excel export',
    href: '#dashboard',
  },
  {
    num: '03',
    label: 'Track automatically',
    short: 'Scheduled weekly emails & threshold alerts',
    href: '#track',
  },
  {
    num: '04',
    label: 'Stay in control',
    short: 'Private data mode, read-only access & spending limits',
    href: '#governance',
  },
] as const;

export const V2_USE_CASES: readonly V2UseCase[] = [
  {
    id: 'sales',
    team: 'Sales',
    assistantName: 'Sales Assistant',
    question: 'Which accounts placed fewer orders in November?',
    outputHeadline: 'All three priority accounts ordered less often in November',
    period: 'Oct 2025 vs. Nov 2025 · USD',
    tables: ['sales.orders', 'sales.order_items', 'core.customers'],
    definitions: ['Net Sales', 'Active Customer', 'Repeat Order Cadence'],
    followUp: 'Which product lines did Northstar Supply Co. stop reordering in November?',
    columns: ['Account', 'Oct Orders', 'Nov Orders', 'Net Sales Diff'],
    rows: [
      {
        label: 'Northstar Supply Co.',
        sublabel: 'Enterprise',
        colA: '14 orders',
        colB: '8 orders',
        delta: '-$124K (-43%)',
        tone: 'danger',
      },
      {
        label: 'Harborline Retail Group',
        sublabel: 'Mid-Market',
        colA: '11 orders',
        colB: '7 orders',
        delta: '-$82K (-38%)',
        tone: 'danger',
      },
      {
        label: 'Pacific Crest Goods',
        sublabel: 'Enterprise',
        colA: '9 orders',
        colB: '6 orders',
        delta: '-$42K (-25%)',
        tone: 'warn',
      },
    ],
  },
  {
    id: 'finance',
    team: 'Finance',
    assistantName: 'Finance Assistant',
    question: 'Which accounts hold the largest overdue receivables?',
    outputHeadline: 'Three accounts hold $277K past 60 days ($413K total overdue)',
    period: 'As of Dec 30, 2025 · USD',
    tables: ['finance.invoices', 'finance.ar_ledger', 'finance.credit_memos', 'core.customers'],
    definitions: ['Overdue Receivables (30+ Days)', 'Net Sales', 'Credit Exposure'],
    followUp: 'Do any of these overdue accounts have open credit memos or disputed shipments?',
    columns: ['Account', '31–60 Days', '60+ Days', 'Total Overdue'],
    rows: [
      {
        label: 'Beacon Industrial Ltd.',
        sublabel: 'Net-45',
        colA: '$48K',
        colB: '$142K',
        delta: '$190K overdue',
        tone: 'danger',
      },
      {
        label: 'Great Lakes Hardware',
        sublabel: 'Net-30',
        colA: '$36K',
        colB: '$94K',
        delta: '$130K overdue',
        tone: 'danger',
      },
      {
        label: 'Hudson Valley Distributors',
        sublabel: 'Net-30',
        colA: '$52K',
        colB: '$41K',
        delta: '$93K overdue',
        tone: 'warn',
      },
    ],
  },
  {
    id: 'operations',
    team: 'Operations',
    assistantName: 'Operations Assistant',
    question: 'Which products are below reorder level right now?',
    outputHeadline: '22 of 75 products are below reorder level (21 critical low, 1 out of stock)',
    period: 'Snapshot as of Dec 30, 2025 · Units',
    tables: ['ops.inventory_snapshots', 'ops.warehouse_stock', 'core.products'],
    definitions: ['Reorder Level', 'Days on Hand (DOH)', 'Stock Status'],
    followUp: 'Which suppliers have the shortest lead time for the 1 out-of-stock SKU?',
    columns: ['Product SKU', 'On Hand', 'Reorder Point', 'Status'],
    rows: [
      {
        label: 'SKU-4108 · Modular Valve Kit',
        sublabel: 'Industrial Line',
        colA: '0 units',
        colB: '45 units',
        delta: 'Out of stock',
        tone: 'danger',
      },
      {
        label: 'SKU-4290 · Heavy Duty Bracket',
        sublabel: 'Hardware Line',
        colA: '11 units',
        colB: '60 units',
        delta: 'Critical low',
        tone: 'danger',
      },
      {
        label: 'SKU-3812 · Thermal Seal Pack',
        sublabel: 'Components',
        colA: '18 units',
        colB: '50 units',
        delta: 'Critical low',
        tone: 'warn',
      },
    ],
  },
] as const;

export const V2_VERIFIED_CONNECTIONS = [
  {
    id: 'mysql',
    name: 'MySQL',
    kind: 'Read-only SQL',
    unlocks: 'Store orders, monthly net sales, repeat customers, and product velocity straight from your live tables.',
    question: '“Compare 2024 vs. 2025 monthly net sales — where did we drop most?”',
  },
  {
    id: 'sql-server',
    name: 'SQL Server',
    kind: 'ERP & App SQL',
    unlocks: 'Invoices, overdue receivables, and inventory snapshots directly from ERP or business databases — no ETL copy.',
    question: '“Which accounts have overdue receivables past 60 days?”',
  },
  {
    id: 'mcp',
    name: 'MCP Servers',
    kind: 'External Tools',
    unlocks: 'Connect external tools and APIs alongside your SQL metrics via scoped MCP endpoints.',
    question: '“Pull the latest account notes for our declining May accounts.”',
  },
] as const;
