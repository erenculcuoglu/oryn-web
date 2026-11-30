import { useState } from 'react';
import {
  ArrowUp,
  BarChart3,
  Check,
  ChevronRight,
  Code2,
  Database,
  Download,
  FileSpreadsheet,
  FileText,
  Image,
  Layers,
  LayoutGrid,
  MessageSquareText,
  PieChart,
  RefreshCw,
  RotateCcw,
  Table2,
  X,
} from 'lucide-react';
import { V2_ANALYSIS_META, V2_REGIONS } from '@/data/v2';

type DashTab = 'tiles' | 'data';
type ChartView = 'bars' | 'share' | 'table';
type AssistantAction = 'stands-out' | 'arrange-kpis' | 'add-12m';

const WEST_CUSTOMERS = V2_REGIONS[0].customers;
const MAX_SALES = Math.max(...V2_REGIONS.map((r) => Math.max(r.octSalesM, r.novSalesM)));

const MONTHLY_12M = [
  { month: 'Jan', val: 3.62 },
  { month: 'Feb', val: 3.55 },
  { month: 'Mar', val: 3.84 },
  { month: 'Apr', val: 3.92 },
  { month: 'May', val: 3.74 },
  { month: 'Jun', val: 4.02 },
  { month: 'Jul', val: 4.08 },
  { month: 'Aug', val: 3.96 },
  { month: 'Sep', val: 4.15 },
  { month: 'Oct', val: 4.24 },
  { month: 'Nov', val: 3.89 },
  { month: 'Dec', val: 4.11 },
] as const;

const MAX_MONTHLY = Math.max(...MONTHLY_12M.map((m) => m.val));

const ASSISTANT_PROMPTS: readonly {
  id: AssistantAction;
  label: string;
  tag: string;
}[] = [
  {
    id: 'stands-out',
    label: 'What stands out on this dashboard?',
    tag: 'Ask about data',
  },
  {
    id: 'arrange-kpis',
    label: 'Put the single values at the top, side by side.',
    tag: 'Edit layout',
  },
  {
    id: 'add-12m',
    label: 'Add a chart of the last 12 months, month by month.',
    tag: 'Add chart',
  },
];

