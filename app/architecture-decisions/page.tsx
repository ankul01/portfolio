import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import Layout from '@/components/Layout';
import { FlowDiagram } from '@/components/ArchitectureDiagrams';
import { RichText } from '@/components/RichText';
import { getArchitectureContent } from '@/lib/content';

const architecture = getArchitectureContent();

export const metadata: Metadata = {
  title: architecture.metadata.title,
  description: architecture.metadata.description,
  alternates: {
    canonical: architecture.metadata.canonical,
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
      <p className="eyebrow">{architecture.header.eyebrow}</p>
      <h1 className="mt-4 max-w-[24ch] text-3xl font-semibold text-foreground sm:text-5xl">
        {architecture.header.headline}
      </h1>
      <p className="mt-5 max-w-[66ch] text-base text-ink-secondary sm:text-[1.0625rem]">
        {architecture.header.intro}
      </p>
    </header>
  );

  return (
    <Layout header={pageHeader} prose={false}>
      <div className="space-y-8 sm:space-y-12">
        {architecture.adrs.map((adr) => (
          <article key={adr.id} id={adr.id} className="card-surface scroll-mt-24 overflow-hidden">
            <header className="px-5 pt-6 pb-6 sm:px-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="metric text-xs text-muted-foreground">{adr.meta}</span>
                <span className="metric inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-[0.6875rem] leading-5 font-medium text-success">
                  <span aria-hidden className="size-1.5 rounded-full bg-current" />
                  {adr.statusLabel}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold text-foreground">{adr.title}</h2>
              <KpiPills items={adr.kpis} />
            </header>

            <AdrBlock step="01" title="Context & Stakes">
              <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">{adr.context}</p>
            </AdrBlock>

            <AdrBlock step="02" title="Options Rejected & Why">
              <RejectedList items={adr.optionsRejected} />
            </AdrBlock>

            <AdrBlock step="03" title="Decision & System Shape">
              {adr.decisions.summary ? (
                <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                  <RichText value={adr.decisions.summary} />
                </p>
              ) : null}
              {adr.decisions.steps ? (
                <ol className="divide-y divide-border">
                  {adr.decisions.steps.map((step, idx) => {
                    const isFirst = idx === 0;
                    const isLast = idx === adr.decisions.steps!.length - 1;
                    const padClass = isFirst ? 'pb-4' : isLast ? 'pt-4' : 'py-4';
                    return (
                      <li key={step.number} className={`grid grid-cols-[1.75rem_minmax(0,1fr)] ${padClass}`}>
                        <span className="metric pt-0.5 text-xs text-muted-foreground">{step.number}</span>
                        <div>
                          <p className="text-[0.9375rem] font-semibold text-foreground">{step.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                            <RichText value={step.body} />
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : null}
              {adr.decisions.diagram ? (
                <FlowDiagram
                  caption={adr.decisions.diagram.caption}
                  steps={adr.decisions.diagram.steps}
                />
              ) : null}
            </AdrBlock>

            <AdrBlock step="04" title="Measured Outcome & Trade-off Accepted">
              <div className="space-y-3">
                <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-foreground">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
                  <span>
                    <RichText value={adr.outcome} boldClassName="" />
                  </span>
                </p>
                <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-ink-secondary">
                  <span className="eyebrow mr-2 text-warning">Trade-off accepted</span>
                  {adr.tradeoffAccepted}
                </p>
              </div>
            </AdrBlock>
          </article>
        ))}
      </div>
    </Layout>
  );
}
