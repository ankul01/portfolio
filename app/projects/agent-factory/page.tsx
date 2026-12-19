import type { Metadata } from 'next';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { Fragment } from 'react';
import Layout from '@/components/Layout';

export const metadata: Metadata = {
  title: 'Agent Factory — Governed Multi-Agent SDLC Pipeline | Ankul Choudhry',
  description:
    'Open-source Python + GitHub Actions multi-agent SDLC pipeline with fail-closed human approval gates, Tier 1 ($0 CI) + Tier 2 control plane: ~40 tasks and ~275 PRs shipped.',
  alternates: {
    canonical: '/projects/agent-factory/',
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

const pipelineStages = [
  { step: '01', title: 'Plan', detail: 'Draft scoped spec & plan', gate: false },
  { step: '02', title: 'Revise', detail: 'Refine edge cases & files', gate: false },
  { step: '03', title: 'Human Approval Gate', detail: 'Fail-closed sign-off', gate: true },
  { step: '04', title: 'Code Generation', detail: 'Scoped diff & tests', gate: false },
  { step: '05', title: 'AI PR Review & Guardrails', detail: 'CI, Gitleaks & lint', gate: false },
  { step: '06', title: 'Fix & Merge', detail: 'Iterate & land cleanly', gate: false },
];

export default function AgentFactoryPage() {
  const pageHeader = (
    <header className="border-b border-border pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-16">
      <div className="flex flex-wrap items-center gap-3">
        <p className="eyebrow">Open-source AI systems</p>
        <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          Shipped · Open Source · v1.0+
        </span>
      </div>
      <h1 className="mt-4 max-w-[26ch] text-3xl font-semibold text-foreground sm:text-5xl">
        Agent Factory — Governed Multi-Agent SDLC Pipeline
      </h1>
      <p className="mt-5 max-w-[66ch] text-base text-ink-secondary sm:text-[1.0625rem]">
        Most coding-agent demos optimize for raw code-generation speed and break on production governance.
        Agent Factory applies real engineering org controls — spec review, fail-closed human approval gates,
        protected paths, and automated PR review — to multi-agent software delivery.
      </p>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      {/* 1. Overview */}
      <section id="overview" className="scroll-mt-24">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/ankul01/agent-factory"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
          >
            View Repository on GitHub
            <ArrowUpRight aria-hidden className="size-4 opacity-80" />
          </a>
          <ul className="flex flex-wrap gap-2">
            {[
              '~40 Tasks Delivered',
              '~275 PRs Shipped',
              'Python + GitHub Actions',
              'Tier 1 ($0 CI) + Tier 2 Control Plane',
            ].map((stat) => (
              <li
                key={stat}
                className="metric inline-flex h-10 items-center rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground"
              >
                {stat}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Pipeline Architecture */}
      <section id="pipeline-architecture" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="How it works" title="Pipeline Architecture &amp; Visual Flow" />
        <p className="mb-6 max-w-[72ch] text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
          Splitting <strong className="font-semibold text-foreground">planning</strong> from{' '}
          <strong className="font-semibold text-foreground">code execution</strong> behind an explicit human
          approval gate prevents runaway agent diffs, scope creep, and review fatigue.
        </p>

        <figure className="card-surface p-5 sm:p-6">
          <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch lg:gap-0">
            {pipelineStages.map((stage, i) => (
              <Fragment key={stage.step}>
                <li
                  className={`min-w-0 flex-1 rounded-lg border p-3.5 ${
                    stage.gate
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface text-foreground'
                  }`}
                >
                  <p
                    className={`metric flex items-center gap-1.5 text-[0.6875rem] tracking-[0.06em] uppercase ${
                      stage.gate ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    }`}
                  >
                    {stage.gate ? <ShieldCheck aria-hidden className="size-3.5 shrink-0" /> : null}
                    {stage.step}
                  </p>
                  <p className="mt-1.5 text-[0.875rem] leading-snug font-semibold">{stage.title}</p>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      stage.gate ? 'text-primary-foreground/85' : 'text-ink-secondary'
                    }`}
                  >
                    {stage.detail}
                  </p>
                </li>
                {i < pipelineStages.length - 1 ? (
                  <li
                    aria-hidden
                    className="flex shrink-0 items-center justify-center text-border-strong lg:w-5"
                  >
                    <ArrowRight className="hidden size-3.5 lg:block" />
                    <ArrowDown className="size-3.5 lg:hidden" />
                  </li>
                ) : null}
              </Fragment>
            ))}
          </ol>
          <figcaption className="metric mt-4 text-center text-[0.6875rem] tracking-[0.05em] text-muted-foreground uppercase">
            Governed SDLC loop · fail-closed human approval before code generation
          </figcaption>
        </figure>
      </section>

      {/* 3. Two-Tier Architecture */}
      <section id="two-tier-architecture" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Architecture" title="Two-Tier Architecture" />

        <div className="card-surface grid overflow-hidden md:grid-cols-2">
          <div className="-mt-px -ml-px border-t border-l border-border p-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">Tier 1</span>
              <span className="metric rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-medium text-foreground">
                $0 CI Runner
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-foreground">
              $0 GitHub Actions Mode (Zero-Infrastructure Runner)
            </h3>
            <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
              <li className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                Reusable GitHub Actions workflows + automated{' '}
                <code className="metric text-[0.85em]">install.sh</code> bootstrapper so any repository can
                adopt the pipeline with zero hosted server cost.
              </li>
              <li className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                Supports multi-model stage routing (decoupling model providers from workflow logic) alongside
                branch protection, Gitleaks secret scanning, and protected-path guardrails.
              </li>
            </ul>
          </div>

          <div className="-mt-px -ml-px border-t border-l border-border p-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">Tier 2</span>
              <span className="metric rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-medium text-foreground">
                Orchestration UI
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-foreground">
              Control Plane Dashboard (Full-Stack Orchestration)
            </h3>
            <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
              <li className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                Built with <strong className="font-semibold text-foreground">Next.js, Drizzle ORM, Neon Postgres, and Vercel</strong>{' '}
                to manage requirements, track stage state, surface human approval workflows, and coordinate
                runs across repositories.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-border border-l-2 border-l-primary bg-surface px-5 py-4">
          <p className="eyebrow text-primary">Architectural Trade-off</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            Keeping Tier 1 completely self-contained and <code className="metric text-[0.85em]">$0</code>
            -runnable ensures repositories stay resilient with a clean fallback even when the Tier 2 control
            plane is offline or unnecessary for small repos.
          </p>
        </div>
      </section>

      {/* 4. Governance & Guardrails */}
      <section id="governance-and-guardrails" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Production controls" title="Design Trade-Offs &amp; Production Guardrails" />
        <ol className="divide-y divide-border border-y border-border">
          <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] py-5">
            <span className="metric pt-0.5 text-sm text-muted-foreground">01</span>
            <div>
              <h3 className="text-base font-semibold tracking-normal text-foreground">
                Fail-Closed Human Gates
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                Agents cannot jump from requirement to code without explicit human sign-off on the
                implementation plan.
              </p>
            </div>
          </li>
          <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] py-5">
            <span className="metric pt-0.5 text-sm text-muted-foreground">02</span>
            <div>
              <h3 className="text-base font-semibold tracking-normal text-foreground">
                Protected Paths &amp; Secret Auditing
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                Critical workflow files, branch rules, and secrets are guarded (including automated secret
                scanning with Gitleaks) so autonomous coding PRs cannot weaken their own guardrails.
              </p>
            </div>
          </li>
          <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] py-5">
            <span className="metric pt-0.5 text-sm text-muted-foreground">03</span>
            <div>
              <h3 className="text-base font-semibold tracking-normal text-foreground">
                Model Decoupling
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                Separating workflow orchestration from specific LLM backends prevents vendor lock-in as models
                evolve.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* 5. Outcomes & Lessons */}
      <section id="outcomes-and-lessons" className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label="Proof & learnings" title="Measured Outcomes &amp; Engineering Takeaways" />

        <div className="card-surface p-5 sm:p-6">
          <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
            <span>
              Delivered <strong>~40 tasks</strong> and <strong>~275 PRs</strong>, dogfooded end-to-end
              across real Python/FastAPI, Spring Boot, and Next.js repositories — including running Agent
              Factory&apos;s own release iterations through the pipeline.
            </span>
          </p>

          <div className="mt-5 border-t border-border pt-5">
            <p className="eyebrow mb-3">3 Candid Lessons Learned on Agent Reliability</p>
            <ol className="space-y-3">
              <li className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                <strong className="font-semibold text-foreground">
                  Spec quality dominates model quality:
                </strong>{' '}
                Ambiguous requirements multiply downstream review churn far more than model differences.
              </li>
              <li className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                <strong className="font-semibold text-foreground">
                  Bounded diffs beat giant autonomous PRs:
                </strong>{' '}
                Scoped tasks with strict test/lint gates yield dramatically higher merge rates than
                open-ended prompts.
              </li>
              <li className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                <strong className="font-semibold text-foreground">
                  Governance must live in CI, not prompts:
                </strong>{' '}
                Prompt instructions drift; enforceable repository rules, protected paths, and automated PR
                checks do not.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Exploration Lab (In Design) */}
      <section
        id="exploration-lab"
        className="mt-14 scroll-mt-24 rounded-xl border border-dashed border-border-strong bg-surface p-5 sm:mt-16 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-xl font-semibold text-ink-secondary">Exploration Lab</h2>
          <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            In Design
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground italic">
          Architecture &amp; design-phase explorations — not yet shipped.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-lg border border-border bg-background p-5">
            <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              In Design
            </span>
            <h3 className="mt-3 text-base font-semibold tracking-normal text-foreground">
              Offline Mobile Voice Assistant
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              Privacy-first, offline-capable cross-app mobile voice assistant architecture exploring local
              automatic speech recognition and translation models with zero cloud audio dependency.
            </p>
          </article>

          <article className="rounded-lg border border-border bg-background p-5">
            <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              In Design
            </span>
            <h3 className="mt-3 text-base font-semibold tracking-normal text-foreground">
              Automated Email Agent
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              Human-in-the-loop email triage and drafting workflow architecture focused on strict permission
              boundaries, auditability, and fail-closed send controls.
            </p>
          </article>
        </div>
      </section>
    </Layout>
  );
}
