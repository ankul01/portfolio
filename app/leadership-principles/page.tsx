import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Layout from '@/components/Layout';

export const metadata: Metadata = {
  title: 'Leadership Principles — Ankul Choudhry',
  description:
    'Operating principles shaped across 15 years in software engineering and 6+ years leading teams in regulated payments and insurtech: staying technical, predictability, AI with guardrails, team charters, and outcome ownership.',
  alternates: {
    canonical: '/leadership-principles/',
  },
};

function OperatingRule({ rule }: { rule: string }) {
  return (
    <div className="mt-6 rounded-lg border border-border bg-surface px-4 py-3">
      <p className="eyebrow text-primary">Operating Rule</p>
      <p className="mt-1 text-[0.9375rem] font-medium text-foreground">{rule}</p>
    </div>
  );
}

const cadenceItems = [
  {
    title: 'RFC & Architecture Reviews',
    detail:
      'Lightweight written design docs focused on constraints, rejected options, failure modes, and rollback plans before heavy buildout.',
  },
  {
    title: 'Weekly Operational & SLO Reviews',
    detail:
      'Track p99 latency, error budgets, and on-call ticket trends to eliminate chronic toil before it compounds into outages.',
  },
  {
    title: 'Structured 1:1s & Lead Coaching',
    detail:
      'Clear expectations, candid feedback, and deliberate delegation pathways that grow senior ICs into strong technical leads.',
  },
  {
    title: 'Quarterly Roadmap & Trade-Off Alignment',
    detail:
      'Transparent sequencing of platform reliability, commercial commitments, and cross-team dependencies with Product and Business.',
  },
];

