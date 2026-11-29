import { useState } from 'react';
import { ArrowRight, CornerDownRight } from 'lucide-react';
import { V2_APP_URL, V2_USE_CASES, type V2UseCase } from '@/data/v2';

export default function V2UseCaseTabs() {
  const [activeId, setActiveId] = useState<V2UseCase['id']>('sales');
  const active = V2_USE_CASES.find((u) => u.id === activeId) ?? V2_USE_CASES[0];

  return (
    <div className="space-y-5">
      {/* Team Selector Cards */}
      <div className="grid gap-3 md:grid-cols-3" role="tablist" aria-label="Choose a team workflow">
        {V2_USE_CASES.map((item) => {
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`v2-uc-panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-wb-accent bg-wb-accent-soft/75 shadow-[0_0_0_1px_#254fc5]'
                  : 'border-wb-line bg-wb-surface hover:border-wb-line-strong hover:bg-wb-subtle/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-wb-surface text-wb-accent'
                        : 'bg-wb-subtle text-wb-ink-2'
                    }`}
                  >
                    {item.team}
                  </span>
                  <span className="font-mono text-[11px] text-wb-ink-3">{item.assistantName}</span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-wb-ink sm:text-lg">
                  “{item.question}”
                </h3>
              </div>
              <span
                className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${
                  isActive ? 'text-wb-accent' : 'text-wb-ink-3'
                }`}
              >
                {isActive ? 'Showing sample answer' : 'Inspect answer →'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Team Output Card */}
      <div
        id={`v2-uc-panel-${active.id}`}
        role="tabpanel"
        key={active.id}
        className="wb-card wb-panel-enter overflow-hidden rounded-2xl p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-wb-accent-soft px-2.5 py-0.5 font-semibold text-wb-accent">
                {active.assistantName}
              </span>
              <span className="font-mono text-wb-ink-3">{active.period}</span>
            </div>
            <h4 className="text-lg font-bold leading-snug text-wb-ink sm:text-xl">
              {active.outputHeadline}
            </h4>
          </div>
          <span className="wb-sample-badge rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            Sample data
          </span>
        </div>

        {/* Clean Data Table */}
        <div className="overflow-x-auto rounded-xl border border-wb-line">
          <table className="w-full border-collapse bg-wb-surface text-left text-sm">
            <thead>
              <tr className="border-b border-wb-line bg-wb-subtle/70 text-[11px] uppercase tracking-wider text-wb-ink-3">
                <th scope="col" className="px-4 py-2.5 font-semibold">{active.columns[0]}</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">{active.columns[1]}</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">{active.columns[2]}</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">{active.columns[3]}</th>
              </tr>
            </thead>
            <tbody>
              {active.rows.map((row) => (
                <tr key={row.label} className="border-b border-wb-line/70 last:border-b-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-wb-ink">
                    <div>{row.label}</div>
                    <div className="text-xs font-normal text-wb-ink-3">{row.sublabel}</div>
                  </th>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-wb-ink-2">
                    {row.colA}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-wb-ink">
                    {row.colB}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono text-xs font-bold tabular-nums ${
                      row.tone === 'danger' ? 'text-wb-danger' : 'text-wb-warn'
                    }`}
                  >
                    {row.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Scoped Context + Next Follow-Up */}
        <div className="grid gap-4 border-t border-wb-line pt-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-wb-ink-3">Allowed tables:</span>
              {active.tables.map((t) => (
                <code
                  key={t}
                  className="rounded border border-wb-line bg-wb-subtle px-1.5 py-0.5 font-mono text-[11px] text-wb-ink"
                >
                  {t}
                </code>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-wb-ink-3">Shared metrics:</span>
              {active.definitions.map((d) => (
                <span
                  key={d}
                  className="rounded border border-wb-line-strong bg-wb-surface px-2 py-0.5 text-[11px] font-medium text-wb-ink-2"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-wb-accent-line bg-wb-accent-soft/60 px-4 py-3">
            <div className="flex items-start gap-2 min-w-0 flex-1">
              <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-wb-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-accent">
                  Natural follow-up in the same thread
                </p>
                <p className="mt-0.5 text-xs font-semibold text-wb-ink sm:text-sm">
                  “{active.followUp}”
                </p>
              </div>
            </div>
            <a
              href={V2_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1 text-xs font-semibold text-wb-accent no-underline hover:underline"
            >
              Try this in Oryn
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
