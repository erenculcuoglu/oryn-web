import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  CornerDownRight,
  Lock,
  Terminal,
  X,
} from 'lucide-react';
import {
  V2_ANALYSIS_META,
  V2_NET_SALES_DEF,
  V2_REGIONS,
  type V2Region,
} from '@/data/v2';
import { withBase } from '@/lib/url';

function fmtM(val: number): string {
  return `$${val.toFixed(2)}M`;
}

function fmtDiffK(val: number): string {
  if (val > 0) return `+$${val}K`;
  if (val < 0) return `-$${Math.abs(val)}K`;
  return '$0';
}

function fmtPct(val: number): string {
  return val > 0 ? `+${val.toFixed(1)}%` : `${val.toFixed(1)}%`;
}

export default function V2FollowUpTrace() {
  const [selectedId, setSelectedId] = useState<V2Region['id']>('west');
  const [showSteps, setShowSteps] = useState(false);
  const [showTable, setShowTable] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  const selected = V2_REGIONS.find((r) => r.id === selectedId) ?? V2_REGIONS[0];
  const isGrowth = selected.diffK > 0;
  const maxAbsDiff = Math.max(...selected.customers.map((c) => Math.abs(c.diffK)));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === 'undefined') return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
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

  const followUpPrompt = isGrowth
    ? `Which customers drove the growth in ${selected.inPhrase}?`
    : `Which customers drove the drop in ${selected.inPhrase}?`;

  // Forest green Workbench UI chrome; medium blue data bars for decline, forest green for growth
  const accentText = isGrowth ? 'text-wb-ok' : 'text-wb-data';
  const accentBgSoft = isGrowth ? 'bg-wb-ok-soft/75' : 'bg-wb-data-soft/75';
  const accentBorder = isGrowth ? 'border-wb-ok-line' : 'border-wb-data-line';
  const accentBar = isGrowth ? 'bg-wb-ok' : 'bg-wb-data';

  return (
    <div className="space-y-5">
      {/* Region Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Choose a region to trace"
        >
          {V2_REGIONS.map((region) => {
            const active = region.id === selected.id;
            const regionGrowth = region.diffK > 0;
            return (
              <button
                key={region.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(region.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer tabular-nums ${
                  active
                    ? 'border-wb-accent bg-wb-accent-soft text-wb-ink shadow-[0_0_0_1px_#254fc5]'
                    : 'border-wb-line-strong bg-wb-surface text-wb-ink-2 hover:border-wb-ink-3 hover:text-wb-ink'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    active
                      ? regionGrowth
                        ? 'bg-wb-ok'
                        : 'bg-wb-data'
                      : 'bg-wb-line-strong'
                  }`}
                  aria-hidden="true"
                />
                <span>{region.label}</span>
                <span
                  className={`font-mono text-xs ${
                    regionGrowth
                      ? 'text-wb-ok'
                      : active
                        ? 'text-wb-data'
                        : 'text-wb-ink-3'
                  }`}
                >
                  {fmtDiffK(region.diffK)}
                </span>
              </button>
            );
          })}
        </div>

        <span className="wb-sample-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
          {V2_ANALYSIS_META.sampleBadge} · {V2_ANALYSIS_META.period}
        </span>
      </div>

      {/* Main Follow-Up Workbench Card (OPEN BY DEFAULT) */}
      <div className={`wb-card overflow-hidden rounded-2xl border ${accentBorder} transition-colors`}>
        {/* Inherited Context & Follow-up Prompt */}
        <div className={`${accentBgSoft} border-b border-wb-line p-5 sm:p-6 transition-colors`}>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs tabular-nums">
            <span className="inline-flex items-center gap-2 font-semibold text-wb-ink">
              <span className={`h-2.5 w-2.5 rounded-full ${accentBar}`} aria-hidden="true" />
              {selected.label}: {fmtM(selected.octSalesM)} → {fmtM(selected.novSalesM)}{' '}
              <span className={`font-mono ${accentText}`}>
                ({fmtDiffK(selected.diffK)}, {fmtPct(selected.pctChange)})
              </span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSteps((v) => !v)}
                aria-expanded={showSteps}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-wb-line-strong bg-wb-surface px-3 py-1.5 text-xs font-semibold text-wb-ink transition-colors hover:bg-wb-subtle cursor-pointer"
              >
                <Terminal className="h-3.5 w-3.5 text-wb-ink-2" aria-hidden="true" />
                {showSteps ? 'Hide query steps' : 'Inspect query steps'}
              </button>
              <button
                type="button"
                onClick={openDefinition}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-wb-line-strong bg-wb-surface px-3 py-1.5 text-xs font-semibold text-wb-ink transition-colors hover:bg-wb-subtle cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5 text-wb-ink-2" aria-hidden="true" />
                How was Net Sales calculated?
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5">
            <CornerDownRight
              className={`mt-1 h-5 w-5 shrink-0 ${accentText}`}
              aria-hidden="true"
            />
            <h3 className="text-xl font-bold leading-snug text-wb-ink sm:text-2xl">
              “{followUpPrompt}”
            </h3>
          </div>

          {/* Smooth Collapsible Query Trace (Honest, grounded in live Oryn SQL steps) */}
          <div className="wb-collapse" data-open={showSteps ? 'true' : 'false'}>
            <div>
              <div className="mt-4 rounded-xl border border-wb-line-strong bg-wb-surface p-4 text-xs space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wb-line pb-2">
                  <span className="font-semibold text-wb-ink">
                    Executed query context · {V2_ANALYSIS_META.connection}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-wb-ok">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Read-only · 4 allowlisted tables
                  </span>
                </div>
                <ol className="m-0 space-y-1.5 pl-4 font-mono text-[11px] text-wb-ink-2">
                  <li>
                    Applied shared metric <strong className="text-wb-ink">Net Sales</strong> (Owner:{' '}
                    {V2_NET_SALES_DEF.owner})
                  </li>
                  <li>
                    Inherited period filter: <strong className="text-wb-ink">2025-10</strong> vs.{' '}
                    <strong className="text-wb-ink">2025-11</strong> (USD), scoped to region ={' '}
                    <strong className="text-wb-ink">&apos;{selected.label}&apos;</strong>
                  </li>
                  <li>
                    Queried tables: <strong className="text-wb-ink">{V2_NET_SALES_DEF.tables.join(', ')}</strong>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Always-Visible Breakdown Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-base font-bold leading-snug text-wb-ink tabular-nums sm:text-lg">
              Three accounts drove{' '}
              <span className={accentText}>
                {selected.topThreeSharePct.toFixed(1)}% ({fmtDiffK(selected.topThreeDiffK)})
              </span>{' '}
              of the {isGrowth ? 'growth' : 'decline'} in {selected.inPhrase}.
            </p>
            <span className="font-mono text-[11px] text-wb-ink-3">
              Same period &amp; Net Sales definition
            </span>
          </div>

          {/* 3 Customer Contribution Cards (Smooth width transitions on region switch) */}
          <div className="grid gap-3 md:grid-cols-3">
            {selected.customers.slice(0, 3).map((row) => {
              const barPct = Math.round((Math.abs(row.diffK) / maxAbsDiff) * 100);
              return (
                <div
                  key={row.customer}
                  className={`rounded-xl border ${accentBorder} ${accentBgSoft} p-4 transition-colors`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-wb-ink">{row.customer}</p>
                      <p className="text-xs text-wb-ink-3">{row.segment}</p>
                    </div>
                    <span className={`shrink-0 font-mono text-sm font-bold tabular-nums ${accentText}`}>
                      {fmtDiffK(row.diffK)}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full border border-wb-line bg-wb-surface">
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ease-out ${accentBar}`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-wb-ink-2 tabular-nums">
                    <span>
                      {row.sharePct.toFixed(1)}% of {isGrowth ? 'growth' : 'drop'}
                    </span>
                    <span className="font-mono text-[11px] text-wb-ink-3">
                      ${row.octSalesK}K → ${row.novSalesK}K
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Smooth Styled Full Breakdown Table Disclosure */}
          <div className="rounded-xl border border-wb-line bg-wb-subtle/35">
            <button
              type="button"
              onClick={() => setShowTable((v) => !v)}
              aria-expanded={showTable}
              className="flex w-full min-h-[44px] items-center justify-between px-4 py-2.5 text-left text-xs font-semibold text-wb-ink transition-colors hover:bg-wb-subtle cursor-pointer"
            >
              <span>View full account breakdown ({selected.customers.length} rows)</span>
              <ChevronDown
                className={`h-4 w-4 text-wb-ink-3 transition-transform duration-200 ${
                  showTable ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div className="wb-collapse" data-open={showTable ? 'true' : 'false'}>
              <div>
                <div className="overflow-x-auto border-t border-wb-line bg-wb-surface">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-wb-line bg-wb-subtle/70 text-[11px] uppercase tracking-wider text-wb-ink-3">
                        <th scope="col" className="px-4 py-2.5 font-semibold">Account</th>
                        <th scope="col" className="px-4 py-2.5 text-right font-semibold">Oct 2025</th>
                        <th scope="col" className="px-4 py-2.5 text-right font-semibold">Nov 2025</th>
                        <th scope="col" className="px-4 py-2.5 text-right font-semibold">Change</th>
                        <th scope="col" className="px-4 py-2.5 text-right font-semibold">Share</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selected.customers.map((row, idx) => (
                        <tr
                          key={row.customer}
                          className="border-b border-wb-line/70 last:border-b-0"
                        >
                          <th scope="row" className="px-4 py-2.5 font-semibold text-wb-ink">
                            {row.customer}
                            {idx < 3 && (
                              <span
                                className={`ml-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${accentBgSoft} ${accentText}`}
                              >
                                Top 3
                              </span>
                            )}
                          </th>
                          <td className="px-4 py-2.5 text-right font-mono tabular-nums text-wb-ink-2">
                            ${row.octSalesK}K
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono tabular-nums text-wb-ink">
                            ${row.novSalesK}K
                          </td>
                          <td
                            className={`px-4 py-2.5 text-right font-mono font-semibold tabular-nums ${
                              idx < 3 ? accentText : 'text-wb-ink-2'
                            }`}
                          >
                            {fmtDiffK(row.diffK)} ({fmtPct(row.pctChange)})
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono tabular-nums text-wb-ink-2">
                            {row.sharePct.toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Handoff Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-wb-line pt-4 text-xs">
            <button
              type="button"
              onClick={openDefinition}
              className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 font-semibold text-wb-accent hover:underline cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              See how Net Sales is defined and reused across assistants
            </button>
            <a
              href="#dashboard"
              className="inline-flex items-center gap-1.5 font-semibold text-wb-ink no-underline hover:text-wb-accent"
            >
              Next: keep this answer on a live dashboard
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Native <dialog> with smooth @starting-style animation & semantic <h2> */}
      <dialog
        ref={dialogRef}
        className="wb-dialog"
        aria-labelledby={dialogTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="flex items-start justify-between gap-4 border-b border-wb-line bg-wb-subtle/70 px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
              Defined Metric
            </p>
            <h2 id={dialogTitleId} className="mt-1 text-xl font-bold text-wb-ink">
              {V2_NET_SALES_DEF.name}
            </h2>
          </div>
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
            Defined once by <strong className="text-wb-ink">{V2_NET_SALES_DEF.owner}</strong> and
            applied automatically across{' '}
            <strong className="text-wb-ink">{V2_NET_SALES_DEF.sharedBy.join(', ')}</strong>.
          </p>

          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
              Calculation formula
            </p>
            <pre className="m-0 overflow-x-auto rounded-lg border border-wb-line bg-wb-ink p-3.5 font-mono text-xs text-white">
              <code>{V2_NET_SALES_DEF.formula}</code>
            </pre>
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

        <div className="flex items-center justify-between gap-3 border-t border-wb-line bg-wb-subtle/50 px-6 py-3.5">
          <a href={withBase('/product#definitions')} className="text-xs font-semibold text-wb-accent hover:underline">
            Explore business definitions →
          </a>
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
