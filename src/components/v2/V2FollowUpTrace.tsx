import { useEffect, useId, useRef } from 'react';
import { BookOpen, CheckCircle2, X } from 'lucide-react';
import { V2_NET_SALES_DEF } from '@/data/v2';

const SIMPLE_MONTHS = [
  { month: 'Jan', height: 58 },
  { month: 'Feb', height: 68 },
  { month: 'Mar', height: 76 },
  { month: 'Apr', height: 84 },
  { month: 'May', height: 50, highlight: true },
  { month: 'Jun', height: 80 },
] as const;

export default function V2FollowUpTrace() {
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

  return (
    <div className="wb-card overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Plain Question & Answer */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-wb-line-strong bg-wb-subtle/40 p-4 text-base font-semibold leading-snug text-wb-ink">
            “How did monthly sales trend this year — and where did we dip?”
          </div>

          <p className="text-sm leading-relaxed text-wb-ink-2">
            Sales climbed steadily across the first half of the year, with a single clear dip in{' '}
            <strong className="text-wb-ink">May</strong> before bouncing back in June.
          </p>

          <button
            type="button"
            onClick={openDefinition}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-wb-line-strong bg-wb-surface px-3.5 py-2 text-xs font-semibold text-wb-ink hover:bg-wb-subtle transition-colors cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
            How is Net Sales defined?
          </button>
        </div>

        {/* Calm 6-Bar Visual */}
        <div className="lg:col-span-7 rounded-xl border border-wb-line bg-wb-subtle/20 p-5">
          <div
            className="grid grid-cols-6 items-end gap-3 sm:gap-4 h-40 px-1 pt-5"
            aria-label="6-month sales visual highlighting May"
          >
            {SIMPLE_MONTHS.map((m, idx) => {
              const isHighlight = 'highlight' in m && m.highlight;
              return (
                <div
                  key={m.month}
                  className="flex h-full flex-col items-center justify-end gap-1.5"
                >
                  {isHighlight ? (
                    <span className="rounded-full border border-wb-accent-line bg-wb-accent-soft px-2 py-0.5 text-[10px] font-semibold text-wb-accent whitespace-nowrap">
                      May dip
                    </span>
                  ) : (
                    <span className="text-[10px] invisible" aria-hidden="true">·</span>
                  )}
                  <div
                    className={`wb-bar-rise w-full max-w-[2.75rem] rounded-t-lg ${
                      isHighlight ? 'bg-wb-accent' : 'bg-wb-accent/25'
                    }`}
                    style={{ height: `${m.height}%`, animationDelay: `${idx * 45}ms` }}
                  />
                  <span
                    className={`text-xs ${
                      isHighlight ? 'font-bold text-wb-ink' : 'text-wb-ink-3'
                    }`}
                  >
                    {m.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Plain-English Metric Definition Dialog */}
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
