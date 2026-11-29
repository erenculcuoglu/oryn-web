export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  name: 'Oryn',
  tagline: 'Ask your company data in plain business language.',
  description:
    'Explore sales, cash flow, and inventory using your company’s definitions. Keep the answers on a dashboard, schedule reports, and get alerts when conditions change.',
  url: 'https://oryn.ai',
  contactEmail: 'hello@oryn.ai',
  ogImage: '/og-default.svg',
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Product', href: '/product' },
  { label: 'Use Cases', href: '/use-cases' },
  { label: 'Connections & Access', href: '/connections' },
] as const;

export const FOOTER_NAV = {
  product: [
    { label: 'Overview', href: '/' },
    { label: 'How Oryn Works', href: '/product' },
    { label: 'Use Cases', href: '/use-cases' },
    { label: 'Connections & Access', href: '/connections' },
  ],
  evaluation: [
    { label: 'Try Follow-Up Analysis', href: '/#follow-up' },
    { label: 'Request a Demo', href: '/demo' },
    { label: 'For IT & Data Leads', href: '/product#governance' },
    { label: 'LLM Summary (llms.txt)', href: '/llms.txt' },
  ],
} as const;
