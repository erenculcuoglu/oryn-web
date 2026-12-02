import { useState } from 'react';
import { BarChart2 } from 'lucide-react';

type PeriodKey = 'day' | 'week' | 'month';

const PERIOD_DATA: Record<
  PeriodKey,
  {
    label: string;
    questions: number;
    avgTokens: string;
    totalTokens: string;
    cachedTokens: string;
    countedTokens: string;
    countedPct: number;
    bars: readonly { label: string; h: number }[];
  }
> = {
  day: {
    label: 'Today',
    questions: 4,
    avgTokens: '90,692',
    totalTokens: '362,768',
    cachedTokens: '313,605',
    countedTokens: '49,163',
    countedPct: 14,
    bars: [
      { label: '09:00', h: 24 },
      { label: '11:00', h: 42 },
      { label: '14:00', h: 78 },
      { label: '16:00', h: 35 },
      { label: '18:00', h: 18 },
    ],
  },
  week: {
    label: 'This week',
    questions: 19,
    avgTokens: '78,410',
    totalTokens: '1,489,790',
    cachedTokens: '1,264,300',
    countedTokens: '225,490',
    countedPct: 15,
    bars: [
      { label: 'Mon', h: 76 },
      { label: 'Tue', h: 48 },
      { label: 'Wed', h: 64 },
      { label: 'Thu', h: 52 },
      { label: 'Fri', h: 38 },
    ],
  },
  month: {
    label: 'This month',
    questions: 64,
    avgTokens: '81,240',
    totalTokens: '5,199,360',
    cachedTokens: '4,471,450',
    countedTokens: '727,910',
    countedPct: 14,
    bars: [
      { label: 'W1', h: 68 },
      { label: 'W2', h: 82 },
      { label: 'W3', h: 58 },
      { label: 'W4', h: 72 },
    ],
  },
};

const RECENT_QUESTIONS = [
  {
    assistant: 'Sales',
    question: 'List customers with the highest overdue balance',
    tokens: '122,480',
    counted: '6,010',
  },
  {
    assistant: 'Finance',
    question: 'Which customers have unpaid invoices past their due date?',
    tokens: '63,717',
    counted: '11,727',
  },
  {
    assistant: 'Sales',
    question: 'What were our top 5 products by revenue in 2025?',
    tokens: '61,887',
    counted: '12,313',
  },
] as const;

export default function V2UsagePreview() {
  const [period, setPeriod] = useState<PeriodKey>('day');
  const data = PERIOD_DATA[period];

  return (
    <div className="wb-card overflow-hidden rounded-2xl">
      {/* Top Bar mirroring Oryn's Usage tab */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wb-line bg-wb-subtle/60 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <BarChart2 className="h-4 w-4 text-wb-accent" aria-hidden="true" />
          <span className="text-sm font-bold text-wb-ink">Usage</span>
          <span className="text-xs text-wb-ink-3">· {data.label}</span>
        </div>

        <div
          role="tablist"
          aria-label="Choose usage period"
          className="inline-flex rounded-lg border border-wb-line-strong bg-wb-surface p-0.5 text-xs"
        >
          {(['day', 'week', 'month'] as const).map((key) => {
            const active = period === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPeriod(key)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 font-semibold capitalize transition-colors cursor-pointer ${
                  active
                    ? 'bg-wb-accent text-white'
                    : 'text-wb-ink-2 hover:text-wb-ink'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body: Summary Cards + Mini Daily Chart + Questions Audit Log */}
      <div key={period} className="wb-panel-enter p-5 sm:p-6 space-y-6">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Questions + Tokens Cards (exact live Oryn Usage layout) */}
          <div className="min-w-0 lg:col-span-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-wb-line bg-wb-surface p-4 flex flex-col justify-between">
              <p className="text-xs font-semibold text-wb-ink-3">Questions</p>
              <p className="mt-2 font-mono text-3xl font-bold text-wb-ink tabular-nums">
                {data.questions}
              </p>
              <p className="mt-2 text-xs text-wb-ink-3 tabular-nums">
                {data.avgTokens} tokens per question on avg
              </p>
            </div>

            <div className="rounded-xl border border-wb-line bg-wb-surface p-4 flex flex-col justify-between space-y-2">
              <div>
                <p className="text-xs font-semibold text-wb-ink-3">Tokens</p>
                <p className="mt-1 font-mono text-2xl font-bold text-wb-ink tabular-nums">
                  {data.totalTokens}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full overflow-hidden rounded-full bg-wb-ok-soft border border-wb-ok-line/60">
                  <div
                    className="wb-bar-grow h-full rounded-full bg-wb-accent"
                    style={{ width: `${data.countedPct}%` }}
                  />
                </div>
                <p className="text-[11px] leading-snug text-wb-ink-2 tabular-nums">
                  <strong className="text-wb-ok">{data.cachedTokens} cached</strong> · only{' '}
                  <strong className="text-wb-ink">{data.countedTokens} counted</strong> toward limits
                </p>
              </div>
            </div>
          </div>

          {/* Over Time Mini Bar Visual */}
          <div className="min-w-0 lg:col-span-5 rounded-xl border border-wb-line bg-wb-subtle/25 p-4 flex flex-col justify-between">
            <p className="text-xs font-semibold text-wb-ink-3">Over time</p>
            <div
              className="mt-3 flex items-end gap-3 h-20 px-1"
              aria-label="Token usage over time"
            >
              {data.bars.map((b, i) => (
                <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div
                    className="wb-bar-rise w-full max-w-[1.5rem] rounded-t bg-wb-ok/85"
                    style={{ height: `${b.h}%`, animationDelay: `${i * 45}ms` }}
                  />
                  <span className="font-mono text-[10px] text-wb-ink-3">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Questions Log (exact mirror of live Oryn Questions table) */}
        <div className="overflow-x-auto rounded-xl border border-wb-line">
          <table className="w-full min-w-[460px] border-collapse bg-wb-surface text-left text-xs">
            <thead>
              <tr className="border-b border-wb-line bg-wb-subtle/60 text-[11px] text-wb-ink-3">
                <th scope="col" className="px-4 py-2.5 font-semibold">Assistant</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Question</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Tokens</th>
                <th scope="col" className="px-4 py-2.5 text-right font-semibold">Counted</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_QUESTIONS.map((row) => (
                <tr key={row.question} className="border-b border-wb-line/70 last:border-b-0">
                  <td className="px-4 py-2.5 font-medium text-wb-ink-2 whitespace-nowrap">
                    {row.assistant}
                  </td>
                  <th scope="row" className="px-4 py-2.5 font-semibold text-wb-ink">
                    {row.question}
                  </th>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums text-wb-ink-3">
                    {row.tokens}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold tabular-nums text-wb-accent">
                    {row.counted}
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
