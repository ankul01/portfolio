import type { Metadata } from 'next';
import Layout from '@/components/Layout';
import { RichText } from '@/components/RichText';
import { getLeadershipContent } from '@/lib/content';

const leadership = getLeadershipContent();

export const metadata: Metadata = {
  title: leadership.metadata.title,
  description: leadership.metadata.description,
  alternates: {
    canonical: leadership.metadata.canonical,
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

export default function LeadershipPrinciplesPage() {
  const pageHeader = (
    <header className="border-b border-border pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-16">
      <p className="eyebrow">{leadership.header.eyebrow}</p>
      <h1 className="mt-4 max-w-[24ch] text-3xl font-semibold text-foreground sm:text-5xl">
        {leadership.header.headline}
      </h1>
      <p className="mt-5 max-w-[66ch] text-base text-ink-secondary sm:text-[1.0625rem]">
        {leadership.header.intro}
      </p>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      <div className="divide-y divide-border">
        {leadership.principles.map((principle) => (
          <section key={principle.id} id={principle.id} className="scroll-mt-24 py-10 first:pt-0 sm:py-12">
            <p className="metric text-sm font-medium text-primary">{principle.number}</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">{principle.title}</h2>
            <p className="mt-4 max-w-[62ch] border-l-2 border-primary pl-4 text-lg leading-snug text-foreground sm:text-xl">
              {principle.thesis}
            </p>
            <div className="mt-6 max-w-[72ch] space-y-4 text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
              {principle.paragraphs?.map((para, idx) => (
                <p key={idx}>
                  <RichText value={para} />
                </p>
              ))}

              {principle.bullets ? (
                <ul className="space-y-3">
                  {principle.bullets.map((bullet, idx) => (
                    <li key={idx} className="relative pl-5">
                      <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong" />
                      <RichText value={bullet} />
                    </li>
                  ))}
                </ul>
              ) : null}

              {principle.stepIntro ? <p>{principle.stepIntro}</p> : null}

              {principle.steps ? (
                <ol className="space-y-2.5 rounded-lg border border-border bg-card p-4 sm:p-5">
                  {principle.steps.map((step) => (
                    <li key={step.number} className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                      <span className="metric text-xs font-medium text-primary pt-1">{step.number}</span>
                      <span>
                        <RichText value={step.text} />
                      </span>
                    </li>
                  ))}
                </ol>
              ) : null}

              {principle.paragraphsAfterSteps?.map((para, idx) => (
                <p key={idx}>
                  <RichText value={para} />
                </p>
              ))}
            </div>
            <OperatingRule rule={principle.operatingRule} />
          </section>
        ))}

        {/* Operating Cadence */}
        <section id={leadership.operatingCadence.id} className="scroll-mt-24 pt-10 sm:pt-12">
          <p className="eyebrow">{leadership.operatingCadence.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            {leadership.operatingCadence.title}
          </h2>
          <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-relaxed text-ink-secondary sm:text-base">
            {leadership.operatingCadence.intro}
          </p>

          <dl className="card-surface mt-6 grid overflow-hidden sm:grid-cols-2">
            {leadership.operatingCadence.items.map((item) => (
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
