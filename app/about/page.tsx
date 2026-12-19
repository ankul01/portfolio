import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, FileText } from 'lucide-react';
import Layout from '@/components/Layout';
import { CopyEmailButton } from '@/components/CopyEmailButton';

export const metadata: Metadata = {
  title: 'Experience & Background — Ankul Choudhry',
  description:
    '15 years in software engineering and 6+ years leading engineering teams across Acko (20 engineers, 100+ partners), Snapdeal (~10K RPS payments), and Nagarro.',
  alternates: {
    canonical: '/about/',
  },
};

function SectionHeading({ label, title }: { label?: string; title: string }) {
  return (
    <div className="mb-5">
      {label ? <p className="eyebrow mb-2">{label}</p> : null}
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
    </div>
  );
}

function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, idx) => (
        <li key={idx} className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
          <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
          {item}
        </li>
      ))}
    </ul>
  );
}

const buttonPrimary =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors duration-150 hover:bg-primary-hover';

const buttonOutline =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium whitespace-nowrap text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface';

export default function AboutPage() {
  const pageHeader = (
    <header className="border-b border-border pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-16">
      <p className="eyebrow">Experience &amp; background</p>
      <h1 className="mt-4 max-w-[24ch] text-3xl font-semibold text-foreground sm:text-5xl">
        Ankul Choudhry — Engineering Leader
      </h1>
      <div className="mt-5 max-w-[68ch] space-y-4 text-base text-ink-secondary sm:text-[1.0625rem]">
        <p>
          15 years in software engineering and 6+ years in engineering management, building reusable,
          regulated platforms across payments, embedded insurance, and AI-assisted delivery — turning fragile
          custom integrations into self-serve, high-reliability systems.
        </p>
        <p>
          Progressed from individual contributor to technical lead to Senior Engineering Manager leading
          multi-team, product-aligned organizations (up to 3 teams / 20 engineers), pairing architectural
          judgment with operational discipline and predictable execution.
        </p>
      </div>
    </header>
  );

  const technicalGroups = [
    {
      title: 'Engineering Leadership',
      items: [
        'Roadmap planning',
        'Org design',
        'Hiring & coaching',
        'Build vs. buy',
        'Architecture trade-offs',
        'Design & test gates',
      ],
    },
    {
      title: 'Platforms & Architecture',
      items: [
        'Distributed systems',
        'Microservices',
        'REST APIs',
        'Event-driven architecture',
        'Cloud-native AWS',
        'Configurable workflows',
      ],
    },
    {
      title: 'Payments & Reliability',
      items: [
        'Multi-gateway routing & failover',
        'Idempotency',
        'Reconciliation',
        'UPI',
        'Closed wallets',
        'High availability',
        'PCI compliance',
      ],
    },
    {
      title: 'Languages, Data & AI',
      items: [
        'Java',
        'Spring Boot',
        'Python',
        'Kafka',
        'PostgreSQL',
        'MySQL',
        'Redis',
        'AWS',
        'GitHub Actions',
        'AI agent orchestration',
        'AI-assisted development',
      ],
    },
  ];

  return (
    <Layout header={pageHeader} prose={false}>
      <section id="background" className="scroll-mt-24">
        <SectionHeading label="Foundation" title="Background" />
        <div className="card-surface px-5 py-4 sm:px-6">
          <p className="text-[0.9375rem] text-ink-secondary">
            <strong className="font-semibold text-foreground">Education:</strong> Master of Computer
            Applications (MCA), NIT Tiruchirappalli,{' '}
            <span className="metric text-xs text-muted-foreground">2008 – 2011</span>
          </p>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Timeline" title="Experience" />

        <ol className="relative space-y-8 border-l border-border pl-5 sm:pl-8">
          {/* Acko */}
          <li className="relative">
            <span
              aria-hidden
              className="absolute top-2 -left-[25px] size-[9px] rounded-full border-2 border-background bg-primary ring-1 ring-primary sm:-left-[37px]"
            />
            <article className="card-surface overflow-hidden">
              <header className="border-b border-border bg-surface px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold text-foreground">
                    Acko
                    <span className="ml-2 text-sm font-normal tracking-normal text-muted-foreground">
                      Bengaluru
                    </span>
                  </h3>
                  <p className="metric text-xs text-muted-foreground">Dec 2022 – Jun 2026</p>
                </div>
              </header>

              <div className="divide-y divide-border px-5 sm:px-6">
                {/* Senior EM */}
                <div className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-base font-semibold text-foreground">Senior Engineering Manager</h4>
                    <span className="metric text-xs text-muted-foreground">Oct 2025 – Jun 2026</span>
                  </div>
                  <div className="mt-3 rounded-md border-l-2 border-primary bg-surface px-4 py-3">
                    <p className="eyebrow">Scope</p>
                    <p className="mt-1 text-[0.9375rem] text-foreground">
                      Led multi-team backend and UI engineering across{' '}
                      <strong>3 product-aligned teams (20 engineers)</strong> building shared embedded insurance
                      platforms across lending, travel, electronics, and life.
                    </p>
                  </div>
                  <div className="mt-4">
                    <BulletList
                      items={[
                        <>
                          Partnered with Product, Business, and engineering leadership on quarterly roadmaps,
                          commercial commitments, dependency sequencing, and scope trade-offs across
                          product-aligned teams.
                        </>,
                        <>
                          Delivered a reusable, provider-swappable{' '}
                          <strong className="font-semibold text-foreground">AI fraud-detection platform</strong>{' '}
                          with partner-specific configuration; adopted across 2 product lines.
                        </>,
                        <>
                          Cut delivery cycle time by{' '}
                          <strong className="font-semibold text-foreground">~30%</strong> across the engineering
                          group through AI-assisted development while keeping human code reviews, design reviews,
                          and automated testing gates non-negotiable.
                        </>,
                        <>
                          Sustained production reliability at{' '}
                          <strong className="font-semibold text-foreground">
                            ~2K RPS and 60M+ transactions/month
                          </strong>{' '}
                          (<code className="metric text-[0.85em]">&lt;200 ms</code> p99 latency,{' '}
                          <code className="metric text-[0.85em]">99.9%</code> uptime,{' '}
                          <code className="metric text-[0.85em]">&lt;40</code> on-call tickets/month) while
                          owning hiring, coaching, and technical bar-raising across all 3 teams.
                        </>,
                      ]}
                    />
                  </div>
                </div>

                {/* EM */}
                <div className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-base font-semibold text-foreground">Engineering Manager</h4>
                    <span className="metric text-xs text-muted-foreground">Dec 2022 – Sep 2025</span>
                  </div>
                  <div className="mt-3 rounded-md border-l-2 border-border-strong bg-surface px-4 py-3">
                    <p className="eyebrow">Scope</p>
                    <p className="mt-1 text-[0.9375rem] text-foreground">
                      Built and scaled backend and UI engineering for Acko&apos;s shared partner platforms,
                      growing capability from <strong>1 team (8 engineers)</strong> toward 3 product-aligned
                      teams (20 engineers).
                    </p>
                  </div>
                  <div className="mt-4">
                    <BulletList
                      items={[
                        <>
                          Chose a shared platform over repeated custom integrations — aligned business and risk
                          stakeholders, proved the model with one partner, and standardized APIs,
                          authentication, and configuration across{' '}
                          <strong className="font-semibold text-foreground">100+ partners</strong> to enable a{' '}
                          <strong className="font-semibold text-foreground">~$35M revenue line</strong>.
                        </>,
                        <>
                          Built self-service onboarding across{' '}
                          <strong className="font-semibold text-foreground">30+ workflows</strong>, cutting
                          partner launch time from{' '}
                          <strong className="font-semibold text-foreground">~1 week to ~2 hours</strong> without
                          deployments by moving pricing and business rules into configuration.
                        </>,
                        <>
                          Led a platform reliability turnaround at{' '}
                          <strong className="font-semibold text-foreground">
                            ~2K RPS and 60M+ transactions/month
                          </strong>
                          : reduced p99 latency from{' '}
                          <strong className="font-semibold text-foreground">~500 ms to &lt;200 ms</strong> at{' '}
                          <strong className="font-semibold text-foreground">99.9% uptime</strong>, and cut
                          on-call tickets from{' '}
                          <strong className="font-semibold text-foreground">300+ to &lt;40/month</strong> within a
                          quarter, sustaining the improvement.
                        </>,
                        <>
                          Launched a new <strong className="font-semibold text-foreground">Life Insurance</strong>{' '}
                          line of business from scratch, delivered a multi-brand dealer POS platform with
                          real-time settlement, and led zero-downtime migrations to a unified core platform.
                        </>,
                      ]}
                    />
                  </div>
                </div>
              </div>
            </article>
          </li>

          {/* Snapdeal */}
          <li className="relative">
            <span
              aria-hidden
              className="absolute top-2 -left-[25px] size-[9px] rounded-full border-2 border-background bg-border-strong ring-1 ring-border-strong sm:-left-[37px]"
            />
            <article className="card-surface overflow-hidden">
              <header className="border-b border-border bg-surface px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold text-foreground">
                    Snapdeal
                    <span className="ml-2 text-sm font-normal tracking-normal text-muted-foreground">
                      Gurgaon
                    </span>
                  </h3>
                  <p className="metric text-xs text-muted-foreground">Jan 2018 – Nov 2022</p>
                </div>
              </header>

              <div className="divide-y divide-border px-5 sm:px-6">
                <div className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-base font-semibold text-foreground">
                      Engineering Manager (EM1 → EM2)
                    </h4>
                    <span className="metric text-xs text-muted-foreground">Apr 2020 – Nov 2022</span>
                  </div>
                  <div className="mt-3 rounded-md border-l-2 border-primary bg-surface px-4 py-3">
                    <p className="eyebrow">Scope</p>
                    <p className="mt-1 text-[0.9375rem] text-foreground">
                      Led <strong>3 teams (12+ engineers)</strong> across backend and frontend for checkout,
                      payments, order management, and returns/refunds at <strong>~10K RPS</strong>.
                    </p>
                  </div>
                  <div className="mt-4">
                    <BulletList
                      items={[
                        <>
                          Re-architected dynamic payment routing around live gateway success rates with
                          automatic failover, idempotency, and reconciliation — lifting{' '}
                          <strong className="font-semibold text-foreground">prepaid conversion 3.5x</strong>.
                        </>,
                        <>
                          Decoupled checkout from the storefront to enable independent releases and isolate
                          failure blast radius during peak flash sales.
                        </>,
                        <>
                          Delivered{' '}
                          <strong className="font-semibold text-foreground">UPI collect and intent</strong> flows
                          (<strong className="font-semibold text-foreground">+~2% prepaid conversion lift</strong>)
                          and integrated external wallets via aggregator gateways.
                        </>,
                        <>
                          Built a <strong className="font-semibold text-foreground">closed wallet</strong> for
                          near-instant cash-on-delivery refunds and campaign credits; coached engineers into
                          senior and technical-lead roles.
                        </>,
                      ]}
                    />
                  </div>
                </div>

                <div className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-base font-semibold text-foreground">Lead Software Engineer</h4>
                    <span className="metric text-xs text-muted-foreground">Jan 2018 – Mar 2020</span>
                  </div>
                  <div className="mt-4">
                    <BulletList
                      items={[
                        <>
                          Owned technical design for checkout and payment platforms; built a{' '}
                          <strong className="font-semibold text-foreground">PCI-compliant vault</strong> for
                          payment-gateway keys and owned application security across payment workflows.
                        </>,
                      ]}
                    />
                  </div>
                </div>
              </div>
            </article>
          </li>

          {/* Nagarro */}
          <li className="relative">
            <span
              aria-hidden
              className="absolute top-2 -left-[25px] size-[9px] rounded-full border-2 border-background bg-border-strong ring-1 ring-border-strong sm:-left-[37px]"
            />
            <article className="card-surface overflow-hidden">
              <header className="border-b border-border bg-surface px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold text-foreground">
                    Nagarro
                    <span className="ml-2 text-sm font-normal tracking-normal text-muted-foreground">
                      Gurgaon
                    </span>
                  </h3>
                  <p className="metric text-xs text-muted-foreground">Aug 2011 – Dec 2017</p>
                </div>
              </header>

              <div className="px-5 py-5 sm:px-6">
                <p className="text-base font-semibold text-foreground">
                  Software Developer → Technical Lead
                </p>
                <div className="mt-4">
                  <BulletList
                    items={[
                      <>
                        Owned framework, application security, and database design for the{' '}
                        <strong className="font-semibold text-foreground">ASSA ABLOY</strong> distributor
                        platform across web and mobile fulfillment workflows.
                      </>,
                      <>
                        Built production systems for <strong className="font-semibold text-foreground">NetEnt</strong>,{' '}
                        <strong className="font-semibold text-foreground">Lufthansa Group</strong>, and{' '}
                        <strong className="font-semibold text-foreground">Amway Global</strong> across{' '}
                        <strong className="font-semibold text-foreground">100+ countries</strong>, including
                        XML/JSON ingestion pipelines and data-conversion APIs.
                      </>,
                      <>
                        Mentored <strong className="font-semibold text-foreground">5+ engineers</strong> and
                        owned cross-product architecture as technical lead.
                      </>,
                    ]}
                  />
                </div>
              </div>
            </article>
          </li>
        </ol>
      </section>

      <section id="open-source-ai" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Systems Engineering" title="Open-Source & AI Systems" />

        <div className="card-surface card-hover p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href="https://github.com/ankul01/agent-factory"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-lg font-semibold text-foreground transition-colors hover:text-link"
            >
              Agent Factory
              <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
            </a>
            <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              Shipped · Open Source · v1.0+
            </span>
          </div>

          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-secondary">
            Built an open-source <strong className="font-semibold text-foreground">Python + GitHub Actions</strong>{' '}
            multi-agent SDLC pipeline (<code className="metric text-[0.85em]">plan → human approval → code → AI review</code>)
            that has delivered <strong className="font-semibold text-foreground">~40 tasks and ~275 PRs</strong>{' '}
            across a <code className="metric text-[0.85em]">$0</code> Tier 1 CI runner and a Tier 2 control plane.{' '}
            <Link
              href="/projects/agent-factory"
              className="font-medium text-link underline-offset-4 hover:underline"
            >
              Read deep dive →
            </Link>
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
            <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              In Design
            </span>
            <p className="text-sm text-muted-foreground italic">
              Currently exploring (In Design): privacy-first offline mobile voice assistant and engineering
              manager agent — architecture/design phase only.
            </p>
          </div>
        </div>
      </section>

      <section id="leadership-impact" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Operating Mechanisms" title="Leadership Impact" />

        <div className="mb-5 rounded-xl border border-border border-l-2 border-l-primary bg-surface px-5 py-4">
          <p className="text-[0.9375rem] font-medium text-foreground">
            I don&apos;t just build systems — I build the teams that build systems.
          </p>
        </div>

        <dl className="card-surface grid overflow-hidden sm:grid-cols-2">
          <div className="-mt-px -ml-px border-t border-l border-border p-6">
            <dt className="text-[0.9375rem] font-semibold text-foreground">Org Topology &amp; Hiring Bar</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Structured product-aligned teams with clear domain charters; hired through architecture trade-off
              and operational debugging interviews; coached senior engineers into technical-lead ownership.
            </dd>
          </div>
          <div className="-mt-px -ml-px border-t border-l border-border p-6">
            <dt className="text-[0.9375rem] font-semibold text-foreground">
              Commercial &amp; Stakeholder Alignment
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Partnered with Product, Business, Risk, and Compliance on quarterly roadmaps, dependency sequencing,
              and build-vs-buy trade-offs in regulated domains.
            </dd>
          </div>
          <div className="-mt-px -ml-px border-t border-l border-border p-6">
            <dt className="text-[0.9375rem] font-semibold text-foreground">Operational Rigor</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Replaced reactive firefighting with lightweight RFC/design reviews, automated testing gates, and
              clear SLO ownership.
            </dd>
          </div>
          <div className="-mt-px -ml-px border-t border-l border-border p-6">
            <dt className="text-[0.9375rem] font-semibold text-foreground">AI Engineering Governance</dt>
            <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Scaled AI-assisted workflows across regulated platforms without sacrificing code quality, security,
              or production uptime.
            </dd>
          </div>
        </dl>
      </section>

      <section id="how-i-lead" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Principles" title="How I Lead" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card-surface p-5">
            <h3 className="text-[0.9375rem] font-semibold tracking-normal text-foreground">Stay Technical</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              The best engineering leaders never fully step away from the code and architecture. I participate in
              design reviews, contribute to critical components, and ensure I understand our systems deeply enough
              to make sound organizational decisions.
            </p>
          </div>
          <div className="card-surface p-5">
            <h3 className="text-[0.9375rem] font-semibold tracking-normal text-foreground">
              Build for Predictability
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Heroic efforts are a sign of broken systems. I focus on building teams and processes that deliver
              reliably — sprint after sprint — without burning people out. Sustainable pace is a feature, not a
              compromise.
            </p>
          </div>
          <div className="card-surface p-5">
            <h3 className="text-[0.9375rem] font-semibold tracking-normal text-foreground">
              Invest in the Craft
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              I&apos;ve been exploring AI-assisted development workflows, and we&apos;ve seen measurable reduction
              in development cycle time. The tools are changing fast, and staying curious about them matters. I
              encourage my teams to experiment and adopt what works.
            </p>
          </div>
          <div className="card-surface p-5">
            <h3 className="text-[0.9375rem] font-semibold tracking-normal text-foreground">Teams Compound</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Individual heroics don&apos;t scale. I spend a lot of time thinking about team design, hiring, and
              creating environments where engineers can do their best work. When you invest in the right people
              and give them the right context, the results compound over time.
            </p>
          </div>
        </div>
      </section>

      <section id="technical-depth" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Skills" title="Technical Depth" />

        <div className="grid gap-4 sm:grid-cols-2">
          {technicalGroups.map((group) => (
            <div key={group.title} className="card-surface p-5">
              <h3 className="text-[0.9375rem] font-semibold tracking-normal text-foreground">
                {group.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-surface px-2 py-0.5 text-[0.8125rem] text-ink-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="connect" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Contact" title="Let's Connect" />

        <div className="card-surface p-6 sm:p-8">
          <p className="metric text-xs text-muted-foreground">
            Open to Engineering Manager and Senior Engineering Manager roles — Bengaluru or remote
          </p>
          <p className="mt-3 text-[0.9375rem] text-ink-secondary">
            If you&apos;re building something ambitious and looking for an engineering leader who stays close
            to the tech, I&apos;d love to hear from you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/Ankul_Choudhry_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonPrimary}
            >
              <FileText aria-hidden className="size-4" />
              Download Resume (PDF)
            </a>
            <CopyEmailButton />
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
        </div>
      </section>
    </Layout>
  );
}
