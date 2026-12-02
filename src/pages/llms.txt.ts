import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const body = `# ${SITE.name}

> ${SITE.description}

## Start Free Trial
- App: ${SITE.appUrl} (self-serve workspace with built-in demo data and BYOK support)

## Core Capabilities
- **Ask & Analyze**: Ask natural-language questions against live MySQL, SQL Server, or MCP data. Oryn automatically picks the clearest format — comparison charts, ranked tables, inline bar tables, cross-tab pivots, or forecasts with recommendations — using your shared metric definitions.
- **Live Dashboards**: Save any chat answer to a live refreshable dashboard with 15 view types, rolling period presets, PDF/Excel exports, and an in-dashboard Assistant to edit layouts or add charts.
- **Schedules & Alerts**: Send daily, weekly, or monthly refreshed PDF email reports (with owner failure notifications) and set quiet conditional alerts directly from chat.
- **Privacy & Control**: Per-assistant Never privacy mode (schema and row counts only — zero row values sent to the AI model), read-only database connections, explicit table allowlists, and Bring Your Own Key (OpenRouter, Anthropic, OpenAI).
- **3-Step Database Setup**: Pick MySQL, SQL Server, or an MCP server, click Test connection, and Oryn scans tables, columns, and relations automatically.
- **Share, Suggested Questions & Usage**: Copy answers, download Excel/PDF, email colleagues with PDF attached, explore suggested follow-up questions after every answer, and track every question and cache-excluded token in Usage.

## Verified Active Connections
- **MySQL**: Read-only direct SQL connection with automatic table, column, and relation scanning.
- **SQL Server**: Read-only direct connection for ERP, finance, and business databases — no ETL copy.
- **MCP Servers**: Remote Model Context Protocol servers scoped per assistant.

## Pages
- [Home](${SITE.url}/): Complete interactive workbench overview, 5 AI-selected answer formats, live dashboards, schedules & alerts, Never privacy mode, 3-step database setup, share & export, suggested questions, usage transparency, and FAQ.
- [Full Machine-Readable Reference](${SITE.url}/llms-full.txt)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
