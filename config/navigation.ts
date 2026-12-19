export interface NavItem {
  title: string;
  href: string;
}

export interface HeaderNavItem {
  title: string;
  href: string;
}

export const headerNavItems: HeaderNavItem[] = [
  { title: 'Overview', href: '/' },
  { title: 'Experience', href: '/about' },
  { title: 'Architecture', href: '/architecture-decisions' },
  { title: 'Leadership', href: '/leadership-principles' },
];

export const sidebarConfig: Record<string, NavItem[]> = {
  '/about': [
    { title: 'Background', href: '#background' },
    { title: 'Experience', href: '#experience' },
    { title: 'Open-Source & AI', href: '#open-source-ai' },
    { title: 'Leadership Impact', href: '#leadership-impact' },
    { title: 'How I Lead', href: '#how-i-lead' },
    { title: 'Technical Depth', href: '#technical-depth' },
    { title: 'Connect', href: '#connect' },
  ],
  '/leadership-principles': [
    { title: '01 Stay Technical', href: '#stay-technical' },
    { title: '02 Build for Predictability', href: '#build-for-predictability' },
    { title: '03 Invest in the Craft', href: '#invest-in-the-craft' },
    { title: '04 Teams Compound', href: '#teams-compound' },
    { title: '05 Own the Outcome', href: '#own-the-outcome' },
    { title: 'Operating Cadence', href: '#operating-cadence' },
  ],
  '/architecture-decisions': [
    { title: 'Embedded Insurance Platform', href: '#embedded-insurance' },
    { title: 'Self-Service Onboarding', href: '#self-service-onboarding' },
    { title: 'AI Fraud Detection (Build vs Buy)', href: '#ai-fraud-detection' },
    { title: 'Snapdeal Payments & Checkout', href: '#payments-checkout' },
    { title: 'Zero-Downtime Migration', href: '#zero-downtime-migration' },
  ],
};
