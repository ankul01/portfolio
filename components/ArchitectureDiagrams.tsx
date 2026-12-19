import { ArrowDown, ArrowRight } from 'lucide-react';
import { Fragment } from 'react';

interface FlowStep {
  label: string;
  sublabel?: string;
  highlight?: boolean;
  lanes?: string[];
}

function FlowDiagram({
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

export function SelfServiceOnboardingDiagram() {
  return (
    <FlowDiagram
      caption="Config-driven onboarding flow · zero code deployments"
      steps={[
        {
          sublabel: 'Input',
          label: 'Partner Config & Pricing Rules (Versioned)',
        },
        {
          sublabel: 'Gates',
          label: 'Validation & Compliance Gates',
        },
        {
          sublabel: 'Runtime',
          label: 'Shared Runtime Engine (30+ Workflows)',
        },
        {
          sublabel: 'Outcome',
          label: 'Live Partner Launch (~2 hrs, 0 Deploys)',
          highlight: true,
        },
      ]}
    />
  );
}

export function PaymentsRoutingDiagram() {
  return (
    <FlowDiagram
      caption="Checkout decoupling & dynamic gateway failover"
      steps={[
        {
          sublabel: 'Edge',
          label: 'Decoupled Checkout (~10K RPS)',
        },
        {
          sublabel: 'Control',
          label: 'Smart Router + Health/Success Monitor',
        },
        {
          sublabel: 'Execution',
          label: 'Multi-Path Routing',
          lanes: ['Primary Gateway', 'Auto-Failover Gateway', 'UPI / Closed Wallet'],
        },
        {
          sublabel: 'Invariant',
          label: 'Idempotency & Reconciliation Ledger',
          highlight: true,
        },
      ]}
    />
  );
}

export function ZeroDowntimeMigrationDiagram() {
  return (
    <FlowDiagram
      caption="Strangler & shadow-parity cutover flow"
      steps={[
        {
          sublabel: 'Ingress',
          label: 'Live Partner Traffic',
        },
        {
          sublabel: 'Control',
          label: 'Traffic Router / Cohort Switch',
        },
        {
          sublabel: 'Dual-Run',
          label: 'Incremental Migration',
          lanes: ['Legacy Core (Fallback)', 'Shadow Parity Diff', 'Unified Core Platform'],
        },
        {
          sublabel: 'Outcome',
          label: '100% Cutover (Zero Downtime)',
          highlight: true,
        },
      ]}
    />
  );
}
