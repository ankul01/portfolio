import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Ankul Choudhry — Senior Engineering Manager | Payments, Insurtech & AI Platforms',
  description:
    '15 years in software engineering, 6+ years leading engineering teams—scaling payments, embedded insurance, and AI-assisted delivery.',
  alternates: {
    canonical: '/',
  },
};

const impactMetrics = [
  {
    value: '3 Teams / 20 Eng',
    label: 'Scaled embedded insurance platforms at Acko',
  },
  {
    value: '~$35M Revenue Line',
    label: '100+ partners; onboarding cut ~1 wk → ~2 hrs',
  },
  {
    value: '~10K RPS · 3.5x Lift',
    label: 'Payment routing & failover at Snapdeal',
  },
  {
    value: '~30% Faster Delivery',
    label: 'AI-assisted engineering with human & test gates',
  },
];

const flagshipProofs = [
  {
    title: 'Acko — Shared Embedded Insurance Platform',
    badge: 'Shipped · 20 Engineers · 100+ Partners',
    summary:
      'Grew from 1 team (8) to 3 product-aligned teams (20). Standardized APIs, auth, and self-service onboarding across 30+ workflows, handling ~2K RPS and 60M+ txns/month at p99 <200 ms and 99.9% uptime.',
    href: '/architecture-decisions#embedded-insurance',
    cta: 'Read architecture deep dive →',
    external: false,
  },
  {
    title: 'Snapdeal — Checkout & Payments Routing',
    badge: 'Shipped · ~10K RPS · 3.5x Conversion',
    summary:
      'Led 3 teams (12+ engineers) across checkout, payments, and order management. Built gateway success-rate failover with idempotency & reconciliation, UPI collect/intent (+~2% prepaid lift), closed wallet refunds, and PCI key vault.',
    href: '/architecture-decisions#payments-checkout',
    cta: 'Read payments deep dive →',
    external: false,
  },
  {
    title: 'Agent Factory — Multi-Agent SDLC Pipeline',
    badge: 'Shipped · Open Source · v1.0+',
    summary:
      'Python + GitHub Actions pipeline with human approval gates; ~40 tasks and ~275 PRs delivered across Tier 1 CI workflows and Tier 2 control plane.',
    href: 'https://github.com/ankul01/agent-factory',
    cta: 'View on GitHub ↗',
    external: true,
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Hero */}
      <section className="border-b border-gray-200 pb-10">
        <p className="text-sm font-medium text-gray-600">
          Senior Engineering Manager · Distributed Systems, Payments &amp; Insurtech · AI-Assisted Engineering
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
          Ankul Choudhry
        </h1>
        <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-gray-700">
          15 years in software engineering, 6+ years leading engineering teams—most recently 3 product-aligned
          teams of 20 engineers. Open to EM / Senior EM roles (Bengaluru or remote).
        </p>

        {/* Primary CTAs */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/Ankul_Choudhry_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
          >
            Download Resume (PDF)
          </a>
          <a
            href="mailto:ankulnitt@gmail.com"
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
          >
            Email · ankulnitt@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/ankul-choudhry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/ankul01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* 4-Metric Impact Strip */}
      <section className="py-10 border-b border-gray-200">
        <h2 className="sr-only">Headline Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {impactMetrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-lg border border-gray-200 bg-gray-50 p-4"
            >
              <p className="text-lg font-semibold text-gray-900">{metric.value}</p>
              <p className="mt-1 text-sm text-gray-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Flagship Proof Cards */}
      <section className="py-10 border-b border-gray-200">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Flagship Proof</h2>
          <Link
            href="/about"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Full career timeline &amp; scope →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {flagshipProofs.map((card) => (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-5 hover:border-gray-300 transition-colors"
            >
              <div>
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                  {card.badge}
                </span>
                <h3 className="mt-3 text-base font-semibold text-gray-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {card.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100">
                {card.external ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    {card.cta}
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    {card.cta}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Reach-out Footer Bar */}
      <footer className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-gray-600">
        <p>
          Available for EM / Senior EM roles (Bengaluru or remote) — payments, insurtech, and AI-agent platforms.
        </p>
        <div className="flex flex-wrap items-center gap-4 font-medium">
          <a href="mailto:ankulnitt@gmail.com" className="text-gray-900 hover:underline">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/ankul-choudhry"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 hover:underline"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/ankul01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 hover:underline"
          >
            GitHub
          </a>
          <a
            href="/Ankul_Choudhry_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 hover:underline"
          >
            Resume PDF
          </a>
          <a
            href="https://ankul.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-900"
          >
            ankul.co.in ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
