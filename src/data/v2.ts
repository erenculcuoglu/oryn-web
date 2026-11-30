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
  /** Natural English phrase with article ("the West", "the Northeast") */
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

export const V2_ANALYSIS_META = {
  sampleBadge: 'Sample data',
  period: 'Oct 2025 vs. Nov 2025',
  rollingPreset: 'Last 2 completed months',
  currency: 'USD',
  metricName: 'Net Sales',
  assistant: 'Sales Assistant',
  connection: 'MySQL · prod_analytics_ro',
  primaryQuestion:
    'Which region had the largest drop in net sales in November compared to October?',
  totalOctM: 4.24,
  totalNovM: 3.89,
  totalDiffK: -350,
  totalPct: -8.3,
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
  tables: ['sales.orders', 'sales.order_items', 'finance.credit_memos', 'core.regions'],
} as const;

export const V2_REGIONS: readonly V2Region[] = [
  {
    id: 'west',
    label: 'West',
    inPhrase: 'the West',
    octSalesM: 1.2,
    novSalesM: 0.9,
    diffK: -300,
    pctChange: -25.0,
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
        sharePct: 41.3,
      },
      {
        customer: 'Harborline Retail Group',
        segment: 'Mid-Market',
        octSalesK: 214,
        novSalesK: 132,
        diffK: -82,
        pctChange: -38.3,
        sharePct: 27.3,
      },
      {
        customer: 'Pacific Crest Goods',
        segment: 'Enterprise',
        octSalesK: 168,
        novSalesK: 126,
        diffK: -42,
        pctChange: -25.0,
        sharePct: 14.0,
      },
      {
        customer: 'All other West accounts (38)',
        segment: 'Combined',
        octSalesK: 532,
        novSalesK: 480,
        diffK: -52,
        pctChange: -9.8,
        sharePct: 17.3,
      },
    ],
  },
  {
    id: 'northeast',
    label: 'Northeast',
    inPhrase: 'the Northeast',
    octSalesM: 1.18,
    novSalesM: 1.12,
    diffK: -60,
    pctChange: -5.1,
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
        sharePct: 40.0,
      },
      {
        customer: 'Hudson Valley Distributors',
        segment: 'Mid-Market',
        octSalesK: 195,
        novSalesK: 180,
        diffK: -15,
        pctChange: -7.7,
        sharePct: 25.0,
      },
      {
        customer: 'Merrimack Commerce',
        segment: 'Mid-Market',
        octSalesK: 148,
        novSalesK: 138,
        diffK: -10,
        pctChange: -6.8,
        sharePct: 16.7,
      },
      {
        customer: 'All other Northeast accounts (44)',
        segment: 'Combined',
        octSalesK: 597,
        novSalesK: 586,
        diffK: -11,
        pctChange: -1.8,
        sharePct: 18.3,
      },
    ],
  },
  {
    id: 'midwest',
    label: 'Midwest',
    inPhrase: 'the Midwest',
    octSalesM: 0.96,
    novSalesM: 0.93,
    diffK: -30,
    pctChange: -3.1,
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
        sharePct: 40.0,
      },
      {
        customer: 'Heartland Components',
        segment: 'Mid-Market',
        octSalesK: 154,
        novSalesK: 146,
        diffK: -8,
        pctChange: -5.2,
        sharePct: 26.7,
      },
      {
        customer: 'Prairie Line Supply',
        segment: 'Mid-Market',
        octSalesK: 121,
        novSalesK: 115,
        diffK: -6,
        pctChange: -5.0,
        sharePct: 20.0,
      },
      {
        customer: 'All other Midwest accounts (31)',
        segment: 'Combined',
        octSalesK: 503,
        novSalesK: 499,
        diffK: -4,
        pctChange: -0.8,
        sharePct: 13.3,
      },
    ],
  },
  {
    id: 'south',
    label: 'South',
    inPhrase: 'the South',
    octSalesM: 0.9,
    novSalesM: 0.94,
    diffK: 40,
    pctChange: 4.4,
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
        sharePct: 45.0,
      },
      {
        customer: 'Gulf Coast Builders',
        segment: 'Mid-Market',
        octSalesK: 142,
        novSalesK: 152,
        diffK: 10,
        pctChange: 7.0,
        sharePct: 25.0,
      },
      {
        customer: 'Sunbelt Distribution',
        segment: 'Mid-Market',
        octSalesK: 118,
        novSalesK: 124,
        diffK: 6,
        pctChange: 5.1,
        sharePct: 15.0,
      },
      {
        customer: 'All other South accounts (29)',
        segment: 'Combined',
        octSalesK: 476,
        novSalesK: 482,
        diffK: 6,
        pctChange: 1.3,
        sharePct: 15.0,
      },
    ],
  },
] as const;

