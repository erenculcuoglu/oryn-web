import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Database,
  GitFork,
  Globe,
  Lock,
  Plus,
  Server,
} from 'lucide-react';

type ConnectStep = 1 | 2 | 3;
type SourceChoice = 'mysql' | 'sql-server' | 'mcp';

const SOURCES: readonly {
  id: SourceChoice;
  name: string;
  label: string;
  sub: string;
  port: string;
  server: string;
  db: string;
  icon: typeof Database;
}[] = [
  {
    id: 'mysql',
    name: 'MySQL',
    label: 'Company ERP',
    sub: 'Server, database, user',
    port: '3306',
    server: 'db.company.com',
    db: 'company_erp',
    icon: Database,
  },
  {
    id: 'sql-server',
    name: 'SQL Server',
    label: 'Finance ERP',
    sub: 'ERP & business databases',
    port: '1433',
    server: 'erp-sql.company.com',
    db: 'finance_prod',
    icon: Server,
  },
  {
    id: 'mcp',
    name: 'MCP server',
    label: 'Internal Tools',
    sub: 'Address of a remote server',
    port: '443',
    server: 'https://tools.company.com/mcp',
    db: 'Remote tools',
    icon: Globe,
  },
];

interface SampleTable {
  id: string;
  name: string;
  rows: string;
  columns: readonly { name: string; type: string; relation?: string }[];
}

const SCANNED_TABLES: readonly SampleTable[] = [
  {
    id: 'orders',
    name: 'erp_orders',
    rows: '48,210 rows',
    columns: [
      { name: 'id', type: 'int' },
      { name: 'customer_id', type: 'int', relation: '→ erp_customers.id' },
      { name: 'order_date', type: 'date' },
      { name: 'net_amount', type: 'decimal' },
    ],
  },
  {
    id: 'customers',
    name: 'erp_customers',
    rows: '1,420 rows',
    columns: [
      { name: 'id', type: 'int' },
      { name: 'company_name', type: 'varchar' },
      { name: 'region_id', type: 'int', relation: '→ erp_regions.id' },
      { name: 'segment', type: 'varchar' },
    ],
  },
  {
    id: 'invoices',
    name: 'erp_invoices',
    rows: '52,940 rows',
    columns: [
      { name: 'id', type: 'int' },
      { name: 'order_id', type: 'int', relation: '→ erp_orders.id' },
      { name: 'due_date', type: 'date' },
      { name: 'open_balance', type: 'decimal' },
    ],
  },
  {
    id: 'products',
    name: 'erp_products',
    rows: '640 rows',
    columns: [
      { name: 'id', type: 'int' },
      { name: 'sku_name', type: 'varchar' },
      { name: 'category_id', type: 'int', relation: '→ erp_categories.id' },
      { name: 'stock_qty', type: 'int' },
    ],
  },
];

const STEPS = [
  { num: 1 as const, label: '1. Pick a source' },
  { num: 2 as const, label: '2. Test & save' },
  { num: 3 as const, label: '3. Choose tables & relations' },
];

