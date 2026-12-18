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
        <strong>Engineering leader who builds high-performing teams and scalable platforms.</strong>{' '}
        15 years shipping mission-critical systems in fintech, insurtech, and e-commerce (including 6+ years
        managing engineering teams) — from zero-to-one products to platforms handling high-throughput traffic
        under strict regulatory constraints.
      </p>
      
      <p>
        I&apos;ve spent my career progressing from individual contributor to technical lead to 
        engineering leader responsible for 3 product-aligned teams of 20 engineers. Along the way, I&apos;ve 
        learned that great engineering leadership lives at the intersection of technical depth, 
        team design, and relentless focus on delivery.
      </p>

      <p>
        This site is a collection of my thinking on leadership, system design, and the craft of 
        building software at scale.
      </p>

      <section id="background">
        <h2>Background</h2>
        
        <p>
          I hold a Master&apos;s in Computer Applications from <strong>NIT Tiruchirappalli</strong> (2011) — 
          one of India&apos;s premier technical institutions. The systems courses stuck with me, and that 
          foundation in distributed systems and architecture continues to shape how I approach building 
          software today.
        </p>
      </section>

      <section id="experience">
        <h2>Experience</h2>

        <h3>Acko (Bengaluru)</h3>
        <p className="text-sm text-gray-500 italic">
          <strong>Senior Engineering Manager</strong> | Oct 2025 – Jun 2026<br />
          <strong>Engineering Manager</strong> | Dec 2022 – Sep 2025
        </p>
        
        <p>
          At Acko, I grew the organization from 1 team (8 engineers) to <strong>3 product-aligned teams (20 engineers)</strong>{' '}
          across embedded insurance, lending, and partner integrations. We owned mission-critical platforms handling{' '}
          <strong>~2K RPS and 60M+ transactions/month</strong> under strict regulatory constraints — the kind of systems 
          where correctness isn&apos;t optional.
        </p>

        <p><strong>What I built:</strong></p>
        <ul>
          <li>Standardized APIs, auth, and configuration across <strong>100+ partners</strong>, enabling a <strong>~$35M revenue line</strong></li>
          <li>Built self-service partner onboarding across <strong>30+ workflows</strong>, cutting launch time from <strong>~1 week to ~2 hours</strong></li>
          <li>Improved platform reliability and latency to <strong>p99 &lt;200 ms</strong> (down from ~500 ms) at <strong>99.9% uptime</strong>, reducing on-call alerts from <strong>300+ to &lt;40/month</strong></li>
          <li>Integrated a reusable, provider-swappable <strong>AI fraud-detection platform</strong> across 2 product lines</li>
          <li>Established a new <strong>Life Insurance line of business</strong> from scratch and delivered an industry-first hybrid insurance product</li>
          <li>Built a <strong>multi-brand dealer POS platform</strong> with real-time settlement and led zero-downtime migrations to a unified core platform</li>
        </ul>

        <p><strong>How I led:</strong></p>
        <ul>
          <li>Grew the org from 1 team (8) to 3 product-aligned teams (20 engineers), hiring and mentoring across multiple levels</li>
          <li>Achieved <strong>~30% faster delivery</strong> via AI-assisted development workflows while maintaining human code/design reviews and automated test gates</li>
          <li>Introduced structured architecture reviews and engineering quality practices that improved delivery predictability</li>
          <li>Partnered closely with product, compliance, and business teams to navigate complex regulatory requirements while maintaining engineering velocity</li>
        </ul>

        <h3>Snapdeal (Gurgaon)</h3>
        <p className="text-sm text-gray-500 italic">
          <strong>Engineering Manager</strong> | Apr 2020 – Nov 2022<br />
          <strong>Lead Software Engineer</strong> | Jan 2018 – Mar 2020
        </p>
        
        <p>
          Joined as Lead Software Engineer and was promoted to Engineering Manager leading <strong>3 teams (12+ engineers)</strong>{' '}
          across checkout, payments, and order management — handling <strong>~10K RPS</strong> during peak e-commerce events. 
          This is where I learned to think about scale, reliability, and the operational reality of systems that can&apos;t go down.
        </p>

        <p><strong>What I built:</strong></p>
        <ul>
          <li>Built dynamic <strong>payment routing with gateway success-rate failover</strong> (with idempotency and reconciliation), lifting <strong>prepaid conversion 3.5x</strong></li>
          <li><strong>Decoupled checkout from the storefront</strong> to isolate traffic spikes and improve availability during flash sales</li>
          <li>Shipped <strong>UPI collect/intent</strong> flows driving a <strong>+~2% prepaid conversion lift</strong></li>
          <li>Designed and shipped a <strong>closed wallet</strong> for near-instant COD refunds and instant checkout</li>
          <li>Implemented a <strong>PCI-compliant payment gateway key vault</strong> and real-time refund/reconciliation systems</li>
        </ul>

        <p><strong>How I led:</strong></p>
        <ul>
          <li>Managed 3 teams (12+ engineers) with end-to-end delivery ownership for critical checkout flows during peak sale events</li>
          <li>Mentored junior engineers and helped several grow into senior and lead roles</li>
          <li>Drove cross-team collaboration to ensure payment system reliability during high-traffic events</li>
        </ul>

        <h3>Nagarro (Gurgaon)</h3>
        <p className="text-sm text-gray-500 italic">
          <strong>Software Developer → Technical Lead</strong> | Aug 2011 – Dec 2017
        </p>
        
        <p>
          Built B2B e-commerce platforms, booking systems, and data pipelines across enterprise, gaming, and aviation domains.
          Progressed from Software Developer to Technical Lead, building the foundation for my engineering leadership career.
        </p>
        <ul>
          <li>Delivered the <strong>ASSA ABLOY</strong> distributor platform and production systems for <strong>NetEnt</strong>, <strong>Lufthansa Group</strong>, and <strong>Amway Global</strong> across <strong>100+ countries</strong></li>
          <li>Translated complex business requirements into technical designs across diverse industries</li>
          <li><strong>Mentored 5+ engineers</strong> and owned key system components end-to-end</li>
        </ul>
      </section>

      <section id="leadership-impact">
        <h2>Leadership Impact</h2>
        
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
          <p className="font-semibold text-blue-900">
            I don&apos;t just build systems — I build the teams that build systems.
          </p>
        </div>

        <ul>
          <li><strong>Hiring &amp; Team Building</strong>: Scaled engineering teams from 1 team (8) to 3 product-aligned teams (20 engineers) at Acko, and 3 teams (12+ engineers) at Snapdeal</li>
          <li><strong>Mentorship</strong>: Coached engineers from junior to senior and lead roles, with a focus on ownership and technical depth</li>
          <li><strong>Cross-functional Collaboration</strong>: Worked closely with product, design, compliance, and business stakeholders to deliver complex products in regulated environments</li>
          <li><strong>Zero-to-One Delivery</strong>: Launched entirely new business lines and platforms from concept to production</li>
          <li><strong>Operational Excellence</strong>: Established architecture review practices, on-call processes, and delivery rituals that improved team predictability and reduced firefighting</li>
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
              <th className="border border-gray-200 px-4 py-2 text-left font-semibold">Technologies &amp; Tools</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-200 px-4 py-2">Languages &amp; Frameworks</td>
              <td className="border border-gray-200 px-4 py-2">Java, Spring Boot, Microservices Architecture</td>
            </tr>
            <tr>
              <td className="border border-gray-200 px-4 py-2">Cloud &amp; Infrastructure</td>
              <td className="border border-gray-200 px-4 py-2">AWS, Distributed Systems, Event-Driven Architecture</td>
            </tr>
            <tr>
              <td className="border border-gray-200 px-4 py-2">Data &amp; Messaging</td>
              <td className="border border-gray-200 px-4 py-2">Kafka, MySQL, Real-Time Data Pipelines</td>
            </tr>
            <tr>
              <td className="border border-gray-200 px-4 py-2">Emerging Areas</td>
              <td className="border border-gray-200 px-4 py-2">AI-based Fraud Detection, AI-Assisted Development Workflows</td>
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