export default function V2DashboardShowcase() {
  const [tab, setTab] = useState<DashTab>('tiles');
  const [chartView, setChartView] = useState<ChartView>('bars');
  const [refreshing, setRefreshing] = useState(false);
  const [refreshedCount, setRefreshedCount] = useState(0);

  // Dashboard Assistant live interactive state
  const [assistantOpen, setAssistantOpen] = useState(true);
  const [kpisAtTop, setKpisAtTop] = useState(false);
  const [has12mChart, setHas12mChart] = useState(false);
  const [lastAction, setLastAction] = useState<AssistantAction | null>(null);

  const tileCount = 4 + (has12mChart ? 1 : 0);
  const dataCount = has12mChart ? 2 : 1;

  const handleRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setRefreshedCount((c) => c + 1);
    }, 480);
  };

  const runAssistantPrompt = (action: AssistantAction) => {
    setTab('tiles');
    setLastAction(action);
    if (action === 'arrange-kpis') {
      setKpisAtTop(true);
    } else if (action === 'add-12m') {
      setHas12mChart(true);
    }
  };

  const resetAssistant = () => {
    setKpisAtTop(false);
    setHas12mChart(false);
    setLastAction(null);
  };

  const hasChanges = kpisAtTop || has12mChart || lastAction !== null;

  const kpiBlock = (
    <div
      key={kpisAtTop ? 'kpis-top' : 'kpis-bottom'}
      className={`wb-panel-enter grid gap-3 ${
        kpisAtTop
          ? 'sm:grid-cols-3 rounded-xl p-1 -m-1 ring-1 ring-wb-accent-line bg-wb-accent-soft/25'
          : 'sm:grid-cols-2'
      }`}
    >
      <div
        className={`rounded-xl border border-wb-line bg-wb-subtle/35 p-3.5 transition-opacity ${
          refreshing ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
          Total Net Sales (Nov)
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="font-mono text-xl font-bold text-wb-ink tabular-nums">$3.89M</span>
          <span className="rounded bg-wb-danger-soft px-1.5 py-0.5 font-mono text-[11px] font-semibold text-wb-danger">
            -8.3%
          </span>
        </div>
      </div>
      <div
        className={`rounded-xl border border-wb-data-line bg-wb-data-soft/60 p-3.5 transition-opacity ${
          refreshing ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-wider text-wb-data">
          Largest Drop
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="font-mono text-xl font-bold text-wb-ink tabular-nums">-$300K</span>
          <span className="font-mono text-[11px] font-semibold text-wb-data">West (-25%)</span>
        </div>
      </div>
      <div
        className={`rounded-xl border border-wb-line bg-wb-subtle/35 p-3.5 transition-opacity ${
          !kpisAtTop ? 'sm:col-span-2' : ''
        } ${refreshing ? 'opacity-60' : 'opacity-100'}`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
          Top 3 Concentration
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="font-mono text-xl font-bold text-wb-ink tabular-nums">82.7%</span>
          <span className="font-mono text-[11px] text-wb-ink-2">-$248K / 3 accts</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="wb-card overflow-hidden rounded-2xl">
      {/* Dashboard Top Bar (mirrors live app.orynbi.com Dashboards chrome) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wb-line bg-wb-subtle/60 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <p className="text-sm font-bold text-wb-ink">Weekly Sales Review</p>
            <p className="font-mono text-[11px] text-wb-ink-3">
              {refreshedCount > 0 ? 'Refreshed just now' : 'Refreshed today 17:14'} · Rolling:{' '}
              {V2_ANALYSIS_META.rollingPreset}
            </p>
          </div>

          {/* Exact live app tabs: Tiles <N> / Data <N> */}
          <div
            role="tablist"
            aria-label="Dashboard workspace tabs"
            className="inline-flex rounded-lg border border-wb-line-strong bg-wb-surface p-0.5 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'tiles'}
              onClick={() => setTab('tiles')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-semibold transition-colors cursor-pointer ${
                tab === 'tiles'
                  ? 'bg-wb-accent text-white'
                  : 'text-wb-ink-2 hover:text-wb-ink'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Tiles <span className="font-mono text-[11px] opacity-85">{tileCount}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'data'}
              onClick={() => setTab('data')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-semibold transition-colors cursor-pointer ${
                tab === 'data'
                  ? 'bg-wb-accent text-white'
                  : 'text-wb-ink-2 hover:text-wb-ink'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Data <span className="font-mono text-[11px] opacity-85">{dataCount}</span>
            </button>
          </div>
        </div>

        {/* Refresh + Assistant Toggle + Sample Badge */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-wb-line-strong bg-wb-surface px-3 py-1.5 font-semibold text-wb-ink transition-colors hover:bg-wb-subtle cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-wb-accent ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>

          <button
            type="button"
            aria-pressed={assistantOpen}
            onClick={() => setAssistantOpen((v) => !v)}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors cursor-pointer ${
              assistantOpen
                ? 'border-wb-accent bg-wb-accent-soft text-wb-accent'
                : 'border-wb-line-strong bg-wb-surface text-wb-ink hover:bg-wb-subtle'
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            Assistant
          </button>

          <span className="wb-sample-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            {V2_ANALYSIS_META.sampleBadge}
          </span>
        </div>
      </div>

      {/* Main Split Workspace: Dashboard Canvas + Right-Side Dashboard Assistant */}
      <div className={`grid ${assistantOpen ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
        {/* Left: Dashboard Canvas (Tiles or Data) */}
        <div className={assistantOpen ? 'lg:col-span-8' : 'col-span-1'}>
          {tab === 'tiles' ? (
            <div key="tiles" className="wb-panel-enter p-5 sm:p-6 space-y-5">
              {/* When user clicks "Put the single values at the top, side by side.", KPIs move here */}
              {kpisAtTop && kpiBlock}

              {/* Primary Variance Chart Tile */}
              <div className="rounded-xl border border-wb-line bg-wb-surface p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-wb-ink">
                      Net Sales Variance · {V2_ANALYSIS_META.period}
                    </h3>
                    <p className="text-xs text-wb-ink-3">
                      15 built-in views (Table, Pivot, Single value + 12 charts)
                    </p>
                  </div>
                  <div
                    className="inline-flex rounded-lg border border-wb-line bg-wb-subtle/70 p-0.5 text-xs"
                    role="group"
                    aria-label="Switch chart type"
                  >
                    <button
                      type="button"
                      aria-pressed={chartView === 'bars'}
                      onClick={() => setChartView('bars')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                        chartView === 'bars'
                          ? 'bg-wb-surface text-wb-ink shadow-xs'
                          : 'text-wb-ink-2 hover:text-wb-ink'
                      }`}
                    >
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      Bar
                    </button>
                    <button
                      type="button"
                      aria-pressed={chartView === 'share'}
                      onClick={() => setChartView('share')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                        chartView === 'share'
                          ? 'bg-wb-surface text-wb-ink shadow-xs'
                          : 'text-wb-ink-2 hover:text-wb-ink'
                      }`}
                    >
                      <PieChart className="h-3.5 w-3.5" aria-hidden="true" />
                      Drop share
                    </button>
                    <button
                      type="button"
                      aria-pressed={chartView === 'table'}
                      onClick={() => setChartView('table')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                        chartView === 'table'
                          ? 'bg-wb-surface text-wb-ink shadow-xs'
                          : 'text-wb-ink-2 hover:text-wb-ink'
                      }`}
                    >
                      <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Pivot
                    </button>
                  </div>
                </div>

                {chartView === 'bars' && (
                  <div key="bars" className="wb-panel-enter space-y-3 pt-1">
                    {V2_REGIONS.map((region, idx) => {
                      const octW = Math.round((region.octSalesM / MAX_SALES) * 100);
                      const novW = Math.round((region.novSalesM / MAX_SALES) * 100);
                      const isWest = region.id === 'west';
                      return (
                        <div
                          key={region.id}
                          className="grid grid-cols-[5.5rem_minmax(0,1fr)_5rem] items-center gap-3 text-xs"
                        >
                          <span className={isWest ? 'font-bold text-wb-ink' : 'font-medium text-wb-ink-2'}>
                            {region.label}
                          </span>
                          <div className="space-y-1">
                            <div className="h-2 w-full overflow-hidden rounded-full bg-wb-subtle">
                              <div
                                className="wb-bar-grow h-full rounded-full bg-wb-line-strong"
                                style={{ width: `${octW}%`, animationDelay: `${idx * 50}ms` }}
                              />
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-wb-subtle">
                              <div
                                className={`wb-bar-grow h-full rounded-full ${
                                  isWest
                                    ? 'bg-wb-data'
                                    : region.diffK > 0
                                      ? 'bg-wb-ok'
                                      : 'bg-wb-ink-3'
                                }`}
                                style={{ width: `${novW}%`, animationDelay: `${idx * 50 + 60}ms` }}
                              />
                            </div>
                          </div>
                          <span
                            className={`text-right font-mono tabular-nums ${
                              isWest
                                ? 'font-bold text-wb-data'
                                : region.diffK > 0
                                  ? 'font-semibold text-wb-ok'
                                  : 'text-wb-ink-2'
                            }`}
                          >
                            ${region.novSalesM.toFixed(2)}M
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {chartView === 'share' && (
                  <div key="share" className="wb-panel-enter space-y-3 pt-1">
                    <p className="text-xs text-wb-ink-2">
                      Contribution to West’s <strong className="font-mono text-wb-data">-$300K</strong>{' '}
                      decline (stacked 100%):
                    </p>
                    <div className="flex h-7 w-full overflow-hidden rounded-lg border border-wb-line">
                      <div
                        className="wb-bar-grow flex items-center justify-center bg-wb-data text-[11px] font-bold text-white"
                        style={{ width: '41.3%' }}
                        title="Northstar Supply Co.: 41.3%"
                      >
                        41.3%
                      </div>
                      <div
                        className="wb-bar-grow flex items-center justify-center bg-blue-500 text-[11px] font-bold text-white"
                        style={{ width: '27.3%', animationDelay: '70ms' }}
                        title="Harborline Retail Group: 27.3%"
                      >
                        27.3%
                      </div>
                      <div
                        className="wb-bar-grow flex items-center justify-center bg-blue-300 text-[11px] font-bold text-wb-ink"
                        style={{ width: '14%', animationDelay: '140ms' }}
                        title="Pacific Crest Goods: 14.0%"
                      >
                        14%
                      </div>
                      <div
                        className="wb-bar-grow flex items-center justify-center bg-wb-subtle text-[11px] font-semibold text-wb-ink-2"
                        style={{ width: '17.4%', animationDelay: '210ms' }}
                        title="All other West accounts (38): 17.3%"
                      >
                        Other
                      </div>
                    </div>
                    <div className="grid gap-2 pt-1 text-xs sm:grid-cols-2">
                      {WEST_CUSTOMERS.map((c, idx) => (
                        <div
                          key={c.customer}
                          className="flex items-center justify-between rounded-lg border border-wb-line bg-wb-subtle/40 px-3 py-1.5"
                        >
                          <span className="inline-flex items-center gap-2 truncate text-wb-ink">
                            <span
                              className={`h-2.5 w-2.5 shrink-0 rounded-sm ${
                                idx === 0
                                  ? 'bg-wb-data'
                                  : idx === 1
                                    ? 'bg-blue-500'
                                    : idx === 2
                                      ? 'bg-blue-300'
                                      : 'bg-wb-line-strong'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate">{c.customer}</span>
                          </span>
                          <span className="font-mono font-semibold text-wb-ink-2 tabular-nums">
                            {c.sharePct.toFixed(1)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {chartView === 'table' && (
                  <div key="table" className="wb-panel-enter overflow-x-auto rounded-lg border border-wb-line">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-wb-line bg-wb-subtle/70 text-[11px] uppercase tracking-wider text-wb-ink-3">
                          <th scope="col" className="px-3.5 py-2 font-semibold">Region</th>
                          <th scope="col" className="px-3.5 py-2 text-right font-semibold">Oct 2025</th>
                          <th scope="col" className="px-3.5 py-2 text-right font-semibold">Nov 2025</th>
                          <th scope="col" className="px-3.5 py-2 text-right font-semibold">Diff</th>
                          <th scope="col" className="px-3.5 py-2 text-right font-semibold">%</th>
                        </tr>
                      </thead>
                      <tbody>
                        {V2_REGIONS.map((r) => (
                          <tr key={r.id} className="border-b border-wb-line/70 last:border-b-0">
                            <th scope="row" className="px-3.5 py-2 font-semibold text-wb-ink">
                              {r.label}
                            </th>
                            <td className="px-3.5 py-2 text-right font-mono tabular-nums text-wb-ink-2">
                              ${r.octSalesM.toFixed(2)}M
                            </td>
                            <td className="px-3.5 py-2 text-right font-mono tabular-nums text-wb-ink">
                              ${r.novSalesM.toFixed(2)}M
                            </td>
                            <td
                              className={`px-3.5 py-2 text-right font-mono font-semibold tabular-nums ${
                                r.diffK > 0
                                  ? 'text-wb-ok'
                                  : r.id === 'west'
                                    ? 'text-wb-data'
                                    : 'text-wb-ink-2'
                              }`}
                            >
                              {r.diffK > 0 ? `+$${r.diffK}K` : `-$${Math.abs(r.diffK)}K`}
                            </td>
                            <td className="px-3.5 py-2 text-right font-mono tabular-nums text-wb-ink-2">
                              {r.pctChange > 0 ? `+${r.pctChange.toFixed(1)}%` : `${r.pctChange.toFixed(1)}%`}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Dynamically added 12-Month Trend Tile when user asks Dashboard Assistant */}
              {has12mChart && (
                <div className="wb-panel-enter rounded-xl border border-wb-accent-line bg-wb-accent-soft/25 p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-wb-ink">
                          Net sales — last 12 months
                        </h3>
                        <span className="rounded-full bg-wb-accent-soft border border-wb-accent-line px-2 py-0.5 font-mono text-[10px] font-semibold text-wb-accent">
                          Added by Assistant
                        </span>
                      </div>
                      <p className="text-xs text-wb-ink-3">
                        Monthly Net Sales (USD · Millions) · Rolling last 12 months
                      </p>
                    </div>
                    <span className="font-mono text-xs text-wb-data font-semibold">
                      Nov dip: $3.89M
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-12 items-end gap-1.5 pt-2 h-28"
                    aria-label="Last 12 months net sales column chart"
                  >
                    {MONTHLY_12M.map((m) => {
                      const heightPct = Math.max(24, Math.round((m.val / MAX_MONTHLY) * 100));
                      const isNov = m.month === 'Nov';
                      return (
                        <div key={m.month} className="flex flex-col items-center gap-1 h-full justify-end">
                          <div
                            title={`${m.month}: $${m.val.toFixed(2)}M`}
                            className={`w-full rounded-t-sm transition-all ${
                              isNov ? 'bg-wb-data' : 'bg-wb-line-strong/85 hover:bg-wb-data/70'
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                          <span
                            className={`font-mono text-[10px] ${
                              isNov ? 'font-bold text-wb-data' : 'text-wb-ink-3'
                            }`}
                          >
                            {m.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Initial KPI position (moves to top row side-by-side when user prompts Assistant) */}
              {!kpisAtTop && kpiBlock}

              {/* Honest Dashboard vs. Per-Tile Export Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-wb-line pt-3 text-[11px] text-wb-ink-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-wb-ink mr-1">
                    <Download className="h-3.5 w-3.5 text-wb-ink-3" aria-hidden="true" />
                    Dashboard export:
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-wb-line bg-wb-subtle/60 px-2 py-1 font-medium">
                    <FileText className="h-3 w-3 text-wb-ink-3" aria-hidden="true" />
                    PDF (landscape)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-wb-line bg-wb-subtle/60 px-2 py-1 font-medium">
                    <FileSpreadsheet className="h-3 w-3 text-wb-accent" aria-hidden="true" />
                    Excel (layout + sheet per tile)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-wb-ink mr-0.5">Per tile:</span>
                  <span className="rounded-md border border-wb-line bg-wb-subtle/60 px-2 py-1 font-medium">
                    Excel chart
                  </span>
                  <span className="rounded-md border border-wb-line bg-wb-subtle/60 px-2 py-1 font-medium">
                    CSV
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-wb-line bg-wb-subtle/60 px-2 py-1 font-medium">
                    <Image className="h-3 w-3 text-wb-ink-3" aria-hidden="true" />
                    PNG
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div key="data" className="wb-panel-enter p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <p className="font-semibold text-wb-ink">
                  “A data set is made from its sources on each refresh; the tiles and filters work
                  on the copy the dashboard keeps.”
                </p>
                <span className="font-mono text-[11px] text-wb-accent">
                  17 rolling {'{start}'} / {'{end}'} presets
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-wb-line bg-wb-subtle/35 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-wb-ink">
                      <Database className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
                      01 · Query on a source
                    </span>
                    <span className="font-mono text-[10px] text-wb-ink-3">Keep as: data</span>
                  </div>
                  <pre className="m-0 overflow-x-auto rounded-lg bg-wb-ink p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                    <code>{`SELECT r.region_name,
  SUM(o.gross - o.discount - o.returns) AS net_sales
FROM sales.orders o
JOIN core.regions r ON r.id = o.region_id
WHERE o.posted_at BETWEEN {start} AND {end}
GROUP BY 1`}</code>
                  </pre>
                </div>

                <div className="rounded-xl border border-wb-line bg-wb-subtle/35 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-wb-ink">
                      <Layers className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
                      02 · Query on the results
                    </span>
                    <span className="font-mono text-[10px] text-wb-ink-3">Keep as: step2</span>
                  </div>
                  <pre className="m-0 overflow-x-auto rounded-lg bg-wb-ink p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                    <code>{`SELECT region_name,
  oct_sales, nov_sales,
  nov_sales - oct_sales AS diff_usd,
  ROUND((nov_sales - oct_sales)
    / NULLIF(oct_sales, 0) * 100, 1) AS pct
FROM data`}</code>
                  </pre>
                </div>

                <div className="rounded-xl border border-wb-line bg-wb-subtle/35 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-wb-ink">
                      <Code2 className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
                      03 · Python
                    </span>
                    <span className="font-mono text-[10px] text-wb-ink-3">pandas</span>
                  </div>
                  <pre className="m-0 overflow-x-auto rounded-lg bg-wb-ink p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                    <code>{`# Rank customer share of regional variance
top = step2.sort_values("diff_usd")
top["share_pct"] = (
  top["diff_usd"] / top["region_diff"] * 100
).round(1)
result = top`}</code>
                  </pre>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-wb-line pt-3 text-xs text-wb-ink-2">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-wb-ok" aria-hidden="true" />
                  Re-runs cleanly on every refresh — no AI call needed to reload saved dashboard data
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Dashboard Assistant Side Panel (exact live app.orynbi.com pattern) */}
        {assistantOpen && (
          <aside
            aria-label="Dashboard Assistant"
            className="lg:col-span-4 flex flex-col justify-between border-t border-wb-line bg-wb-subtle/35 lg:border-t-0 lg:border-l"
          >
            <div className="p-5 space-y-4">
              {/* Panel Header */}
              <div className="flex items-center justify-between gap-2 border-b border-wb-line pb-3">
                <span className="text-xs font-bold text-wb-ink">Assistant</span>
                <div className="flex items-center gap-1.5">
                  {hasChanges && (
                    <button
                      type="button"
                      onClick={resetAssistant}
                      className="inline-flex items-center gap-1 rounded-md border border-wb-line-strong bg-wb-surface px-2 py-1 text-[11px] font-medium text-wb-ink-2 hover:text-wb-ink cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setAssistantOpen(false)}
                    aria-label="Close Dashboard Assistant"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md text-wb-ink-3 hover:bg-wb-subtle hover:text-wb-ink cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Exact live app prompt heading */}
              <div className="space-y-1">
                <p className="text-sm font-bold leading-snug text-wb-ink">
                  Ask Sales Assistant to change this dashboard, or about its data
                </p>
                <p className="text-[11px] text-wb-ink-3">
                  Click any command below to see the dashboard update live:
                </p>
              </div>

              {/* 3 Real Starter Prompts */}
              <div className="space-y-1.5">
                {ASSISTANT_PROMPTS.map((item) => {
                  const isDone =
                    (item.id === 'arrange-kpis' && kpisAtTop) ||
                    (item.id === 'add-12m' && has12mChart) ||
                    (item.id === 'stands-out' && lastAction === 'stands-out');
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => runAssistantPrompt(item.id)}
                      className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all cursor-pointer ${
                        isDone
                          ? 'border-wb-accent-line bg-wb-accent-soft/80 text-wb-ink'
                          : 'border-wb-line bg-wb-surface text-wb-ink hover:border-wb-accent-line hover:bg-wb-accent-soft/40'
                      }`}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-medium leading-snug">{item.label}</p>
                        <p className="font-mono text-[10px] text-wb-ink-3">{item.tag}</p>
                      </div>
                      {isDone ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-wb-accent" aria-hidden="true" />
                      ) : (
                        <ChevronRight
                          className="h-3.5 w-3.5 shrink-0 text-wb-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-wb-accent"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Live Assistant Reply Feedback */}
              {lastAction && (
                <div
                  key={lastAction}
                  role="status"
                  aria-live="polite"
                  className="wb-panel-enter rounded-xl border border-wb-accent-line bg-wb-surface p-3.5 text-xs space-y-1.5"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-wb-accent">
                    Sales Assistant
                  </p>
                  {lastAction === 'stands-out' && (
                    <p className="leading-relaxed text-wb-ink-2">
                      The <strong className="text-wb-ink">West (-$300K, -25.0%)</strong> accounts
                      for 85.7% of the -$350K net drop, driven by 3 accounts (82.7% share). The{' '}
                      <strong className="text-wb-ink">South (+$40K)</strong> was the only growing
                      region.
                    </p>
                  )}
                  {lastAction === 'arrange-kpis' && (
                    <p className="leading-relaxed text-wb-ink-2">
                      Moved all 3 single-value tiles to the <strong className="text-wb-ink">top row, side by side</strong> — no manual layout settings needed.
                    </p>
                  )}
                  {lastAction === 'add-12m' && (
                    <p className="leading-relaxed text-wb-ink-2">
                      Added <strong className="text-wb-ink">Net sales — last 12 months</strong> to
                      the dashboard (<code className="font-mono text-wb-ink">Tiles {tileCount}</code>) linked to your live rolling dataset.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Composer Visual (mirrors live app composer) */}
            <div className="border-t border-wb-line bg-wb-surface/80 p-4">
              <div className="rounded-xl border border-wb-line-strong bg-wb-surface px-3 py-2.5 space-y-2">
                <p className="text-xs text-wb-ink-3">Ask about your data…</p>
                <div className="flex items-center justify-between text-[11px] text-wb-ink-3">
                  <span className="font-mono">Sales Assistant · BYOK model</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-wb-accent text-white">
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
