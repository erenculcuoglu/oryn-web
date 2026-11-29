import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { V2_ANALYSIS_META, V2_NET_SALES_DEF, V2_REGIONS } from '@/data/v2';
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
    '## Sample Follow-Up Investigation (Representative Sample Data)',
    `- Period: ${V2_ANALYSIS_META.period} (Rolling preset: ${V2_ANALYSIS_META.rollingPreset})`,
    `- Currency: ${V2_ANALYSIS_META.currency}`,
    `- Primary Question: "${V2_ANALYSIS_META.primaryQuestion}"`,
    '- Regional Comparison:',
    ...V2_REGIONS.map(
      (r) =>
        `  - ${r.label}: Oct $${r.octSalesM.toFixed(2)}M, Nov $${r.novSalesM.toFixed(2)}M, Diff ${r.diffK >= 0 ? `+$${r.diffK}K` : `-$${Math.abs(r.diffK)}K`} (${r.pctChange.toFixed(1)}%)`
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
