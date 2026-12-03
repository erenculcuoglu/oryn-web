import { useState } from 'react';
import {
  BarChart3,
  Check,
  ChevronRight,
  LineChart,
  RefreshCw,
  RotateCcw,
  Table2,
} from 'lucide-react';

type ChartView = 'bar' | 'line' | 'table';
type AssistantAction = 'arrange-kpis' | 'trend-line' | 'stands-out';

const DASH_BARS = [
  { month: 'Jan', height: 60 },
  { month: 'Feb', height: 68 },
  { month: 'Mar', height: 76 },
  { month: 'Apr', height: 84 },
  { month: 'May', height: 52, focus: true },
  { month: 'Jun', height: 86 },
] as const;

const SUMMARY_ROWS = [
  { period: 'Q1', revenue: '$5.7M', trend: '+4%' },
  { period: 'Q2', revenue: '$6.6M', trend: '+2%' },
  { period: 'Q3', revenue: '$6.3M', trend: '+6%' },
  { period: 'Q4', revenue: '$6.4M', trend: '+5%' },
] as const;

const ASSISTANT_PROMPTS: readonly {
  id: AssistantAction;
  label: string;
}[] = [
  { id: 'arrange-kpis', label: 'Move key numbers to the top.' },
  { id: 'trend-line', label: 'Switch to a trend line with average.' },
  { id: 'stands-out', label: 'Summarize what stands out.' },
];

const CURVE_PATH =
  'M 24 88 C 80 74, 130 62, 186 48 C 235 38, 270 96, 324 88 C 368 82, 400 44, 436 38';
const AREA_PATH = `${CURVE_PATH} L 436 128 L 24 128 Z`;

