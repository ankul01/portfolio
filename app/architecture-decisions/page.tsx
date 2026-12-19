import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import Layout from '@/components/Layout';
import {
  PaymentsRoutingDiagram,
  SelfServiceOnboardingDiagram,
  ZeroDowntimeMigrationDiagram,
} from '@/components/ArchitectureDiagrams';

export const metadata: Metadata = {
  title: 'Architecture Decisions — Ankul Choudhry',
  description:
    'Production architecture decision records: Acko Embedded Insurance (~2K RPS, 60M+ txns/mo, 100+ partners, ~$35M), Self-Service Onboarding, AI Fraud Detection, Snapdeal Payments (~10K RPS, 3.5x lift), and Zero-Downtime Migration.',
  alternates: {
    canonical: '/architecture-decisions/',
  },
};

function AdrBlock({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-3 border-t border-border px-5 py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 sm:px-7">
      <div>
        <p className="eyebrow">{step}</p>
        <h3 className="mt-1 text-sm font-semibold tracking-normal text-foreground">{title}</h3>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function KpiPills({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="metric rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function RejectedList({
  items,
}: {
  items: { option: string; reason: string }[];
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.option} className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
          <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
          <strong className="font-semibold text-foreground">{item.option}:</strong> {item.reason}
        </li>
      ))}
    </ul>
  );
}

