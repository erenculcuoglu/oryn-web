import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { V2_NET_SALES_DEF, V2_YOY_META, V2_YOY_MONTHS } from '@/data/v2';
import { SAMPLE_ACCESS_MATRIX, VERIFIED_CONNECTIONS } from '@/data/connections';
import { FAQS, PRODUCT_CAPABILITIES } from '@/data/product';
import { USE_CASES } from '@/data/use-cases';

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
    '## Sample YoY Analysis (Oryn Demo Company Data)',
    `- Period: ${V2_YOY_META.period} (Rolling preset: ${V2_YOY_META.rollingPreset})`,
    `- Currency: ${V2_YOY_META.currency}`,
    `- Primary Question: "${V2_YOY_META.primaryQuestion}"`,
    `- Annual Summary: 2024 $${V2_YOY_META.total2024M.toFixed(2)}M vs. 2025 $${V2_YOY_META.total2025M.toFixed(2)}M (+${V2_YOY_META.totalYoYPct}%)`,
    `- Sharpest Amount Drop: ${V2_YOY_META.biggestAmountDrop.month} (${V2_YOY_META.biggestAmountDrop.diffK}K, ${V2_YOY_META.biggestAmountDrop.pctChange}%)`,
    `- Sharpest Percentage Drop: ${V2_YOY_META.biggestPctDrop.month} (${V2_YOY_META.biggestPctDrop.diffK}K, ${V2_YOY_META.biggestPctDrop.pctChange}%)`,
    '- Monthly Comparison (Jan–Jun):',
    ...V2_YOY_MONTHS.slice(0, 6).map(
      (m) =>
        `  - ${m.month}: 2024 $${m.sales2024M.toFixed(2)}M, 2025 $${m.sales2025M.toFixed(2)}M, Diff ${m.diffK >= 0 ? `+$${m.diffK}K` : `-$${Math.abs(m.diffK)}K`} (${m.pctChange > 0 ? `+${m.pctChange.toFixed(1)}%` : `${m.pctChange.toFixed(1)}%`})`
    ),
    `- Metric Definition (${V2_NET_SALES_DEF.name}, Owner: ${V2_NET_SALES_DEF.owner}):`,
    `  - Formula: \`${V2_NET_SALES_DEF.formula}\``,
    `  - Reused by: ${V2_NET_SALES_DEF.sharedBy.join(', ')}`,
    `  - Source tables: ${V2_NET_SALES_DEF.tables.join(', ')}`,
    '',
    '## Workflows',
    ...USE_CASES.flatMap((u) => [
      `### ${u.team} — "${u.question}"`,
      `- Assistant: ${u.assistantName}`,
      `- Benefit: ${u.shortBenefit}`,
      `- Tables in scope: ${u.dataNeeded.join(', ')}`,
      `- Definitions applied: ${u.governedDefinitions.join(', ')}`,
      `- Natural follow-up: "${u.followUpQuestion}"`,
      '',
    ]),
    '## Verified Connections & Data Access',
    'Note: Only the connections listed below are currently active.',
    ...VERIFIED_CONNECTIONS.flatMap((c) => [
      `### ${c.name} (${c.category})`,
      c.summary,
      `- Governance: ${c.accessModel}`,
      ...c.configurationScope.map((s) => `- ${s}`),
      '',
    ]),
    '### Example Access Matrix',
    ...SAMPLE_ACCESS_MATRIX.map(
      (row) =>
        `- ${row.assistant} (${row.audience}): ${row.connection} | Allowed: ${row.allowedTables.join(', ')} | Restricted: ${row.restrictedTables}`
    ),
    '',
    '## Frequently Asked Questions',
    ...FAQS.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ];

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
