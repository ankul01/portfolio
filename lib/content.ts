import siteData from '@/content/site.json';
import homeData from '@/content/home.json';
import aboutData from '@/content/about.json';
import architectureData from '@/content/architecture.json';
import leadershipData from '@/content/leadership.json';
import agentFactoryData from '@/content/agent-factory.json';

export type RichSegment =
  | string
  | { bold: string }
  | { code: string }
  | { link: string; href: string; external?: boolean };

export type RichText = string | RichSegment[];

export interface PageMetadata {
  title: string;
  description: string;
  canonical: string;
}

export interface SiteContent {
  metadataBase: string;
  siteName: string;
  title: string;
  description: string;
  ogImage: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  brandName: string;
  resume: {
    path: string;
    headerLabel: string;
    heroCtaLabel: string;
    footerLabel: string;
  };
  contact: {
    email: string;
    copyEmailLabel: string;
    linkedinUrl: string;
    linkedinLabel: string;
    githubUrl: string;
    githubLabel: string;
  };
  navItems: Array<{ title: string; href: string }>;
  footer: {
    availabilityText: string;
  };
}

export interface HomeContent {
  metadata: PageMetadata;
  hero: {
    eyebrowBadge: string;
    headline: string;
    subtitle: string;
    bio: string;
    experienceLine: string;
  };
  impactMetrics: Array<{ figure: string; caption: string }>;
  flagshipProof: {
    eyebrow: string;
    heading: string;
    cards: Array<{
      title: string;
      statusLabel: string;
      meta: string;
      summary: string;
      href: string;
      cta: string;
      external: boolean;
    }>;
  };
  leadershipBridge: {
    eyebrow: string;
    heading: string;
    ctaLabel: string;
    ctaHref: string;
    pillars: Array<{ title: string; detail: string }>;
  };
  careerSnapshot: {
    eyebrow: string;
    ctaDesktop: string;
    ctaMobile: string;
    ctaHref: string;
    stops: Array<{ company: string; period: string }>;
  };
}

export interface AboutRole {
  title: string;
  period?: string;
  scope?: {
    highlight: boolean;
    segments: RichText;
  };
  bullets: RichText[];
}

export interface AboutCompany {
  company: string;
  location: string;
  period: string;
  highlight: boolean;
  roles: AboutRole[];
}

export interface AboutContent {
  metadata: PageMetadata;
  header: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
  };
  background: {
    id: string;
    label: string;
    title: string;
    educationLabel: string;
    educationText: string;
    educationPeriod: string;
  };
  experience: {
    id: string;
    label: string;
    title: string;
    companies: AboutCompany[];
  };
  openSourceAi: {
    id: string;
    label: string;
    title: string;
    project: {
      name: string;
      repoUrl: string;
      statusBadge: string;
      summarySegments: RichText;
      inDesignBadge: string;
      inDesignText: string;
    };
  };
  leadershipImpact: {
    id: string;
    label: string;
    title: string;
    callout: string;
    items: Array<{ title: string; detail: string }>;
  };
  howILead: {
    id: string;
    label: string;
    title: string;
    items: Array<{ title: string; detail: string }>;
  };
  technicalDepth: {
    id: string;
    label: string;
    title: string;
    groups: Array<{ title: string; items: string[] }>;
  };
  connect: {
    id: string;
    label: string;
    title: string;
    availabilityNote: string;
    body: string;
  };
}

export interface FlowStep {
  label: string;
  sublabel?: string;
  highlight?: boolean;
  lanes?: string[];
}

export interface ArchitectureDiagramData {
  type: 'self-service-onboarding' | 'payments-routing' | 'zero-downtime-migration';
  caption: string;
  steps: FlowStep[];
}

export interface ArchitectureDecisionRecord {
  id: string;
  meta: string;
  statusLabel: string;
  title: string;
  kpis: string[];
  context: string;
  optionsRejected: Array<{ option: string; reason: string }>;
  decisions: {
    summary?: RichText;
    steps?: Array<{ number: string; title: string; body: RichText }>;
    diagram?: ArchitectureDiagramData;
  };
  outcome: RichText;
  tradeoffAccepted: string;
}

export interface ArchitectureContent {
  metadata: PageMetadata;
  header: {
    eyebrow: string;
    headline: string;
    intro: string;
  };
  adrs: ArchitectureDecisionRecord[];
}

export interface LeadershipPrinciple {
  id: string;
  number: string;
  title: string;
  thesis: string;
  paragraphs?: RichText[];
  bullets?: RichText[];
  stepIntro?: string;
  steps?: Array<{ number: string; text: RichText }>;
  paragraphsAfterSteps?: RichText[];
  operatingRule: string;
}

export interface LeadershipContent {
  metadata: PageMetadata;
  header: {
    eyebrow: string;
    headline: string;
    intro: string;
  };
  principles: LeadershipPrinciple[];
  operatingCadence: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: Array<{ title: string; detail: string }>;
  };
}

export type CapabilityIconName =
  | 'workflow'
  | 'shield-check'
  | 'layers'
  | 'zap'
  | 'layout-dashboard'
  | 'rocket';

