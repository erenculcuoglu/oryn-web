import { useState } from 'react';
import { ArrowRight, CheckCircle2, LayoutGrid, RotateCcw, Sparkles } from 'lucide-react';

type FollowUpView = 'summary' | 'sku' | 'dashboard';

const GROUPED_TOP_PRODUCTS = [
  { product: 'KVM Console', revenue: '6,779,924.54', items: 6 },
  { product: 'Rack Server 2U', revenue: '4,781,813.40', items: 7 },
  { product: 'Enterprise Wi-Fi AP', revenue: '3,797,137.43', items: 3 },
  { product: 'Meeting Table', revenue: '3,119,259.74', items: 4 },
  { product: 'Sit-Stand Desk Pro', revenue: '1,412,971.94', items: 2 },
] as const;

const SKU_BREAKDOWN = [
  { sku: 'DEL-6282', product: 'Enterprise Wi-Fi AP', revenue: '2,071,960.58', share: '10.4%' },
  { sku: 'CIS-2973', product: 'KVM Console', revenue: '1,513,464.22', share: '7.6%' },
  { sku: 'HP-3749', product: 'KVM Console', revenue: '1,474,148.14', share: '7.4%' },
  { sku: 'CIS-2909', product: 'Enterprise Wi-Fi AP', revenue: '1,304,185.63', share: '6.6%' },
  { sku: 'HP-4134', product: 'KVM Console', revenue: '1,170,220.29', share: '5.9%' },
] as const;

const DASHBOARD_BARS = [
  { label: 'KVM Console', value: '6.78M', pct: 100 },
  { label: 'Rack Server 2U', value: '4.78M', pct: 71 },
  { label: 'Enterprise Wi-Fi AP', value: '3.80M', pct: 56 },
  { label: 'Meeting Table', value: '3.12M', pct: 46 },
  { label: 'Sit-Stand Desk Pro', value: '1.41M', pct: 21 },
] as const;

