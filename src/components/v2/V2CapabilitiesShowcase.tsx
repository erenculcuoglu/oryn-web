import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  LineChart,
  ListOrdered,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import { V2_NET_SALES_DEF } from '@/data/v2';

type CapabilityId = 'chart' | 'ranked' | 'bars' | 'pivot' | 'forecast';

interface TabMeta {
  id: CapabilityId;
  label: string;
  format: string;
  question: string;
  followUp: string;
  icon: typeof LineChart;
}

const TABS: readonly TabMeta[] = [
  {
    id: 'chart',
    label: 'Chart & Analysis',
    format: 'Line chart + variance table',
    question: 'How did monthly sales in 2025 compare with 2024?',
    followUp: "Show which regions drove April's +61.5% jump",
    icon: LineChart,
  },
  {
    id: 'ranked',
    label: 'Ranked Table',
    format: 'Sorted table + risk summary',
    question: 'Which customers have unpaid invoices past their due date, and how much do they owe?',
    followUp: 'E-mail this overdue list to the finance team as a PDF',
    icon: ListOrdered,
  },
  {
    id: 'bars',
    label: 'Visual Ranking',
    format: 'Table with inline bars',
    question: 'What were our top 5 SKUs by revenue in 2025?',
    followUp: 'Show monthly revenue for these 5 SKUs in 2025',
    icon: BarChart3,
  },
  {
    id: 'pivot',
    label: 'Pivot',
    format: 'Cross-tab pivot + totals',
    question: 'Break down 2025 revenue by product category and quarter.',
    followUp: 'Pin this pivot table to my quarterly review dashboard',
    icon: Table2,
  },
  {
    id: 'forecast',
    label: 'Forecast & Advice',
    format: 'Analysis + action plan',
    question: 'Which products are at risk of stockout next month, and how much should we reorder?',
    followUp: 'Alert me whenever any top product falls below 14 days of stock',
    icon: Sparkles,
  },
];

// Grounded in live Oryn demo workspace screenshots (2024 vs 2025 monthly sales in $M)
const YOY_2024 = [1.94, 1.81, 2.44, 1.4, 2.6, 1.44, 1.98, 2.15, 2.16, 1.51, 2.35, 2.32] as const;
const YOY_2025 = [1.57, 2.01, 2.13, 2.26, 2.22, 1.67, 2.05, 1.84, 2.54, 2.36, 2.34, 2.0] as const;

const YOY_TABLE_ROWS = [
  { month: 'Jan', y24: '1,936,135', y25: '1,574,348', pct: '-18.7%', positive: false },
  { month: 'Feb', y24: '1,813,435', y25: '2,006,982', pct: '+10.7%', positive: true },
  { month: 'Mar', y24: '2,436,824', y25: '2,128,366', pct: '-12.7%', positive: false },
  { month: 'Apr', y24: '1,397,817', y25: '2,256,931', pct: '+61.5%', positive: true },
  { month: 'May', y24: '2,602,735', y25: '2,215,652', pct: '-14.9%', positive: false },
  { month: 'Jun', y24: '1,443,552', y25: '1,674,072', pct: '+16.0%', positive: true },
] as const;

const OVERDUE_ROWS = [
  { customer: 'Future Tech Industries', invoices: 10, amount: '348,695.39', oldest: '16.02.2024' },
  { customer: 'Global Medical Systems', invoices: 4, amount: '296,438.46', oldest: '27.06.2024' },
  { customer: 'Future Retail Holdings', invoices: 9, amount: '273,277.51', oldest: '20.02.2024' },
  { customer: 'Apex Energy Partners', invoices: 5, amount: '264,207.05', oldest: '03.05.2024' },
  { customer: 'Apex Retail Industries', invoices: 6, amount: '249,360.71', oldest: '11.06.2024' },
] as const;

const TOP_PRODUCTS = [
  { sku: 'DEL-6282', name: 'Enterprise Wi-Fi AP', revenue: '2,071,960.58', pct: 100, units: 754, orders: 64 },
  { sku: 'CIS-2973', name: 'KVM Console', revenue: '1,513,464.22', pct: 73, units: 533, orders: 44 },
  { sku: 'HP-3749', name: 'KVM Console', revenue: '1,474,148.14', pct: 71, units: 665, orders: 57 },
  { sku: 'CIS-2909', name: 'Enterprise Wi-Fi AP', revenue: '1,304,185.63', pct: 63, units: 496, orders: 48 },
  { sku: 'HP-4134', name: 'KVM Console', revenue: '1,170,220.29', pct: 56, units: 524, orders: 45 },
] as const;

