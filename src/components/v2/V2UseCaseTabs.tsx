import { useState } from 'react';
import { V2_USE_CASES, type V2UseCase } from '@/data/v2';

export default function V2UseCaseTabs() {
  const [activeId, setActiveId] = useState<V2UseCase['id']>('sales');
  const active = V2_USE_CASES.find((u) => u.id === activeId) ?? V2_USE_CASES[0];

  return (
    <div className="space-y-4">
      {/* 3 Clean Team Questions */}
      <div className="grid gap-3 md:grid-cols-3" role="tablist" aria-label="Choose a team question">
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
              className={`rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-wb-accent bg-wb-accent-soft/75 shadow-[0_0_0_1px_#254fc5]'
                  : 'border-wb-line bg-wb-surface hover:border-wb-line-strong hover:bg-wb-subtle/40'
              }`}
            >
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isActive ? 'bg-wb-surface text-wb-accent' : 'bg-wb-subtle text-wb-ink-2'
                }`}
              >
                {item.team}
              </span>
              <h3 className="mt-3 text-base font-bold leading-snug text-wb-ink">
                “{item.question}”
              </h3>
            </button>
          );
        })}
      </div>

      {/* Clean Answer Table */}
      <div
        id={`v2-uc-panel-${active.id}`}
        role="tabpanel"
        key={active.id}
        className="wb-card wb-panel-enter overflow-hidden rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <h4 className="text-base font-bold leading-snug text-wb-ink sm:text-lg">
          {active.outputHeadline}
        </h4>

        <div className="overflow-x-auto rounded-xl border border-wb-line">
          <table className="w-full border-collapse bg-wb-surface text-left text-sm">
            <thead>
              <tr className="border-b border-wb-line bg-wb-subtle/70 text-xs text-wb-ink-3">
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
                    {row.label}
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
      </div>
    </div>
  );
}
