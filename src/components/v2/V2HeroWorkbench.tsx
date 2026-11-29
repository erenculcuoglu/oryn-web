import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Bell,
  Database,
  FileSpreadsheet,
  FileText,
  LayoutDashboard,
  Mail,
  MessageSquareText,
  Pause,
  Pin,
  Play,
  RefreshCw,
} from 'lucide-react';
import { V2_ANALYSIS_META, V2_REGIONS } from '@/data/v2';

type ModeId = 'ask' | 'dashboard' | 'email' | 'alert';

const MODES: readonly {
  id: ModeId;
  step: string;
  label: string;
  icon: typeof MessageSquareText;
}[] = [
  { id: 'ask', step: '01', label: 'Ask', icon: MessageSquareText },
  { id: 'dashboard', step: '02', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'email', step: '03', label: 'Weekly email', icon: Mail },
  { id: 'alert', step: '04', label: 'Alert', icon: Bell },
];

const maxSalesM = Math.max(
  ...V2_REGIONS.map((r) => Math.max(r.octSalesM, r.novSalesM))
);

export default function V2HeroWorkbench() {
  const [activeMode, setActiveMode] = useState<ModeId>('ask');
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveMode((prev) => {
        const idx = MODES.findIndex((m) => m.id === prev);
        return MODES[(idx + 1) % MODES.length].id;
      });
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered]);

  const handleSelectMode = (id: ModeId) => {
    setActiveMode(id);
    setIsAutoPlaying(false);
  };

  return (
    <aside
      aria-label="Interactive Oryn workflow preview"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="wb-card overflow-hidden rounded-2xl"
    >
      {/* Workbench Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wb-line bg-wb-subtle/70 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Database className="h-3.5 w-3.5 shrink-0 text-wb-accent" aria-hidden="true" />
          <span className="truncate font-mono text-[11px] font-medium text-wb-ink-2">
            {V2_ANALYSIS_META.metricName} · {V2_ANALYSIS_META.period} · {V2_ANALYSIS_META.currency}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="wb-sample-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            {V2_ANALYSIS_META.sampleBadge}
          </span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((v) => !v)}
            aria-label={isAutoPlaying ? 'Pause workflow preview' : 'Play workflow preview'}
            title={isAutoPlaying ? 'Pause auto-advance' : 'Auto-advance steps'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-wb-line-strong bg-wb-surface text-wb-ink-2 transition-colors hover:bg-wb-subtle hover:text-wb-ink cursor-pointer"
          >
            {isAutoPlaying ? (
              <Pause className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Play className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 4-Step Connected Mode Switcher */}
      <div
        role="tablist"
        aria-label="See how one question moves through Oryn"
        className="grid grid-cols-2 border-b border-wb-line bg-wb-surface sm:grid-cols-4"
      >
        {MODES.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`hero-wb-panel-${mode.id}`}
              onClick={() => handleSelectMode(mode.id)}
              className={`relative flex min-h-[46px] items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer border-r border-wb-line last:border-r-0 ${
                isActive
                  ? 'bg-wb-accent-soft/75 text-wb-accent'
                  : 'bg-wb-surface text-wb-ink-2 hover:bg-wb-subtle/60 hover:text-wb-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{mode.label}</span>
              {isActive && (
                <span
                  key={`${mode.id}-${isAutoPlaying ? 'play' : 'static'}`}
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-wb-accent ${
                    isAutoPlaying ? `wb-tab-progress ${isHovered ? 'is-paused' : ''}` : ''
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Mode Content */}
      <div className="min-h-[22.5rem] p-5 sm:p-6">
        {activeMode === 'ask' && (
          <div
            id="hero-wb-panel-ask"
            role="tabpanel"
            key="ask"
            className="wb-panel-enter space-y-4"
          >
            {/* Question Bubble */}
            <div className="rounded-xl border border-wb-line bg-wb-subtle/50 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-wb-ink-3">
                <span className="font-semibold uppercase tracking-wider">Sales Assistant</span>
                <span className="font-mono">MySQL · 4 scoped tables</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-wb-ink">
                “Where did net sales drop in November compared to October?”
              </p>
            </div>

            {/* Direct Answer Verdict */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-wb-accent-line bg-wb-accent-soft/70 px-4 py-3">
              <p className="text-sm font-bold text-wb-ink tabular-nums sm:text-[15px]">
                The West accounted for{' '}
                <span className="text-wb-accent">-$300K</span> of the -$350K net decline.
              </p>
              <button
                type="button"
                onClick={() => handleSelectMode('dashboard')}
                className="inline-flex items-center gap-1.5 rounded-md border border-wb-accent-line bg-wb-surface px-2.5 py-1 text-[11px] font-semibold text-wb-accent transition-colors hover:bg-wb-accent hover:text-[var(--wb-on-accent)] cursor-pointer"
              >
                <Pin className="h-3 w-3" aria-hidden="true" />
                Pin to dashboard
              </button>
            </div>

            {/* Regional Comparison Bar Strip (wide label column so nothing truncates) */}
            <div className="space-y-2.5 pt-1" aria-label="Regional net sales comparison">
              {V2_REGIONS.map((region, index) => {
                const isWest = region.id === 'west';
                const octWidth = Math.round((region.octSalesM / maxSalesM) * 100);
                const novWidth = Math.round((region.novSalesM / maxSalesM) * 100);
                return (
                  <div
                    key={region.id}
                    className="grid grid-cols-[5.75rem_minmax(0,1fr)_3.75rem] items-center gap-3 text-xs"
                  >
                    <span
                      className={`inline-flex items-center gap-2 ${
                        isWest ? 'font-bold text-wb-ink' : 'font-medium text-wb-ink-2'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          isWest ? 'bg-wb-data' : 'bg-wb-line-strong'
                        }`}
                        aria-hidden="true"
                      />
                      {region.label}
                    </span>
                    <div className="space-y-1" aria-hidden="true">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-wb-subtle">
                        <div
                          className="wb-bar-grow h-full rounded-full bg-wb-line-strong"
                          style={{
                            width: `${octWidth}%`,
                            animationDelay: `${index * 60}ms`,
                          }}
                        />
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-wb-subtle">
                        <div
                          className={`wb-bar-grow h-full rounded-full ${
                            isWest
                              ? 'bg-wb-data'
                              : region.diffK > 0
                                ? 'bg-wb-ok'
                                : 'bg-wb-ink-3'
                          }`}
                          style={{
                            width: `${novWidth}%`,
                            animationDelay: `${index * 60 + 80}ms`,
                          }}
                        />
                      </div>
                    </div>
                    <span
                      className={`text-right font-mono text-xs tabular-nums ${
                        region.diffK > 0
                          ? 'font-semibold text-wb-ok'
                          : isWest
                            ? 'font-bold text-wb-data'
                            : 'text-wb-ink-2'
                      }`}
                    >
                      {region.diffK > 0 ? `+$${region.diffK}K` : `-$${Math.abs(region.diffK)}K`}
                    </span>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-wb-ink-3">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-3 rounded-sm bg-wb-line-strong" aria-hidden="true" />
                    Oct 2025
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-3 rounded-sm bg-wb-data" aria-hidden="true" />
                    Nov 2025
                  </span>
                </div>
                <span className="font-mono">Definition: Net Sales</span>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'dashboard' && (
          <div
            id="hero-wb-panel-dashboard"
            role="tabpanel"
            key="dashboard"
            className="wb-panel-enter space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
                  Pinned Live Dashboard
                </p>
                <p className="text-base font-bold text-wb-ink">Weekly Sales Review</p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="rounded-md border border-wb-line bg-wb-subtle px-2 py-1 font-mono text-wb-ink-2">
                  {'{start}..{end}'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-wb-ok-line bg-wb-ok-soft px-2 py-1 font-semibold text-wb-ok">
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  Live SQL
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-wb-line bg-wb-subtle/40 p-3">
                <p className="text-[11px] text-wb-ink-3">Company Net Sales</p>
                <p className="mt-1 font-mono text-lg font-bold text-wb-ink tabular-nums">$3.89M</p>
                <p className="text-[11px] font-medium text-wb-danger tabular-nums">-$350K (-8.3%)</p>
              </div>
              <div className="rounded-xl border border-wb-accent-line bg-wb-accent-soft/70 p-3">
                <p className="text-[11px] font-semibold text-wb-accent">West Region</p>
                <p className="mt-1 font-mono text-lg font-bold text-wb-ink tabular-nums">$0.90M</p>
                <p className="text-[11px] font-semibold text-wb-accent tabular-nums">-$300K (-25.0%)</p>
              </div>
              <div className="rounded-xl border border-wb-line bg-wb-subtle/40 p-3">
                <p className="text-[11px] text-wb-ink-3">Top 3 Share</p>
                <p className="mt-1 font-mono text-lg font-bold text-wb-ink tabular-nums">82.7%</p>
                <p className="text-[11px] text-wb-ink-2">3 accounts · -$248K</p>
              </div>
            </div>

            <div className="rounded-xl border border-wb-line bg-wb-surface p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-wb-ink">Re-runnable Data steps</span>
                <span className="font-mono text-[11px] text-wb-ink-3">Tiles &amp; Data · 15 views</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                <span className="rounded-md border border-wb-line bg-wb-subtle px-2 py-1 text-wb-ink">
                  1. Query on a source
                </span>
                <span className="text-wb-ink-3">→</span>
                <span className="rounded-md border border-wb-line bg-wb-subtle px-2 py-1 text-wb-ink">
                  2. Query on the results
                </span>
                <span className="text-wb-ink-3">→</span>
                <span className="rounded-md border border-wb-line bg-wb-subtle px-2 py-1 text-wb-ink">
                  3. Python
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-wb-line pt-2.5 text-[11px] text-wb-ink-2">
                <span className="inline-flex items-center gap-1 font-medium">
                  <FileText className="h-3.5 w-3.5 text-wb-ink-3" aria-hidden="true" />
                  Dashboard PDF
                </span>
                <span className="text-wb-line-strong">·</span>
                <span className="inline-flex items-center gap-1 font-medium">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-wb-ink-3" aria-hidden="true" />
                  Excel (layout + sheets)
                </span>
                <span className="text-wb-line-strong">·</span>
                <span>Per-tile CSV &amp; PNG</span>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'email' && (
          <div
            id="hero-wb-panel-email"
            role="tabpanel"
            key="email"
            className="wb-panel-enter space-y-4"
          >
            <div className="rounded-xl border border-wb-line bg-wb-surface overflow-hidden">
              <div className="border-b border-wb-line bg-wb-subtle/60 px-4 py-3 space-y-1 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-wb-ink">Weekly Sales Review — Net Sales</span>
                  <span className="rounded-full border border-wb-accent-line bg-wb-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-wb-accent">
                    Every Monday · 09:00 AM
                  </span>
                </div>
                <p className="text-[11px] text-wb-ink-3">
                  Refreshed live at 08:59 AM before send · Delivered to your inbox
                </p>
              </div>
              <div className="p-4 space-y-3 text-xs">
                <p className="text-sm font-semibold text-wb-ink leading-snug">
                  West Net Sales closed at $900K (-$300K vs. prior month); 3 accounts drove 82.7% of
                  the variance.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-wb-line bg-wb-subtle/50 px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-wb-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-wb-ink">
                        weekly-sales-review.pdf
                      </p>
                      <p className="text-[11px] text-wb-ink-3">
                        Landscape dashboard export · Active filters noted
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-wb-ok font-semibold">Fresh data</span>
                </div>
                <p className="text-[11px] text-wb-ink-3">
                  Failure-safe delivery: if a source refresh fails, recipients never receive a
                  broken report — the schedule owner is notified directly.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeMode === 'alert' && (
          <div
            id="hero-wb-panel-alert"
            role="tabpanel"
            key="alert"
            className="wb-panel-enter space-y-4"
          >
            <div className="rounded-xl border border-wb-warn-line bg-wb-warn-soft/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-wb-warn">
                  <span className="wb-status-dot h-2 w-2 rounded-full bg-wb-warn" aria-hidden="true" />
                  Condition triggered
                </span>
                <span className="font-mono text-[11px] text-wb-ink-2">
                  Monthly Net Sales · West
                </span>
              </div>
              <p className="text-base font-bold text-wb-ink tabular-nums">
                West monthly Net Sales fell below $1.00M
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-wb-line bg-wb-surface px-3 py-2">
                  <p className="text-[11px] text-wb-ink-3">Rule threshold</p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">&lt; $1,000,000</p>
                </div>
                <div className="rounded-lg border border-wb-warn-line bg-wb-surface px-3 py-2">
                  <p className="text-[11px] text-wb-ink-3">Measured value</p>
                  <p className="mt-0.5 font-mono font-bold text-wb-danger">$900,000 (-25.0%)</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-wb-line bg-wb-subtle/50 px-4 py-3 text-xs space-y-1">
              <p className="font-semibold uppercase tracking-wider text-[10px] text-wb-ink-3">
                Created right in chat
              </p>
              <p className="font-medium text-wb-ink">
                “Alert me if monthly net sales in the West drop below $1M.”
              </p>
              <p className="text-[11px] text-wb-ink-3">
                Silent while healthy. Oryn emails you only when the condition breaks.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Continuity Bridge Footer */}
      <div className="flex items-center justify-between gap-3 border-t border-wb-line bg-wb-subtle/55 px-5 py-3 text-xs">
        <span className="text-wb-ink-3">Keep tracing this exact question</span>
        <a
          href="#ask"
          className="inline-flex items-center gap-1 font-semibold text-wb-accent no-underline hover:underline"
        >
          Which customers drove the drop?
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
