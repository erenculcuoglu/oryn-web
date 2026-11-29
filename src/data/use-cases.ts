export interface UseCaseOutputRow {
  label: string;
  secondary: string;
  metricA: string;
  metricB: string;
  delta: string;
  deltaTone: 'negative' | 'warning' | 'neutral';
}

export interface UseCaseItem {
  id: 'sales' | 'finance' | 'operations';
  team: string;
  /** Short, direct question shown on the Home page */
  homeQuestion: string;
  question: string;
  shortBenefit: string;
  assistantName: string;
  traceHex: string;
  traceSoftHex: string;
  dataNeeded: readonly string[];
  governedDefinitions: readonly string[];
  followUpQuestion: string;
  screenshotSlotId: string;
  screenshotFilename: string;
  isSampleData: true;
  samplePeriod: string;
  outputHeadline: string;
  outputColumns: readonly [string, string, string, string];
  outputRows: readonly UseCaseOutputRow[];
}

export const USE_CASES: readonly UseCaseItem[] = [
  {
    id: 'sales',
    team: 'Sales',
    homeQuestion: 'Which customers placed fewer orders?',
    question: 'Which customers placed fewer orders?',
    shortBenefit:
      'Spot contracting accounts before renewal or quarterly review, then drill straight into order frequency and product mix.',
    assistantName: 'Sales Assistant',
    traceHex: '#2451BA',
    traceSoftHex: '#EAF0FF',
    dataNeeded: ['sales.orders', 'sales.order_items', 'core.customers', 'core.regions'],
    governedDefinitions: ['Net Sales', 'Active Customer', 'Repeat Order Cadence'],
    followUpQuestion:
      'Which product lines did Northstar Supply Co. stop reordering in November?',
    screenshotSlotId: 'use-case-sales',
    screenshotFilename: 'use-case-sales.png',
    isSampleData: true,
    samplePeriod: 'Oct 2025 vs. Nov 2025 · USD',
    outputHeadline: 'All three customers ordered less often in November',
    outputColumns: ['Customer', 'Oct Orders', 'Nov Orders', 'Net Sales Diff'],
    outputRows: [
      {
        label: 'Northstar Supply Co.',
        secondary: 'West · Enterprise',
        metricA: '14 orders',
        metricB: '8 orders',
        delta: '-$124K (-43%)',
        deltaTone: 'negative',
      },
      {
        label: 'Harborline Retail Group',
        secondary: 'West · Mid-Market',
        metricA: '11 orders',
        metricB: '7 orders',
        delta: '-$82K (-38%)',
        deltaTone: 'negative',
      },
      {
        label: 'Pacific Crest Goods',
        secondary: 'West · Enterprise',
        metricA: '9 orders',
        metricB: '6 orders',
        delta: '-$42K (-25%)',
        deltaTone: 'warning',
      },
    ],
  },
  {
    id: 'finance',
    team: 'Finance',
    homeQuestion: 'Which invoices need attention this week?',
    question: 'Which customers are driving overdue receivables?',
    shortBenefit:
      'Separate routine timing delays from real collection risk using the exact aging buckets and net sales definitions finance owns.',
    assistantName: 'Finance Assistant',
    traceHex: '#484FA4',
    traceSoftHex: '#EEEFFF',
    dataNeeded: ['finance.invoices', 'finance.ar_ledger', 'finance.credit_memos', 'core.customers'],
    governedDefinitions: ['Overdue Receivables (30+ Days)', 'Net Sales', 'Credit Exposure'],
    followUpQuestion:
      'Do any of these overdue accounts also have open credit memos or disputed shipments?',
    screenshotSlotId: 'use-case-finance',
    screenshotFilename: 'use-case-finance.png',
    isSampleData: true,
    samplePeriod: 'As of Nov 30, 2025 · USD',
    outputHeadline: 'Three accounts hold $277K in 60+ day overdue receivables ($413K total overdue)',
    outputColumns: ['Customer', '31–60 Days', '60+ Days', 'Total Overdue'],
    outputRows: [
      {
        label: 'Beacon Industrial Ltd.',
        secondary: 'Northeast · Net-45',
        metricA: '$48K',
        metricB: '$142K',
        delta: '$190K overdue',
        deltaTone: 'negative',
      },
      {
        label: 'Great Lakes Hardware',
        secondary: 'Midwest · Net-30',
        metricA: '$36K',
        metricB: '$94K',
        delta: '$130K overdue',
        deltaTone: 'negative',
      },
      {
        label: 'Hudson Valley Distributors',
        secondary: 'Northeast · Net-30',
        metricA: '$52K',
        metricB: '$41K',
        delta: '$93K overdue',
        deltaTone: 'warning',
      },
    ],
  },
  {
    id: 'operations',
    team: 'Operations',
    homeQuestion: 'Which products are piling up in stock?',
    question: 'Which products are building inventory while sales slow down?',
    shortBenefit:
      'Flag slow-moving SKUs tying up warehouse space and working capital before overstock turns into markdowns.',
    assistantName: 'Operations Assistant',
    traceHex: '#0F766E',
    traceSoftHex: '#F0FDFA',
    dataNeeded: [
      'ops.inventory_snapshots',
      'ops.warehouse_stock',
      'sales.order_items',
      'core.products',
    ],
    governedDefinitions: ['Days on Hand (DOH)', 'Sell-Through Velocity', 'Net Sales'],
    followUpQuestion:
      'Which warehouses hold the highest excess stock for SKU-4108 and SKU-4290?',
    screenshotSlotId: 'use-case-operations',
    screenshotFilename: 'use-case-operations.png',
    isSampleData: true,
    samplePeriod: 'Oct 2025 vs. Nov 2025 · Units & USD',
    outputHeadline: 'Three core SKUs grew on-hand stock over 20% while monthly unit sales fell',
    outputColumns: ['Product SKU', 'Stock Change', 'Unit Sales', 'Days on Hand'],
    outputRows: [
      {
        label: 'SKU-4108 · Modular Valve Kit',
        secondary: 'Industrial Line',
        metricA: '+28% stock',
        metricB: '-24% units',
        delta: '96 DOH',
        deltaTone: 'negative',
      },
      {
        label: 'SKU-4290 · Heavy Duty Bracket',
        secondary: 'Hardware Line',
        metricA: '+22% stock',
        metricB: '-19% units',
        delta: '84 DOH',
        deltaTone: 'warning',
      },
      {
        label: 'SKU-3812 · Thermal Seal Pack',
        secondary: 'Components',
        metricA: '+21% stock',
        metricB: '-16% units',
        delta: '78 DOH',
        deltaTone: 'warning',
      },
    ],
  },
] as const;