const PIVOT_ROWS = [
  { category: 'Networking & Wi-Fi', q1: '2.31M', q2: '2.54M', q3: '2.68M', q4: '3.19M', total: '10.72M', peakQ4: true },
  { category: 'KVM Consoles', q1: '1.58M', q2: '1.72M', q3: '1.89M', q4: '2.04M', total: '7.23M', peakQ4: false },
  { category: 'Power & Racks', q1: '1.02M', q2: '1.14M', q3: '1.08M', q4: '1.26M', total: '4.50M', peakQ4: false },
  { category: 'Accessories', q1: '0.59M', q2: '0.63M', q3: '0.62M', q4: '0.68M', total: '2.52M', peakQ4: false },
] as const;

const FORECAST_ROWS = [
  { sku: 'DEL-6282', name: 'Enterprise Wi-Fi AP', onHand: '68', forecast30d: '185', runway: '11 days', reorder: '+210 units', urgent: true },
  { sku: 'CIS-2973', name: 'KVM Console', onHand: '54', forecast30d: '118', runway: '14 days', reorder: '+130 units', urgent: true },
  { sku: 'HP-3749', name: 'KVM Console', onHand: '62', forecast30d: '104', runway: '18 days', reorder: '+80 units', urgent: false },
] as const;

function buildPolyline(values: readonly number[]): string {
  return values
    .map((v, i) => {
      const x = 32 + i * 28;
      const y = 148 - (v / 3) * 124;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

const LINE_2024 = buildPolyline(YOY_2024);
const LINE_2025 = buildPolyline(YOY_2025);

export default function V2CapabilitiesShowcase() {
  const [activeId, setActiveId] = useState<CapabilityId>('chart');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === 'undefined') return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const openDefinition = () => {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  };

  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];

  const panelClass = (id: CapabilityId) =>
    activeId === id
      ? 'col-start-1 row-start-1 min-w-0 wb-panel-enter space-y-5'
      : 'col-start-1 row-start-1 min-w-0 invisible pointer-events-none select-none space-y-5';

  return (
    <div className="wb-card overflow-hidden rounded-2xl">
      {/* 5 Capability Tabs (single-row swipe strip on mobile, 5 equal columns on md+) */}
      <div
        role="tablist"
        aria-label="How Oryn answers different business questions"
        className="flex overflow-x-auto wb-no-scrollbar border-b border-wb-line bg-wb-subtle/60 md:grid md:grid-cols-5"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`relative flex shrink-0 min-h-[48px] items-center justify-center gap-2 whitespace-nowrap px-4 py-3 text-xs font-semibold transition-colors cursor-pointer border-r border-wb-line last:border-r-0 ${
                isActive
                  ? 'bg-wb-surface text-wb-accent'
                  : 'text-wb-ink-2 hover:bg-wb-surface/60 hover:text-wb-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-wb-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Zero-CLS Stacked Grid Body (all 5 panels share the same cell so switching never shifts the page) */}
      <div className="grid p-5 sm:p-7">
        {/* 1. CHART & ANALYSIS */}
        <div
          role="tabpanel"
          aria-hidden={activeId !== 'chart'}
          className={panelClass('chart')}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/65 px-4 py-2.5 text-sm font-semibold text-wb-ink">
              “{TABS[0].question}”
            </div>
            <span className="rounded-lg border border-wb-line bg-wb-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-wb-ink-2">
              Auto-selected · {TABS[0].format}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-wb-ink-2">
            Monthly sales were <strong className="text-wb-ink">3.6% higher in 2025</strong>{' '}
            (<strong className="text-wb-ink">24,971,158</strong>, up 873,906 from 2024). Sales
            rose in 6 months and fell in 6 — <strong className="text-wb-ok">April</strong> had the
            largest gain (<strong className="text-wb-ok">+61.5%</strong>), while January saw the
            steepest dip (<strong className="text-wb-danger">-18.7%</strong>).
          </p>

          <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
            {/* Dual-Line SVG Chart */}
            <div className="min-w-0 lg:col-span-6 rounded-xl border border-wb-line bg-wb-subtle/20 p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-bold text-wb-ink">Monthly sales: 2024 vs. 2025</span>
                <div className="flex items-center gap-3 text-[11px] text-wb-ink-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--wb-chart-compare)' }}
                    />
                    2024
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-wb-ink">
                    <span className="h-2 w-2 rounded-full bg-wb-accent" />
                    2025
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 364 174"
                className="w-full h-auto"
                role="img"
                aria-label="Dual-line chart comparing monthly sales in 2024 and 2025"
              >
                {[0, 1, 2, 3].map((val) => {
                  const y = 148 - (val / 3) * 124;
                  return (
                    <g key={val}>
                      <line
                        x1="28"
                        y1={y}
                        x2="348"
                        y2={y}
                        stroke="currentColor"
                        className="text-wb-line"
                        strokeWidth="1"
                      />
                      <text
                        x="22"
                        y={y + 3}
                        textAnchor="end"
                        className="fill-wb-ink-3 text-[9px] font-mono"
                      >
                        {val === 0 ? '0' : `${val}M`}
                      </text>
                    </g>
                  );
                })}

                <polyline
                  fill="none"
                  stroke="var(--wb-chart-compare)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  points={LINE_2024}
                />
                <polyline
                  fill="none"
                  stroke="currentColor"
                  className="text-wb-accent wb-line-draw"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  points={LINE_2025}
                />

                {YOY_2025.map((v, i) => {
                  const x = 32 + i * 28;
                  const y = 148 - (v / 3) * 124;
                  return (
                    <g key={i}>
                      <circle
                        cx={x}
                        cy={y}
                        r={i === 3 ? 4 : 2.6}
                        className={i === 3 ? 'fill-wb-ok' : 'fill-wb-accent'}
                      />
                      <text
                        x={x}
                        y="165"
                        textAnchor="middle"
                        className="fill-wb-ink-3 text-[8.5px] font-mono"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Side-by-side Variance Table */}
            <div className="min-w-0 lg:col-span-6 overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
              <table className="w-full min-w-[340px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                    <th className="px-3 py-2 text-left">Month</th>
                    <th className="px-3 py-2 text-right">Sales 2024</th>
                    <th className="px-3 py-2 text-right">Sales 2025</th>
                    <th className="px-3 py-2 text-right">Change %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wb-line tabular-nums">
                  {YOY_TABLE_ROWS.map((r) => (
                    <tr key={r.month}>
                      <td className="px-3 py-2 font-semibold text-wb-ink">{r.month}</td>
                      <td className="px-3 py-2 text-right font-mono text-wb-ink-3">{r.y24}</td>
                      <td className="px-3 py-2 text-right font-mono text-wb-ink">{r.y25}</td>
                      <td
                        className={`px-3 py-2 text-right font-mono font-semibold ${
                          r.positive ? 'text-wb-ok' : 'text-wb-danger'
                        }`}
                      >
                        {r.pct}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 2. RANKED TABLE */}
        <div
          role="tabpanel"
          aria-hidden={activeId !== 'ranked'}
          className={panelClass('ranked')}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/65 px-4 py-2.5 text-sm font-semibold text-wb-ink">
              “{TABS[1].question}”
            </div>
            <span className="rounded-lg border border-wb-line bg-wb-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-wb-ink-2">
              Auto-selected · {TABS[1].format}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-wb-ink-2">
            As of 30.12.2025, <strong className="text-wb-ink">80 customers owe 8,421,805</strong>{' '}
            across <strong className="text-wb-ink">335 overdue invoices</strong>. Future Tech
            Industries holds the largest overdue balance:{' '}
            <strong className="text-wb-ink">348,695.39</strong> across 10 invoices.
          </p>

          <div className="overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
            <table className="w-full min-w-[460px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                  <th className="px-4 py-2.5 text-left">Customer</th>
                  <th className="px-4 py-2.5 text-right">Overdue invoices</th>
                  <th className="px-4 py-2.5 text-right">Overdue amount</th>
                  <th className="px-4 py-2.5 text-right">Oldest due date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wb-line tabular-nums">
                {OVERDUE_ROWS.map((row, idx) => (
                  <tr key={row.customer} className={idx === 0 ? 'bg-wb-accent-soft/25' : ''}>
                    <td className="px-4 py-2.5 font-semibold text-wb-ink">{row.customer}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-2">
                      {row.invoices}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-wb-ink">
                      {row.amount}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-3">
                      {row.oldest}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-wb-ink-3">
            Showing rows 1–5 of 80 · Tax-inclusive totals of unpaid invoices past due date.
          </p>
        </div>

        {/* 3. VISUAL RANKING (INLINE BAR TABLE) */}
        <div
          role="tabpanel"
          aria-hidden={activeId !== 'bars'}
          className={panelClass('bars')}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/65 px-4 py-2.5 text-sm font-semibold text-wb-ink">
              “{TABS[2].question}”
            </div>
            <span className="rounded-lg border border-wb-line bg-wb-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-wb-ink-2">
              Auto-selected · {TABS[2].format}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-wb-ink-2">
            The top 5 SKUs by revenue in 2025 were led by{' '}
            <strong className="text-wb-ink">Enterprise Wi-Fi AP (SKU DEL-6282)</strong> with{' '}
            <strong className="text-wb-ink">2,071,960.58</strong> in net revenue.
          </p>

          <div className="overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
            <table className="w-full min-w-[460px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                  <th className="px-4 py-2.5 text-left">SKU</th>
                  <th className="px-4 py-2.5 text-left">Product</th>
                  <th className="px-4 py-2.5 text-right min-w-[170px]">Revenue</th>
                  <th className="px-4 py-2.5 text-right">Units sold</th>
                  <th className="px-4 py-2.5 text-right">Orders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wb-line tabular-nums">
                {TOP_PRODUCTS.map((item) => (
                  <tr key={item.sku}>
                    <td className="px-4 py-2.5 font-mono text-wb-ink-3">{item.sku}</td>
                    <td className="px-4 py-2.5 font-semibold text-wb-ink">{item.name}</td>
                    <td className="px-4 py-1.5 text-right font-mono font-semibold text-wb-ink">
                      <div className="relative overflow-hidden rounded bg-wb-subtle/40 px-2.5 py-1">
                        <span
                          aria-hidden="true"
                          className="wb-bar-grow absolute inset-y-0 left-0 bg-wb-accent/18"
                          style={{ width: `${item.pct}%` }}
                        />
                        <span className="relative">{item.revenue}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-2">{item.units}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-3">
                      {item.orders}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-wb-ink-3">
            Calculated from order-item lines after discounts — matching stored order totals.
          </p>
        </div>

        {/* 4. PIVOT */}
        <div
          role="tabpanel"
          aria-hidden={activeId !== 'pivot'}
          className={panelClass('pivot')}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/65 px-4 py-2.5 text-sm font-semibold text-wb-ink">
              “{TABS[3].question}”
            </div>
            <span className="rounded-lg border border-wb-line bg-wb-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-wb-ink-2">
              Auto-selected · {TABS[3].format}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-wb-ink-2">
            <strong className="text-wb-ink">Networking &amp; Wi-Fi</strong> drove 42% of annual
            revenue and peaked in <strong className="text-wb-accent">Q4 (3.19M, +19% vs. Q3)</strong>
            . KVM Consoles grew every single quarter.
          </p>

          <div className="overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
            <table className="w-full min-w-[460px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                  <th className="px-4 py-2.5 text-left">Category</th>
                  <th className="px-4 py-2.5 text-right">Q1</th>
                  <th className="px-4 py-2.5 text-right">Q2</th>
                  <th className="px-4 py-2.5 text-right">Q3</th>
                  <th className="px-4 py-2.5 text-right">Q4</th>
                  <th className="px-4 py-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wb-line tabular-nums">
                {PIVOT_ROWS.map((row) => (
                  <tr key={row.category}>
                    <td className="px-4 py-2.5 font-semibold text-wb-ink">{row.category}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-2">{row.q1}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-2">{row.q2}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-2">{row.q3}</td>
                    <td
                      className={`px-4 py-2.5 text-right font-mono ${
                        row.peakQ4
                          ? 'bg-wb-accent-soft font-bold text-wb-accent'
                          : 'text-wb-ink-2'
                      }`}
                    >
                      {row.q4}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-wb-ink">
                      {row.total}
                    </td>
                  </tr>
                ))}
                <tr className="bg-wb-subtle/60 font-bold">
                  <td className="px-4 py-2.5 text-wb-ink">Total</td>
                  <td className="px-4 py-2.5 text-right font-mono text-wb-ink">5.50M</td>
                  <td className="px-4 py-2.5 text-right font-mono text-wb-ink">6.03M</td>
                  <td className="px-4 py-2.5 text-right font-mono text-wb-ink">6.27M</td>
                  <td className="px-4 py-2.5 text-right font-mono text-wb-ink">7.17M</td>
                  <td className="px-4 py-2.5 text-right font-mono text-wb-accent">24.97M</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-wb-ink-3">
            Cross-tabulated automatically by category and quarter — no spreadsheet pivots needed.
          </p>
        </div>

        {/* 5. FORECAST & ADVICE */}
        <div
          role="tabpanel"
          aria-hidden={activeId !== 'forecast'}
          className={panelClass('forecast')}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/65 px-4 py-2.5 text-sm font-semibold text-wb-ink">
              “{TABS[4].question}”
            </div>
            <span className="rounded-lg border border-wb-line bg-wb-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-wb-ink-2">
              {TABS[4].format}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-wb-ink-2">
            Based on the last 90 days of sales velocity,{' '}
            <strong className="text-wb-ink">3 core SKUs will stock out within 18 days</strong>.
            Reordering <strong className="text-wb-ink">420 units total</strong> covers the next 45
            days of projected demand.
          </p>

          <div className="overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
            <table className="w-full min-w-[460px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                  <th className="px-4 py-2.5 text-left">Product</th>
                  <th className="px-4 py-2.5 text-right">On hand</th>
                  <th className="px-4 py-2.5 text-right">30-day forecast</th>
                  <th className="px-4 py-2.5 text-right">Runway</th>
                  <th className="px-4 py-2.5 text-right">Suggested reorder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wb-line tabular-nums">
                {FORECAST_ROWS.map((row) => (
                  <tr key={row.sku}>
                    <td className="px-4 py-2.5">
                      <span className="font-semibold text-wb-ink">{row.name}</span>
                      <span className="ml-2 font-mono text-[11px] text-wb-ink-3">{row.sku}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink-2">{row.onHand}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-wb-ink">
                      {row.forecast30d}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          row.urgent
                            ? 'bg-wb-danger-soft text-wb-danger'
                            : 'bg-wb-warn-soft text-wb-warn'
                        }`}
                      >
                        {row.runway}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-wb-accent">
                      {row.reorder}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-wb-ok-line bg-wb-ok-soft/60 px-4 py-3 text-xs leading-relaxed text-wb-ink">
            <span className="font-bold text-wb-ok">Recommendation:</span> Prioritize purchase
            orders for <strong className="font-mono">DEL-6282</strong> (210 units) and{' '}
            <strong className="font-mono">CIS-2973</strong> (130 units) this week — together they
            generate 41% of monthly net revenue.
          </div>
        </div>
      </div>

      {/* Shared Bottom Bar: Suggested Follow-up + Metric Definition Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-wb-line bg-wb-subtle/40 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2 text-xs text-wb-ink-2">
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-wb-accent" aria-hidden="true" />
          <span className="text-wb-ink-3">Suggested follow-up:</span>
          <span className="font-medium text-wb-ink">{activeTab.followUp}</span>
        </div>

        <button
          type="button"
          onClick={openDefinition}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-wb-line-strong bg-wb-surface px-3 py-1.5 text-xs font-semibold text-wb-ink hover:bg-wb-subtle transition-colors cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
          How is Net Sales defined?
        </button>
      </div>

      {/* Natural-Language Metric Definition Dialog */}
      <dialog
        ref={dialogRef}
        className="wb-dialog"
        aria-labelledby={dialogTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="flex items-start justify-between gap-4 border-b border-wb-line bg-wb-subtle/70 px-6 py-4">
          <h2 id={dialogTitleId} className="text-xl font-bold text-wb-ink">
            {V2_NET_SALES_DEF.name}
          </h2>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Close Net Sales definition"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-wb-line-strong bg-wb-surface text-wb-ink hover:bg-wb-subtle cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5 text-sm">
          <p className="leading-relaxed text-wb-ink-2">
            Defined once by <strong className="text-wb-ink">{V2_NET_SALES_DEF.owner}</strong> so
            every team works from the same number.
          </p>

          <div className="rounded-xl border border-wb-line bg-wb-subtle/60 px-4 py-3 text-sm font-semibold text-wb-ink">
            Net Sales = Gross order amount − discounts − approved returns
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-xl border border-wb-line p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-wb-ok">
                Included
              </p>
              <ul className="m-0 list-none space-y-2 p-0 text-xs text-wb-ink-2">
                {V2_NET_SALES_DEF.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-wb-ok"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-wb-line p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-wb-danger">
                Excluded
              </p>
              <ul className="m-0 list-none space-y-2 p-0 text-xs text-wb-ink-2">
                {V2_NET_SALES_DEF.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wb-danger"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-wb-line bg-wb-subtle/50 px-6 py-3.5">
          <form method="dialog">
            <button
              type="submit"
              className="wb-btn-primary inline-flex min-h-[38px] items-center rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
