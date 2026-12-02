import { useEffect, useState } from 'react';
import {
  BarChart2,
  Bell,
  Check,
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

type ModeId = 'ask' | 'dashboard' | 'email' | 'alert';

const MODES: readonly {
  id: ModeId;
  label: string;
  icon: typeof MessageSquareText;
}[] = [
  { id: 'ask', label: 'Ask', icon: MessageSquareText },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'email', label: 'Weekly email', icon: Mail },
  { id: 'alert', label: 'Alert', icon: Bell },
];

const ASK_BARS = [
  { month: 'Jan', h: 52, x: 38, y: 78 },
  { month: 'Feb', h: 62, x: 102, y: 66 },
  { month: 'Mar', h: 72, x: 166, y: 54 },
  { month: 'Apr', h: 82, x: 230, y: 42 },
  { month: 'May', h: 48, x: 294, y: 84, focus: true },
  { month: 'Jun', h: 86, x: 358, y: 36 },
] as const;

const ASK_TREND_PATH =
  'M 38 78 C 70 72, 86 68, 102 66 C 134 60, 150 56, 166 54 C 198 48, 214 44, 230 42 C 254 38, 272 86, 294 84 C 316 82, 336 42, 358 36';

const DASH_CURVE =
  'M 16 74 C 66 64, 108 56, 156 44 C 200 34, 230 68, 274 60 C 312 52, 342 28, 380 22';
const DASH_AREA = `${DASH_CURVE} L 380 96 L 16 96 Z`;

