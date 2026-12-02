import { useState } from 'react';
import { Check, Copy, Download, FileSpreadsheet, FileText, Mail, Send } from 'lucide-react';

type ActiveAction = 'email' | 'download' | 'copied';

const SAMPLE_ROWS = [
  { rank: 1, customer: 'Future Tech Industries', overdue: '$348,695', invoices: 10 },
  { rank: 2, customer: 'Global Medical Systems', overdue: '$296,438', invoices: 5 },
  { rank: 3, customer: 'Future Retail Holdings', overdue: '$273,277', invoices: 9 },
] as const;

export default function V2ShareAnswerPreview() {
  const [action, setAction] = useState<ActiveAction>('email');
  const [sent, setSent] = useState(false);

  const handleCopy = () => {
    setAction('copied');
    setSent(false);
  };

  const handleDownload = () => {
    setAction('download');
    setSent(false);
  };

  const handleEmailTab = () => {
    setAction('email');
    setSent(false);
  };

  return (
    <div className="wb-card overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Clean Oryn Answer Card + Bottom Action Icons (Copy, Download, Email) */}
        <div className="min-w-0 lg:col-span-7 space-y-4">
          <div className="space-y-1.5">
            <p className="text-sm leading-relaxed text-wb-ink-2">
              Here are the top overdue customer balances.{' '}
              <strong className="text-wb-ink">Future Tech Industries</strong> leads with{' '}
              <strong className="text-wb-ink">$348,695</strong> across 10 open invoices.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-wb-line">
            <table className="w-full border-collapse bg-wb-surface text-left text-xs">
              <thead>
                <tr className="border-b border-wb-line bg-wb-subtle/60 text-[11px] text-wb-ink-3">
                  <th scope="col" className="px-3.5 py-2 font-semibold">#</th>
                  <th scope="col" className="px-3.5 py-2 font-semibold">Customer</th>
                  <th scope="col" className="px-3.5 py-2 text-right font-semibold">Overdue</th>
                  <th scope="col" className="px-3.5 py-2 text-right font-semibold">Invoices</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ROWS.map((row) => (
                  <tr key={row.customer} className="border-b border-wb-line/70 last:border-b-0">
                    <td className="px-3.5 py-2.5 font-mono text-wb-ink-3">{row.rank}</td>
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-wb-ink">
                      {row.customer}
                    </th>
                    <td className="px-3.5 py-2.5 text-right font-mono font-semibold tabular-nums text-wb-ink">
                      {row.overdue}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-wb-ink-2">
                      {row.invoices}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Exact Bottom Action Strip from Live Oryn (Copy / Download / Email) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-wb-line pt-3 text-xs">
            <span className="text-wb-ink-3">Top overdue accounts · 15 rows</span>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Share this answer">
              <button
                type="button"
                aria-pressed={action === 'copied'}
                onClick={handleCopy}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors cursor-pointer ${
                  action === 'copied'
                    ? 'border-wb-ok-line bg-wb-ok-soft text-wb-ok'
                    : 'border-wb-line-strong bg-wb-surface text-wb-ink-2 hover:bg-wb-subtle hover:text-wb-ink'
                }`}
              >
                {action === 'copied' ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {action === 'copied' ? 'Copied' : 'Copy'}
              </button>

              <button
                type="button"
                aria-pressed={action === 'download'}
                onClick={handleDownload}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors cursor-pointer ${
                  action === 'download'
                    ? 'border-wb-accent-line bg-wb-accent-soft text-wb-accent'
                    : 'border-wb-line-strong bg-wb-surface text-wb-ink-2 hover:bg-wb-subtle hover:text-wb-ink'
                }`}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Excel / PDF
              </button>

              <button
                type="button"
                aria-pressed={action === 'email'}
                onClick={handleEmailTab}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors cursor-pointer ${
                  action === 'email'
                    ? 'border-wb-accent bg-wb-accent text-white'
                    : 'border-wb-line-strong bg-wb-surface text-wb-ink-2 hover:bg-wb-subtle hover:text-wb-ink'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Popover Preview matching Oryn's "Send this answer by e-mail" */}
        <div className="min-w-0 lg:col-span-5">
          {action === 'email' && (
            <div
              key={sent ? 'sent' : 'compose'}
              className="wb-panel-enter flex min-h-[14.5rem] flex-col justify-between rounded-xl border border-wb-line-strong bg-wb-surface p-5 shadow-md space-y-4"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-wb-ink">Send this answer by e-mail</p>
                <p className="text-xs text-wb-ink-3">
                  They get the answer as it reads here, with its PDF attached.
                </p>
              </div>

              {sent ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-wb-ok-line bg-wb-ok-soft/70 p-4 space-y-2 text-xs"
                >
                  <p className="inline-flex items-center gap-1.5 font-bold text-wb-ok">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Sent to sarah@company.com
                  </p>
                  <p className="text-wb-ink-2">
                    Delivered with the full table and PDF report attached.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="border-0 bg-transparent p-0 font-semibold text-wb-accent underline cursor-pointer"
                  >
                    Send to someone else
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-2.5 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                        To
                      </span>
                      <div className="flex items-center gap-2 rounded-lg border border-wb-line-strong bg-wb-subtle/35 px-3 py-2">
                        <span className="rounded-md bg-wb-accent-soft border border-wb-accent-line px-2 py-0.5 font-medium text-wb-accent">
                          sarah@company.com
                        </span>
                      </div>
                    </div>

                    <div className="rounded-lg border border-wb-line bg-wb-subtle/25 px-3 py-2 text-wb-ink-2">
                      “Can we review the top two accounts before Friday?”
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center gap-1 text-[11px] text-wb-ink-3">
                      <FileText className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
                      PDF attached automatically
                    </span>
                    <button
                      type="button"
                      onClick={() => setSent(true)}
                      className="wb-btn-primary inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <Send className="h-3 w-3" aria-hidden="true" />
                      Send
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {action === 'download' && (
            <div
              key="download"
              className="wb-panel-enter flex min-h-[14.5rem] flex-col justify-center rounded-xl border border-wb-line-strong bg-wb-surface p-5 shadow-md space-y-3.5 text-xs"
            >
              <p className="text-sm font-bold text-wb-ink">Download straight to your desktop</p>
              <p className="text-wb-ink-2">
                Export any table or chart in one click — ready for meetings or further work.
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-lg border border-wb-line bg-wb-subtle/40 px-3 py-2.5 font-semibold text-wb-ink">
                  <FileSpreadsheet className="h-4 w-4 text-wb-accent" aria-hidden="true" />
                  Excel (.xlsx)
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-wb-line bg-wb-subtle/40 px-3 py-2.5 font-semibold text-wb-ink">
                  <FileText className="h-4 w-4 text-wb-accent" aria-hidden="true" />
                  Landscape PDF
                </div>
              </div>
            </div>
          )}

          {action === 'copied' && (
            <div
              key="copied"
              className="wb-panel-enter flex min-h-[14.5rem] flex-col justify-center rounded-xl border border-wb-ok-line bg-wb-ok-soft/50 p-5 space-y-2 text-xs"
            >
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-wb-ok">
                <Check className="h-4 w-4" aria-hidden="true" />
                Answer copied to clipboard
              </p>
              <p className="text-wb-ink-2 leading-relaxed">
                Paste the summary and formatted table straight into Slack, Teams, or your meeting
                notes — zero reformatting.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