export default function V2ConnectWalkthrough() {
  const [step, setStep] = useState<ConnectStep>(1);
  const [sourceId, setSourceId] = useState<SourceChoice>('mysql');
  const [tested, setTested] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<string>('orders');
  const [includedIds, setIncludedIds] = useState<Record<string, boolean>>({
    orders: true,
    customers: true,
    invoices: true,
    products: true,
  });

  const activeSource = SOURCES.find((s) => s.id === sourceId) ?? SOURCES[0];
  const activeTable =
    SCANNED_TABLES.find((t) => t.id === selectedTableId) ?? SCANNED_TABLES[0];

  const handlePickSource = (id: SourceChoice) => {
    setSourceId(id);
    setTested(false);
    setStep(2);
  };

  const toggleTable = (id: string) => {
    setIncludedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="wb-card overflow-hidden rounded-2xl">
      {/* Clean 3-Step Interactive Navigation Bar */}
      <div
        role="tablist"
        aria-label="Database setup steps"
        className="grid grid-cols-1 border-b border-wb-line bg-wb-subtle/60 sm:grid-cols-3"
      >
        {STEPS.map((item) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStep(item.num)}
              className={`relative flex min-h-[48px] items-center justify-center gap-2 px-4 py-3 text-xs font-semibold transition-colors cursor-pointer border-b border-wb-line sm:border-b-0 sm:border-r last:border-0 ${
                active
                  ? 'bg-wb-surface text-wb-accent'
                  : 'text-wb-ink-2 hover:bg-wb-surface/60 hover:text-wb-ink'
              }`}
            >
              {completed && (
                <CheckCircle2 className="h-3.5 w-3.5 text-wb-ok shrink-0" aria-hidden="true" />
              )}
              <span>{item.label}</span>
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-wb-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Step Content Body */}
      <div className="min-h-[21rem] md:min-h-[24rem] p-5 sm:p-7">
        {/* STEP 1: Add a source */}
        {step === 1 && (
          <div key="step-1" role="tabpanel" className="wb-panel-enter flex flex-col justify-between gap-5 md:min-h-[20.5rem]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-wb-ink">Add a source</h3>
                  <p className="text-xs text-wb-ink-2">
                    Add your database once for the organization. Assistants then choose what they
                    may use from it.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-wb-ink-3">
                  <Plus className="h-3.5 w-3.5 text-wb-accent" aria-hidden="true" />
                  Data sources · Add source
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                {SOURCES.map((src) => {
                  const Icon = src.icon;
                  const isSelected = src.id === sourceId;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => handlePickSource(src.id)}
                      className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-wb-accent bg-wb-accent-soft/50 shadow-2xs'
                          : 'border-wb-line bg-wb-surface hover:border-wb-accent-line hover:bg-wb-subtle/40'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-wb-line bg-wb-surface text-wb-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-wb-ink">{src.name}</p>
                          <p className="mt-0.5 text-xs text-wb-ink-3">{src.sub}</p>
                        </div>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-wb-accent">
                        Select
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-wb-ink-3">
              Click a source above to preview read-only connection setup and automatic schema scan.
            </p>
          </div>
        )}

        {/* STEP 2: Connect & Test */}
        {step === 2 && (
          <div key={`step-2-${sourceId}`} role="tabpanel" className="wb-panel-enter space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-wb-ink">
                  {sourceId === 'mcp'
                    ? 'Add an MCP server'
                    : `Add a ${activeSource.name} database`}
                </h3>
                <p className="text-xs text-wb-ink-3">
                  Step 1 of 2: enter read-only details and test the connection.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-wb-ink-3">
                <Lock className="h-3.5 w-3.5 text-wb-ok" aria-hidden="true" />
                Encrypted on server
              </span>
            </div>

            {sourceId === 'mcp' ? (
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Name
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">{activeSource.label}</p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Authentication
                  </p>
                  <p className="mt-0.5 font-medium text-wb-ink">OAuth or bearer token</p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5 sm:col-span-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Server URL
                  </p>
                  <p className="mt-0.5 break-all font-mono font-semibold text-wb-ink">
                    {activeSource.server}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Name
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">{activeSource.label}</p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Server
                  </p>
                  <p className="mt-0.5 break-all font-mono font-semibold text-wb-ink">
                    {activeSource.server}
                  </p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Port
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">{activeSource.port}</p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Database
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">{activeSource.db}</p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    User (read-only)
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">oryn_readonly</p>
                </div>
                <div className="rounded-lg border border-wb-line bg-wb-subtle/35 px-3.5 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3">
                    Password
                  </p>
                  <p className="mt-0.5 font-mono font-semibold text-wb-ink">••••••••••••</p>
                </div>
              </div>
            )}

            <p className="text-xs text-wb-ink-3">
              Use a database user that can only read. Passwords stay encrypted on the server and
              are used only by the query engine.
            </p>

            {/* Test connection -> Save and scan */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setTested(true)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  tested
                    ? 'border border-wb-ok-line bg-wb-ok-soft text-wb-ok'
                    : 'wb-btn-primary'
                }`}
              >
                {tested && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                {tested ? 'Connection succeeded' : 'Test connection'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTested(true);
                  setStep(3);
                }}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  tested
                    ? 'wb-btn-primary border-transparent'
                    : 'border-wb-line-strong bg-wb-surface text-wb-ink-2 hover:bg-wb-subtle hover:text-wb-ink'
                }`}
              >
                Save and scan
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Scanned Tables, Columns & Auto-Detected Relations */}
        {step === 3 && (
          <div key="step-3" role="tabpanel" className="wb-panel-enter space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wb-line pb-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-wb-ink">{activeSource.db}</span>
                <span className="text-wb-ink-3">· Scanned automatically</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-wb-ink-2">
                <span className="rounded-md bg-wb-accent-soft px-2 py-0.5 font-semibold text-wb-accent">
                  Tables 41
                </span>
                <span className="rounded-md bg-wb-subtle px-2 py-0.5">Relations 27</span>
                <span className="rounded-md bg-wb-subtle px-2 py-0.5">Metrics</span>
                <span className="rounded-md bg-wb-subtle px-2 py-0.5">Glossary</span>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-12">
              {/* Left: Table Checklist */}
              <div className="min-w-0 md:col-span-5 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-wb-ink-3">
                  Included tables
                </p>
                {SCANNED_TABLES.map((tbl) => {
                  const selected = tbl.id === activeTable.id;
                  const checked = Boolean(includedIds[tbl.id]);
                  return (
                    <div
                      key={tbl.id}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-colors ${
                        selected
                          ? 'border-wb-accent-line bg-wb-accent-soft/60'
                          : 'border-wb-line bg-wb-surface hover:bg-wb-subtle/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTable(tbl.id)}
                          aria-label={`Include ${tbl.name}`}
                          className="h-4 w-4 rounded accent-[var(--color-wb-accent)] cursor-pointer"
                        />
                        <button
                          type="button"
                          onClick={() => setSelectedTableId(tbl.id)}
                          className="truncate border-0 bg-transparent p-0 text-left font-mono font-semibold text-wb-ink cursor-pointer"
                        >
                          {tbl.name}
                        </button>
                      </div>
                      <span className="shrink-0 text-[11px] text-wb-ink-3">{tbl.rows}</span>
                    </div>
                  );
                })}
              </div>

              {/* Right: Columns + Detected Relations */}
              <div className="min-w-0 md:col-span-7 rounded-xl border border-wb-line bg-wb-subtle/25 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-wb-ink">
                    {activeTable.name}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-wb-ok">
                    <GitFork className="h-3 w-3" aria-hidden="true" />
                    Relations detected
                  </span>
                </div>

                <div className="divide-y divide-wb-line rounded-lg border border-wb-line bg-wb-surface text-xs">
                  {activeTable.columns.map((col) => (
                    <div
                      key={col.name}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-wb-ink">{col.name}</span>
                        {col.relation && (
                          <span className="rounded bg-wb-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-wb-accent">
                            {col.relation}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-wb-ink-3">{col.type}</span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-wb-ink-3">
                  Choose which tables and columns to include, add short notes, and define shared
                  metrics in the same place.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
