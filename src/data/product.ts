export interface ProductCapability {
  id: string;
  title: string;
  summary: string;
  forAudience: 'Business leaders' | 'Business & Data teams' | 'IT & Data leads';
  evidenceLabel: string;
  screenshotSlotId: string;
  screenshotFilename: string;
  points: readonly string[];
}

export interface FaqEntry {
  id: string;
  audience: 'executive' | 'it';
  question: string;
  answer: string;
}

export const PRODUCT_CAPABILITIES: readonly ProductCapability[] = [
  {
    id: 'natural-language-investigation',
    title: 'Natural-language investigation',
    summary:
      'Start with a plain business question. Review the numeric summary, comparison table, or chart, then ask the next question to trace where a shift came from.',
    forAudience: 'Business leaders',
    evidenceLabel: 'Question, investigation step, and follow-up in one thread',
    screenshotSlotId: 'product-investigation-flow',
    screenshotFilename: 'product-investigation-flow.png',
    points: [
      'No need to memorize database schemas, table joins, or SQL syntax.',
      'Every answer shows the time range, currency, and metric used.',
      'Follow-up questions preserve the exact period and metric context.',
    ],
  },
  {
    id: 'business-definitions',
    title: 'Company-specific business definitions',
    summary:
      'Define terms like Net Sales or Active Customer once. Oryn grounds every calculation in your company’s definition so sales and finance speak the same language.',
    forAudience: 'Business & Data teams',
    evidenceLabel: 'Metric definition screen paired with the question using it',
    screenshotSlotId: 'product-metric-definition',
    screenshotFilename: 'product-metric-definition.png',
    points: [
      'Central glossary for metrics, business terms, and table relationships.',
      'Transparent formula inspection right from any answer (“How was Net Sales calculated?”).',
      'Eliminates conflicting spreadsheet definitions during weekly leadership meetings.',
    ],
  },
  {
    id: 'role-specific-assistants',
    title: 'Role-specific assistants',
    summary:
      'Give sales, finance, and operations teams a focused starting workspace tailored to their recurring questions, business rules, and approved tables.',
    forAudience: 'Business & Data teams',
    evidenceLabel: 'Assistant starter questions, instructions, and scoped tables',
    screenshotSlotId: 'product-assistant-config',
    screenshotFilename: 'product-assistant-config.png',
    points: [
      'Pre-configured starter questions aligned with each team’s weekly agenda.',
      'Custom domain instructions for fiscal calendars, currencies, and reporting rules.',
      'Clear table boundaries so each assistant stays focused and predictable.',
    ],
  },
  {
    id: 'connections-and-access',
    title: 'Data connections and governed access',
    summary:
      'Administrators choose which data sources connect to Oryn, which tables each assistant can read, and which users are permitted to work with each assistant.',
    forAudience: 'IT & Data leads',
    evidenceLabel: 'Connection setup and assistant permission controls',
    screenshotSlotId: 'product-access-control',
    screenshotFilename: 'product-access-control.png',
    points: [
      'Connect MySQL, SQL Server, and MCP tool servers from workspace administration.',
      'Table-level allowlisting ensures sensitive schemas stay outside an assistant’s scope.',
      'Assign assistants by team or user group for clear accountability.',
    ],
  },
] as const;

export const FAQS: readonly FaqEntry[] = [
  {
    id: 'which-tables-can-sales-assistant-see',
    audience: 'it',
    question: 'Which tables can the Sales Assistant see?',
    answer:
      'Only the exact tables an administrator explicitly assigns to that assistant. For example, the Sales Assistant can be scoped to sales.orders, sales.order_items, core.customers, and core.regions while finance ledgers and HR tables remain completely inaccessible.',
  },
  {
    id: 'who-defines-net-sales',
    audience: 'it',
    question: 'Who defines metrics like Net Sales, and where are they managed?',
    answer:
      'Data and finance owners manage shared metric definitions and glossary terms inside Oryn’s business definitions workspace. Once published, every assistant that references Net Sales applies that same rule, and users can inspect the definition directly from an answer.',
  },
  {
    id: 'what-data-sources-are-supported',
    audience: 'it',
    question: 'Which data connections does Oryn support today?',
    answer:
      'Oryn connects to MySQL and SQL Server databases, and supports MCP (Model Context Protocol) to connect external tools and internal services into assistant workflows.',
  },
  {
    id: 'do-users-need-sql-or-table-names',
    audience: 'executive',
    question: 'Do managers need to know table names or SQL to use Oryn?',
    answer:
      'No. A manager starts with the same question they would ask in a weekly review—such as where net sales dropped or which customers slowed orders—and Oryn maps that question to your governed tables and metric definitions.',
  },
  {
    id: 'how-do-sales-and-finance-stay-aligned',
    audience: 'executive',
    question: 'How does Oryn keep Sales and Finance aligned on the same numbers?',
    answer:
      'Both teams work against the same company-level metric definitions. When Sales asks about a regional revenue drop and Finance reviews monthly performance, both assistants calculate Net Sales using the exact same inclusions and exclusions.',
  },
] as const;
