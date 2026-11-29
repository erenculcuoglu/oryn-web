import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, CornerDownRight, X } from 'lucide-react';
import {
  NET_SALES_DEFINITION,
  REGION_ANALYSES,
  SAMPLE_ANALYSIS_META,
  type RegionAnalysis,
} from '@/data/analysis';
import { withBase } from '@/lib/url';

function formatMillions(val: number): string {
  return `$${val.toFixed(2)}M`;
}

function formatDiffK(val: number): string {
  if (val > 0) return `+$${val}K`;
  if (val < 0) return `-$${Math.abs(val)}K`;
  return '$0';
}

function formatPct(val: number): string {
  if (val > 0) return `+${val.toFixed(1)}%`;
  return `${val.toFixed(1)}%`;
}

export default function FollowUpTrace() {
  const [selectedId, setSelectedId] = useState<RegionAnalysis['id']>(
    SAMPLE_ANALYSIS_META.defaultRegionId
  );
  const [isRevealed, setIsRevealed] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const customerTableTitleId = useId();
  const dialogTitleId = useId();

  const selected =
    REGION_ANALYSES.find((r) => r.id === selectedId) ?? REGION_ANALYSES[0];
  const maxCustomerDiff = Math.max(
    ...selected.customers.map((c) => Math.abs(c.diffK))
  );

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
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
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const openMetricDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const handleRegionSelect = (id: RegionAnalysis['id']) => {
    setSelectedId(id);
    // Picking another region immediately traces its customers so comparisons feel instant
    setIsRevealed(true);
  };

  const customerTableStyle = {
    '--label-2': '"Oct 2025"',
    '--label-3': '"Nov 2025"',
    '--label-4': '"Change"',
    '--label-5': '"Share"',
  } as CSSProperties;

  const shortPrompt =
    selected.diffK < 0
      ? `Which customers drove that drop in ${selected.name}?`
      : `Which customers drove that growth in ${selected.name}?`;

  return (
    <div className="space-y-6">
      {/* Region trace selector — carries the exact color from the selected region into the breakdown */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Choose a region to trace"
        >
          {REGION_ANALYSES.map((region) => {
            const isSelected = region.id === selected.id;
            return (
              <button
                key={region.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleRegionSelect(region.id)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer tabular-nums"
                style={{
                  borderColor: isSelected ? region.traceHex : 'var(--border-strong)',
                  backgroundColor: isSelected ? region.traceSoftHex : 'var(--surface-card)',
                  color: isSelected ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                  boxShadow: isSelected ? `0 0 0 1px ${region.traceHex}` : undefined,
                }}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: region.traceHex }}
                  aria-hidden="true"
                />
                <span>{region.name}</span>
                <span
                  className="font-mono text-xs"
                  style={{ color: isSelected ? region.traceHex : 'var(--ink-muted)' }}
                >
                  {formatDiffK(region.diffK)}
                </span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center rounded-full sample-label px-2.5 py-0.5 text-[11px] font-semibold">
          {SAMPLE_ANALYSIS_META.sampleLabel} · {SAMPLE_ANALYSIS_META.comparisonPeriod}
        </span>
      </div>

      {/* Interactive follow-up card */}
      <div
        className="overflow-hidden rounded-2xl border-2 bg-surface shadow-xs transition-colors"
        style={{ borderColor: selected.traceHex }}
      >
        {/* Top bar showing inherited region context + click-to-ask prompt */}
        <div
          className="p-5 sm:p-6 transition-colors"
          style={{ backgroundColor: selected.traceSoftHex }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-secondary tabular-nums">
            <span className="inline-flex items-center gap-2 font-semibold text-ink">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: selected.traceHex }}
                aria-hidden="true"
              />
              {selected.name}: {formatMillions(selected.octSalesM)} →{' '}
              {formatMillions(selected.novSalesM)}{' '}
              <span className="font-mono" style={{ color: selected.traceHex }}>
                ({formatDiffK(selected.diffK)}, {formatPct(selected.pctChange)})
              </span>
            </span>

            <button
              type="button"
              onClick={openMetricDialog}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-muted transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
              How was Net Sales calculated?
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CornerDownRight
                className="mt-1 h-5 w-5 shrink-0"
                style={{ color: selected.traceHex }}
                aria-hidden="true"
              />
              <div>
                <h3 className="text-xl font-bold text-ink sm:text-2xl leading-snug">
                  “{shortPrompt}”
                </h3>
              </div>
            </div>

            {!isRevealed && (
              <button
                type="button"
                aria-expanded={false}
                onClick={() => setIsRevealed(true)}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: selected.traceHex }}
              >
                Show the 3 customers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Revealed 3-customer breakdown carrying the exact selected region trace color */}
        {isRevealed ? (
          <div className="border-t border-line p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-lg font-bold text-ink leading-snug tabular-nums">
                {selected.diffK < 0 ? (
                  <>
                    Three customers drove{' '}
                    <span style={{ color: selected.traceHex }}>
                      {selected.topThreeSharePct.toFixed(1)}% ({formatDiffK(selected.topThreeDiffK)})
                    </span>{' '}
                    of {selected.name}’s drop.
                  </>
                ) : (
                  <>
                    Three customers drove{' '}
                    <span style={{ color: selected.traceHex }}>
                      {selected.topThreeSharePct.toFixed(1)}% ({formatDiffK(selected.topThreeDiffK)})
                    </span>{' '}
                    of {selected.name}’s growth.
                  </>
                )}
              </p>
              <span className="font-mono text-xs text-ink-muted">
                Same period &amp; Net Sales definition
              </span>
            </div>

            {/* Top three customer contributions */}
            <div className="grid gap-3 md:grid-cols-3">
              {selected.customers.slice(0, 3).map((row) => {
                const barWidth = Math.round((Math.abs(row.diffK) / maxCustomerDiff) * 100);
                return (
                  <div
                    key={row.customer}
                    className="rounded-xl border border-line p-4"
                    style={{
                      backgroundColor: selected.traceSoftHex,
                      borderColor: selected.traceBorderHex,
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">{row.customer}</p>
                        <p className="text-xs text-ink-muted">{row.segment}</p>
                      </div>
                      <span
                        className="shrink-0 font-mono text-sm font-bold tabular-nums"
                        style={{
                          color: selected.traceHex,
                        }}
                      >
                        {formatDiffK(row.diffK)}
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full rounded-full bg-white/90 border border-line/60 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${barWidth}%`,
                          backgroundColor: selected.traceHex,
                        }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-ink-secondary tabular-nums">
                      {row.shareOfDropPct.toFixed(1)}% of the {selected.diffK < 0 ? 'drop' : 'growth'}
                    </p>
                  </div>
                );
              })}
            </div>

            <details>
              <summary className="cursor-pointer text-sm font-semibold text-ink">View all figures</summary>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby={customerTableTitleId}
                className="table-wrapper"
              >
                <table className="oryn-table is-stackable" style={customerTableStyle}>
                  <caption
                    id={customerTableTitleId}
                    className="border-b border-line bg-surface-muted/50 px-4 py-2.5 text-left text-xs font-semibold text-ink-secondary"
                  >
                    {selected.name} · Net Sales Customer Breakdown ({SAMPLE_ANALYSIS_META.comparisonPeriod}, USD)
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Customer</th>
                      <th scope="col" className="text-right">Oct 2025</th>
                      <th scope="col" className="text-right">Nov 2025</th>
                      <th scope="col" className="text-right">Change</th>
                      <th scope="col" className="text-right">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selected.customers.map((row, idx) => (
                      <tr key={row.customer}>
                        <th scope="row">
                          <span>{row.customer}</span>
                          {idx < 3 && (
                            <span
                              className="ml-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                              style={{
                                color: selected.traceHex,
                                backgroundColor: selected.traceSoftHex,
                              }}
                            >
                              Top 3
                            </span>
                          )}
                        </th>
                        <td className="text-right font-mono tabular-nums">${row.octSalesK}K</td>
                        <td className="text-right font-mono tabular-nums">${row.novSalesK}K</td>
                        <td
                          className="text-right font-mono font-semibold tabular-nums"
                          style={{ color: idx < 3 ? selected.traceHex : 'var(--ink-secondary)' }}
                        >
                          {formatDiffK(row.diffK)} ({formatPct(row.pctChange)})
                        </td>
                        <td className="text-right font-mono tabular-nums">
                          {row.shareOfDropPct.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </details>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
              <button
                type="button"
                onClick={openMetricDialog}
                className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline cursor-pointer bg-transparent border-0 p-0"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Inspect how Net Sales is defined for both Sales and Finance
              </button>
              <a
                href={withBase(`/demo?question=${encodeURIComponent(shortPrompt)}`)}
                className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand no-underline"
              >
                Try this with your own numbers
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}
      </div>

      {/* Native <dialog> modal for governed Net Sales metric definition */}
      <dialog
        ref={dialogRef}
        className="oryn-dialog"
        aria-labelledby={dialogTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line bg-surface-muted px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Company Definition · Shared Across Teams
            </p>
            <h1 id={dialogTitleId} className="mt-1 text-xl font-bold text-ink">
              {NET_SALES_DEFINITION.name}
            </h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Close Net Sales definition"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink hover:bg-surface-muted cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5 text-sm">
          <p className="text-ink-secondary leading-relaxed">
            Defined once by <strong className="text-ink">{NET_SALES_DEFINITION.owner}</strong> and
            applied automatically whenever Sales or Finance asks about net sales.
          </p>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              Calculation rule
            </p>
            <pre className="overflow-x-auto rounded-lg border border-line bg-slate-950 p-3.5 font-mono text-xs text-slate-100">
              <code>{NET_SALES_DEFINITION.formula}</code>
            </pre>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-line p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-2">
                Included
              </p>
              <ul className="space-y-2 text-xs text-ink-secondary list-none p-0 m-0">
                {NET_SALES_DEFINITION.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-line p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-red-800 mb-2">
                Excluded
              </p>
              <ul className="space-y-2 text-xs text-ink-secondary list-none p-0 m-0">
                {NET_SALES_DEFINITION.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-muted/70 px-6 py-3.5">
          <a
            href={withBase('/product#definitions')}
            className="text-xs font-semibold text-brand hover:underline"
          >
            How definitions &amp; permissions are managed →
          </a>
          <form method="dialog">
            <button
              type="submit"
              className="inline-flex min-h-[40px] items-center rounded-lg oryn-primary px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