export default function V2SuggestedQuestionsPreview() {
  const [view, setView] = useState<FollowUpView>('summary');

  const panelClass = (id: FollowUpView) =>
    view === id
      ? 'col-start-1 row-start-1 min-w-0 wb-panel-enter space-y-4'
      : 'col-start-1 row-start-1 min-w-0 invisible pointer-events-none select-none space-y-4';

  return (
    <div className="wb-card overflow-hidden rounded-2xl">
      <div className="grid divide-y divide-wb-line lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Live Answer Area (zero-CLS CSS grid stack) */}
        <div className="min-w-0 lg:col-span-7 p-5 sm:p-7">
          <div className="grid">
            {/* VIEW 1: Initial Grouped Answer (from live screenshot) */}
            <div aria-hidden={view !== 'summary'} className={panelClass('summary')}>
              <div className="flex justify-end">
                <span className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/70 px-3.5 py-2 text-xs font-semibold text-wb-ink">
                  What were our top 5 products by revenue in 2025?
                </span>
              </div>

              <p className="text-xs leading-relaxed text-wb-ink-2 sm:text-sm">
                Top 5 products by 2025 revenue were{' '}
                <strong className="text-wb-ink">KVM Console</strong>,{' '}
                <strong className="text-wb-ink">Rack Server 2U</strong>,{' '}
                <strong className="text-wb-ink">Enterprise Wi-Fi AP</strong>,{' '}
                <strong className="text-wb-ink">Meeting Table</strong>, and{' '}
                <strong className="text-wb-ink">Sit-Stand Desk Pro</strong> — combined across
                matching catalog records after discounts.
              </p>

              <div className="overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
                <table className="w-full min-w-[360px] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                      <th className="px-3.5 py-2 text-left">Product</th>
                      <th className="px-3.5 py-2 text-right">Revenue</th>
                      <th className="px-3.5 py-2 text-right">Merged SKUs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-wb-line tabular-nums">
                    {GROUPED_TOP_PRODUCTS.map((row) => (
                      <tr key={row.product}>
                        <td className="px-3.5 py-2 font-semibold text-wb-ink">{row.product}</td>
                        <td className="px-3.5 py-2 text-right font-mono font-semibold text-wb-ink">
                          {row.revenue}
                        </td>
                        <td className="px-3.5 py-2 text-right font-mono text-wb-ink-3">
                          {row.items}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* VIEW 2: Clicked Suggested Question #1 — SKU Breakdown */}
            <div aria-hidden={view !== 'sku'} className={panelClass('sku')}>
              <div className="flex justify-end">
                <span className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/70 px-3.5 py-2 text-xs font-semibold text-wb-ink">
                  Break down the top 5 products by SKU
                </span>
              </div>

              <p className="text-xs leading-relaxed text-wb-ink-2 sm:text-sm">
                Broken down to individual SKU level,{' '}
                <strong className="text-wb-ink">DEL-6282 (Enterprise Wi-Fi AP)</strong> leads all
                single SKUs at <strong className="text-wb-ink">2,071,960.58</strong>, while KVM
                Console volume spreads across three high-performing SKUs.
              </p>

              <div className="overflow-x-auto rounded-xl border border-wb-line bg-wb-surface">
                <table className="w-full min-w-[360px] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-wb-line bg-wb-subtle/50 text-[11px] font-semibold text-wb-ink-3">
                      <th className="px-3.5 py-2 text-left">SKU</th>
                      <th className="px-3.5 py-2 text-left">Product</th>
                      <th className="px-3.5 py-2 text-right">Revenue</th>
                      <th className="px-3.5 py-2 text-right">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-wb-line tabular-nums">
                    {SKU_BREAKDOWN.map((row) => (
                      <tr key={row.sku}>
                        <td className="px-3.5 py-2 font-mono text-wb-accent font-semibold">
                          {row.sku}
                        </td>
                        <td className="px-3.5 py-2 font-semibold text-wb-ink">{row.product}</td>
                        <td className="px-3.5 py-2 text-right font-mono font-semibold text-wb-ink">
                          {row.revenue}
                        </td>
                        <td className="px-3.5 py-2 text-right font-mono text-wb-ink-3">
                          {row.share}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* VIEW 3: Clicked Suggested Question #2 — Instant Dashboard */}
            <div aria-hidden={view !== 'dashboard'} className={panelClass('dashboard')}>
              <div className="flex justify-end">
                <span className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/70 px-3.5 py-2 text-xs font-semibold text-wb-ink">
                  Turn these results into a live dashboard
                </span>
              </div>

              <div className="rounded-xl border border-wb-line bg-wb-subtle/25 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <LayoutGrid className="h-4 w-4 text-wb-accent" aria-hidden="true" />
                    <span className="text-xs font-bold text-wb-ink">
                      2025 Top Products · Live Dashboard
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-wb-ok-soft px-2.5 py-0.5 text-[11px] font-semibold text-wb-ok">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Ready to refresh
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-wb-line bg-wb-surface p-3">
                    <p className="text-[11px] text-wb-ink-3">Top product</p>
                    <p className="mt-0.5 text-sm font-bold text-wb-ink">KVM Console</p>
                  </div>
                  <div className="rounded-lg border border-wb-line bg-wb-surface p-3">
                    <p className="text-[11px] text-wb-ink-3">Top 5 combined</p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-wb-accent tabular-nums">
                      19.89M
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {DASHBOARD_BARS.map((bar) => (
                    <div
                      key={bar.label}
                      className="grid grid-cols-[minmax(0,1fr)_5rem_3.25rem] items-center gap-2 text-xs sm:grid-cols-12"
                    >
                      <span className="truncate font-medium text-wb-ink-2 sm:col-span-5">
                        {bar.label}
                      </span>
                      <div className="h-2 rounded-full bg-wb-subtle overflow-hidden sm:col-span-5">
                        <div
                          className="wb-bar-grow h-full rounded-full bg-wb-accent"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                      <span className="text-right font-mono font-semibold text-wb-ink tabular-nums whitespace-nowrap sm:col-span-2">
                        {bar.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Suggested Questions Interactive Strip */}
        <div className="min-w-0 lg:col-span-5 flex flex-col justify-between gap-5 bg-wb-subtle/35 p-5 sm:p-7">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-wb-ink">
                <Sparkles className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
                Suggested questions
              </span>
              <span className="text-[11px] text-wb-ink-3">Try clicking one</span>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setView('sku')}
                aria-pressed={view === 'sku'}
                className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                  view === 'sku'
                    ? 'border-wb-accent bg-wb-accent-soft text-wb-accent shadow-2xs'
                    : 'border-wb-line bg-wb-surface text-wb-ink hover:border-wb-accent-line hover:text-wb-accent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-wb-accent" aria-hidden="true" />
                  <span>Break down the top 5 products by SKU</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setView('dashboard')}
                aria-pressed={view === 'dashboard'}
                className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                  view === 'dashboard'
                    ? 'border-wb-accent bg-wb-accent-soft text-wb-accent shadow-2xs'
                    : 'border-wb-line bg-wb-surface text-wb-ink hover:border-wb-accent-line hover:text-wb-accent'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-wb-accent" aria-hidden="true" />
                  <span>Turn these results into a live dashboard</span>
                </span>
              </button>

              {view !== 'summary' && (
                <button
                  type="button"
                  onClick={() => setView('summary')}
                  className="inline-flex items-center gap-1.5 border-0 bg-transparent px-1 py-1 text-xs font-medium text-wb-ink-3 hover:text-wb-ink cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Back to initial answer
                </button>
              )}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-wb-ink-3">
            After every answer, Oryn reads the result and suggests useful follow-up angles — from
            deeper SKU or customer drill-downs to one-click dashboard creation.
          </p>
        </div>
      </div>
    </div>
  );
}
