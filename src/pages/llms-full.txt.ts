import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { NET_SALES_DEFINITION, REGION_ANALYSES, SAMPLE_ANALYSIS_META } from '@/data/analysis';
import { SAMPLE_ACCESS_MATRIX, VERIFIED_CONNECTIONS } from '@/data/connections';
import { FAQS, PRODUCT_CAPABILITIES } from '@/data/product';
import { USE_CASES } from '@/data/use-cases';

export const prerender = true;

export const GET: APIRoute = () => {
  const sections: string[] = [
    `# ${SITE.name} — Complete Product & Architecture Reference`,
    '',
    `Website: ${SITE.url}`,
    `Summary: ${SITE.description}`,
    '',
    '## Product Capabilities',
    ...PRODUCT_CAPABILITIES.flatMap((cap) => [
      `### ${cap.title} (${cap.forAudience})`,
      cap.summary,
      ...cap.points.map((p) => `- ${p}`),
      '',
    ]),
    '## Sample 3-Step Investigation (Representative Sample Data)',
    `- Period: ${SAMPLE_ANALYSIS_META.comparisonPeriod} (${SAMPLE_ANALYSIS_META.periodNote})`,
    `- Currency: ${SAMPLE_ANALYSIS_META.currency}`,
    `- Primary Question: "${SAMPLE_ANALYSIS_META.primaryQuestion}"`,
    `- Regional Comparison:`,
    ...REGION_ANALYSES.map(
      (r) =>
        `  - ${r.name}: Oct $${r.octSalesM.toFixed(2)}M, Nov $${r.novSalesM.toFixed(2)}M, Diff ${r.diffK >= 0 ? `+$${r.diffK}K` : `-$${Math.abs(r.diffK)}K`} (${r.pctChange.toFixed(1)}%)`
    ),
    `- Governed Metric Definition (${NET_SALES_DEFINITION.name}, Owner: ${NET_SALES_DEFINITION.owner}):`,
    `  - Formula: \`${NET_SALES_DEFINITION.formula}\``,
    `  - Used by: ${NET_SALES_DEFINITION.usedBy.join(', ')}`,
    `  - Source tables: ${NET_SALES_DEFINITION.sourceTables.join(', ')}`,
    '',
    '## Team Use Cases',
    ...USE_CASES.flatMap((u) => [
      `### ${u.team} — "${u.question}"`,
      `- Assistant: ${u.assistantName}`,
      `- Benefit: ${u.shortBenefit}`,
      `- Tables in scope: ${u.dataNeeded.join(', ')}`,
      `- Governed definitions: ${u.governedDefinitions.join(', ')}`,
      `- Natural follow-up: "${u.followUpQuestion}"`,
      '',
    ]),
    '## Verified Connections & Data Access',
    'Note: Only the connections listed below are documented as currently supported.',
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