export interface AgentFactoryContent {
  metadata: PageMetadata;
  header: {
    eyebrow: string;
    statusBadge: string;
    headline: string;
    intro: string;
  };
  overview: {
    id: string;
    repoLabel: string;
    repoUrl: string;
    stats: string[];
  };
  pipelineArchitecture: {
    id: string;
    label: string;
    title: string;
    introSegments: RichText;
    stages: Array<{ step: string; title: string; detail: string; gate: boolean }>;
    caption: string;
  };
  twoTierArchitecture: {
    id: string;
    label: string;
    title: string;
    tiers: Array<{
      tierLabel: string;
      badge: string;
      title: string;
      bullets: RichText[];
    }>;
    tradeoff: {
      label: string;
      segments: RichText;
    };
  };
  systemInAction: {
    id: string;
    label: string;
    title: string;
    intro: string;
    screenshots: Array<{
      label: string;
      src: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
    }>;
  };
  capabilities: {
    id: string;
    label: string;
    title: string;
    cards: Array<{
      index: string;
      title: string;
      description: string;
      icon: CapabilityIconName;
    }>;
  };
  governanceAndGuardrails: {
    id: string;
    label: string;
    title: string;
    items: Array<{ number: string; title: string; detail: string }>;
  };
  outcomesAndLessons: {
    id: string;
    label: string;
    title: string;
    summarySegments: RichText;
    lessonsHeading: string;
    lessons: Array<{ lead: string; detail: string }>;
  };
  explorationLab: {
    id: string;
    title: string;
    statusBadge: string;
    subtitle: string;
    cards: Array<{ statusBadge: string; title: string; detail: string }>;
  };
}

