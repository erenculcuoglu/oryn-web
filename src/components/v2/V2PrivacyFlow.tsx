import { useState } from 'react';
import {
  BookMarked,
  Database,
  Gauge,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';

type PrivacyMode = 'never' | 'when-needed';

export default function V2PrivacyFlow() {
  const [mode, setMode] = useState<PrivacyMode>('never');
  const isNever = mode === 'never';

  return (
    <div className="space-y-6">
      {/* Interactive Per-Assistant Privacy Control Card (mirrors Assistants -> Model) */}
      <div className="wb-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-wb-line bg-wb-subtle/60 px-5 py-4 sm:px-6">
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
              Per-assistant setting · Assistants → Model → The model reads the data
            </p>
            <h3 className="text-base font-bold text-wb-ink sm:text-lg">
              {isNever
                ? 'Never — Only the schema and the row counts. Tables and charts are produced; no commentary is written. Most closed.'
                : 'When it needs to (Default) — Sees a summary first and reads the rows when the question needs them, within the limit of a question.'}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Choose per-assistant privacy mode"
            className="inline-flex rounded-lg border border-wb-line-strong bg-wb-surface p-0.5 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isNever}
              onClick={() => setMode('never')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 font-semibold transition-colors cursor-pointer ${
                isNever
                  ? 'bg-wb-accent text-white'
                  : 'text-wb-ink-2 hover:text-wb-ink'
              }`}
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Never (Most closed)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isNever}
              onClick={() => setMode('when-needed')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 font-semibold transition-colors cursor-pointer ${
                !isNever
                  ? 'bg-wb-ink text-white'
                  : 'text-wb-ink-2 hover:text-wb-ink'
              }`}
            >
              When it needs to
            </button>
          </div>
        </div>

        {/* Visual Data-Flow Boundary Diagram */}
        <div className="p-5 sm:p-7">
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {/* Node 1: Your Database */}
            <div className="rounded-xl border border-wb-line bg-wb-subtle/40 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-wb-ink">
                  <Database className="h-4 w-4 text-wb-accent" aria-hidden="true" />
                  Your Database
                </span>
                <span className="font-mono text-[10px] text-wb-ink-3">MySQL / SQL Server</span>
              </div>
              <p className="text-xs leading-relaxed text-wb-ink-2">
                Read-only login with an explicit table allowlist per assistant.{' '}
                <code className="font-mono text-[11px] text-wb-ink">SELECT *</code> is blocked.
              </p>
              <div className="rounded-lg border border-wb-line bg-wb-surface px-2.5 py-2 font-mono text-[11px] text-wb-ink-2">
                <span className="text-wb-ok">✓</span> sales.orders, core.regions
                <br />
                <span className="text-wb-danger">✕</span> hr.payroll, finance.ar_ledger
              </div>
            </div>

            {/* Connector 1 */}
            <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
              <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                <line
                  x1="2"
                  y1="12"
                  x2="38"
                  y2="12"
                  stroke="#254FC5"
                  strokeWidth="2"
                  className="wb-flow-line"
                />
                <path
                  d="M34 7L41 12L34 17"
                  stroke="#254FC5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Node 2: Oryn Execution Boundary */}
            <div
              className={`rounded-xl border p-4 space-y-2.5 transition-colors ${
                isNever
                  ? 'border-wb-accent-line bg-wb-accent-soft/70'
                  : 'border-wb-line-strong bg-wb-subtle/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-wb-ink">
                  <ShieldCheck
                    className={`h-4 w-4 ${isNever ? 'text-wb-accent' : 'text-wb-ink'}`}
                    aria-hidden="true"
                  />
                  Oryn Workspace
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    isNever
                      ? 'bg-wb-accent text-white'
                      : 'bg-wb-ink text-white'
                  }`}
                >
                  {isNever ? 'ZERO ROWS SENT' : 'SCOPED EXEC'}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-wb-ink-2">
                {isNever
                  ? 'Runs the generated SQL on allowlisted tables and produces the tables and charts directly — no commentary is written, and row values never leave.'
                  : 'Runs read-only SQL on allowlisted tables, returns a compact result summary first, and only shares rows when the question needs them within per-question limits.'}
              </p>
              <div className="rounded-lg border border-wb-line bg-wb-surface px-2.5 py-2 text-[11px] font-medium text-wb-ink">
                {isNever ? (
                  <span className="text-wb-accent">
                    🔒 Customer names, invoice amounts &amp; margins never cross to the model
                  </span>
                ) : (
                  <span className="text-wb-ink-2">
                    Read-only SQL, table allowlists &amp; per-question token caps stay enforced
                  </span>
                )}
              </div>
            </div>

            {/* Connector 2 */}
            <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
              <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                <line
                  x1="2"
                  y1="12"
                  x2="38"
                  y2="12"
                  stroke={isNever ? '#254FC5' : '#42516B'}
                  strokeWidth="2"
                  className="wb-flow-line"
                />
                <path
                  d="M34 7L41 12L34 17"
                  stroke={isNever ? '#254FC5' : '#42516B'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Node 3: Your LLM Provider (BYOK) */}
            <div className="rounded-xl border border-wb-line bg-wb-subtle/40 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-wb-ink">
                  <KeyRound className="h-4 w-4 text-wb-ink-2" aria-hidden="true" />
                  Your Model (BYOK)
                </span>
                <span className="font-mono text-[10px] text-wb-ink-3">OpenRouter · Anthropic · OpenAI</span>
              </div>
              <p className="text-xs leading-relaxed text-wb-ink-2">
                {isNever
                  ? 'Sees only table/column schema, company definitions, and row counts — enough to generate accurate SQL and chart views.'
                  : 'Uses your own tested provider key under your organization’s agreement, with narrative commentary enabled.'}
              </p>
              <div className="rounded-lg border border-wb-line bg-wb-surface px-2.5 py-2 font-mono text-[11px]">
                {isNever ? (
                  <>
                    <span className="text-wb-accent">✓ Sent:</span> schema, glossary, row counts
                    <br />
                    <span className="text-wb-danger">✕ Never sent:</span> row values
                  </>
                ) : (
                  <>
                    <span className="text-wb-ink">✓ Sent:</span> summary first, rows only if needed
                    <br />
                    <span className="text-wb-ink-3">✓ Enforced:</span> per-question step &amp; token cap
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Enterprise Control Pillars */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="wb-card rounded-2xl p-5 space-y-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-wb-line bg-wb-subtle text-wb-ink">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-wb-ink">Read-only &amp; table-scoped</h3>
          <p className="text-sm leading-relaxed text-wb-ink-2">
            Every assistant sees only its explicitly allowlisted tables and columns. Unselected
            schemas like HR or finance ledgers stay completely outside its scope.
          </p>
        </div>

        <div className="wb-card rounded-2xl p-5 space-y-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-wb-line bg-wb-subtle text-wb-ink">
            <BookMarked className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-wb-ink">Reusable metric definitions</h3>
          <p className="text-sm leading-relaxed text-wb-ink-2">
            Define <strong className="text-wb-ink">Metrics, Glossary, Relations, Lists, and Notes</strong>{' '}
            once so every question calculates Net Sales the exact same way — without repeating
            rules in prompts.
          </p>
        </div>

        <div className="wb-card rounded-2xl p-5 space-y-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-wb-line bg-wb-subtle text-wb-ink">
            <Gauge className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-wb-ink">BYOK, budgets &amp; Usage logs</h3>
          <p className="text-sm leading-relaxed text-wb-ink-2">
            Add your own OpenRouter, Anthropic, or OpenAI key (tested before saving). Cap daily,
            weekly, or monthly tokens (cache reads excluded, 80% warning) and inspect{' '}
            <strong className="text-wb-ink">Questions, Tokens &amp; Usage</strong> anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
