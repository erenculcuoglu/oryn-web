import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { VERIFIED_CONNECTIONS } from '@/data/connections';
import { USE_CASES } from '@/data/use-cases';

export const prerender = true;

export const GET: APIRoute = () => {
  const body = `# ${SITE.name}

> ${SITE.description}

## Start Free Trial
- App: ${SITE.appUrl} (self-serve workspace with built-in sample data and BYOK support)

## Core Capabilities
- **Ask & Verify**: Ask natural-language questions against live MySQL, SQL Server, or MCP data, trace drivers with context-preserving follow-ups, and inspect exact SQL query steps and metric formulas.
- **Live Dashboards (Tiles, Data & Dashboard Assistant)**: Pin chat answers with re-runnable Query on a source -> Query on the results -> Python steps, 17 rolling {start}/{end} presets, 15 view types, dashboard PDF/Excel exports, and an in-dashboard right-side Assistant to edit layouts, add new charts in place, or ask what stands out on the dashboard.
- **Schedules & Alerts**: Send daily, weekly, or monthly refreshed PDF email reports (with owner failure notifications) and create conditional threshold alerts directly from chat.
- **Reusable Definitions & Scoped Assistants**: Central Metrics, Glossary, Relations, Lists, and Notes paired with assistants scoped to explicit table allowlists.
- **Privacy, BYOK & Budgets**: Per-assistant "The model reads the data" setting including Never mode ("Only the schema and the row counts. Tables and charts are produced; no commentary is written. Most closed."), Bring Your Own Key (OpenRouter, Anthropic, OpenAI), cache-excluded token budgets with 80% warnings, and Usage logs.

## Verified Connections
${VERIFIED_CONNECTIONS.map((c) => `- **${c.name}** (${c.category}): ${c.summary}`).join('\n')}

## Primary Workflows
${USE_CASES.map((u) => `- **${u.team}**: "${u.question}" — ${u.shortBenefit}`).join('\n')}

## Pages
- [Home](${SITE.url}/): Interactive 4-step workbench overview, follow-up trace, live dashboard & Data steps preview, schedules & alerts, and Never privacy flow.
- [Product](${SITE.url}/product): Full 4+1 walkthrough covering querying, dashboards, schedules & alerts, reusable definitions, and privacy/BYOK governance.
- [Use Cases](${SITE.url}/use-cases): Sales/store revenue, cash flow/receivables, and inventory/operations workflows.
- [Connections & Access](${SITE.url}/connections): MySQL, SQL Server, MCP setup, and per-assistant table access matrix.
- [Full Machine-Readable Reference](${SITE.url}/llms-full.txt)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