export default function ArchitectureDecisionsPage() {
  const pageHeader = (
    <header className="border-b border-border pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-16">
      <p className="eyebrow">Production architecture</p>
      <h1 className="mt-4 max-w-[24ch] text-3xl font-semibold text-foreground sm:text-5xl">
        Architecture Decisions
      </h1>
      <p className="mt-5 max-w-[66ch] text-base text-ink-secondary sm:text-[1.0625rem]">
        Production architecture decisions owned under real revenue, throughput, and regulatory constraints —
        structured around what was rejected, what was chosen, and what trade-offs were accepted.
      </p>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      <div className="space-y-8 sm:space-y-12">
        {/* ADR-01: Embedded Insurance Platform */}
        <article
          id="embedded-insurance"
          className="card-surface scroll-mt-24 overflow-hidden"
        >
          <header className="px-5 pt-6 pb-6 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="metric text-xs text-muted-foreground">ADR-01 · Acko</span>
              <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                Shipped
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Shared Embedded Insurance Platform &amp; Integration Framework
            </h2>
            <KpiPills
              items={[
                '100+ Partners',
                '~$35M Revenue Line',
                '~2K RPS',
                '60M+ Txns/Mo',
                'p99 <200 ms',
                '99.9% Uptime',
              ]}
            />
          </header>

          <AdrBlock step="01" title="Context & Stakes">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Rapid partner demand across lending, travel, electronics, and life under strict insurance
              regulatory compliance; each partner brought different payloads, auth models, and settlement
              expectations across 3 product-aligned teams (20 engineers).
            </p>
          </AdrBlock>

          <AdrBlock step="02" title="Options Rejected & Why">
            <RejectedList
              items={[
                {
                  option: 'Custom per-partner forks/adapters',
                  reason:
                    'Fast for partner #1, but guaranteed linear engineering headcount growth, fragmented compliance audits, and unsustainable on-call load.',
                },
                {
                  option: 'Big-bang rewrite before proving value',
                  reason: 'High commercial risk without validating real partner edge cases.',
                },
              ]}
            />
          </AdrBlock>

          <AdrBlock step="03" title="Decision & System Shape">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Chose a shared, multi-tenant platform — aligned business and risk stakeholders, proved the
              abstraction with one anchor partner first, then standardized canonical APIs, authentication, and
              partner-specific configuration across all lines of business.
            </p>
          </AdrBlock>

          <AdrBlock step="04" title="Measured Outcome & Trade-off Accepted">
            <div className="space-y-3">
              <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                <span>
                  Standardized <strong>100+ partners</strong> enabling a <strong>~$35M revenue line</strong> at{' '}
                  <strong>~2K RPS</strong> and <strong>60M+ transactions/month</strong>; reduced p99 latency
                  from <strong>~500 ms to &lt;200 ms</strong> at <strong>99.9% uptime</strong> and cut
                  on-call tickets from <strong>300+ to &lt;40/month</strong> within a quarter with zero
                  regulatory non-compliances.
                </span>
              </p>
              <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                <span className="eyebrow mr-2 text-warning">Trade-off accepted</span>
                Higher upfront schema and governance discipline for early partners — mitigated by piloting with
                one partner and exposing clean extension hooks.
              </p>
            </div>
          </AdrBlock>
        </article>

        {/* ADR-02: Self-Service Onboarding */}
        <article
          id="self-service-onboarding"
          className="card-surface scroll-mt-24 overflow-hidden"
        >
          <header className="px-5 pt-6 pb-6 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="metric text-xs text-muted-foreground">ADR-02 · Acko</span>
              <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                Shipped
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Config-Driven Self-Service Partner Onboarding
            </h2>
            <KpiPills items={['~1 Week → ~2 Hours', '30+ Workflows', 'Zero Deployments']} />
          </header>

          <AdrBlock step="01" title="Context & Stakes">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Engineering teams were bottlenecked releasing code for routine partner onboarding, pricing
              tweaks, and business-rule changes.
            </p>
          </AdrBlock>

          <AdrBlock step="02" title="Options Rejected & Why">
            <RejectedList
              items={[
                {
                  option: 'Keeping business rules in code with faster CI/CD',
                  reason:
                    'Still kept engineers on the critical path for every partner launch and commercial pricing change.',
                },
                {
                  option: 'Full no-code general-purpose workflow engine',
                  reason: 'Over-engineered for domain needs and harder to audit for regulatory correctness.',
                },
              ]}
            />
          </AdrBlock>

          <AdrBlock step="03" title="Decision & System Shape">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Extracted partner workflows, pricing matrices, and business rules into versioned, validated
              configuration across 30+ workflows so product and ops teams could onboard partners without
              engineering deployments.
            </p>
            <SelfServiceOnboardingDiagram />
          </AdrBlock>

          <AdrBlock step="04" title="Measured Outcome & Trade-off Accepted">
            <div className="space-y-3">
              <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                <span>
                  Cut partner launch time from <strong>~1 week to ~2 hours</strong> without code deployments
                  across <strong>30+ workflows</strong>, freeing 20 engineers to focus on platform reliability
                  and new product lines.
                </span>
              </p>
              <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                <span className="eyebrow mr-2 text-warning">Trade-off accepted</span>
                Configuration mistakes can impact live issuance — mitigated via strict schema validation,
                dry-run checks, and versioned rollback.
              </p>
            </div>
          </AdrBlock>
        </article>

        {/* ADR-03: AI Fraud Detection */}
        <article
          id="ai-fraud-detection"
          className="card-surface scroll-mt-24 overflow-hidden"
        >
          <header className="px-5 pt-6 pb-6 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="metric text-xs text-muted-foreground">ADR-03 · Acko</span>
              <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                Shipped
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Provider-Swappable AI Fraud-Detection Platform
            </h2>
            <KpiPills items={['Build vs. Buy', 'Swappable AI Providers', '2 Product Lines']} />
          </header>

          <AdrBlock step="01" title="Context & Stakes">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Needed AI-powered fraud detection across embedded insurance flows without locking core issuance
              pipelines to a single external vendor or stalling delivery on multi-quarter in-house ML training.
            </p>
          </AdrBlock>

          <AdrBlock step="02" title="Options Rejected & Why">
            <RejectedList
              items={[
                {
                  option: 'Building custom in-house ML models from scratch immediately',
                  reason: 'Slow time-to-value and high ongoing model-ops burden before proving domain ROI.',
                },
                {
                  option: 'Direct point-to-point integration with one third-party AI vendor',
                  reason:
                    'Created vendor lock-in, brittle partner-specific hacks, and blast radius if vendor latency spiked.',
                },
              ]}
            />
          </AdrBlock>

          <AdrBlock step="03" title="Decision & System Shape">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Integrated a third-party AI vendor behind a reusable internal fraud-detection framework featuring
              a provider-swappable adapter interface, partner-specific risk thresholds/configuration, and clean
              timeout/fallback isolation.
            </p>
          </AdrBlock>

          <AdrBlock step="04" title="Measured Outcome & Trade-off Accepted">
            <div className="space-y-3">
              <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                <span>
                  Shipped production AI fraud detection quickly and reused the exact same framework across{' '}
                  <strong>2 product lines</strong> with zero vendor coupling in core business services.
                </span>
              </p>
              <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                <span className="eyebrow mr-2 text-warning">Trade-off accepted</span>
                Slight abstraction overhead for the first integration — paid back immediately on the second
                product line and preserved leverage to swap AI providers.
              </p>
            </div>
          </AdrBlock>
        </article>

        {/* ADR-04: Snapdeal Payments & Checkout */}
        <article
          id="payments-checkout"
          className="card-surface scroll-mt-24 overflow-hidden"
        >
          <header className="px-5 pt-6 pb-6 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="metric text-xs text-muted-foreground">ADR-04 · Snapdeal</span>
              <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                Shipped
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Payments Routing, Failover &amp; Checkout Decoupling
            </h2>
            <KpiPills
              items={['~10K RPS', '3.5x Prepaid Lift', '+~2% UPI Lift', '3 Teams / 12+ Eng']}
            />
          </header>

          <AdrBlock step="01" title="Context & Stakes">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Led 3 teams (12+ engineers) owning checkout, payments, order management, and returns/refunds at
              Snapdeal during peak flash sales (~10K RPS), where tightly coupled storefront releases and static
              gateway routing directly hurt conversion and availability.
            </p>
          </AdrBlock>

          <AdrBlock step="02" title="Options Rejected & Why">
            <RejectedList
              items={[
                {
                  option: 'Static gateway configuration with manual ops switching',
                  reason: 'Too slow during live gateway degradation, causing cascading checkout failures.',
                },
                {
                  option: 'Keeping checkout inside the monolithic storefront',
                  reason: 'Every storefront UI push risked breaking the purchase path during peak sales.',
                },
              ]}
            />
          </AdrBlock>

          <AdrBlock step="03" title="Decision & System Shape">
            <ol className="divide-y divide-border">
              <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] pb-4">
                <span className="metric pt-0.5 text-xs text-muted-foreground">01</span>
                <div>
                  <p className="text-[0.9375rem] font-semibold text-foreground">
                    Dynamic Multi-Gateway Routing &amp; Auto-Failover
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    Routed traffic by live gateway health and success rates with circuit breakers, strict
                    idempotency keys, and automated reconciliation to prevent double-charging during
                    switchover.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] py-4">
                <span className="metric pt-0.5 text-xs text-muted-foreground">02</span>
                <div>
                  <p className="text-[0.9375rem] font-semibold text-foreground">
                    Checkout-Storefront Decoupling
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    Separated checkout into an independently deployable service to isolate flash-sale traffic
                    spikes and allow independent releases, creating a clean runway for{' '}
                    <strong className="font-semibold text-foreground">UPI collect/intent</strong> flows and a{' '}
                    <strong className="font-semibold text-foreground">closed refund wallet</strong> for
                    near-instant COD refunds and campaign credits.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] pt-4">
                <span className="metric pt-0.5 text-xs text-muted-foreground">03</span>
                <div>
                  <p className="text-[0.9375rem] font-semibold text-foreground">Security Foundation</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    Built a <strong className="font-semibold text-foreground">PCI-compliant vault</strong> for
                    payment-gateway keys and enforced strict application security across payment workflows
                    (owned as Lead SWE prior to EM scope).
                  </p>
                </div>
              </li>
            </ol>
            <PaymentsRoutingDiagram />
          </AdrBlock>

          <AdrBlock step="04" title="Measured Outcome & Trade-off Accepted">
            <div className="space-y-3">
              <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                <span>
                  Lifted prepaid conversion <strong>3.5x</strong> via dynamic failover, added a further{' '}
                  <strong>+~2% prepaid lift</strong> from UPI collect/intent flows, eliminated cross-team
                  release bottlenecks, and prevented double-charging across peak events.
                </span>
              </p>
              <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                <span className="eyebrow mr-2 text-warning">Trade-off accepted</span>
                Added operational complexity in distributed reconciliation and multi-gateway contract testing —
                mitigated via automated reconciliation jobs and strict idempotency invariants.
              </p>
            </div>
          </AdrBlock>
        </article>

        {/* ADR-05: Zero-Downtime Migration */}
        <article
          id="zero-downtime-migration"
          className="card-surface scroll-mt-24 overflow-hidden"
        >
          <header className="px-5 pt-6 pb-6 sm:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="metric text-xs text-muted-foreground">ADR-05 · Acko</span>
              <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                Shipped
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Zero-Downtime Core Platform Migration
            </h2>
            <KpiPills
              items={['0 Downtime', '99.9% Uptime', 'p99 ~500 ms → <200 ms', 'On-Call 300+ → <40/Mo']}
            />
          </header>

          <AdrBlock step="01" title="Context & Stakes">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Legacy issuance and claims systems needed consolidation onto a unified core platform without
              interrupting high-throughput partner traffic or risking data divergence.
            </p>
          </AdrBlock>

          <AdrBlock step="02" title="Options Rejected & Why">
            <RejectedList
              items={[
                {
                  option: 'Maintenance-window cutover ("big-bang switch")',
                  reason: 'Unacceptable SLA breach for 24/7 embedded partners and high rollback risk.',
                },
              ]}
            />
          </AdrBlock>

          <AdrBlock step="03" title="Decision & System Shape">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Executed an incremental strangler/shadow migration with dual-run parity verification,
              cohort-by-cohort partner traffic shifting, and tested instant rollback switches — personally
              staying close to architecture and rollback reviews.
            </p>
            <ZeroDowntimeMigrationDiagram />
          </AdrBlock>

          <AdrBlock step="04" title="Measured Outcome & Trade-off Accepted">
            <div className="space-y-3">
              <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                <span>
                  Completed migration with <strong>zero downtime</strong> including the highest-traffic
                  partner, sustaining <strong>99.9% uptime</strong>, <strong>&lt;200 ms p99 latency</strong>,
                  and <strong>&lt;40 monthly on-call alerts</strong> on a unified platform ready for new
                  product lines.
                </span>
              </p>
              <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                <span className="eyebrow mr-2 text-warning">Trade-off accepted</span>
                Temporary dual-maintenance and parity-checking overhead during migration — bounded by strict
                cohort exit criteria.
              </p>
            </div>
          </AdrBlock>
        </article>
      </div>
    </Layout>
  );
}
