import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { CopyEmailButton } from '@/components/CopyEmailButton';

export const metadata: Metadata = {
  title: 'Ankul Choudhry — Senior Engineering Manager | Payments, Insurtech & AI Platforms',
  description:
    '15 years in software engineering, 6+ years leading engineering teams—scaling payments, embedded insurance, and AI-assisted delivery.',
  alternates: {
    canonical: '/',
  },
};

const buttonPrimary =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors duration-150 hover:bg-primary-hover';

const buttonOutline =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium whitespace-nowrap text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface';

const textLink =
  'inline-flex items-center gap-1.5 text-sm font-medium text-link underline-offset-4 hover:underline';

const impactMetrics = [
  {
    figure: '3 Teams / 20 Eng',
    caption: 'Scaled embedded insurance platforms at Acko',
  },
  {
    figure: '~$35M Revenue',
    caption: '100+ partners; onboarding cut ~1 wk → ~2 hrs',
  },
  {
    figure: '~10K RPS · 3.5x',
    caption: 'Payment routing & failover lift at Snapdeal',
  },
  {
    figure: '~30% Faster',
    caption: 'AI-assisted delivery with human & test gates',
  },
];

const flagshipProofs = [
  {
    title: 'Acko — Shared Embedded Insurance Platform',
    statusLabel: 'Shipped',
    meta: 'Embedded Insurance · ~2K RPS',
    summary:
      'Replaced one-off partner integrations with a configurable shared platform across 30+ workflows (60M+ txns/month), cutting p99 latency from ~500 ms to <200 ms at 99.9% uptime and on-call alerts from 300+ to <40/month, alongside a provider-swappable AI fraud platform.',
    href: '/architecture-decisions#embedded-insurance',
    cta: 'Read architecture deep dive',
    external: false,
  },
  {
    title: 'Snapdeal — Checkout & Payments Routing',
    statusLabel: 'Shipped',
    meta: '3 Teams / 12+ Eng · Payments',
    summary:
      'Decoupled checkout from the storefront and built dynamic gateway success-rate failover with idempotency and reconciliation—adding +~2% prepaid lift via UPI collect/intent, a closed refund wallet, and a PCI-compliant gateway key vault.',
    href: '/architecture-decisions#payments-checkout',
    cta: 'Read payments deep dive',
    external: false,
  },
  {
    title: 'Agent Factory — Multi-Agent SDLC Pipeline',
    statusLabel: 'Shipped · Open Source',
    meta: 'v1.0+',
    summary:
      'Built a governed Python + GitHub Actions SDLC pipeline (plan → human approval → code → AI review) delivering ~40 tasks and ~275 PRs across a $0 Tier 1 CI runner and a Tier 2 control plane.',
    href: 'https://github.com/ankul01/agent-factory',
    cta: 'View on GitHub',
    external: true,
  },
];

const operatingPillars = [
  {
    title: 'Technical Judgment',
    detail:
      'Stay close to architecture trade-offs and rollback plans while delegating day-to-day ownership to leads.',
  },
  {
    title: 'Predictable Delivery',
    detail:
      'Replace firefighting with RFC reviews, automated test gates, and clear SLO ownership.',
  },
  {
    title: 'AI With Guardrails',
    detail:
      'Adopt AI-assisted workflows for velocity without relaxing human review or production reliability.',
  },
];

