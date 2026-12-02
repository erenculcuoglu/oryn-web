export interface ProductCapability {
  id: string;
  title: string;
  summary: string;
  forAudience: 'Everyone' | 'Operators & Data teams' | 'IT & Security';
  points: readonly string[];
}

export interface FaqEntry {
  id: string;
  audience: 'general' | 'it';
  question: string;
  answer: string;
}

export const PRODUCT_CAPABILITIES: readonly ProductCapability[] = [
  {
    id: 'ask-and-verify',
    title: 'Ask in natural language & verify every step',
    summary:
      'Start with a plain question against live databases. Inspect the numbers, trace drivers with context-preserving follow-ups, and check the exact SQL query steps and metric definitions.',
    forAudience: 'Everyone',
    points: [
      'No need to memorize database schemas, table joins, or SQL syntax.',
      'Every answer shows the time range, currency, tables queried, and metric rule applied.',
      'Follow-up questions preserve the exact period and metric context.',
    ],
  },
  {
    id: 'live-dashboards',
    title: 'Live dashboards with in-dashboard Assistant',
    summary:
      'Pin any chat answer straight to a refreshable dashboard along with its re-runnable Query on a source → Query on the results → Python steps — then edit layout, add charts, or ask what stands out directly from the right-side Assistant panel.',
    forAudience: 'Everyone',
    points: [
      'In-dashboard Assistant: rearrange layout (“Put the single values at the top, side by side.”), add new charts (“Add a chart of the last 12 months”), or ask what stands out.',
      '15 built-in view types (Table, Pivot, Single value + 12 charts) and 17 rolling {start}/{end} period presets.',
      'Dashboard exports to landscape PDF and multi-sheet Excel; per-tile exports to Excel chart, CSV, and PNG.',
    ],
  },
  {
    id: 'schedules-and-alerts',
    title: 'Scheduled e-mails & conditional alerts',
    summary:
      'Deliver refreshed dashboard PDFs on a daily, weekly, or monthly schedule, or create threshold alerts straight from chat so Oryn notifies you only when a condition triggers.',
    forAudience: 'Everyone',
    points: [
      'Scheduled e-mails refresh live data right before sending and attach a clean landscape PDF.',
      'Failure-safe delivery: if a refresh fails, no broken report is sent — the owner is notified.',
      'Conditional alerts stay quiet while metrics are healthy and alert only when thresholds break.',
    ],
  },
  {
    id: 'definitions-and-assistants',
    title: 'Reusable definitions & scoped assistants',
    summary:
      'Define Metrics, Glossary, Relations, Lists, and Notes once so every question calculates figures consistently, paired with focused assistants scoped to approved tables.',
    forAudience: 'Operators & Data teams',
    points: [
      'Define exclusions like canceled orders, test accounts, and tax once instead of repeating them in prompts.',
      'Configure focused assistants for sales, finance, inventory, or store operations with starter questions and instructions.',
      'Explicit per-assistant table allowlists keep sensitive schemas invisible.',
    ],
  },
  {
    id: 'privacy-byok-control',
    title: 'Per-assistant Never privacy, BYOK & budgets',
    summary:
      'Control exactly what an AI model can see per assistant, bring your own OpenRouter, Anthropic, or OpenAI key, and cap token spend with full Usage logs.',
    forAudience: 'IT & Security',
    points: [
      'Never privacy mode: only schema and row counts are sent; tables and charts are produced without sending row values.',
      'Read-only SQL guardrails with explicit table allowlists and SELECT * blocked.',
      'BYOK keys tested before saving, cache-excluded token budgets with 80% warnings, and Usage logs.',
    ],
  },
] as const;

export const FAQS: readonly FaqEntry[] = [
  {
    id: 'never-privacy-mode',
    audience: 'it',
    question: 'Does the AI model have to see my database rows?',
    answer:
      'No. Under Assistants → Model → The model reads the data, you can set any assistant to Never ("Only the schema and the row counts. Tables and charts are produced; no commentary is written. Most closed."). In that mode, zero customer, invoice, or revenue rows are sent to the model.',
  },
  {
    id: 'which-tables-can-assistant-see',
    audience: 'it',
    question: 'Which tables can an assistant see?',
    answer:
      'Only the exact tables you explicitly allowlist for that assistant. For example, a Sales Assistant can be scoped to sales.orders, sales.order_items, core.customers, and core.regions while finance ledgers and HR tables remain completely inaccessible.',
  },
  {
    id: 'byok-and-token-budgets',
    audience: 'it',
    question: 'Which AI models are supported and how do I control token costs?',
    answer:
      'Oryn supports Bring Your Own Key (BYOK) for OpenRouter, Anthropic, and OpenAI (each key is tested before saving). You can set daily, weekly, or monthly token caps at the organization and assistant levels (cached reads excluded, 80% warning) and inspect Questions, Tokens, and People who asked in Usage.',
  },
  {
    id: 'what-data-sources-are-supported',
    audience: 'it',
    question: 'Which data connections does Oryn support today?',
    answer:
      'Oryn actively connects to MySQL and SQL Server databases (including ERP databases) and external tools via MCP (Model Context Protocol). No data migration or ETL copy is required.',
  },
  {
    id: 'do-users-need-sql-or-demo-call',
    audience: 'general',
    question: 'Do I need to know SQL or book a sales call to try Oryn?',
    answer:
      'No. You can start a free trial directly at app.orynbi.com with built-in sample data or connect your own read-only database in minutes. Ask questions in natural language, pin answers to dashboards, and inspect the underlying SQL whenever you want.',
  },
  {
    id: 'solo-vs-team',
    audience: 'general',
    question: 'Is Oryn only for large companies, or can a solo operator use it?',
    answer:
      'Both. A solo e-commerce founder can connect a live MySQL store database to track weekly orders, repeat buyers, and stock levels, while larger teams can share dashboards internally, separate assistants by department, and enforce strict metric definitions and access scopes.',
  },
] as const;
