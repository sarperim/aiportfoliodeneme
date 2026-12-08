export interface Project {
  id: string;
  title: string;
  meta: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  details: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Sarp Erim Ercan',
  title: 'Computer Engineer',
  focusBadge: 'Backend · Product Management · Forward Deployed',
  headline: 'Building resilient backend systems and shipping them with customers.',
  bio: "I'm a computer engineer who works across distributed backend architecture, product scoping, and hands-on enterprise deployment. I turn ambiguous customer bottlenecks into reliable, measurable software.",
  email: 'sarp@ercan.dev',
  location: 'San Francisco, CA · Open to Backend, PM, and FDE roles',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'distributed-rate-limiter',
    title: 'Distributed Rate Limiter',
    meta: 'Backend · Go, Redis, gRPC',
    summary:
      'Token-bucket service sustaining 45k req/s with sub-2ms p99 overhead across multi-region edge clusters.',
    year: '2025',
    role: 'Backend Architecture',
    tags: ['Go', 'Kubernetes'],
    metrics: [
      { label: 'Sustained Throughput', value: '45k req/s' },
      { label: 'p99 Overhead', value: '< 2ms' },
      { label: 'Edge Regions', value: '4 clusters' },
    ],
    details: [
      'Designed an atomic Lua-backed token-bucket protocol in Redis with local in-memory burst allowances to absorb regional traffic spikes.',
      'Exposed a low-allocation gRPC check API in Go with automatic fail-open circuit breaking and Prometheus latency histograms.',
      'Rolled out zero-downtime policy updates across Kubernetes edge clusters, eliminating noisy-neighbor cascading timeouts.',
    ],
  },
  {
    id: 'enterprise-onboarding-copilot',
    title: 'Enterprise Onboarding Copilot',
    meta: 'FDE & PM · TypeScript, Postgres',
    summary:
      'Embedded with 12 enterprise accounts to cut data-pipeline integration time from 3 weeks to 4 days.',
    year: '2025',
    role: 'Forward Deployed & PM',
    tags: ['TypeScript', 'PostgreSQL', 'Product Discovery'],
    metrics: [
      { label: 'Integration Time', value: '3 wks → 4 days' },
      { label: 'Enterprise Accounts', value: '12 deployed' },
      { label: 'Schema Error Drop', value: '-72%' },
    ],
    details: [
      'Shadowed customer data engineers across 12 deployments to map recurring schema-drift and auth-handoff bottlenecks.',
      'Scoped and shipped a guided TypeScript & PostgreSQL connector validator that surfaces mapping mismatches before production cutover.',
      'Turned field playbooks into self-serve product templates, freeing forward deployed engineers to focus on high-value custom workflows.',
    ],
  },
  {
    id: 'telemetry-cost-explorer',
    title: 'Telemetry Cost Explorer',
    meta: 'PM & Backend · Python, ClickHouse',
    summary:
      'Defined product spec and built attribution queries that lowered customer observability spend by 28%.',
    year: '2024',
    role: 'Product Management & Backend',
    tags: ['Python', 'Product Discovery'],
    metrics: [
      { label: 'Observability Spend', value: '-28%' },
      { label: 'Query Latency', value: '340ms p95' },
      { label: 'Adoption', value: '84% of teams' },
    ],
    details: [
      'Authored the PRD after interviewing 20+ platform leads struggling to pinpoint high-cardinality log and metric producers.',
      'Built Python ingestion rollups and materialized ClickHouse views to attribute telemetry volume by service, team, and release SHA.',
      'Paired spend breakdowns with one-click retention and sampling recommendations that paid for themselves within the first billing cycle.',
    ],
  },
  {
    id: 'event-replay-engine',
    title: 'Event Replay Engine',
    meta: 'Backend · Rust, Kafka, S3',
    summary:
      'Deterministic webhook replay CLI and worker pool recovering 1.4M failed events with zero duplicates.',
    year: '2023',
    role: 'Distributed Systems',
    tags: ['Kafka', 'Kubernetes'],
    metrics: [
      { label: 'Recovered Events', value: '1.4M+' },
      { label: 'Duplicate Deliveries', value: '0' },
      { label: 'Recovery Window', value: '< 12 min' },
    ],
    details: [
      'Built an idempotent dead-letter archive pipeline streaming failed Kafka partitions to partitioned Parquet snapshots in S3.',
      'Implemented a deterministic replay CLI with time-range slicing, per-tenant rate caps, and dry-run payload inspection.',
      'Verified end-to-end delivery guarantees with idempotency keys, cutting incident recovery from hours of manual scripts to minutes.',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'meridian-ai',
    period: '2024 – Present',
    role: 'Forward Deployed Engineer',
    company: 'Meridian AI',
    description:
      'Partnered with enterprise engineering teams to deploy custom ingestion connectors, translate field feedback into roadmap specs, and close $1.8M in expansion ARR.',
    tags: ['TypeScript', 'Python', 'Kubernetes', 'Product Discovery'],
  },
  {
    id: 'kestrel-cloud',
    period: '2022 – 2024',
    role: 'Software Engineer, Backend',
    company: 'Kestrel Cloud',
    description:
      'Owned core billing metering pipelines in Go and PostgreSQL, cutting reconciliation latency by 64% and eliminating monthly invoice drift.',
    tags: ['Go', 'PostgreSQL', 'Kafka'],
  },
  {
    id: 'northstar-labs',
    period: '2021 – 2022',
    role: 'Associate Product Engineer',
    company: 'Northstar Labs',
    description:
      'Ran 30+ developer interviews, wrote PRDs, and shipped the self-serve API key management console.',
    tags: ['TypeScript', 'PostgreSQL', 'Product Discovery'],
  },
];

export const CORE_STACK = [
  'Go',
  'Python',
  'TypeScript',
  'PostgreSQL',
  'Kafka',
  'Kubernetes',
  'Product Discovery',
] as const;
