import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import Layout from '@/components/Layout';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { RichText } from '@/components/RichText';
import { getAboutContent, getSiteContent, type RichText as RichTextValue } from '@/lib/content';

const site = getSiteContent();
const about = getAboutContent();

export const metadata: Metadata = {
  title: about.metadata.title,
  description: about.metadata.description,
  alternates: {
    canonical: about.metadata.canonical,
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

function BulletList({ items }: { items: RichTextValue[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, idx) => (
        <li key={idx} className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-secondary">
          <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
          <RichText value={item} />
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
      <p className="eyebrow">{about.header.eyebrow}</p>
      <h1 className="mt-4 max-w-[24ch] text-3xl font-semibold text-foreground sm:text-5xl">
        {about.header.headline}
      </h1>
      <div className="mt-5 max-w-[68ch] space-y-4 text-base text-ink-secondary sm:text-[1.0625rem]">
        {about.header.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      <section id={about.background.id} className="scroll-mt-24">
        <SectionHeading label={about.background.label} title={about.background.title} />
        <div className="card-surface px-5 py-4 sm:px-6">
          <p className="text-[0.9375rem] text-ink-secondary">
            <strong className="font-semibold text-foreground">{about.background.educationLabel}</strong>{' '}
            {about.background.educationText}{' '}
            <span className="metric text-xs text-muted-foreground">{about.background.educationPeriod}</span>
          </p>
        </div>
      </section>

      <section id={about.experience.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={about.experience.label} title={about.experience.title} />

        <ol className="relative space-y-8 border-l border-border pl-5 sm:pl-8">
          {about.experience.companies.map((company) => (
            <li key={company.company} className="relative">
              <span
                aria-hidden
                className={`absolute top-2 -left-[25px] size-[9px] rounded-full border-2 border-background ring-1 sm:-left-[37px] ${
                  company.highlight ? 'bg-primary ring-primary' : 'bg-border-strong ring-border-strong'
                }`}
              />
              <article className="card-surface overflow-hidden">
                <header className="border-b border-border bg-surface px-5 py-4 sm:px-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold text-foreground">
                      {company.company}
                      <span className="ml-2 text-sm font-normal tracking-normal text-muted-foreground">
                        {company.location}
                      </span>
                    </h3>
                    <p className="metric text-xs text-muted-foreground">{company.period}</p>
                  </div>
                </header>

                {company.roles.length > 1 || company.roles[0]?.period ? (
                  <div className="divide-y divide-border px-5 sm:px-6">
                    {company.roles.map((role) => (
                      <div key={role.title} className="py-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="text-base font-semibold text-foreground">{role.title}</h4>
                          {role.period ? (
                            <span className="metric text-xs text-muted-foreground">{role.period}</span>
                          ) : null}
                        </div>
                        {role.scope ? (
                          <div
                            className={`mt-3 rounded-md border-l-2 bg-surface px-4 py-3 ${
                              role.scope.highlight ? 'border-primary' : 'border-border-strong'
                            }`}
                          >
                            <p className="eyebrow">Scope</p>
                            <p className="mt-1 text-[0.9375rem] text-foreground">
                              <RichText value={role.scope.segments} boldClassName="" />
                            </p>
                          </div>
                        ) : null}
                        <div className="mt-4">
                          <BulletList items={role.bullets} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="px-5 py-5 sm:px-6">
                    <p className="text-base font-semibold text-foreground">{company.roles[0].title}</p>
                    <div className="mt-4">
                      <BulletList items={company.roles[0].bullets} />
                    </div>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section id={about.openSourceAi.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={about.openSourceAi.label} title={about.openSourceAi.title} />

        <div className="card-surface card-hover p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={about.openSourceAi.project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-lg font-semibold text-foreground transition-colors hover:text-link"
            >
              {about.openSourceAi.project.name}
              <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
            </a>
            <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              {about.openSourceAi.project.statusBadge}
            </span>
          </div>

          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-secondary">
            <RichText value={about.openSourceAi.project.summarySegments} />
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
            <span className="metric inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-warning">
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              {about.openSourceAi.project.inDesignBadge}
            </span>
            <p className="text-sm text-muted-foreground italic">
              {about.openSourceAi.project.inDesignText}
            </p>
          </div>
        </div>
      </section>

      <section id={about.leadershipImpact.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={about.leadershipImpact.label} title={about.leadershipImpact.title} />

        <div className="mb-5 rounded-xl border border-border border-l-2 border-l-primary bg-surface px-5 py-4">
          <p className="text-[0.9375rem] font-medium text-foreground">{about.leadershipImpact.callout}</p>
        </div>

        <dl className="card-surface grid overflow-hidden sm:grid-cols-2">
          {about.leadershipImpact.items.map((item) => (
            <div key={item.title} className="-mt-px -ml-px border-t border-l border-border p-6">
              <dt className="text-[0.9375rem] font-semibold text-foreground">{item.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id={about.howILead.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={about.howILead.label} title={about.howILead.title} />

        <div className="grid gap-4 sm:grid-cols-2">
          {about.howILead.items.map((item) => (
            <div key={item.title} className="card-surface p-5">
              <h3 className="text-[0.9375rem] font-semibold tracking-normal text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id={about.technicalDepth.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={about.technicalDepth.label} title={about.technicalDepth.title} />

        <div className="grid gap-4 sm:grid-cols-2">
          {about.technicalDepth.groups.map((group) => (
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

      <section id={about.connect.id} className="scroll-mt-24 pt-12 sm:pt-16">
        <SectionHeading label={about.connect.label} title={about.connect.title} />

        <div className="card-surface p-6 sm:p-8">
          <p className="metric text-xs text-muted-foreground">{about.connect.availabilityNote}</p>
          <p className="mt-3 text-[0.9375rem] text-ink-secondary">{about.connect.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonPrimary}
            >
              <FileText aria-hidden className="size-4" />
              {site.resume.heroCtaLabel}
            </a>
            <CopyEmailButton email={site.contact.email} />
            <a
              href={site.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonOutline}
            >
              {site.contact.linkedinLabel} <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
            </a>
            <a
              href={site.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonOutline}
            >
              {site.contact.githubLabel} <ArrowUpRight aria-hidden className="size-4 text-muted-foreground" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