export default function V2DashboardShowcase() {
  const [chartView, setChartView] = useState<ChartView>('bar');
  const [refreshing, setRefreshing] = useState(false);
  const [refreshSeq, setRefreshSeq] = useState(0);

  const [kpisAtTop, setKpisAtTop] = useState(false);
  const [showRefLine, setShowRefLine] = useState(false);
  const [lastAction, setLastAction] = useState<AssistantAction | null>(null);

  const handleRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setRefreshSeq((c) => c + 1);
    }, 420);
  };

  const runAssistantPrompt = (action: AssistantAction) => {
    setLastAction(action);
    if (action === 'arrange-kpis') {
      setKpisAtTop(true);
    } else if (action === 'trend-line') {
      setChartView('line');
      setShowRefLine(true);
    }
  };

  const resetAssistant = () => {
    setKpisAtTop(false);
    setChartView('bar');
    setShowRefLine(false);
    setLastAction(null);
  };

  const hasChanges = kpisAtTop || showRefLine || lastAction !== null;

  const kpiBlock = (
    <div
      key={kpisAtTop ? 'kpis-top' : 'kpis-bottom'}
      className={`wb-panel-enter grid gap-3 sm:grid-cols-2 ${
        kpisAtTop ? 'rounded-xl p-1 -m-1 ring-1 ring-wb-accent-line bg-wb-accent-soft/25' : ''
      }`}
    >
      <div
        className={`rounded-xl border border-wb-line bg-wb-subtle/35 p-4 transition-opacity ${
          refreshing ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <p className="text-xs font-medium text-wb-ink-3">Monthly Revenue</p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="font-mono text-2xl font-bold text-wb-ink tabular-nums">$2.2M</span>
          <span className="text-xs font-semibold text-wb-ok">+4%</span>
        </div>
      </div>

      <div
        className={`rounded-xl border border-wb-line bg-wb-subtle/35 p-4 transition-opacity ${
          refreshing ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <p className="text-xs font-medium text-wb-ink-3">Active Orders</p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="font-mono text-2xl font-bold text-wb-ink tabular-nums">1,420</span>
          <span className="text-xs font-semibold text-wb-ok">+8%</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="wb-card overflow-hidden rounded-2xl">
      {/* Minimal Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wb-line bg-wb-subtle/60 px-5 py-3">
        <p className="text-sm font-bold text-wb-ink">Monthly Sales</p>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-wb-line-strong bg-wb-surface px-3 py-1.5 font-semibold text-wb-ink transition-colors hover:bg-wb-subtle cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-wb-accent ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
          <span className="hidden sm:inline text-wb-ink-3">PDF · Excel</span>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div key={`tiles-${refreshSeq}`} className="wb-panel-enter p-5 sm:p-6 space-y-5">
            {kpisAtTop && kpiBlock}

            {/* Chart Tile */}
            <div className="rounded-xl border border-wb-line bg-wb-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-wb-ink">Sales Trend</h3>
                <div
                  className="inline-flex rounded-lg border border-wb-line bg-wb-subtle/70 p-0.5 text-xs"
                  role="group"
                  aria-label="Switch chart type"
                >
                  <button
                    type="button"
                    aria-pressed={chartView === 'bar'}
                    onClick={() => setChartView('bar')}
                    className={`inline-flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold transition-colors cursor-pointer ${
                      chartView === 'bar'
                        ? 'bg-wb-cta text-white shadow-2xs'
                        : 'text-wb-ink-2 hover:text-wb-ink'
                    }`}
                  >
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Bar
                  </button>
                  <button
                    type="button"
                    aria-pressed={chartView === 'line'}
                    onClick={() => setChartView('line')}
                    className={`inline-flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold transition-colors cursor-pointer ${
                      chartView === 'line'
                        ? 'bg-wb-cta text-white shadow-2xs'
                        : 'text-wb-ink-2 hover:text-wb-ink'
                    }`}
                  >
                    <LineChart className="h-3.5 w-3.5" aria-hidden="true" />
                    Line
                  </button>
                  <button
                    type="button"
                    aria-pressed={chartView === 'table'}
                    onClick={() => setChartView('table')}
                    className={`inline-flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold transition-colors cursor-pointer ${
                      chartView === 'table'
                        ? 'bg-wb-cta text-white shadow-2xs'
                        : 'text-wb-ink-2 hover:text-wb-ink'
                    }`}
                  >
                    <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Table
                  </button>
                </div>
              </div>

              {chartView === 'bar' && (
                <div key={`bar-${refreshSeq}`} className="wb-panel-enter pt-1">
                  <div
                    className="grid grid-cols-6 items-end gap-2 sm:gap-4 h-36 px-1 sm:px-2 pt-2"
                    aria-label="6-month sales bar chart"
                  >
                    {DASH_BARS.map((m, idx) => {
                      const isFocus = 'focus' in m && m.focus;
                      return (
                        <div
                          key={m.month}
                          className="flex h-full flex-col items-center justify-end gap-1.5"
                        >
                          <div
                            className={`wb-bar-rise w-full max-w-[2.75rem] rounded-t-lg ${
                              isFocus ? 'bg-wb-accent' : 'bg-wb-accent/25'
                            }`}
                            style={{ height: `${m.height}%`, animationDelay: `${idx * 40}ms` }}
                          />
                          <span
                            className={`text-xs ${
                              isFocus ? 'font-bold text-wb-ink' : 'text-wb-ink-3'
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

              {chartView === 'line' && (
                <div key={`line-${refreshSeq}-${showRefLine ? 'avg' : 'plain'}`} className="wb-panel-enter">
                  <svg
                    viewBox="0 0 460 144"
                    className="w-full h-36 overflow-visible"
                    role="img"
                    aria-label="Smooth sales trend line"
                  >
                    <defs>
                      <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-wb-accent)" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="var(--color-wb-accent)" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>

                    <path d={AREA_PATH} fill="url(#dashAreaGrad)" />

                    {showRefLine && (
                      <g>
                        <line
                          x1="24"
                          y1="66"
                          x2="436"
                          y2="66"
                          stroke="var(--color-wb-accent)"
                          strokeWidth="1.25"
                          strokeDasharray="5 5"
                          opacity="0.75"
                        />
                        <text
                          x="436"
                          y="60"
                          textAnchor="end"
                          fill="var(--color-wb-accent)"
                          fontSize="10"
                          fontWeight="600"
                        >
                          Average
                        </text>
                      </g>
                    )}

                    <path
                      d={CURVE_PATH}
                      fill="none"
                      stroke="var(--color-wb-accent)"
                      strokeWidth="2.75"
                      strokeLinecap="round"
                      className="wb-line-draw"
                    />
                    <circle cx="436" cy="38" r="4.5" fill="var(--color-wb-accent)" />
                  </svg>
                </div>
              )}

              {chartView === 'table' && (
                <div key="table" className="wb-panel-enter overflow-x-auto rounded-lg border border-wb-line">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-wb-line bg-wb-subtle/60 text-xs text-wb-ink-3">
                        <th scope="col" className="px-4 py-2.5 font-semibold">Quarter</th>
                        <th scope="col" className="px-4 py-2.5 text-right font-semibold">Net Sales</th>
                        <th scope="col" className="px-4 py-2.5 text-right font-semibold">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SUMMARY_ROWS.map((r) => (
                        <tr key={r.period} className="border-b border-wb-line/70 last:border-b-0">
                          <th scope="row" className="px-4 py-2.5 font-semibold text-wb-ink">
                            {r.period}
                          </th>
                          <td className="px-4 py-2.5 text-right font-mono tabular-nums text-wb-ink">
                            {r.revenue}
                          </td>
                          <td className="px-4 py-2.5 text-right font-semibold text-wb-ok tabular-nums">
                            {r.trend}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {!kpisAtTop && kpiBlock}
          </div>
        </div>

        {/* Right: Lean Dashboard Assistant */}
        <aside
          aria-label="Dashboard Assistant"
          className="min-w-0 lg:col-span-4 border-t border-wb-line bg-wb-subtle/35 p-5 space-y-4 lg:border-t-0 lg:border-l"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-wb-ink">Dashboard Assistant</span>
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
          </div>

          <p className="text-sm font-medium leading-snug text-wb-ink-2">
            Change this dashboard or ask about its data:
          </p>

          <div className="space-y-2">
            {ASSISTANT_PROMPTS.map((item) => {
              const isDone =
                (item.id === 'arrange-kpis' && kpisAtTop) ||
                (item.id === 'trend-line' && showRefLine) ||
                (item.id === 'stands-out' && lastAction === 'stands-out');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runAssistantPrompt(item.id)}
                  className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isDone
                      ? 'border-wb-accent-line bg-wb-accent-soft/80 text-wb-ink'
                      : 'border-wb-line bg-wb-surface text-wb-ink hover:border-wb-accent-line hover:bg-wb-accent-soft/40'
                  }`}
                >
                  <span>{item.label}</span>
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

          {lastAction && (
            <div
              key={lastAction}
              role="status"
              aria-live="polite"
              className="wb-panel-enter rounded-xl border border-wb-accent-line bg-wb-surface p-3.5 text-xs leading-relaxed text-wb-ink-2"
            >
              {lastAction === 'arrange-kpis' && (
                <span>Moved your key numbers to the top row.</span>
              )}
              {lastAction === 'trend-line' && (
                <span>Switched to a trend line with your average marked.</span>
              )}
              {lastAction === 'stands-out' && (
                <span>Revenue and orders grew steadily, with one brief dip in May.</span>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