export const V2_LOOP_STEPS = [
  {
    num: '01',
    label: 'Ask & verify',
    short: 'Plain question + inspectable SQL & metrics',
    href: '#ask',
  },
  {
    num: '02',
    label: 'Keep on a dashboard',
    short: 'Live Tiles & Data, in-dashboard Assistant, PDF & Excel',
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
    short: 'Zero-row privacy mode, read-only SQL & BYOK',
    href: '#governance',
  },
] as const;

export const V2_USE_CASES: readonly V2UseCase[] = [
  {
    id: 'sales',
    team: 'Sales',
    assistantName: 'Sales Assistant',
    question: 'Which accounts placed fewer orders in November?',
    outputHeadline: 'Three West accounts drove the sharpest drop in November order frequency',
    period: 'Oct 2025 vs. Nov 2025 · USD',
    tables: ['sales.orders', 'sales.order_items', 'core.customers', 'core.regions'],
    definitions: ['Net Sales', 'Active Customer', 'Repeat Order Cadence'],
    followUp: 'Which product lines did Northstar Supply Co. stop reordering in November?',
    columns: ['Account', 'Oct Orders', 'Nov Orders', 'Net Sales Diff'],
    rows: [
      {
        label: 'Northstar Supply Co.',
        sublabel: 'West · Enterprise',
        colA: '14 orders',
        colB: '8 orders',
        delta: '-$124K (-43%)',
        tone: 'danger',
      },
      {
        label: 'Harborline Retail Group',
        sublabel: 'West · Mid-Market',
        colA: '11 orders',
        colB: '7 orders',
        delta: '-$82K (-38%)',
        tone: 'danger',
      },
      {
        label: 'Pacific Crest Goods',
        sublabel: 'West · Enterprise',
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
    period: 'As of Nov 30, 2025 · USD',
    tables: ['finance.invoices', 'finance.ar_ledger', 'finance.credit_memos', 'core.customers'],
    definitions: ['Overdue Receivables (30+ Days)', 'Net Sales', 'Credit Exposure'],
    followUp: 'Do any of these overdue accounts have open credit memos or disputed shipments?',
    columns: ['Account', '31–60 Days', '60+ Days', 'Total Overdue'],
    rows: [
      {
        label: 'Beacon Industrial Ltd.',
        sublabel: 'Northeast · Net-45',
        colA: '$48K',
        colB: '$142K',
        delta: '$190K overdue',
        tone: 'danger',
      },
      {
        label: 'Great Lakes Hardware',
        sublabel: 'Midwest · Net-30',
        colA: '$36K',
        colB: '$94K',
        delta: '$130K overdue',
        tone: 'danger',
      },
      {
        label: 'Hudson Valley Distributors',
        sublabel: 'Northeast · Net-30',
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
    question: 'Which products are building stock while sales slow down?',
    outputHeadline: 'Three core SKUs grew on-hand inventory over 20% as monthly unit sales fell',
    period: 'Oct 2025 vs. Nov 2025 · Units & USD',
    tables: ['ops.inventory_snapshots', 'ops.warehouse_stock', 'sales.order_items', 'core.products'],
    definitions: ['Days on Hand (DOH)', 'Sell-Through Velocity', 'Net Sales'],
    followUp: 'Which warehouses hold the highest excess stock for SKU-4108 and SKU-4290?',
    columns: ['Product SKU', 'Stock Change', 'Unit Sales', 'Days on Hand'],
    rows: [
      {
        label: 'SKU-4108 · Modular Valve Kit',
        sublabel: 'Industrial Line',
        colA: '+28% stock',
        colB: '-24% units',
        delta: '96 DOH',
        tone: 'danger',
      },
      {
        label: 'SKU-4290 · Heavy Duty Bracket',
        sublabel: 'Hardware Line',
        colA: '+22% stock',
        colB: '-19% units',
        delta: '84 DOH',
        tone: 'warn',
      },
      {
        label: 'SKU-3812 · Thermal Seal Pack',
        sublabel: 'Components',
        colA: '+21% stock',
        colB: '-16% units',
        delta: '78 DOH',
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
    unlocks: 'Store orders, regional net sales, repeat customers, and product velocity straight from your live tables.',
    question: '“Where did net sales drop in November compared to October?”',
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
    question: '“Pull the latest account notes for our three declining West accounts.”',
  },
] as const;
