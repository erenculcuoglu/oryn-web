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
      contactType: 'sales',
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
    applicationSubCategory: 'AI Business Analytics',
    operatingSystem: 'Web',
    url: SITE.url,
    description:
      'AI analytics software that lets business teams question MySQL, SQL Server, and MCP-connected company data in natural language using governed company metric definitions and role-specific assistants.',
    featureList: [
      'Natural-language investigation with follow-up drilldowns',
      'Company-specific business glossary and metric definitions',
      'Dashboards, scheduled email reports, and conditional alerts',
      'Role-specific assistants for Sales, Finance, and Operations',
      'Governed data connections for MySQL, SQL Server, and MCP with per-assistant table scoping',
    ],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Sales, Finance, Operations, IT, and Data Leaders',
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
