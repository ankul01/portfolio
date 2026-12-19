import type { Metadata } from 'next';
import Layout from '@/components/Layout';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Experience & Background — Ankul Choudhry',
  description:
    '15 years in software engineering and 6+ years leading engineering teams across Acko (20 engineers, 100+ partners), Snapdeal (~10K RPS payments), and Nagarro.',
  alternates: {
    canonical: '/about/',
  },
};

export default function AboutPage() {
  return (
    <Layout>
      <h1>Ankul Choudhry — Engineering Leader</h1>

      <p>
        15 years in software engineering and 6+ years in engineering management, building reusable, regulated
        platforms across payments, embedded insurance, and AI-assisted delivery — turning fragile custom
        integrations into self-serve, high-reliability systems.
      </p>

      <p>
        Progressed from individual contributor to technical lead to Senior Engineering Manager leading
        multi-team, product-aligned organizations (up to 3 teams / 20 engineers), pairing architectural
        judgment with operational discipline and predictable execution.
      </p>

      <section id="background">
        <h2>Background</h2>

        <p>
          <strong>Education:</strong> Master of Computer Applications (MCA), NIT Tiruchirappalli, 2008 – 2011.
        </p>
      </section>

      <section id="experience">
        <h2>Experience</h2>

        <h3>Acko (Bengaluru)</h3>

        <h4>Senior Engineering Manager | Oct 2025 – Jun 2026</h4>
        <p className="text-sm text-gray-600">
          Led multi-team backend and UI engineering across <strong>3 product-aligned teams (20 engineers)</strong>{' '}
          building shared embedded insurance platforms across lending, travel, electronics, and life.
        </p>
        <ul>
          <li>
            Partnered with Product, Business, and engineering leadership on quarterly roadmaps, commercial
            commitments, dependency sequencing, and scope trade-offs across product-aligned teams.
          </li>
          <li>
            Delivered a reusable, provider-swappable <strong>AI fraud-detection platform</strong> with
            partner-specific configuration; adopted across 2 product lines.
          </li>
          <li>
            Cut delivery cycle time by <strong>~30%</strong> across the engineering group through AI-assisted
            development while keeping human code reviews, design reviews, and automated testing gates
            non-negotiable.
          </li>
          <li>
            Sustained production reliability at <strong>~2K RPS and 60M+ transactions/month</strong> (
            <code>&lt;200 ms</code> p99 latency, <code>99.9%</code> uptime, <code>&lt;40</code> on-call
            tickets/month) while owning hiring, coaching, and technical bar-raising across all 3 teams.
          </li>
        </ul>

        <h4>Engineering Manager | Dec 2022 – Sep 2025</h4>
        <p className="text-sm text-gray-600">
          Built and scaled backend and UI engineering for Acko&apos;s shared partner platforms, growing capability
          from <strong>1 team (8 engineers)</strong> toward 3 product-aligned teams (20 engineers).
        </p>
        <ul>
          <li>
            Chose a shared platform over repeated custom integrations — aligned business and risk stakeholders,
            proved the model with one partner, and standardized APIs, authentication, and configuration across{' '}
            <strong>100+ partners</strong> to enable a <strong>~$35M revenue line</strong>.
          </li>
          <li>
            Built self-service onboarding across <strong>30+ workflows</strong>, cutting partner launch time from{' '}
            <strong>~1 week to ~2 hours</strong> without deployments by moving pricing and business rules into
            configuration.
          </li>
          <li>
            Led a platform reliability turnaround at <strong>~2K RPS and 60M+ transactions/month</strong>:
            reduced p99 latency from <strong>~500 ms to &lt;200 ms</strong> at <strong>99.9% uptime</strong>,
            and cut on-call tickets from <strong>300+ to &lt;40/month</strong> within a quarter, sustaining the
            improvement.
          </li>
          <li>
            Launched a new <strong>Life Insurance</strong> line of business from scratch, delivered a multi-brand
            dealer POS platform with real-time settlement, and led zero-downtime migrations to a unified core
            platform.
          </li>
        </ul>

        <h3>Snapdeal (Gurgaon)</h3>

        <h4>Engineering Manager (EM1 → EM2) | Apr 2020 – Nov 2022</h4>
        <p className="text-sm text-gray-600">
          Led <strong>3 teams (12+ engineers)</strong> across backend and frontend for checkout, payments, order
          management, and returns/refunds at <strong>~10K RPS</strong>.
        </p>
        <ul>
          <li>
            Re-architected dynamic payment routing around live gateway success rates with automatic failover,
            idempotency, and reconciliation — lifting <strong>prepaid conversion 3.5x</strong>.
          </li>
          <li>
            Decoupled checkout from the storefront to enable independent releases and isolate failure blast radius
            during peak flash sales.
          </li>
          <li>
            Delivered <strong>UPI collect and intent</strong> flows (<strong>+~2% prepaid conversion lift</strong>)
            and integrated external wallets via aggregator gateways.
          </li>
          <li>
            Built a <strong>closed wallet</strong> for near-instant cash-on-delivery refunds and campaign credits;
            coached engineers into senior and technical-lead roles.
          </li>
        </ul>

        <h4>Lead Software Engineer | Jan 2018 – Mar 2020</h4>
        <ul>
          <li>
            Owned technical design for checkout and payment platforms; built a <strong>PCI-compliant vault</strong>{' '}
            for payment-gateway keys and owned application security across payment workflows.
          </li>
        </ul>

        <h3>Nagarro (Gurgaon) — Software Developer → Technical Lead | Aug 2011 – Dec 2017</h3>
        <ul>
          <li>
            Owned framework, application security, and database design for the <strong>ASSA ABLOY</strong>{' '}
            distributor platform across web and mobile fulfillment workflows.
          </li>
          <li>
            Built production systems for <strong>NetEnt</strong>, <strong>Lufthansa Group</strong>, and{' '}
            <strong>Amway Global</strong> across <strong>100+ countries</strong>, including XML/JSON ingestion
            pipelines and data-conversion APIs.
          </li>
          <li>
            Mentored <strong>5+ engineers</strong> and owned cross-product architecture as technical lead.
          </li>
        </ul>
      </section>

      <section id="open-source-ai">
        <h2>Open-Source &amp; AI Systems</h2>

        <p>
          <strong>
            <Link href="https://github.com/ankul01/agent-factory" target="_blank" rel="noopener noreferrer">
              Agent Factory
            </Link>
          </strong>{' '}
          <span className="text-sm text-gray-500">(Shipped · Open Source · v1.0+)</span> — Built an open-source{' '}
          <strong>Python + GitHub Actions</strong> multi-agent SDLC pipeline (
          <code>plan → human approval → code → AI review</code>) that has delivered{' '}
          <strong>~40 tasks and ~275 PRs</strong> across a <code>$0</code> Tier 1 CI runner and a Tier 2 control
          plane.
        </p>

        <p className="text-sm text-gray-500 italic">
          Currently exploring (In Design): privacy-first offline mobile voice assistant and automated email agent
          — architecture/design phase only.
        </p>
      </section>

      <section id="leadership-impact">
        <h2>Leadership Impact</h2>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
          <p className="font-semibold text-blue-900">
            I don&apos;t just build systems — I build the teams that build systems.
          </p>
        </div>

        <ul>
          <li>
            <strong>Org Topology &amp; Hiring Bar:</strong> Structured product-aligned teams with clear domain
            charters; hired through architecture trade-off and operational debugging interviews; coached senior
            engineers into technical-lead ownership.
          </li>
          <li>
            <strong>Commercial &amp; Stakeholder Alignment:</strong> Partnered with Product, Business, Risk, and
            Compliance on quarterly roadmaps, dependency sequencing, and build-vs-buy trade-offs in regulated
            domains.
          </li>
          <li>
            <strong>Operational Rigor:</strong> Replaced reactive firefighting with lightweight RFC/design reviews,
            automated testing gates, and clear SLO ownership.
          </li>
          <li>
            <strong>AI Engineering Governance:</strong> Scaled AI-assisted workflows across regulated platforms
            without sacrificing code quality, security, or production uptime.
          </li>
        </ul>
      </section>

      <section id="how-i-lead">
        <h2>How I Lead</h2>

        <h3>Stay Technical</h3>
        <p>
          The best engineering leaders never fully step away from the code and architecture. I participate
          in design reviews, contribute to critical components, and ensure I understand our systems deeply
          enough to make sound organizational decisions.
        </p>

        <h3>Build for Predictability</h3>
        <p>
          Heroic efforts are a sign of broken systems. I focus on building teams and processes that deliver
          reliably — sprint after sprint — without burning people out. Sustainable pace is a feature, not a compromise.
        </p>

        <h3>Invest in the Craft</h3>
        <p>
          I&apos;ve been exploring AI-assisted development workflows, and we&apos;ve seen measurable reduction in
          development cycle time. The tools are changing fast, and staying curious about them matters.
          I encourage my teams to experiment and adopt what works.
        </p>

        <h3>Teams Compound</h3>
        <p>
          Individual heroics don&apos;t scale. I spend a lot of time thinking about team design, hiring, and
          creating environments where engineers can do their best work. When you invest in the right people
          and give them the right context, the results compound over time.
        </p>
      </section>

      <section id="technical-depth">
        <h2>Technical Depth</h2>

        <table className="w-full text-sm border-collapse border border-gray-200 my-4">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Area</th>
              <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Capabilities &amp; Stack</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-200 px-4 py-2 font-medium">Engineering Leadership</td>
              <td className="border border-gray-200 px-4 py-2">
                Roadmap planning, org design, hiring &amp; coaching, build vs. buy, architecture trade-offs, design
                &amp; test gates
              </td>
            </tr>
            <tr>
              <td className="border border-gray-200 px-4 py-2 font-medium">Platforms &amp; Architecture</td>
              <td className="border border-gray-200 px-4 py-2">
                Distributed systems, microservices, REST APIs, event-driven architecture, cloud-native AWS,
                configurable workflows
              </td>
            </tr>
            <tr>
              <td className="border border-gray-200 px-4 py-2 font-medium">Payments &amp; Reliability</td>
              <td className="border border-gray-200 px-4 py-2">
                Multi-gateway routing &amp; failover, idempotency, reconciliation, UPI, closed wallets, high
                availability, PCI compliance
              </td>
            </tr>
            <tr>
              <td className="border border-gray-200 px-4 py-2 font-medium">Languages, Data &amp; AI</td>
              <td className="border border-gray-200 px-4 py-2">
                Java, Spring Boot, <strong>Python</strong>, Kafka, PostgreSQL, MySQL, Redis, AWS,{' '}
                <strong>GitHub Actions</strong>, <strong>AI agent orchestration</strong>, AI-assisted development
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="connect">
        <h2>Let&apos;s Connect</h2>

        <p>
          If you&apos;re building something ambitious and looking for an engineering leader who stays close
          to the tech, I&apos;d love to hear from you.
        </p>

        <ul>
          <li>
            <strong>Email</strong>:{' '}
            <Link href="mailto:ankulnitt@gmail.com">ankulnitt@gmail.com</Link>
          </li>
          <li>
            <strong>LinkedIn</strong>:{' '}
            <Link href="https://www.linkedin.com/in/ankul-choudhry" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/ankul-choudhry
            </Link>
          </li>
          <li>
            <strong>GitHub</strong>:{' '}
            <Link href="https://github.com/ankul01" target="_blank" rel="noopener noreferrer">
              github.com/ankul01
            </Link>
          </li>
          <li>
            <strong>Resume</strong>:{' '}
            <a href="/Ankul_Choudhry_Resume.pdf" target="_blank" rel="noopener noreferrer">
              Download Resume (PDF)
            </a>
          </li>
        </ul>
      </section>
    </Layout>
  );
}
