import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { getHomeContent, getSiteContent } from '@/lib/content';

const site = getSiteContent();
const home = getHomeContent();

export const metadata: Metadata = {
  title: home.metadata.title,
  description: home.metadata.description,
  alternates: {
    canonical: home.metadata.canonical,
  },
};

const buttonPrimary =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors duration-150 hover:bg-primary-hover';

const buttonOutline =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium whitespace-nowrap text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface';

const textLink =
  'inline-flex items-center gap-1.5 text-sm font-medium text-link underline-offset-4 hover:underline';

export default function Home() {
  return (
    <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
      {/* Executive Hero */}
      <section className="pt-10 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-14">
        <p className="metric inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-ink-secondary">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-success" />
          {home.hero.eyebrowBadge}
        </p>
        <h1 className="mt-5 text-4xl font-semibold text-foreground sm:text-6xl lg:text-7xl">
          {home.hero.headline}
        </h1>
        <p className="mt-5 max-w-[54ch] text-lg leading-snug font-medium text-primary sm:text-xl">
          {home.hero.subtitle}
        </p>
        <div className="mt-4 max-w-[64ch] space-y-2 text-base text-ink-secondary sm:mt-5 sm:text-[1.0625rem]">
          <p>{home.hero.bio}</p>
          <p className="metric text-sm text-muted-foreground">{home.hero.experienceLine}</p>
        </div>

        {/* Primary CTA Row */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a
            href={site.resume.path}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonPrimary} col-span-2`}
          >
            <Download aria-hidden className="size-4" />
            {site.resume.heroCtaLabel}
          </a>
          <CopyEmailButton
            email={site.contact.email}
            className="col-span-2"
            label={site.contact.copyEmailLabel}
          />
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
      </section>

      {/* 4-Metric Executive Impact Strip */}
      <section aria-label="Executive impact">
        <dl className="card-surface grid grid-cols-1 overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {home.impactMetrics.map((metric) => (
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
            <p className="eyebrow">{home.flagshipProof.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
              {home.flagshipProof.heading}
            </h2>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {home.flagshipProof.cards.map((project) => (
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
            <p className="eyebrow">{home.leadershipBridge.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              {home.leadershipBridge.heading}
            </h2>
          </div>
          <Link href={home.leadershipBridge.ctaHref} className={`${textLink} group`}>
            {home.leadershipBridge.ctaLabel}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
        <div className="card-surface grid overflow-hidden md:grid-cols-3">
          {home.leadershipBridge.pillars.map((pillar) => (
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
            <p className="eyebrow min-w-0">{home.careerSnapshot.eyebrow}</p>
            <Link href={home.careerSnapshot.ctaHref} className={`${textLink} group`}>
              <span className="hidden sm:inline">{home.careerSnapshot.ctaDesktop}</span>
              <span className="sm:hidden">{home.careerSnapshot.ctaMobile}</span>
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <ol className="mt-7 grid gap-5 sm:grid-cols-3 sm:gap-0">
            {home.careerSnapshot.stops.map((stop, i) => (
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
          <p className="max-w-[54ch] text-sm text-ink-secondary">{site.footer.availabilityText}</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href={site.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                {site.contact.linkedinLabel}{' '}
                <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground" />
              </a>
            </li>
            <li>
              <a
                href={site.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                {site.contact.githubLabel}{' '}
                <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground" />
              </a>
            </li>
            <li>
              <a
                href={site.resume.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline-offset-4 hover:text-link hover:underline"
              >
                {site.resume.footerLabel}
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