const ALERT_CURVE =
  'M 16 38 C 68 34, 118 42, 170 32 C 208 26, 236 82, 274 78 C 308 75, 334 38, 368 32';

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
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered]);

  const handleSelectMode = (id: ModeId) => {
    setActiveMode(id);
    setIsAutoPlaying(false);
  };

  return (
    <aside
      aria-label="Interactive Oryn product preview"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="wb-card overflow-hidden rounded-2xl"
    >
      {/* Top 4-Tab Bar + Pause Control */}
      <div className="flex items-stretch border-b border-wb-line bg-wb-surface">
        <div
          role="tablist"
          aria-label="Oryn workflow steps"
          className="grid flex-1 grid-cols-2 sm:grid-cols-4"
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
                className={`relative flex min-h-[46px] items-center justify-center gap-1.5 px-2.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer border-r border-b border-wb-line sm:border-b-0 ${
                  isActive
                    ? 'bg-wb-accent-soft/85 text-wb-accent'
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

        <button
          type="button"
          onClick={() => setIsAutoPlaying((v) => !v)}
          aria-label={isAutoPlaying ? 'Pause workflow preview' : 'Play workflow preview'}
          className="flex w-11 shrink-0 items-center justify-center bg-wb-surface text-wb-ink-3 transition-colors hover:bg-wb-subtle hover:text-wb-ink cursor-pointer"
        >
          {isAutoPlaying ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* App Shell: Interactive Left Icon Rail + Single-Cell Grid Stage (locked to Ask panel height -> 0px layout shift) */}
      <div className="flex">
        <div
          aria-label="Preview shortcuts"
          className="hidden sm:flex w-12 shrink-0 flex-col items-center gap-2 border-r border-wb-line bg-wb-subtle/40 py-4"
        >
          {MODES.map((mode) => {
            const Icon = mode.icon;
            const active = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleSelectMode(mode.id)}
                aria-label={mode.label}
                aria-pressed={active}
                title={mode.label}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'border-wb-accent-line bg-wb-accent-soft text-wb-accent'
                    : 'border-transparent text-wb-ink-3 hover:bg-wb-subtle hover:text-wb-ink'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            );
          })}

          <span className="my-0.5 h-px w-5 bg-wb-line" aria-hidden="true" />

          <a
            href="#usage"
            aria-label="Scroll to Usage and Limits"
            title="Usage & Limits"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-wb-ink-3 transition-colors hover:border-wb-accent-line hover:bg-wb-accent-soft hover:text-wb-accent"
          >
            <BarChart2 className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* All panels share grid-area 1/1; Ask sets the exact intrinsic height across every breakpoint */}
        <div className="grid min-w-0 flex-1 p-4 sm:p-6">
          {/* Invisible Ask height anchor so total stage height NEVER shifts across tab switches */}
          <div
            aria-hidden="true"
            className="col-start-1 row-start-1 invisible pointer-events-none select-none space-y-4"
          >
            <div className="rounded-xl border border-wb-line px-4 py-3 text-sm font-semibold">
              “How did monthly sales perform — and where did we dip?”
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3">
              <p className="text-sm font-semibold">
                Steady growth all half, with one dip in May before recovering in June.
              </p>
              <span className="px-2.5 py-1 text-[11px] font-semibold">Pin to dashboard</span>
            </div>
            <div className="rounded-xl border p-4">
              <div className="h-36 w-full" />
            </div>
          </div>

          {/* Active Panel mounted inside the exact locked frame */}
          {activeMode === 'ask' && (
            <div
              id="hero-wb-panel-ask"
              role="tabpanel"
              key="ask"
              className="col-start-1 row-start-1 wb-panel-enter flex h-full flex-col justify-between gap-4"
            >
              <div className="rounded-xl border border-wb-line bg-wb-subtle/60 px-4 py-3 text-sm font-semibold text-wb-ink">
                “How did monthly sales perform — and where did we dip?”
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-wb-accent-line bg-wb-accent-soft/75 px-4 py-3">
                <p className="text-sm font-semibold text-wb-ink">
                  Steady growth all half, with one dip in{' '}
                  <strong className="text-wb-accent">May</strong> before recovering in June.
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

              <div className="rounded-xl border border-wb-line bg-wb-subtle/25 p-4">
                <svg
                  viewBox="0 0 396 132"
                  className="w-full h-36 overflow-visible"
                  role="img"
                  aria-label="Animated monthly sales bars and trend curve highlighting May"
                >
                  <line x1="12" y1="36" x2="384" y2="36" stroke="var(--color-wb-line)" strokeWidth="1" strokeDasharray="3 4" />
                  <line x1="12" y1="74" x2="384" y2="74" stroke="var(--color-wb-line)" strokeWidth="1" strokeDasharray="3 4" />
                  <line x1="12" y1="110" x2="384" y2="110" stroke="var(--color-wb-line)" strokeWidth="1" />

                  {ASK_BARS.map((bar, idx) => {
                    const isFocus = 'focus' in bar && bar.focus;
                    const barHeight = 110 - bar.y;
                    return (
                      <g key={bar.month}>
                        <rect
                          x={bar.x - 16}
                          y={bar.y}
                          width="32"
                          height={barHeight}
                          rx="6"
                          fill={isFocus ? 'var(--color-wb-accent)' : 'var(--color-wb-line-strong)'}
                          fillOpacity={isFocus ? 0.92 : 0.48}
                          className="wb-bar-rise"
                          style={{ animationDelay: `${idx * 65}ms` }}
                        />
                        <text
                          x={bar.x}
                          y="126"
                          textAnchor="middle"
                          fill={isFocus ? 'var(--color-wb-ink)' : 'var(--color-wb-ink-3)'}
                          fontSize="11"
                          fontWeight={isFocus ? '700' : '500'}
                        >
                          {bar.month}
                        </text>
                      </g>
                    );
                  })}

                  <path
                    d={ASK_TREND_PATH}
                    fill="none"
                    stroke="var(--color-wb-data)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="wb-line-draw"
                  />

                  <circle cx="294" cy="84" r="10" fill="var(--color-wb-accent)" fillOpacity="0.25" className="wb-ring-ping" />
                  <circle cx="294" cy="84" r="4.5" fill="var(--color-wb-surface)" stroke="var(--color-wb-accent)" strokeWidth="2.5" />

                  <g className="wb-area-fade">
                    <rect
                      x="262"
                      y="52"
                      width="64"
                      height="20"
                      rx="10"
                      fill="var(--color-wb-surface)"
                      stroke="var(--color-wb-accent-line)"
                      strokeWidth="1"
                    />
                    <text
                      x="294"
                      y="65.5"
                      textAnchor="middle"
                      fill="var(--color-wb-accent)"
                      fontSize="10"
                      fontWeight="700"
                    >
                      May dip
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          )}

          {activeMode === 'dashboard' && (
            <div
              id="hero-wb-panel-dashboard"
              role="tabpanel"
              key="dashboard"
              className="col-start-1 row-start-1 wb-panel-enter flex h-full flex-col justify-between gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-base font-bold text-wb-ink">Monthly Sales Dashboard</p>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-md border border-wb-ok-line bg-wb-ok-soft px-2 py-1 font-semibold text-wb-ok">
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    Auto-refreshes
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-wb-line bg-wb-subtle px-2 py-1 text-wb-ink-2">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    PDF
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-wb-line bg-wb-subtle px-2 py-1 text-wb-ink-2">
                    <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
                    Excel
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-wb-line bg-wb-subtle/45 p-3.5">
                  <p className="text-[11px] text-wb-ink-3">Monthly Revenue</p>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="font-mono text-xl font-bold text-wb-ink">$2.2M</span>
                    <span className="rounded-full bg-wb-ok-soft px-2 py-0.5 text-[11px] font-semibold text-wb-ok">
                      +4%
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-wb-line bg-wb-subtle/45 p-3.5">
                  <p className="text-[11px] text-wb-ink-3">Active Orders</p>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="font-mono text-xl font-bold text-wb-ink">1,420</span>
                    <span className="rounded-full bg-wb-ok-soft px-2 py-0.5 text-[11px] font-semibold text-wb-ok">
                      +8%
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between rounded-xl border border-wb-line bg-wb-subtle/25 p-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-wb-ink-3">
                  <span className="font-semibold text-wb-ink">Revenue Trend</span>
                  <span>15 chart views · Dashboard Assistant</span>
                </div>
                <svg viewBox="0 0 396 100" className="w-full h-28 overflow-visible" role="img" aria-label="Animated dashboard trend line">
                  <defs>
                    <linearGradient id="heroDashGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-wb-accent)" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="var(--color-wb-accent)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={DASH_AREA} fill="url(#heroDashGrad)" className="wb-area-fade" />
                  <line x1="16" y1="54" x2="380" y2="54" stroke="var(--color-wb-line-strong)" strokeWidth="1" strokeDasharray="4 4" />
                  <path
                    d={DASH_CURVE}
                    fill="none"
                    stroke="var(--color-wb-accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    className="wb-line-draw"
                  />
                  <circle cx="380" cy="22" r="9" fill="var(--color-wb-accent)" fillOpacity="0.22" className="wb-ring-ping" />
                  <circle cx="380" cy="22" r="4.5" fill="var(--color-wb-surface)" stroke="var(--color-wb-accent)" strokeWidth="2.5" />
                </svg>
              </div>
            </div>
          )}

          {activeMode === 'email' && (
            <div
              id="hero-wb-panel-email"
              role="tabpanel"
              key="email"
              className="col-start-1 row-start-1 wb-panel-enter flex h-full flex-col justify-between gap-4"
            >
              <div className="flex-1 flex flex-col justify-between rounded-xl border border-wb-line bg-wb-subtle/35 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wb-line bg-wb-subtle/75 px-4 py-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-wb-accent" aria-hidden="true" />
                    <span className="font-bold text-wb-ink">Weekly Sales Review</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-wb-ok-line bg-wb-ok-soft px-2.5 py-0.5 text-[11px] font-semibold text-wb-ok">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Every Mon · 09:00
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between p-4 gap-4">
                  <p className="text-sm text-wb-ink-2 leading-relaxed">
                    Data refreshes automatically right before sending, with a clean landscape PDF
                    attached for your whole team.
                  </p>

                  <div className="grid grid-cols-[5.5rem_1fr] items-center gap-4 rounded-xl border border-wb-line-strong bg-wb-surface p-3.5">
                    <div
                      aria-hidden="true"
                      className="rounded-lg border border-wb-line bg-wb-subtle/70 p-2 space-y-1.5"
                    >
                      <div className="h-1.5 w-10 rounded bg-wb-accent/70" />
                      <div className="flex items-end gap-1 h-10 pt-1">
                        <div className="wb-bar-rise flex-1 rounded-t-xs bg-wb-line-strong" style={{ height: '55%' }} />
                        <div className="wb-bar-rise flex-1 rounded-t-xs bg-wb-line-strong" style={{ height: '72%', animationDelay: '60ms' }} />
                        <div className="wb-bar-rise flex-1 rounded-t-xs bg-wb-accent" style={{ height: '45%', animationDelay: '120ms' }} />
                        <div className="wb-bar-rise flex-1 rounded-t-xs bg-wb-line-strong" style={{ height: '86%', animationDelay: '180ms' }} />
                      </div>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <p className="truncate font-mono text-xs font-bold text-wb-ink">
                        weekly-sales-review.pdf
                      </p>
                      <p className="text-xs text-wb-ink-3">
                        Landscape dashboard · Refreshed 08:59
                      </p>
                      <p className="text-[11px] font-medium text-wb-ok">
                        Delivered to 4 team members
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-wb-line bg-wb-subtle/50 px-4 py-3 text-xs text-wb-ink-2">
                If a refresh ever fails, no broken report goes out — only the owner is notified.
              </div>
            </div>
          )}

          {activeMode === 'alert' && (
            <div
              id="hero-wb-panel-alert"
              role="tabpanel"
              key="alert"
              className="col-start-1 row-start-1 wb-panel-enter flex h-full flex-col justify-between gap-4"
            >
              <div className="flex-1 flex flex-col justify-between rounded-xl border border-wb-line bg-wb-subtle/30 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-wb-warn">
                    <span className="wb-status-dot h-2 w-2 rounded-full bg-wb-warn" aria-hidden="true" />
                    Target crossed · Alert sent
                  </span>
                  <span className="text-[11px] text-wb-ink-3">Quiet while healthy</span>
                </div>

                <svg viewBox="0 0 384 114" className="w-full h-32 overflow-visible" role="img" aria-label="Animated curve crossing below target line to trigger an alert">
                  <line x1="12" y1="62" x2="372" y2="62" stroke="var(--color-wb-warn)" strokeWidth="1.35" strokeDasharray="5 5" opacity="0.8" />
                  <text x="368" y="55" textAnchor="end" fill="var(--color-wb-warn)" fontSize="10" fontWeight="600">
                    Your target
                  </text>
                  <path
                    d={ALERT_CURVE}
                    fill="none"
                    stroke="var(--color-wb-accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    className="wb-line-draw"
                  />
                  <circle cx="274" cy="78" r="11" fill="var(--color-wb-warn)" fillOpacity="0.28" className="wb-ring-ping" />
                  <circle cx="274" cy="78" r="4.5" fill="var(--color-wb-warn)" />
                  <text x="274" y="102" textAnchor="middle" fill="var(--color-wb-warn)" fontSize="10" fontWeight="700">
                    Email sent
                  </text>
                </svg>
              </div>

              <div className="rounded-xl border border-wb-line bg-wb-subtle/50 px-4 py-3 text-xs space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                  Your rule
                </p>
                <p className="text-sm font-semibold text-wb-ink">
                  “Let me know whenever monthly sales drop below target.”
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
