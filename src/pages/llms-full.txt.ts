import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { V2_NET_SALES_DEF } from '@/data/v2';
import { FAQS, PRODUCT_CAPABILITIES } from '@/data/product';

export const prerender = true;

export const GET: APIRoute = () => {
  const sections: string[] = [
    `# ${SITE.name} — Complete Product & Architecture Reference`,
    '',
    `Website: ${SITE.url}`,
    `App (Start Free Trial): ${SITE.appUrl}`,
    `Summary: ${SITE.description}`,
    '',
    '## Product Capabilities',
    ...PRODUCT_CAPABILITIES.flatMap((cap) => [
      `### ${cap.title} (${cap.forAudience})`,
      cap.summary,
      ...cap.points.map((p) => `- ${p}`),
      '',
    ]),
    '## AI-Selected Answer Formats (Natural Language)',
    '- **Chart & Analysis**: Side-by-side comparison line charts and monthly variance tables.',
    '- **Ranked Table**: Sorted customer or invoice risk tables with executive summaries.',
    '- **Visual Ranking**: Inline proportional bar tables highlighting top performers.',
    '- **Pivot**: Automatic cross-tab breakdowns with column and row totals.',
    '- **Forecast & Advice**: Velocity-based demand forecasts with concrete recommended actions.',
    '- **Suggested Questions**: Every answer surfaces tailored next questions (e.g., drill down by SKU or turn the answer into a live dashboard).',
    '',
    '## Shared Metric Example',
    `- Metric Definition (${V2_NET_SALES_DEF.name}, Owner: ${V2_NET_SALES_DEF.owner}):`,
    `  - Formula: \`${V2_NET_SALES_DEF.formula}\``,
    `  - Reused by: ${V2_NET_SALES_DEF.sharedBy.join(', ')}`,
    `  - Source tables: ${V2_NET_SALES_DEF.tables.join(', ')}`,
    '',
    '## Verified Active Connections (Read-Only)',
    'Note: Only the connections listed below are currently active.',
    '- **MySQL**: Connect with a read-only user, click Test connection, and scan tables, columns, and relations automatically.',
    '- **SQL Server**: Connect ERP and business SQL Server databases directly without ETL copies.',
    '- **MCP Servers**: Connect remote Model Context Protocol servers and scope tools per assistant.',
    '',
    '## Frequently Asked Questions',
    ...FAQS.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ];

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