function fail(file: string, path: string, message: string): never {
  throw new Error(`[content/${file}] Invalid or missing field "${path}": ${message}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function assertRecord(value: unknown, file: string, path: string): Record<string, unknown> {
  if (!isRecord(value)) {
    fail(file, path, 'expected an object');
  }
  return value;
}

function assertString(value: unknown, file: string, path: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    fail(file, path, 'expected a non-empty string');
  }
  return value;
}

function assertBoolean(value: unknown, file: string, path: string): boolean {
  if (typeof value !== 'boolean') {
    fail(file, path, 'expected a boolean');
  }
  return value;
}

function assertNumber(value: unknown, file: string, path: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    fail(file, path, 'expected a finite number');
  }
  return value;
}

function assertArray(value: unknown, file: string, path: string): unknown[] {
  if (!Array.isArray(value) || value.length === 0) {
    fail(file, path, 'expected a non-empty array');
  }
  return value;
}

function assertRichText(value: unknown, file: string, path: string): RichText {
  if (typeof value === 'string') {
    if (value.length === 0) fail(file, path, 'expected a non-empty string');
    return value;
  }
  if (!Array.isArray(value) || value.length === 0) {
    fail(file, path, 'expected a non-empty string or array of rich segments');
  }
  value.forEach((seg, idx) => {
    const segPath = `${path}[${idx}]`;
    if (typeof seg === 'string') return;
    const obj = assertRecord(seg, file, segPath);
    if ('bold' in obj) {
      assertString(obj.bold, file, `${segPath}.bold`);
      return;
    }
    if ('code' in obj) {
      assertString(obj.code, file, `${segPath}.code`);
      return;
    }
    if ('link' in obj) {
      assertString(obj.link, file, `${segPath}.link`);
      assertString(obj.href, file, `${segPath}.href`);
      return;
    }
    fail(file, segPath, 'segment must be string, { bold }, { code }, or { link, href }');
  });
  return value as RichText;
}

function assertMetadata(value: unknown, file: string): PageMetadata {
  const obj = assertRecord(value, file, 'metadata');
  return {
    title: assertString(obj.title, file, 'metadata.title'),
    description: assertString(obj.description, file, 'metadata.description'),
    canonical: assertString(obj.canonical, file, 'metadata.canonical'),
  };
}

function validateSiteContent(raw: unknown): SiteContent {
  const file = 'site.json';
  const root = assertRecord(raw, file, 'root');
  const og = assertRecord(root.ogImage, file, 'ogImage');
  const resume = assertRecord(root.resume, file, 'resume');
  const contact = assertRecord(root.contact, file, 'contact');
  const footer = assertRecord(root.footer, file, 'footer');
  const navItems = assertArray(root.navItems, file, 'navItems').map((item, i) => {
    const nav = assertRecord(item, file, `navItems[${i}]`);
    return {
      title: assertString(nav.title, file, `navItems[${i}].title`),
      href: assertString(nav.href, file, `navItems[${i}].href`),
    };
  });

  return {
    metadataBase: assertString(root.metadataBase, file, 'metadataBase'),
    siteName: assertString(root.siteName, file, 'siteName'),
    title: assertString(root.title, file, 'title'),
    description: assertString(root.description, file, 'description'),
    ogImage: {
      url: assertString(og.url, file, 'ogImage.url'),
      width: assertNumber(og.width, file, 'ogImage.width'),
      height: assertNumber(og.height, file, 'ogImage.height'),
      alt: assertString(og.alt, file, 'ogImage.alt'),
    },
    brandName: assertString(root.brandName, file, 'brandName'),
    resume: {
      path: assertString(resume.path, file, 'resume.path'),
      headerLabel: assertString(resume.headerLabel, file, 'resume.headerLabel'),
      heroCtaLabel: assertString(resume.heroCtaLabel, file, 'resume.heroCtaLabel'),
      footerLabel: assertString(resume.footerLabel, file, 'resume.footerLabel'),
    },
    contact: {
      email: assertString(contact.email, file, 'contact.email'),
      copyEmailLabel: assertString(contact.copyEmailLabel, file, 'contact.copyEmailLabel'),
      linkedinUrl: assertString(contact.linkedinUrl, file, 'contact.linkedinUrl'),
      linkedinLabel: assertString(contact.linkedinLabel, file, 'contact.linkedinLabel'),
      githubUrl: assertString(contact.githubUrl, file, 'contact.githubUrl'),
      githubLabel: assertString(contact.githubLabel, file, 'contact.githubLabel'),
    },
    navItems,
    footer: {
      availabilityText: assertString(footer.availabilityText, file, 'footer.availabilityText'),
    },
  };
}

function validateHomeContent(raw: unknown): HomeContent {
  const file = 'home.json';
  const root = assertRecord(raw, file, 'root');
  const metadata = assertMetadata(root.metadata, file);
  const hero = assertRecord(root.hero, file, 'hero');
  const flagship = assertRecord(root.flagshipProof, file, 'flagshipProof');
  const bridge = assertRecord(root.leadershipBridge, file, 'leadershipBridge');
  const career = assertRecord(root.careerSnapshot, file, 'careerSnapshot');

  return {
    metadata,
    hero: {
      eyebrowBadge: assertString(hero.eyebrowBadge, file, 'hero.eyebrowBadge'),
      headline: assertString(hero.headline, file, 'hero.headline'),
      subtitle: assertString(hero.subtitle, file, 'hero.subtitle'),
      bio: assertString(hero.bio, file, 'hero.bio'),
      experienceLine: assertString(hero.experienceLine, file, 'hero.experienceLine'),
    },
    impactMetrics: assertArray(root.impactMetrics, file, 'impactMetrics').map((m, i) => {
      const obj = assertRecord(m, file, `impactMetrics[${i}]`);
      return {
        figure: assertString(obj.figure, file, `impactMetrics[${i}].figure`),
        caption: assertString(obj.caption, file, `impactMetrics[${i}].caption`),
      };
    }),
    flagshipProof: {
      eyebrow: assertString(flagship.eyebrow, file, 'flagshipProof.eyebrow'),
      heading: assertString(flagship.heading, file, 'flagshipProof.heading'),
      cards: assertArray(flagship.cards, file, 'flagshipProof.cards').map((c, i) => {
        const obj = assertRecord(c, file, `flagshipProof.cards[${i}]`);
        return {
          title: assertString(obj.title, file, `flagshipProof.cards[${i}].title`),
          statusLabel: assertString(obj.statusLabel, file, `flagshipProof.cards[${i}].statusLabel`),
          meta: assertString(obj.meta, file, `flagshipProof.cards[${i}].meta`),
          summary: assertString(obj.summary, file, `flagshipProof.cards[${i}].summary`),
          href: assertString(obj.href, file, `flagshipProof.cards[${i}].href`),
          cta: assertString(obj.cta, file, `flagshipProof.cards[${i}].cta`),
          external: assertBoolean(obj.external, file, `flagshipProof.cards[${i}].external`),
        };
      }),
    },
    leadershipBridge: {
      eyebrow: assertString(bridge.eyebrow, file, 'leadershipBridge.eyebrow'),
      heading: assertString(bridge.heading, file, 'leadershipBridge.heading'),
      ctaLabel: assertString(bridge.ctaLabel, file, 'leadershipBridge.ctaLabel'),
      ctaHref: assertString(bridge.ctaHref, file, 'leadershipBridge.ctaHref'),
      pillars: assertArray(bridge.pillars, file, 'leadershipBridge.pillars').map((p, i) => {
        const obj = assertRecord(p, file, `leadershipBridge.pillars[${i}]`);
        return {
          title: assertString(obj.title, file, `leadershipBridge.pillars[${i}].title`),
          detail: assertString(obj.detail, file, `leadershipBridge.pillars[${i}].detail`),
        };
      }),
    },
    careerSnapshot: {
      eyebrow: assertString(career.eyebrow, file, 'careerSnapshot.eyebrow'),
      ctaDesktop: assertString(career.ctaDesktop, file, 'careerSnapshot.ctaDesktop'),
      ctaMobile: assertString(career.ctaMobile, file, 'careerSnapshot.ctaMobile'),
      ctaHref: assertString(career.ctaHref, file, 'careerSnapshot.ctaHref'),
      stops: assertArray(career.stops, file, 'careerSnapshot.stops').map((s, i) => {
        const obj = assertRecord(s, file, `careerSnapshot.stops[${i}]`);
        return {
          company: assertString(obj.company, file, `careerSnapshot.stops[${i}].company`),
          period: assertString(obj.period, file, `careerSnapshot.stops[${i}].period`),
        };
      }),
    },
  };
}

function validateAboutContent(raw: unknown): AboutContent {
  const file = 'about.json';
  const root = assertRecord(raw, file, 'root');
  const metadata = assertMetadata(root.metadata, file);
  const header = assertRecord(root.header, file, 'header');
  const background = assertRecord(root.background, file, 'background');
  const experience = assertRecord(root.experience, file, 'experience');
  const openSourceAi = assertRecord(root.openSourceAi, file, 'openSourceAi');
  const project = assertRecord(openSourceAi.project, file, 'openSourceAi.project');
  const leadershipImpact = assertRecord(root.leadershipImpact, file, 'leadershipImpact');
  const howILead = assertRecord(root.howILead, file, 'howILead');
  const technicalDepth = assertRecord(root.technicalDepth, file, 'technicalDepth');
  const connect = assertRecord(root.connect, file, 'connect');

  return {
    metadata,
    header: {
      eyebrow: assertString(header.eyebrow, file, 'header.eyebrow'),
      headline: assertString(header.headline, file, 'header.headline'),
      paragraphs: assertArray(header.paragraphs, file, 'header.paragraphs').map((p, i) =>
        assertString(p, file, `header.paragraphs[${i}]`),
      ),
    },
    background: {
      id: assertString(background.id, file, 'background.id'),
      label: assertString(background.label, file, 'background.label'),
      title: assertString(background.title, file, 'background.title'),
      educationLabel: assertString(background.educationLabel, file, 'background.educationLabel'),
      educationText: assertString(background.educationText, file, 'background.educationText'),
      educationPeriod: assertString(background.educationPeriod, file, 'background.educationPeriod'),
    },
    experience: {
      id: assertString(experience.id, file, 'experience.id'),
      label: assertString(experience.label, file, 'experience.label'),
      title: assertString(experience.title, file, 'experience.title'),
      companies: assertArray(experience.companies, file, 'experience.companies').map((c, ci) => {
        const comp = assertRecord(c, file, `experience.companies[${ci}]`);
        return {
          company: assertString(comp.company, file, `experience.companies[${ci}].company`),
          location: assertString(comp.location, file, `experience.companies[${ci}].location`),
          period: assertString(comp.period, file, `experience.companies[${ci}].period`),
          highlight: assertBoolean(comp.highlight, file, `experience.companies[${ci}].highlight`),
          roles: assertArray(comp.roles, file, `experience.companies[${ci}].roles`).map((r, ri) => {
            const role = assertRecord(r, file, `experience.companies[${ci}].roles[${ri}]`);
            let scope: AboutRole['scope'];
            if (role.scope !== undefined) {
              const s = assertRecord(role.scope, file, `experience.companies[${ci}].roles[${ri}].scope`);
              scope = {
                highlight: assertBoolean(
                  s.highlight,
                  file,
                  `experience.companies[${ci}].roles[${ri}].scope.highlight`,
                ),
                segments: assertRichText(
                  s.segments,
                  file,
                  `experience.companies[${ci}].roles[${ri}].scope.segments`,
                ),
              };
            }
            return {
              title: assertString(role.title, file, `experience.companies[${ci}].roles[${ri}].title`),
              period:
                role.period !== undefined
                  ? assertString(role.period, file, `experience.companies[${ci}].roles[${ri}].period`)
                  : undefined,
              scope,
              bullets: assertArray(
                role.bullets,
                file,
                `experience.companies[${ci}].roles[${ri}].bullets`,
              ).map((b, bi) =>
                assertRichText(b, file, `experience.companies[${ci}].roles[${ri}].bullets[${bi}]`),
              ),
            };
          }),
        };
      }),
    },
    openSourceAi: {
      id: assertString(openSourceAi.id, file, 'openSourceAi.id'),
      label: assertString(openSourceAi.label, file, 'openSourceAi.label'),
      title: assertString(openSourceAi.title, file, 'openSourceAi.title'),
      project: {
        name: assertString(project.name, file, 'openSourceAi.project.name'),
        repoUrl: assertString(project.repoUrl, file, 'openSourceAi.project.repoUrl'),
        statusBadge: assertString(project.statusBadge, file, 'openSourceAi.project.statusBadge'),
        summarySegments: assertRichText(
          project.summarySegments,
          file,
          'openSourceAi.project.summarySegments',
        ),
        inDesignBadge: assertString(project.inDesignBadge, file, 'openSourceAi.project.inDesignBadge'),
        inDesignText: assertString(project.inDesignText, file, 'openSourceAi.project.inDesignText'),
      },
    },
    leadershipImpact: {
      id: assertString(leadershipImpact.id, file, 'leadershipImpact.id'),
      label: assertString(leadershipImpact.label, file, 'leadershipImpact.label'),
      title: assertString(leadershipImpact.title, file, 'leadershipImpact.title'),
      callout: assertString(leadershipImpact.callout, file, 'leadershipImpact.callout'),
      items: assertArray(leadershipImpact.items, file, 'leadershipImpact.items').map((it, i) => {
        const obj = assertRecord(it, file, `leadershipImpact.items[${i}]`);
        return {
          title: assertString(obj.title, file, `leadershipImpact.items[${i}].title`),
          detail: assertString(obj.detail, file, `leadershipImpact.items[${i}].detail`),
        };
      }),
    },
    howILead: {
      id: assertString(howILead.id, file, 'howILead.id'),
      label: assertString(howILead.label, file, 'howILead.label'),
      title: assertString(howILead.title, file, 'howILead.title'),
      items: assertArray(howILead.items, file, 'howILead.items').map((it, i) => {
        const obj = assertRecord(it, file, `howILead.items[${i}]`);
        return {
          title: assertString(obj.title, file, `howILead.items[${i}].title`),
          detail: assertString(obj.detail, file, `howILead.items[${i}].detail`),
        };
      }),
    },
    technicalDepth: {
      id: assertString(technicalDepth.id, file, 'technicalDepth.id'),
      label: assertString(technicalDepth.label, file, 'technicalDepth.label'),
      title: assertString(technicalDepth.title, file, 'technicalDepth.title'),
      groups: assertArray(technicalDepth.groups, file, 'technicalDepth.groups').map((g, i) => {
        const obj = assertRecord(g, file, `technicalDepth.groups[${i}]`);
        return {
          title: assertString(obj.title, file, `technicalDepth.groups[${i}].title`),
          items: assertArray(obj.items, file, `technicalDepth.groups[${i}].items`).map((item, j) =>
            assertString(item, file, `technicalDepth.groups[${i}].items[${j}]`),
          ),
        };
      }),
    },
    connect: {
      id: assertString(connect.id, file, 'connect.id'),
      label: assertString(connect.label, file, 'connect.label'),
      title: assertString(connect.title, file, 'connect.title'),
      availabilityNote: assertString(connect.availabilityNote, file, 'connect.availabilityNote'),
      body: assertString(connect.body, file, 'connect.body'),
    },
  };
}

function validateArchitectureContent(raw: unknown): ArchitectureContent {
  const file = 'architecture.json';
  const root = assertRecord(raw, file, 'root');
  const metadata = assertMetadata(root.metadata, file);
  const header = assertRecord(root.header, file, 'header');

  return {
    metadata,
    header: {
      eyebrow: assertString(header.eyebrow, file, 'header.eyebrow'),
      headline: assertString(header.headline, file, 'header.headline'),
      intro: assertString(header.intro, file, 'header.intro'),
    },
    adrs: assertArray(root.adrs, file, 'adrs').map((a, i) => {
      const adr = assertRecord(a, file, `adrs[${i}]`);
      const dec = assertRecord(adr.decisions, file, `adrs[${i}].decisions`);

      let diagram: ArchitectureDiagramData | undefined;
      if (dec.diagram !== undefined) {
        const diag = assertRecord(dec.diagram, file, `adrs[${i}].decisions.diagram`);
        const type = assertString(diag.type, file, `adrs[${i}].decisions.diagram.type`);
        if (
          type !== 'self-service-onboarding' &&
          type !== 'payments-routing' &&
          type !== 'zero-downtime-migration'
        ) {
          fail(file, `adrs[${i}].decisions.diagram.type`, `unexpected diagram type "${type}"`);
        }
        diagram = {
          type,
          caption: assertString(diag.caption, file, `adrs[${i}].decisions.diagram.caption`),
          steps: assertArray(diag.steps, file, `adrs[${i}].decisions.diagram.steps`).map((s, si) => {
            const step = assertRecord(s, file, `adrs[${i}].decisions.diagram.steps[${si}]`);
            return {
              label: assertString(step.label, file, `adrs[${i}].decisions.diagram.steps[${si}].label`),
              sublabel:
                step.sublabel !== undefined
                  ? assertString(step.sublabel, file, `adrs[${i}].decisions.diagram.steps[${si}].sublabel`)
                  : undefined,
              highlight:
                step.highlight !== undefined
                  ? assertBoolean(step.highlight, file, `adrs[${i}].decisions.diagram.steps[${si}].highlight`)
                  : undefined,
              lanes:
                step.lanes !== undefined
                  ? assertArray(step.lanes, file, `adrs[${i}].decisions.diagram.steps[${si}].lanes`).map(
                      (l, li) =>
                        assertString(l, file, `adrs[${i}].decisions.diagram.steps[${si}].lanes[${li}]`),
                    )
                  : undefined,
            };
          }),
        };
      }

      return {
        id: assertString(adr.id, file, `adrs[${i}].id`),
        meta: assertString(adr.meta, file, `adrs[${i}].meta`),
        statusLabel: assertString(adr.statusLabel, file, `adrs[${i}].statusLabel`),
        title: assertString(adr.title, file, `adrs[${i}].title`),
        kpis: assertArray(adr.kpis, file, `adrs[${i}].kpis`).map((k, ki) =>
          assertString(k, file, `adrs[${i}].kpis[${ki}]`),
        ),
        context: assertString(adr.context, file, `adrs[${i}].context`),
        optionsRejected: assertArray(adr.optionsRejected, file, `adrs[${i}].optionsRejected`).map((o, oi) => {
          const opt = assertRecord(o, file, `adrs[${i}].optionsRejected[${oi}]`);
          return {
            option: assertString(opt.option, file, `adrs[${i}].optionsRejected[${oi}].option`),
            reason: assertString(opt.reason, file, `adrs[${i}].optionsRejected[${oi}].reason`),
          };
        }),
        decisions: {
          summary:
            dec.summary !== undefined
              ? assertRichText(dec.summary, file, `adrs[${i}].decisions.summary`)
              : undefined,
          steps:
            dec.steps !== undefined
              ? assertArray(dec.steps, file, `adrs[${i}].decisions.steps`).map((st, sti) => {
                  const stepObj = assertRecord(st, file, `adrs[${i}].decisions.steps[${sti}]`);
                  return {
                    number: assertString(
                      stepObj.number,
                      file,
                      `adrs[${i}].decisions.steps[${sti}].number`,
                    ),
                    title: assertString(stepObj.title, file, `adrs[${i}].decisions.steps[${sti}].title`),
                    body: assertRichText(stepObj.body, file, `adrs[${i}].decisions.steps[${sti}].body`),
                  };
                })
              : undefined,
          diagram,
        },
        outcome: assertRichText(adr.outcome, file, `adrs[${i}].outcome`),
        tradeoffAccepted: assertString(adr.tradeoffAccepted, file, `adrs[${i}].tradeoffAccepted`),
      };
    }),
  };
}

function validateLeadershipContent(raw: unknown): LeadershipContent {
  const file = 'leadership.json';
  const root = assertRecord(raw, file, 'root');
  const metadata = assertMetadata(root.metadata, file);
  const header = assertRecord(root.header, file, 'header');
  const cadence = assertRecord(root.operatingCadence, file, 'operatingCadence');

  return {
    metadata,
    header: {
      eyebrow: assertString(header.eyebrow, file, 'header.eyebrow'),
      headline: assertString(header.headline, file, 'header.headline'),
      intro: assertString(header.intro, file, 'header.intro'),
    },
    principles: assertArray(root.principles, file, 'principles').map((p, i) => {
      const obj = assertRecord(p, file, `principles[${i}]`);
      return {
        id: assertString(obj.id, file, `principles[${i}].id`),
        number: assertString(obj.number, file, `principles[${i}].number`),
        title: assertString(obj.title, file, `principles[${i}].title`),
        thesis: assertString(obj.thesis, file, `principles[${i}].thesis`),
        paragraphs:
          obj.paragraphs !== undefined
            ? assertArray(obj.paragraphs, file, `principles[${i}].paragraphs`).map((para, pi) =>
                assertRichText(para, file, `principles[${i}].paragraphs[${pi}]`),
              )
            : undefined,
        bullets:
          obj.bullets !== undefined
            ? assertArray(obj.bullets, file, `principles[${i}].bullets`).map((b, bi) =>
                assertRichText(b, file, `principles[${i}].bullets[${bi}]`),
              )
            : undefined,
        stepIntro:
          obj.stepIntro !== undefined
            ? assertString(obj.stepIntro, file, `principles[${i}].stepIntro`)
            : undefined,
        steps:
          obj.steps !== undefined
            ? assertArray(obj.steps, file, `principles[${i}].steps`).map((s, si) => {
                const step = assertRecord(s, file, `principles[${i}].steps[${si}]`);
                return {
                  number: assertString(step.number, file, `principles[${i}].steps[${si}].number`),
                  text: assertRichText(step.text, file, `principles[${i}].steps[${si}].text`),
                };
              })
            : undefined,
        paragraphsAfterSteps:
          obj.paragraphsAfterSteps !== undefined
            ? assertArray(
                obj.paragraphsAfterSteps,
                file,
                `principles[${i}].paragraphsAfterSteps`,
              ).map((para, pi) =>
                assertRichText(para, file, `principles[${i}].paragraphsAfterSteps[${pi}]`),
              )
            : undefined,
        operatingRule: assertString(obj.operatingRule, file, `principles[${i}].operatingRule`),
      };
    }),
    operatingCadence: {
      id: assertString(cadence.id, file, 'operatingCadence.id'),
      eyebrow: assertString(cadence.eyebrow, file, 'operatingCadence.eyebrow'),
      title: assertString(cadence.title, file, 'operatingCadence.title'),
      intro: assertString(cadence.intro, file, 'operatingCadence.intro'),
      items: assertArray(cadence.items, file, 'operatingCadence.items').map((it, i) => {
        const obj = assertRecord(it, file, `operatingCadence.items[${i}]`);
        return {
          title: assertString(obj.title, file, `operatingCadence.items[${i}].title`),
          detail: assertString(obj.detail, file, `operatingCadence.items[${i}].detail`),
        };
      }),
    },
  };
}

function validateAgentFactoryContent(raw: unknown): AgentFactoryContent {
  const file = 'agent-factory.json';
  const root = assertRecord(raw, file, 'root');
  const metadata = assertMetadata(root.metadata, file);
  const header = assertRecord(root.header, file, 'header');
  const overview = assertRecord(root.overview, file, 'overview');
  const pipeline = assertRecord(root.pipelineArchitecture, file, 'pipelineArchitecture');
  const twoTier = assertRecord(root.twoTierArchitecture, file, 'twoTierArchitecture');
  const tradeoff = assertRecord(twoTier.tradeoff, file, 'twoTierArchitecture.tradeoff');
  const systemInAction = assertRecord(root.systemInAction, file, 'systemInAction');
  const capabilities = assertRecord(root.capabilities, file, 'capabilities');
  const governance = assertRecord(root.governanceAndGuardrails, file, 'governanceAndGuardrails');
  const outcomes = assertRecord(root.outcomesAndLessons, file, 'outcomesAndLessons');
  const lab = assertRecord(root.explorationLab, file, 'explorationLab');

  return {
    metadata,
    header: {
      eyebrow: assertString(header.eyebrow, file, 'header.eyebrow'),
      statusBadge: assertString(header.statusBadge, file, 'header.statusBadge'),
      headline: assertString(header.headline, file, 'header.headline'),
      intro: assertString(header.intro, file, 'header.intro'),
    },
    overview: {
      id: assertString(overview.id, file, 'overview.id'),
      repoLabel: assertString(overview.repoLabel, file, 'overview.repoLabel'),
      repoUrl: assertString(overview.repoUrl, file, 'overview.repoUrl'),
      stats: assertArray(overview.stats, file, 'overview.stats').map((s, i) =>
        assertString(s, file, `overview.stats[${i}]`),
      ),
    },
    pipelineArchitecture: {
      id: assertString(pipeline.id, file, 'pipelineArchitecture.id'),
      label: assertString(pipeline.label, file, 'pipelineArchitecture.label'),
      title: assertString(pipeline.title, file, 'pipelineArchitecture.title'),
      introSegments: assertRichText(
        pipeline.introSegments,
        file,
        'pipelineArchitecture.introSegments',
      ),
      stages: assertArray(pipeline.stages, file, 'pipelineArchitecture.stages').map((st, i) => {
        const obj = assertRecord(st, file, `pipelineArchitecture.stages[${i}]`);
        return {
          step: assertString(obj.step, file, `pipelineArchitecture.stages[${i}].step`),
          title: assertString(obj.title, file, `pipelineArchitecture.stages[${i}].title`),
          detail: assertString(obj.detail, file, `pipelineArchitecture.stages[${i}].detail`),
          gate: assertBoolean(obj.gate, file, `pipelineArchitecture.stages[${i}].gate`),
        };
      }),
      caption: assertString(pipeline.caption, file, 'pipelineArchitecture.caption'),
    },
    twoTierArchitecture: {
      id: assertString(twoTier.id, file, 'twoTierArchitecture.id'),
      label: assertString(twoTier.label, file, 'twoTierArchitecture.label'),
      title: assertString(twoTier.title, file, 'twoTierArchitecture.title'),
      tiers: assertArray(twoTier.tiers, file, 'twoTierArchitecture.tiers').map((t, i) => {
        const obj = assertRecord(t, file, `twoTierArchitecture.tiers[${i}]`);
        return {
          tierLabel: assertString(obj.tierLabel, file, `twoTierArchitecture.tiers[${i}].tierLabel`),
          badge: assertString(obj.badge, file, `twoTierArchitecture.tiers[${i}].badge`),
          title: assertString(obj.title, file, `twoTierArchitecture.tiers[${i}].title`),
          bullets: assertArray(obj.bullets, file, `twoTierArchitecture.tiers[${i}].bullets`).map(
            (b, bi) => assertRichText(b, file, `twoTierArchitecture.tiers[${i}].bullets[${bi}]`),
          ),
        };
      }),
      tradeoff: {
        label: assertString(tradeoff.label, file, 'twoTierArchitecture.tradeoff.label'),
        segments: assertRichText(
          tradeoff.segments,
          file,
          'twoTierArchitecture.tradeoff.segments',
        ),
      },
    },
    systemInAction: {
      id: assertString(systemInAction.id, file, 'systemInAction.id'),
      label: assertString(systemInAction.label, file, 'systemInAction.label'),
      title: assertString(systemInAction.title, file, 'systemInAction.title'),
      intro: assertString(systemInAction.intro, file, 'systemInAction.intro'),
      screenshots: assertArray(
        systemInAction.screenshots,
        file,
        'systemInAction.screenshots',
      ).map((s, i) => {
        const obj = assertRecord(s, file, `systemInAction.screenshots[${i}]`);
        return {
          label: assertString(obj.label, file, `systemInAction.screenshots[${i}].label`),
          src: assertString(obj.src, file, `systemInAction.screenshots[${i}].src`),
          width: assertNumber(obj.width, file, `systemInAction.screenshots[${i}].width`),
          height: assertNumber(obj.height, file, `systemInAction.screenshots[${i}].height`),
          alt: assertString(obj.alt, file, `systemInAction.screenshots[${i}].alt`),
          caption: assertString(obj.caption, file, `systemInAction.screenshots[${i}].caption`),
        };
      }),
    },
    capabilities: {
      id: assertString(capabilities.id, file, 'capabilities.id'),
      label: assertString(capabilities.label, file, 'capabilities.label'),
      title: assertString(capabilities.title, file, 'capabilities.title'),
      cards: assertArray(capabilities.cards, file, 'capabilities.cards').map((c, i) => {
        const obj = assertRecord(c, file, `capabilities.cards[${i}]`);
        const icon = assertString(obj.icon, file, `capabilities.cards[${i}].icon`);
        if (
          icon !== 'workflow' &&
          icon !== 'shield-check' &&
          icon !== 'layers' &&
          icon !== 'zap' &&
          icon !== 'layout-dashboard' &&
          icon !== 'rocket'
        ) {
          fail(file, `capabilities.cards[${i}].icon`, `unexpected icon "${icon}"`);
        }
        return {
          index: assertString(obj.index, file, `capabilities.cards[${i}].index`),
          title: assertString(obj.title, file, `capabilities.cards[${i}].title`),
          description: assertString(
            obj.description,
            file,
            `capabilities.cards[${i}].description`,
          ),
          icon,
        };
      }),
    },
    governanceAndGuardrails: {
      id: assertString(governance.id, file, 'governanceAndGuardrails.id'),
      label: assertString(governance.label, file, 'governanceAndGuardrails.label'),
      title: assertString(governance.title, file, 'governanceAndGuardrails.title'),
      items: assertArray(governance.items, file, 'governanceAndGuardrails.items').map((it, i) => {
        const obj = assertRecord(it, file, `governanceAndGuardrails.items[${i}]`);
        return {
          number: assertString(obj.number, file, `governanceAndGuardrails.items[${i}].number`),
          title: assertString(obj.title, file, `governanceAndGuardrails.items[${i}].title`),
          detail: assertString(obj.detail, file, `governanceAndGuardrails.items[${i}].detail`),
        };
      }),
    },
    outcomesAndLessons: {
      id: assertString(outcomes.id, file, 'outcomesAndLessons.id'),
      label: assertString(outcomes.label, file, 'outcomesAndLessons.label'),
      title: assertString(outcomes.title, file, 'outcomesAndLessons.title'),
      summarySegments: assertRichText(
        outcomes.summarySegments,
        file,
        'outcomesAndLessons.summarySegments',
      ),
      lessonsHeading: assertString(
        outcomes.lessonsHeading,
        file,
        'outcomesAndLessons.lessonsHeading',
      ),
      lessons: assertArray(outcomes.lessons, file, 'outcomesAndLessons.lessons').map((l, i) => {
        const obj = assertRecord(l, file, `outcomesAndLessons.lessons[${i}]`);
        return {
          lead: assertString(obj.lead, file, `outcomesAndLessons.lessons[${i}].lead`),
          detail: assertString(obj.detail, file, `outcomesAndLessons.lessons[${i}].detail`),
        };
      }),
    },
    explorationLab: {
      id: assertString(lab.id, file, 'explorationLab.id'),
      title: assertString(lab.title, file, 'explorationLab.title'),
      statusBadge: assertString(lab.statusBadge, file, 'explorationLab.statusBadge'),
      subtitle: assertString(lab.subtitle, file, 'explorationLab.subtitle'),
      cards: assertArray(lab.cards, file, 'explorationLab.cards').map((c, i) => {
        const obj = assertRecord(c, file, `explorationLab.cards[${i}]`);
        return {
          statusBadge: assertString(obj.statusBadge, file, `explorationLab.cards[${i}].statusBadge`),
          title: assertString(obj.title, file, `explorationLab.cards[${i}].title`),
          detail: assertString(obj.detail, file, `explorationLab.cards[${i}].detail`),
        };
      }),
    },
  };
}

const validatedSite = validateSiteContent(siteData);
const validatedHome = validateHomeContent(homeData);
const validatedAbout = validateAboutContent(aboutData);
const validatedArchitecture = validateArchitectureContent(architectureData);
const validatedLeadership = validateLeadershipContent(leadershipData);
const validatedAgentFactory = validateAgentFactoryContent(agentFactoryData);

export function getSiteContent(): SiteContent {
  return validatedSite;
}

export function getHomeContent(): HomeContent {
  return validatedHome;
}

export function getAboutContent(): AboutContent {
  return validatedAbout;
}

export function getArchitectureContent(): ArchitectureContent {
  return validatedArchitecture;
}

export function getLeadershipContent(): LeadershipContent {
  return validatedLeadership;
}

export function getAgentFactoryContent(): AgentFactoryContent {
  return validatedAgentFactory;
}