export default function LeadershipPrinciplesPage() {
  const pageHeader = (
    <header className="border-b border-border pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-16">
      <p className="eyebrow">How I lead</p>
      <h1 className="mt-4 max-w-[24ch] text-3xl font-semibold text-foreground sm:text-5xl">
        Five principles I manage by
      </h1>
      <p className="mt-5 max-w-[66ch] text-base text-ink-secondary sm:text-[1.0625rem]">
        Operating principles shaped across 15 years in software engineering and 6+ years leading teams in
        regulated payments and insurtech — not abstract slogans, but repeatable mechanisms.
      </p>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      <div className="divide-y divide-border">
        {/* 01 */}
        <section id="stay-technical" className="scroll-mt-24 py-10 first:pt-0 sm:py-12">
          <p className="metric text-sm font-medium text-primary">01</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            Stay Technical — Without Micromanaging
          </h2>
          <p className="mt-4 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-snug text-foreground sm:text-xl">
            Staying close to engineering shouldn&apos;t mean bottlenecking or overriding senior engineers.
          </p>
          <div className="mt-6 max-w-[72ch] space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            <p>
              Technical depth is the foundation of sound organizational judgment — skipping design reviews or
              trusting only status summaries leads to bad staffing, architecture, and risk decisions.
            </p>
            <p>
              <strong className="font-semibold text-foreground">
                Where I engage vs. what I delegate:
              </strong>{' '}
              I stay directly involved in high-blast-radius architecture trade-offs, failure modes, and
              rollback plans (such as reviewing shadow-migration parity and rollback switches during
              Acko&apos;s zero-downtime migration of our highest-traffic partner, or owning payment security
              invariants at Snapdeal). I explicitly{' '}
              <strong className="font-semibold text-foreground">
                delegate day-to-day implementation, local component design, and sprint execution
              </strong>{' '}
              to senior engineers and technical leads.
            </p>
          </div>
          <OperatingRule rule="Stay close to irreversible decisions and failure modes; get out of the way on reversible execution." />
        </section>

        {/* 02 */}
        <section id="build-for-predictability" className="scroll-mt-24 py-10 sm:py-12">
          <p className="metric text-sm font-medium text-primary">02</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            Build for Predictability — Systems Beat Heroics
          </h2>
          <p className="mt-4 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-snug text-foreground sm:text-xl">
            Late-night incident saves and crunch sprints are symptoms of missing engineering leverage, not
            evidence of a strong team.
          </p>
          <div className="mt-6 max-w-[72ch] space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            <ul className="space-y-3">
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                At Acko, replaced reactive partner firefighting with structural fixes: cut p99 latency from{' '}
                <strong className="font-semibold text-foreground">~500 ms to &lt;200 ms</strong> at{' '}
                <strong className="font-semibold text-foreground">99.9% uptime</strong> (
                <code className="metric text-[0.85em]">~2K RPS</code>,{' '}
                <code className="metric text-[0.85em]">60M+ transactions/month</code>) and reduced on-call
                load from <strong className="font-semibold text-foreground">300+ to &lt;40 tickets/month</strong>{' '}
                within a quarter — and sustained it.
              </li>
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                Eliminated engineering release bottlenecks by moving pricing and business rules into validated
                configuration across <strong className="font-semibold text-foreground">30+ workflows</strong>,
                cutting partner launch time from{' '}
                <strong className="font-semibold text-foreground">~1 week to ~2 hours</strong> without
                deployments.
              </li>
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                Enforced lightweight RFC/design reviews, automated testing gates, and data-driven
                retrospectives so high-stakes launches shipped at a sustainable pace.
              </li>
            </ul>
          </div>
          <OperatingRule rule="Invest in operational stability and self-serve architecture first; predictable velocity follows." />
        </section>

        {/* 03 */}
        <section id="invest-in-the-craft" className="scroll-mt-24 py-10 sm:py-12">
          <p className="metric text-sm font-medium text-primary">03</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            Invest in the Craft — AI Velocity With Non-Negotiable Guardrails
          </h2>
          <p className="mt-4 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-snug text-foreground sm:text-xl">
            Adopting modern engineering practices — including AI-assisted development — requires structured
            change management, not top-down mandates or relaxed quality bars.
          </p>
          <div className="mt-6 max-w-[72ch] space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            <p>
              At Acko, moved a 20-engineer group running regulated insurance platforms from uneven
              experimentation to consistent AI-assisted delivery in three deliberate steps:
            </p>
            <ol className="space-y-2.5 rounded-lg border border-border bg-card p-4 sm:p-5">
              <li className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                <span className="metric text-xs font-medium text-primary pt-1">01</span>
                <span>
                  Started with high-leverage, low-risk surfaces (test generation, boilerplate scaffolding,
                  repetitive integration work).
                </span>
              </li>
              <li className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                <span className="metric text-xs font-medium text-primary pt-1">02</span>
                <span>
                  Paired early adopters with skeptical senior engineers to build shared, codebase-grounded
                  prompting and review norms.
                </span>
              </li>
              <li className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                <span className="metric text-xs font-medium text-primary pt-1">03</span>
                <span>
                  Kept one bar non-negotiable:{' '}
                  <strong className="font-semibold text-foreground">
                    human design reviews, human code reviews, and automated testing gates
                  </strong>{' '}
                  remained mandatory for production.
                </span>
              </li>
            </ol>
            <p>
              <strong className="font-semibold text-foreground">Outcome:</strong> Cut delivery cycle time by{' '}
              <strong className="font-semibold text-foreground">~30%</strong> across the engineering group
              while sustaining <strong className="font-semibold text-foreground">99.9% uptime</strong>,{' '}
              <strong className="font-semibold text-foreground">&lt;200 ms p99 latency</strong>, and{' '}
              <strong className="font-semibold text-foreground">&lt;40 monthly on-call tickets</strong>.
            </p>
            <p>
              <strong className="font-semibold text-foreground">Continued practice:</strong> Carried that
              same guardrail-first philosophy into open source by building{' '}
              <a
                href="https://github.com/ankul01/agent-factory"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-link underline-offset-4 hover:underline"
              >
                Agent Factory
                <ArrowUpRight aria-hidden className="size-3.5" />
              </a>{' '}
              (v1.0+), a Python + GitHub Actions multi-agent SDLC pipeline (
              <code className="metric text-[0.85em]">plan → human approval → code → AI review</code>) with{' '}
              <code className="metric text-[0.85em]">~40 tasks</code> and{' '}
              <code className="metric text-[0.85em]">~275 PRs</code> delivered.{' '}
              <Link
                href="/projects/agent-factory"
                className="font-medium text-link underline-offset-4 hover:underline"
              >
                Read deep dive →
              </Link>
            </p>
          </div>
          <OperatingRule rule="Speed without review and test gates creates rework; pair new tools with fail-closed quality bars." />
        </section>

        {/* 04 */}
        <section id="teams-compound" className="scroll-mt-24 py-10 sm:py-12">
          <p className="metric text-sm font-medium text-primary">04</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            Teams Compound — Scale Through Charters &amp; Lead Coaching
          </h2>
          <p className="mt-4 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-snug text-foreground sm:text-xl">
            Growing past a single squad into a multi-team org without becoming a single point of failure
            requires clear domain charters and deliberate lead development.
          </p>
          <div className="mt-6 max-w-[72ch] space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            <ul className="space-y-3">
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                At Acko, scaled engineering capability from{' '}
                <strong className="font-semibold text-foreground">
                  1 team (8 engineers) to 3 product-aligned teams (20 engineers)
                </strong>{' '}
                across backend and UI; earlier led{' '}
                <strong className="font-semibold text-foreground">3 teams (12+ engineers)</strong> at
                Snapdeal across checkout, payments, OMS, and refunds.
              </li>
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                <strong className="font-semibold text-foreground">Hiring bar:</strong> Attracted strong
                Bengaluru engineers by pitching genuine platform ownership and evaluating candidates on real
                architecture trade-offs and operational debugging rather than textbook drills.
              </li>
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                <strong className="font-semibold text-foreground">Org design &amp; coaching:</strong>{' '}
                Organized around vertical, product-aligned charters so teams owned outcomes end to end, and
                intentionally coached senior engineers into technical-lead ownership so architecture and
                delivery scaled beyond one manager.
              </li>
            </ul>
          </div>
          <OperatingRule rule="Structure teams around clear domain boundaries and grow technical leads so ownership compounds across squads." />
        </section>

        {/* 05 */}
        <section id="own-the-outcome" className="scroll-mt-24 py-10 sm:py-12">
          <p className="metric text-sm font-medium text-primary">05</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            Own the Outcome — Align Architecture With Commercial Reality
          </h2>
          <p className="mt-4 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-snug text-foreground sm:text-xl">
            Engineering leadership owns business impact, stakeholder trust, and operational follow-through —
            not just closed tickets.
          </p>
          <div className="mt-6 max-w-[72ch] space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            <ul className="space-y-3">
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                At Acko, pushed back on repeated custom partner integrations, aligned Product, Business, and
                Risk stakeholders on a shared platform bet, proved it with one anchor partner first, and scaled
                it across <strong className="font-semibold text-foreground">100+ partners</strong> to enable
                a <strong className="font-semibold text-foreground">~$35M revenue line</strong>.
              </li>
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                Partnered with Product, Business, and engineering leadership on quarterly roadmaps, commercial
                commitments, dependency sequencing, and scope trade-offs across all 3 teams — and adopted a
                reusable, provider-swappable{' '}
                <strong className="font-semibold text-foreground">AI fraud-detection framework</strong>{' '}
                across 2 product lines to balance speed to market with vendor leverage.
              </li>
              <li className="relative pl-5">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                At Snapdeal, owned end-to-end purchase-path integrity at{' '}
                <strong className="font-semibold text-foreground">~10K RPS</strong>, pairing idempotency and
                reconciliation with dynamic failover to lift prepaid conversion{' '}
                <strong className="font-semibold text-foreground">3.5x</strong>.
              </li>
            </ul>
          </div>
          <OperatingRule rule="Own the commercial trade-off, the failure mode, and the escalation — not just the engineering slice." />
        </section>

        {/* 06: Operating Cadence */}
        <section id="operating-cadence" className="scroll-mt-24 pt-10 sm:pt-12">
          <p className="eyebrow">First 90 days</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            My Operating Cadence
          </h2>
          <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            The concrete weekly and quarterly mechanisms I establish to keep architecture sharp, operations
            calm, and delivery aligned with business priorities.
          </p>

          <dl className="card-surface mt-6 grid overflow-hidden sm:grid-cols-2">
            {cadenceItems.map((item) => (
              <div key={item.title} className="-mt-px -ml-px border-t border-l border-border p-6">
                <dt className="text-[0.9375rem] font-semibold text-foreground">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </Layout>
  );
}
