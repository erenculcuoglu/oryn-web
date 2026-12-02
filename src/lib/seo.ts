import { SITE } from '@/data/site';
import type { FaqEntry } from '@/data/product';

export type JsonLdNode = Record<string, unknown>;

export function canonicalUrl(pathname: string): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(cleanPath, SITE.url).toString();
}

export function organizationSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: new URL('/favicon.svg', SITE.url).toString(),
    description: SITE.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SITE.contactEmail,
      availableLanguage: ['English'],
    },
  };
}

export function websiteSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: 'en',
  };
}

export function softwareApplicationSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'AI Business Analytics Workbench',
    operatingSystem: 'Web',
    url: SITE.appUrl,
    description:
      'Governed analytics workbench for MySQL, SQL Server, and MCP. Ask live databases in natural language using your own metric definitions, pin answers to refreshable dashboards, schedule PDF email reports, set conditional alerts, and protect row data with Never privacy mode and BYOK.',
    featureList: [
      'Natural-language querying with follow-up trace and inspectable SQL steps',
      'Live dashboards with Tiles & Data tabs, in-dashboard Assistant for editing layouts & adding charts by chat, 15 visualization views, and PDF/Excel exports',
      'Re-runnable Query on a source -> Query on the results -> Python steps with 17 rolling period presets',
      'Scheduled dashboard email reports and chat-created conditional alerts',
      'Reusable Metrics, Glossary, Relations, Lists, and Notes across scoped assistants',
      'Per-assistant Never privacy mode (schema and row counts only), BYOK (OpenRouter, Anthropic, OpenAI), and token budgets',
      'Read-only database connections for MySQL, SQL Server, and MCP with explicit table allowlists',
    ],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Solo Operators, E-commerce Founders, Sales, Finance, Operations, and Data Leads',
    },
  };
}

export function breadcrumbSchema(
  items: ReadonlyArray<{ name: string; path: string }>
): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function faqPageSchema(entries: readonly FaqEntry[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };
}
