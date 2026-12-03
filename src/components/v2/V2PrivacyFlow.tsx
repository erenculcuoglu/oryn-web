import { useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Gauge,
  Lock,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

type PrivacyMode = 'never' | 'when-needed';

export default function V2PrivacyFlow() {
  const [mode, setMode] = useState<PrivacyMode>('never');
  const isNever = mode === 'never';

  return (
    <div className="space-y-5">
      <div className="wb-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-wb-line bg-wb-subtle/60 px-5 py-4 sm:px-6">
          <h3 className="text-base font-bold text-wb-ink sm:text-lg">
            {isNever
              ? 'The AI never sees your customer or revenue rows.'
              : 'The AI sees a short summary when you want written takeaways.'}
          </h3>

          <div
            role="tablist"
            aria-label="Choose privacy mode"
            className="inline-flex rounded-lg border border-wb-line-strong bg-wb-subtle/70 p-0.5 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isNever}
              onClick={() => setMode('never')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 font-semibold transition-colors cursor-pointer ${
                isNever
                  ? 'bg-wb-cta text-white shadow-2xs'
                  : 'text-wb-ink-2 hover:text-wb-ink'
              }`}
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Never
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isNever}
              onClick={() => setMode('when-needed')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3.5 py-2 font-semibold transition-colors cursor-pointer ${
                !isNever
                  ? 'bg-wb-cta text-white shadow-2xs'
                  : 'text-wb-ink-2 hover:text-wb-ink'
              }`}
            >
              When it needs to
            </button>
          </div>
        </div>

        <div key={mode} className="wb-panel-enter grid gap-4 p-5 sm:p-6 md:grid-cols-2">
          <div className="rounded-xl border border-wb-line bg-wb-subtle/35 p-5 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-wb-ink-3">
              What the AI sees
            </p>
            <ul className="m-0 list-none space-y-2 p-0 text-sm text-wb-ink-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wb-accent" aria-hidden="true" />
                <span>Column names and your metric definitions</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wb-accent" aria-hidden="true" />
                <span>
                  {isNever
                    ? 'Row counts only — never actual values'
                    : 'Short result summaries for written takeaways'}
                </span>
              </li>
            </ul>
          </div>

          <div
            className={`rounded-xl border p-5 space-y-2.5 ${
              isNever
                ? 'border-wb-accent-line bg-wb-accent-soft/55'
                : 'border-wb-line bg-wb-subtle/35'
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wider text-wb-ink-3">
              What stays private
            </p>
            <ul className="m-0 list-none space-y-2 p-0 text-sm text-wb-ink-2">
              <li className="flex items-start gap-2">
                {isNever ? (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-wb-accent" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wb-ok" aria-hidden="true" />
                )}
                <span>
                  {isNever
                    ? 'Customer names, invoices, and margins never leave'
                    : 'Database stays read-only and limited to approved data'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wb-ok" aria-hidden="true" />
                <span>
                  {isNever
                    ? 'Tables and charts still render right inside Oryn'
                    : 'Usage stays within the spending caps you set'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3 Short Trust Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="wb-card rounded-2xl p-5 space-y-1.5">
          <ShieldCheck className="h-5 w-5 text-wb-accent" aria-hidden="true" />
          <h3 className="text-base font-bold text-wb-ink">Read-only access</h3>
          <p className="text-sm text-wb-ink-2">
            Oryn only reads what you allow — it can never change or delete your data.
          </p>
        </div>

        <div className="wb-card rounded-2xl p-5 space-y-1.5">
          <BookMarked className="h-5 w-5 text-wb-accent" aria-hidden="true" />
          <h3 className="text-base font-bold text-wb-ink">Shared definitions</h3>
          <p className="text-sm text-wb-ink-2">
            Define Net Sales once so every team speaks from the exact same numbers.
          </p>
        </div>

        <div className="wb-card rounded-2xl p-5 space-y-1.5">
          <Gauge className="h-5 w-5 text-wb-accent" aria-hidden="true" />
          <h3 className="text-base font-bold text-wb-ink">Your AI key &amp; limits</h3>
          <p className="text-sm text-wb-ink-2">
            Bring your own OpenAI, Anthropic, or OpenRouter key with monthly spending caps.
          </p>
        </div>
      </div>
    </div>
  );
}
