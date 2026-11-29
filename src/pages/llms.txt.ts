import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { VERIFIED_CONNECTIONS } from '@/data/connections';
import { USE_CASES } from '@/data/use-cases';

export const prerender = true;

export const GET: APIRoute = () => {
  const body = `# ${SITE.name}

> ${SITE.description}

## Core Capabilities
- **Natural-language investigation**: Ask plain business questions, inspect tables or summaries, and ask follow-up questions that keep the same metric and date context.
- **Company-specific business definitions**: Central glossary and metric rules (such as Net Sales and Active Customer) shared across Sales, Finance, and Operations assistants.
- **Ongoing reporting**: Pin a chart or table to a dashboard, schedule refreshed email reports, or receive an email when an alert condition is met.
- **Role-specific assistants**: Tailored starter questions, business instructions, and explicit table allowlists per team.
- **Governed data connections and access**: Administrators configure connections, table visibility per assistant, and user permissions.

## Verified Connections
${VERIFIED_CONNECTIONS.map((c) => `- **${c.name}** (${c.category}): ${c.summary}`).join('\n')}

## Primary Use Cases
${USE_CASES.map((u) => `- **${u.team}**: "${u.question}" — ${u.shortBenefit}`).join('\n')}

## Pages
- [Home](${SITE.url}/): Overview, dashboard, scheduled email and alert previews, and a customer-level sales example.
- [Product](${SITE.url}/product): Investigation workflow, metric definitions, role-specific assistants, and governance controls.
- [Use Cases](${SITE.url}/use-cases): Sales, Finance, and Operations workflows grounded in real questions.
- [Connections & Access](${SITE.url}/connections): MySQL, SQL Server, MCP documentation, and sample table access matrix.
- [Request a Demo](${SITE.url}/demo): Guided walkthrough request with an optional starting business question.
- [Full Machine-Readable Reference](${SITE.url}/llms-full.txt)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
