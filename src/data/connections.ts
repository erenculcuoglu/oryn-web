export interface ConnectionSource {
  id: 'mysql' | 'sql-server' | 'mcp';
  name: string;
  category: 'Relational Database' | 'Tool & Context Protocol';
  summary: string;
  whatItEnables: string;
  exampleQuestion: string;
  configurationScope: readonly string[];
  accessModel: string;
}

export interface AccessPolicyRow {
  assistant: string;
  audience: string;
  connection: string;
  allowedTables: readonly string[];
  governedMetrics: readonly string[];
  restrictedTables: string;
}

export const VERIFIED_CONNECTIONS: readonly ConnectionSource[] = [
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Relational Database',
    summary:
      'Connect operational and analytical MySQL databases with explicit schema and table selection so assistants only query approved data.',
    whatItEnables:
      'Answer regional net sales, customer order frequency, and product velocity questions directly from live operational tables.',
    exampleQuestion:
      'Which region had the largest drop in net sales in November compared to October?',
    configurationScope: [
      'Read-only database credentials scoped at the schema or table level',
      'Explicit table allowlist per assistant (unselected tables stay invisible)',
      'Business glossary terms and metric formulas mapped directly to columns',
    ],
    accessModel: 'Admin-managed connection with per-assistant table scoping',
  },
  {
    id: 'sql-server',
    name: 'SQL Server',
    category: 'Relational Database',
    summary:
      'Connect Microsoft SQL Server databases used by ERP, finance, and enterprise reporting stacks without duplicating data into separate silos.',
    whatItEnables:
      'Let finance and operations leaders inspect overdue receivables, credit memos, and inventory snapshots using consistent SQL-backed definitions.',
    exampleQuestion:
      'Which customers are driving overdue receivables over 60 days?',
    configurationScope: [
      'Read-only SQL Server login mapped to approved schemas and curated views',
      'Per-assistant isolation between finance ledgers and commercial tables',
      'Shared metric definitions so sales and finance reconcile to the same number',
    ],
    accessModel: 'Admin-managed connection with role-scoped assistant assignment',
  },
  {
    id: 'mcp',
    name: 'MCP (Model Context Protocol)',
    category: 'Tool & Context Protocol',
    summary:
      'Connect external tools and internal services to Oryn through Model Context Protocol servers, giving assistants structured access beyond SQL tables.',
    whatItEnables:
      'Extend an assistant with governed external tools or internal APIs when an investigation needs operational context alongside database metrics.',
    exampleQuestion:
      'Pull the latest account notes for the top three declining West Region customers.',
    configurationScope: [
      'Register approved MCP server endpoints at the workspace level',
      'Bind specific MCP tools only to the assistants that need them',
      'Keep tool usage governed under the same workspace access controls',
    ],
    accessModel: 'Workspace admin configures endpoints and assigns tool access per assistant',
  },
] as const;

export const SAMPLE_ACCESS_MATRIX: readonly AccessPolicyRow[] = [
  {
    assistant: 'Sales Assistant',
    audience: 'Sales Leadership, Regional Managers, RevOps',
    connection: 'MySQL (prod_analytics_ro)',
    allowedTables: ['sales.orders', 'sales.order_items', 'core.customers', 'core.regions'],
    governedMetrics: ['Net Sales', 'Active Customer'],
    restrictedTables: 'finance.ar_ledger, hr.*, payroll.*',
  },
  {
    assistant: 'Finance Assistant',
    audience: 'CFO, FP&A, Credit & Collections',
    connection: 'SQL Server (erp_finance_ro)',
    allowedTables: ['finance.invoices', 'finance.ar_ledger', 'finance.credit_memos', 'core.customers'],
    governedMetrics: ['Net Sales', 'Overdue Receivables'],
    restrictedTables: 'hr.*, ops.supplier_bids',
  },
  {
    assistant: 'Operations Assistant',
    audience: 'Supply Chain, Inventory Planning',
    connection: 'SQL Server (erp_ops_ro) + MCP',
    allowedTables: ['ops.inventory_snapshots', 'ops.warehouse_stock', 'core.products', 'sales.order_items'],
    governedMetrics: ['Days on Hand', 'Sell-Through Velocity'],
    restrictedTables: 'finance.ar_ledger, sales.margin_overrides',
  },
] as const;
