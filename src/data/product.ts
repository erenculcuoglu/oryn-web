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
      'Start with a natural-language question against live databases. Inspect the numbers, trace drivers with context-preserving follow-ups, and check the exact SQL query steps and metric definitions.',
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
    id: 'how-oryn-picks-format',
    audience: 'general',
    question: 'How does Oryn decide whether to show a chart, table, pivot, or forecast?',
    answer:
      'Just ask your question in natural language. Oryn reads your question, queries your live data, and automatically chooses the clearest answer format — whether that is a comparison chart, a ranked table, a cross-tab pivot, or a forecast with concrete recommendations.',
  },
  {
    id: 'never-privacy-mode',
    audience: 'it',
    question: 'Does the AI model have to see my database rows?',
    answer:
      'No. You can set any assistant to Never privacy mode so only your table structure and row counts are shared. Tables and charts are still produced inside your workspace without sending customer, invoice, or revenue rows to the AI model.',
  },
  {
    id: 'what-data-sources-are-supported',
    audience: 'it',
    question: 'Which databases and tools can I connect today?',
    answer:
      'Oryn connects directly to MySQL, SQL Server (including ERP databases), and external tools via MCP servers. Connections use a read-only database user and require no ETL pipeline or data copy.',
  },
  {
    id: 'do-users-need-sql-or-demo-call',
    audience: 'general',
    question: 'Do I need to know SQL or book a sales call to try Oryn?',
    answer:
      'No. You can start a free trial directly at app.orynbi.com using built-in demo data or connect your own read-only database in minutes. Ask questions in natural language, save answers to live dashboards, or e-mail PDFs straight to teammates.',
  },
  {
    id: 'byok-and-token-budgets',
    audience: 'it',
    question: 'Can I use my own AI model key and control token limits?',
    answer:
      'Yes. Oryn supports Bring Your Own Key (BYOK) for OpenRouter, Anthropic, and OpenAI, lets you set daily, weekly, or monthly token caps, and shows every question and token in Usage — with cached tokens excluded from your limits.',
  },
  {
    id: 'solo-vs-team',
    audience: 'general',
    question: 'Is Oryn only for large teams, or can a solo founder use it?',
    answer:
      'Both. A solo founder can connect a live store or ERP database to track weekly sales, overdue invoices, and stock levels, while larger teams can scope separate assistants per department with shared metric definitions.',
  },
] as const;
