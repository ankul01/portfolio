import type { Metadata } from 'next';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  LayoutDashboard,
  Rocket,
  ShieldCheck,
  Workflow,
  Zap,
} from 'lucide-react';
import { Fragment } from 'react';
import Layout from '@/components/Layout';
import { RichText } from '@/components/RichText';
import { getAgentFactoryContent, type CapabilityIconName } from '@/lib/content';

const af = getAgentFactoryContent();

const capabilityIcons: Record<CapabilityIconName, typeof Workflow> = {
  workflow: Workflow,
  'shield-check': ShieldCheck,
  layers: Layers,
  zap: Zap,
  'layout-dashboard': LayoutDashboard,
  rocket: Rocket,
};

export const metadata: Metadata = {
  title: af.metadata.title,
  description: af.metadata.description,
  alternates: {
    canonical: af.metadata.canonical,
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

function ScreenshotFrame({
  label,
  src,
  width,
  height,
  alt,
  caption,
}: {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_3px_rgba(15,23,42,0.06),0_8px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-2.5 border-b border-border bg-surface px-3 py-2.5 sm:px-4">
        <span className="flex gap-1" aria-hidden>
          <span className="size-2 rounded-full bg-border-strong/60" />
          <span className="size-2 rounded-full bg-border-strong/45" />
          <span className="size-2 rounded-full bg-border-strong/30" />
        </span>
        <span className="metric truncate text-[0.6875rem] tracking-[0.04em] text-muted-foreground uppercase">
          {label}
        </span>
      </div>
      <div className="bg-background p-1 sm:p-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          width={width}
          height={height}
          alt={alt}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="border-t border-border px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-secondary italic sm:px-5 sm:py-4 sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function AgentFactoryPage() {
  const pageHeader = (
    <header className="border-b border-border pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-16">
      <div className="flex flex-wrap items-center gap-3">
        <p className="eyebrow">{af.header.eyebrow}</p>
        <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          {af.header.statusBadge}
        </span>
      </div>
      <h1 className="mt-4 max-w-[26ch] text-3xl font-semibold text-foreground sm:text-5xl">
        {af.header.headline}
      </h1>
      <p className="mt-5 max-w-[66ch] text-base text-ink-secondary sm:text-[1.0625rem]">
        {af.header.intro}
      </p>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      {/* 1. Overview */}
      <section id={af.overview.id} className="scroll-mt-24">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={af.overview.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
          >
            {af.overview.repoLabel}
            <ArrowUpRight aria-hidden className="size-4 opacity-80" />
          </a>
          <ul className="flex flex-wrap gap-2">
            {af.overview.stats.map((stat) => (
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
      <section id={af.pipelineArchitecture.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading
          label={af.pipelineArchitecture.label}
          title={af.pipelineArchitecture.title}
        />
        <p className="mb-6 max-w-[72ch] text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
          <RichText value={af.pipelineArchitecture.introSegments} />
        </p>

        <figure className="card-surface p-5 sm:p-6">
          <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch lg:gap-0">
            {af.pipelineArchitecture.stages.map((stage, i) => (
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
                {i < af.pipelineArchitecture.stages.length - 1 ? (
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
            {af.pipelineArchitecture.caption}
          </figcaption>
        </figure>
      </section>

      {/* 3. Two-Tier Architecture */}
      <section id={af.twoTierArchitecture.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading
          label={af.twoTierArchitecture.label}
          title={af.twoTierArchitecture.title}
        />

        <div className="card-surface grid overflow-hidden md:grid-cols-2">
          {af.twoTierArchitecture.tiers.map((tier) => (
            <div key={tier.tierLabel} className="-mt-px -ml-px border-t border-l border-border p-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="eyebrow">{tier.tierLabel}</span>
                <span className="metric rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-medium text-foreground">
                  {tier.badge}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{tier.title}</h3>
              <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
                {tier.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary"
                  >
                    <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                    <RichText value={bullet} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-border border-l-2 border-l-primary bg-surface px-5 py-4">
          <p className="eyebrow text-primary">{af.twoTierArchitecture.tradeoff.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground">
            <RichText value={af.twoTierArchitecture.tradeoff.segments} />
          </p>
        </div>
      </section>

      {/* 4. System in Action */}
      <section id={af.systemInAction.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={af.systemInAction.label} title={af.systemInAction.title} />
        <p className="mb-8 max-w-[72ch] text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
          {af.systemInAction.intro}
        </p>

        <div className="space-y-10 sm:space-y-12">
          {af.systemInAction.screenshots.map((shot) => (
            <ScreenshotFrame key={shot.src} {...shot} />
          ))}
        </div>
      </section>

      {/* 5. Key Capabilities */}
      <section id={af.capabilities.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={af.capabilities.label} title={af.capabilities.title} />
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {af.capabilities.cards.map((card) => {
            const Icon = capabilityIcons[card.icon];
            return (
              <article key={card.index} className="flex flex-col bg-card p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="metric text-sm text-muted-foreground">{card.index}</span>
                  <Icon aria-hidden className="size-4 shrink-0 text-primary/80" />
                </div>
                <h3 className="mt-3 text-base font-semibold tracking-normal text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-secondary">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Governance & Guardrails */}
      <section id={af.governanceAndGuardrails.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading
          label={af.governanceAndGuardrails.label}
          title={af.governanceAndGuardrails.title}
        />
        <ol className="divide-y divide-border border-y border-border">
          {af.governanceAndGuardrails.items.map((item) => (
            <li key={item.number} className="grid grid-cols-[2.25rem_minmax(0,1fr)] py-5">
              <span className="metric pt-0.5 text-sm text-muted-foreground">{item.number}</span>
              <div>
                <h3 className="text-base font-semibold tracking-normal text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Outcomes & Lessons */}
      <section id={af.outcomesAndLessons.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading
          label={af.outcomesAndLessons.label}
          title={af.outcomesAndLessons.title}
        />

        <div className="card-surface p-5 sm:p-6">
          <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
            <span>
              <RichText value={af.outcomesAndLessons.summarySegments} boldClassName="" />
            </span>
          </p>

          <div className="mt-5 border-t border-border pt-5">
            <p className="eyebrow mb-3">{af.outcomesAndLessons.lessonsHeading}</p>
            <ol className="space-y-3">
              {af.outcomesAndLessons.lessons.map((lesson) => (
                <li
                  key={lesson.lead}
                  className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary"
                >
                  <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                  <strong className="font-semibold text-foreground">{lesson.lead}</strong> {lesson.detail}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Exploration Lab (In Design) */}
      <section
        id={af.explorationLab.id}
        className="mt-14 scroll-mt-24 rounded-xl border border-dashed border-border-strong bg-surface p-5 sm:mt-16 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-xl font-semibold text-ink-secondary">{af.explorationLab.title}</h2>
          <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {af.explorationLab.statusBadge}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground italic">{af.explorationLab.subtitle}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {af.explorationLab.cards.map((card) => (
            <article key={card.title} className="rounded-lg border border-border bg-background p-5">
              <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
                <span aria-hidden className="size-1.5 rounded-full bg-current" />
                {card.statusBadge}
              </span>
              <h3 className="mt-3 text-base font-semibold tracking-normal text-foreground">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{card.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