const careerSnapshot = [
  { company: 'Acko', period: 'Dec 2022 – Jun 2026' },
  { company: 'Snapdeal', period: 'Jan 2018 – Nov 2022' },
  { company: 'Nagarro', period: 'Aug 2011 – Dec 2017' },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
      {/* Executive Hero */}
      <section className="pt-10 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-14">
        <p className="metric inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-ink-secondary">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-success" />
          Open to EM / Senior EM Roles · Bengaluru or Remote
        </p>
        <h1 className="mt-5 text-4xl font-semibold text-foreground sm:text-6xl lg:text-7xl">
          Ankul Choudhry
        </h1>
        <p className="mt-5 max-w-[54ch] text-lg leading-snug font-medium text-primary sm:text-xl">
          Senior Engineering Manager · Distributed Systems, Payments &amp; Insurtech · AI-Assisted Engineering
        </p>
        <div className="mt-4 max-w-[64ch] space-y-2 text-base text-ink-secondary sm:mt-5 sm:text-[1.0625rem]">
          <p>
            I scale regulated, revenue-critical platforms and multi-team engineering orgs—turning fragile
            custom integrations into self-serve systems with disciplined AI-assisted delivery.
          </p>
          <p className="metric text-sm text-muted-foreground">
            15 years in software engineering · 6+ years in engineering management · up to 3 product-aligned
            teams (20 engineers).
          </p>
        </div>

        {/* Primary CTA Row */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a
            href="/Ankul_Choudhry_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonPrimary} col-span-2`}
          >
            <Download aria-hidden className="size-4" />
            Download Resume (PDF)
          </a>
          <CopyEmailButton className="col-span-2" label="Copy Email · ankulnitt@gmail.com" />
          <a
            href="https://www.linkedin.com/in/ankul-choudhry"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonOutline}
          >
            LinkedIn <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
          </a>
          <a
            href="https://github.com/ankul01"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonOutline}
          >
            GitHub <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
          </a>
        </div>
      </section>

      {/* 4-Metric Executive Impact Strip */}
      <section aria-label="Executive impact">
        <dl className="card-surface grid grid-cols-1 overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {impactMetrics.map((metric) => (
            <div
              key={metric.figure}
              className="-mt-px -ml-px flex flex-col-reverse justify-end border-t border-l border-border px-5 py-4 sm:p-6"
            >
              <dt className="mt-2 text-sm leading-relaxed text-ink-secondary">{metric.caption}</dt>
              <dd className="metric text-lg font-semibold whitespace-nowrap text-foreground sm:text-xl">
                {metric.figure}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Flagship Proof */}
      <section className="pt-14 sm:pt-16 lg:pt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Flagship proof</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
              Three systems, shipped and measured
            </h2>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {flagshipProofs.map((project) => (
            <article key={project.title} className="card-surface card-hover flex flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                  <span aria-hidden className="size-1.5 rounded-full bg-current" />
                  {project.statusLabel}
                </span>
                <span className="metric text-xs text-muted-foreground">{project.meta}</span>
              </div>
              <h3 className="mt-5 text-lg leading-snug font-semibold text-foreground">{project.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-secondary">
                {project.summary}
              </p>
              {project.external ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textLink} group mt-5 self-start`}
                >
                  {project.cta}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ) : (
                <Link href={project.href} className={`${textLink} group mt-5 self-start`}>
                  {project.cta}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Leadership Bridge Strip */}
      <section className="pt-14 sm:pt-16 lg:pt-20">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="eyebrow">How I operate teams</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">Leadership principles</h2>
          </div>
          <Link href="/leadership-principles" className={`${textLink} group`}>
            Read leadership principles
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
        <div className="card-surface grid overflow-hidden md:grid-cols-3">
          {operatingPillars.map((pillar) => (
            <div key={pillar.title} className="-mt-px -ml-px border-t border-l border-border p-5 sm:p-6">
              <h3 className="text-[0.9375rem] font-semibold text-foreground">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Snapshot Bar */}
      <section className="pt-14 sm:pt-16 lg:pt-20">
        <div className="card-surface p-6 sm:p-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
            <p className="eyebrow min-w-0">Career snapshot</p>
            <Link href="/about" className={`${textLink} group`}>
              <span className="hidden sm:inline">Full experience &amp; scope</span>
              <span className="sm:hidden">Full experience</span>
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <ol className="mt-7 grid gap-5 sm:grid-cols-3 sm:gap-0">
            {careerSnapshot.map((stop, i) => (
              <li
                key={stop.company}
                className="relative border-l border-border pl-5 sm:border-t sm:border-l-0 sm:pt-6 sm:pl-0"
              >
                <span
                  aria-hidden
                  className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full border-2 border-card ring-1 sm:-top-[5px] sm:left-0 ${
                    i === 0 ? 'bg-primary ring-primary' : 'bg-border-strong ring-border-strong'
                  }`}
                />
                <p className="text-base font-semibold text-foreground">{stop.company}</p>
                <p className="metric mt-0.5 text-sm text-muted-foreground">{stop.period}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Standalone Reach-Out Footer Bar */}
      <footer className="mt-14 border-t border-border py-10 sm:mt-16 sm:py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[54ch] text-sm text-ink-secondary">
            Open to EM / Senior EM roles in payments, insurtech, and AI-agent platforms — Bengaluru or remote.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <li>
              <a
                href="mailto:ankulnitt@gmail.com"
                className="text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ankul-choudhry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                LinkedIn <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/ankul01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                GitHub <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground" />
              </a>
            </li>
            <li>
              <a
                href="/Ankul_Choudhry_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                Resume PDF
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
