export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  name: 'Oryn',
  tagline: 'Ask your data once. Keep track of what matters.',
  description:
    'Ask your live databases using your own metric definitions. Pin any answer to a refreshable dashboard, schedule weekly emails, or get alerted when a threshold breaks.',
  url: 'https://oryn.ai',
  appUrl: 'https://app.orynbi.com',
  contactEmail: 'hello@oryn.ai',
  ogImage: '/og-default.svg',
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Use Cases', href: '/#ask' },
  { label: 'Privacy', href: '/#governance' },
  { label: 'Supported Databases', href: '/#connections' },
  { label: 'Features', href: '/#share' },
] as const;

export const FOOTER_NAV = {
  workflow: [
    { label: 'Use Cases', href: '/#ask' },
    { label: 'Live Dashboards', href: '/#dashboard' },
    { label: 'Schedules & Alerts', href: '/#track' },
    { label: 'Privacy & Control', href: '/#governance' },
  ],
  explore: [
    { label: 'Supported Databases', href: '/#connections' },
    { label: 'Share & Export', href: '/#share' },
    { label: 'Suggested Questions', href: '/#suggested-questions' },
    { label: 'Usage & Limits', href: '/#usage' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'LLM Summary (llms.txt)', href: '/llms.txt' },
  ],
} as const;
