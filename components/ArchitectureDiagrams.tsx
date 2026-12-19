import { ArrowDown, ArrowRight } from 'lucide-react';
import { Fragment } from 'react';
import type { FlowStep } from '@/lib/content';

export function FlowDiagram({
  caption,
  steps,
}: {
  caption: string;
  steps: FlowStep[];
}) {
  return (
    <figure className="mt-5 rounded-xl border border-border bg-surface/60 p-4 sm:p-5">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-0">
        {steps.map((step, i) => (
          <Fragment key={step.label}>
            <li
              className={`min-w-0 flex-1 rounded-lg border p-3 ${
                step.highlight
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground'
              }`}
            >
              <p
                className={`metric text-[0.6875rem] tracking-[0.06em] uppercase ${
                  step.highlight ? 'text-primary-foreground/75' : 'text-muted-foreground'
                }`}
              >
                {step.sublabel ?? `0${i + 1}`}
              </p>
              <p className="mt-1 text-xs leading-snug font-semibold">{step.label}</p>
              {step.lanes ? (
                <ul className="mt-2 space-y-1">
                  {step.lanes.map((lane) => (
                    <li
                      key={lane}
                      className="metric rounded border border-border bg-surface px-2 py-1 text-[0.6875rem] leading-tight text-ink-secondary"
                    >
                      {lane}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
            {i < steps.length - 1 ? (
              <li
                aria-hidden
                className="flex shrink-0 items-center justify-center text-border-strong md:w-6"
              >
                <ArrowRight className="hidden size-3.5 md:block" />
                <ArrowDown className="size-3.5 md:hidden" />
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
      <figcaption className="metric mt-3 text-center text-[0.6875rem] tracking-[0.05em] text-muted-foreground uppercase">
        {caption}
      </figcaption>
    </figure>
  );
}
