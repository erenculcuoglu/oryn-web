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
      'Natural-language analytics workbench for MySQL, SQL Server, and MCP. Ask live databases using your own metric definitions, get the right chart, table, pivot, or forecast automatically, save answers to live dashboards, schedule PDF reports and alerts, share results instantly, and protect row data with Never privacy mode and BYOK.',
    featureList: [
      'Natural-language querying that automatically chooses comparison charts, ranked tables, inline bar tables, pivots, or forecasts with recommendations',
      'Live refreshable dashboards with 15 visualization views, rolling date presets, PDF/Excel exports, and an in-dashboard Assistant',
      'Scheduled dashboard PDF emails and chat-created conditional threshold alerts',
      'Per-assistant Never privacy mode (schema and row counts only), read-only connections, and explicit table allowlists',
      '3-step read-only setup for MySQL, SQL Server, and MCP servers with automatic table, column, and relation scanning',
      'Instant answer sharing: copy, Excel/PDF download, or direct email to colleagues with PDF attached',
      'Suggested follow-up questions tailored to each answer and transparent Usage tracking with cache-excluded token limits and BYOK',
    ],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Solo Founders, E-commerce Operators, Sales, Finance, Operations, and Data Leads',
    },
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
