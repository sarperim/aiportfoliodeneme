export type StackCategory = 'all' | 'backend' | 'devops' | 'ai';

export interface StackItem {
  label: string;
  category: Exclude<StackCategory, 'all'>;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  tags: string[];
  primaryLink?: {
    label: string;
    href: string;
  };
  secondaryText?: string;
  repoLink: {
    label: string;
    href: string;
    emphasize?: boolean;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  description: string;
}

export const PROFILE = {
  domain: 'sarperim.dev',
  status: '2027 Mezunu · Açık',
  discipline: 'Bilgisayar Mühendisliği · Backend & DevOps',
  location: 'Mersin / İstanbul',
  name: 'Sarp Erim Ercan',
  bio: 'ODTÜ Kuzey Kıbrıs Kampüsü Bilgisayar Mühendisliği öğrencisi. Sade ve güvenilir .NET / NestJS backend servisleri, Docker tabanlı bulut mimarileri ve spec-driven AI-Native iş akışları geliştiriyorum.',
  email: 'ercansarperim@gmail.com',
  githubUrl: 'https://github.com/sarperim',
  linkedinUrl: 'https://linkedin.com/in/sarpercan',
  websiteUrl: 'https://degerli.tech',
  websiteLabel: 'degerli.tech',
  stackSignature: 'Vite · React · TS · Tailwind · Motion',
} as const;

export const EDUCATION = {
  label: 'Eğitim',
  school: 'ODTÜ Kuzey Kıbrıs',
  degree: 'Bilgisayar Mühendisliği (B.S.)',
  details: 'İngilizce Eğitim · Beklenen Mezuniyet: Ocak 2027',
  languagesLabel: 'Diller',
  languagesValue: 'TR · EN',
  focusLabel: 'Odak',
  focusValue: 'AI-Native',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'degerli',
    title: 'Değerli',
    subtitle: 'BIST 100 Değer Yatırımı Platformu · Kurucu',
    badge: 'Prod',
    description:
      '100+ gereksinimi 200+ test senaryosuna bağlayan spec-driven iş akışıyla geliştirildi. Linux VPS üzerinde Docker Compose, CI/CD ve HTTPS ile yayında.',
    tags: ['.NET 10', 'PostgreSQL', 'React / TS', 'Docker Compose'],
    primaryLink: {
      label: 'degerli.tech',
      href: 'https://degerli.tech',
    },
    repoLink: {
      label: 'github.com/sarperim/degerli',
      href: 'https://github.com/sarperim/degerli',
      emphasize: false,
    },
  },
  {
    id: 'careersea',
    title: 'CareerSEA',
    subtitle: 'AI Destekli Kariyer Danışmanı · Full-Stack & DevOps',
    badge: 'Capstone',
    description:
      'C# servisini Python AI motorundan ayıran konteynerize mimari (.NET Aspire, Azure Container Apps). JWT korumalı PostgreSQL + EF Core backend ve hata toleranslı REST API sözleşmeleri.',
    tags: ['.NET Aspire', 'ASP.NET Core', 'Azure Container Apps', 'EF Core'],
    secondaryText: '3 Kişilik Ekip',
    repoLink: {
      label: 'github.com/sarperim/CareerSEA',
      href: 'https://github.com/sarperim/CareerSEA',
      emphasize: true,
    },
  },
];

export const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'backend', label: 'Backend' },
  { id: 'devops', label: 'Cloud & DevOps' },
  { id: 'ai', label: 'AI-Native' },
];

export const STACK_ITEMS: StackItem[] = [
  { label: 'C# / .NET 10', category: 'backend' },
  { label: 'ASP.NET Core', category: 'backend' },
  { label: 'EF Core', category: 'backend' },
  { label: 'NestJS / Prisma', category: 'backend' },
  { label: 'PostgreSQL / MSSQL', category: 'backend' },
  { label: 'C / SQL', category: 'backend' },
  { label: 'REST API & JWT', category: 'backend' },
  { label: 'Docker & Compose', category: 'devops' },
  { label: 'Linux VPS', category: 'devops' },
  { label: 'GitHub Actions', category: 'devops' },
  { label: 'Azure Container Apps', category: 'devops' },
  { label: 'Git / GitLab', category: 'devops' },
  { label: 'Spec-Driven AI', category: 'ai' },
  { label: 'AGENTS.md & MCP', category: 'ai' },
  { label: 'Agile / Scrum', category: 'ai' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'adesso',
    role: 'adesso Turkey · AI-Native Fellowship Stajyeri',
    period: 'Tem–Ağu 2026 · İstanbul',
    description:
      "20+ kişilik Agile ekipte NestJS, Prisma ve PostgreSQL ile greenfield ATS MVP backend'i (iş ilanı yaşam döngüsü, Kanban işe alım hattı) ve spec-to-code araç zinciriyle birim testli CV API'leri geliştirildi.",
  },
  {
    id: 'beko',
    role: 'Beko Corporate · Dijital Üretim Sistemleri Stajyeri',
    period: 'Tem–Ağu 2025 · Eskişehir',
    description:
      "Depo Yönetim Sistemi (WMS) arayüzü Kotlin'den React Native'e taşındı; eski VB6 RFID test aracı C# (RS-232) diline geçirilerek Siemens RFID donanım protokol uyumsuzluğu tespit edildi.",
  },
];

export const COMMUNITY = {
  eyebrow: 'Topluluk Çalışmaları · Teknik Koordinatör',
  title: 'METU NCC AI Society',
  description:
    'Kampüs çapında yapay zeka etkinlikleri organize ettim ve farklı disiplinlerden öğrencilere çoklu ajan iş akışlarını (AGENTS.md, Playwright MCP) öğreten uygulamalı atölyeler tasarladım.',
  tags: ['AGENTS.md', 'Playwright MCP', 'Multi-Agent Workflows'],
} as const;
