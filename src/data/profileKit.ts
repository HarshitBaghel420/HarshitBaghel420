export interface SocialLink {
  id: 'github' | 'portfolio' | 'linkedin' | 'leetcode';
  label: string;
  handle: string;
  url: string;
  badgeColor: string;
  badgeUrl: string;
}

export interface ZigzagProject {
  id: string;
  name: string;
  url: string;
  repoLabel: string;
  description: string;
  stack: string;
  stars?: number;
  category: string;
  imageFirst: boolean;
  descCardPath: string;
  imgCardPath: string;
}

export interface CompactProject {
  id: string;
  name: string;
  url: string;
  repoLabel: string;
  description: string;
  stack: string;
  stars?: number;
  category: string;
  cardPath: string;
}

export interface TechCategory {
  category: string;
  items: { id: string; label: string }[];
  skillIconsUrl: string;
}

export const WINTER_PALETTE = {
  midnightNavy: '#13233F',
  deepNavy: '#1E3A5F',
  dividerNavy: '#1D3557',
  frostBorder: '#3B6998',
  frostBlue: '#93C5FD',
  iceBlue: '#BAE6FD',
  pineGreen: '#2D6A4F',
  warmAmber: '#FBBF24',
  hearthOrange: '#F59E0B',
  snowWhite: '#F8FAFC',
  slateText: '#E2E8F0',
} as const;

export const PROFILE_INFO = {
  name: 'HARSHIT BAGHEL',
  githubUsername: 'HarshitBaghel420',
  githubHandle: '@HarshitBaghel420',
  githubUrl: 'https://github.com/HarshitBaghel420',
  motto: 'Always write your ideas',
  portfolioUrl: 'https://portfolio-lovat-xi-2ueo7qkxry.vercel.app/',
  linkedinUrl: 'https://www.linkedin.com/in/harshit-baghel-5039a0381/',
  leetcodeUrl: 'https://leetcode.com/Footsurebead',
  leetcodeHandle: 'Footsurebead',
  roleSummary: 'AI & Full-Stack Software Builder',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'portfolio-lovat-xi',
    url: PROFILE_INFO.portfolioUrl,
    badgeColor: '#F59E0B',
    badgeUrl:
      'https://img.shields.io/badge/Portfolio-F59E0B?style=for-the-badge&logo=vercel&logoColor=13233F',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'harshit-baghel',
    url: PROFILE_INFO.linkedinUrl,
    badgeColor: '#1E3A5F',
    badgeUrl:
      'https://img.shields.io/badge/LinkedIn-1E3A5F?style=for-the-badge&logo=linkedin&logoColor=F8FAFC',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'Footsurebead',
    url: PROFILE_INFO.leetcodeUrl,
    badgeColor: '#2D6A4F',
    badgeUrl:
      'https://img.shields.io/badge/LeetCode-2D6A4F?style=for-the-badge&logo=leetcode&logoColor=FBBF24',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@HarshitBaghel420',
    url: PROFILE_INFO.githubUrl,
    badgeColor: '#13233F',
    badgeUrl:
      'https://img.shields.io/badge/GitHub-13233F?style=for-the-badge&logo=github&logoColor=F8FAFC',
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    category: 'Languages & Web',
    items: [
      { id: 'py', label: 'Python' },
      { id: 'ts', label: 'TypeScript' },
      { id: 'js', label: 'JavaScript' },
      { id: 'react', label: 'React' },
      { id: 'nextjs', label: 'Next.js' },
      { id: 'nodejs', label: 'Node.js' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=py,ts,js,react,nextjs,nodejs&theme=dark',
  },
  {
    category: 'AI / ML & Databases',
    items: [
      { id: 'pytorch', label: 'PyTorch' },
      { id: 'tensorflow', label: 'TensorFlow' },
      { id: 'postgres', label: 'PostgreSQL' },
      { id: 'sqlite', label: 'SQLite' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=pytorch,tensorflow,postgres,sqlite&theme=dark',
  },
  {
    category: 'Tools & Environment',
    items: [
      { id: 'git', label: 'Git' },
      { id: 'linux', label: 'Linux' },
      { id: 'vscode', label: 'VS Code' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=git,linux,vscode&theme=dark',
  },
];

export const ZIGZAG_PROJECTS: ZigzagProject[] = [
  {
    id: 'tabpulse',
    name: 'TabPulse (Brouser_Buddy)',
    url: 'https://github.com/HarshitBaghel420/Brouser_Buddy',
    repoLabel: 'github.com/HarshitBaghel420/Brouser_Buddy',
    description:
      'Tab health at a glance for Brave & Chrome. Groups tabs by domain, detects duplicates, and freezes idle tabs locally to reclaim gigabytes of RAM with zero network calls.',
    stack: 'JavaScript · Chrome APIs',
    category: 'Browser Extension',
    imageFirst: false,
    descCardPath: './assets/card-tabpulse-desc.svg',
    imgCardPath: './assets/card-tabpulse-img.svg',
  },
  {
    id: 'rotoscope',
    name: 'Rotoscope',
    url: 'https://github.com/HarshitBaghel420/Rotoscope',
    repoLabel: 'github.com/HarshitBaghel420/Rotoscope',
    description:
      'Stylized silhouette and rotoscope filter that transforms portraits and video frames into bold two-tone graphic keyframes with clean contrast thresholding and edge flow.',
    stack: 'Python · OpenCV',
    category: 'Computer Vision',
    imageFirst: true,
    descCardPath: './assets/card-rotoscope-desc.svg',
    imgCardPath: './assets/card-rotoscope-img.svg',
  },
  {
    id: 'intelligent-data-dictionary-agent',
    name: 'Intelligent-Data-Dictionary-Agent',
    url: 'https://github.com/itsHarshDabas/Intelligent-Data-Dictionary-Agent',
    repoLabel: 'github.com/itsHarshDabas/Intelligent-Data-Dictionary-Agent',
    description:
      'Full-stack NL2SQL app to connect enterprise databases, generate data docs, and query schemas in plain English.',
    stack: 'Python',
    stars: 2,
    category: 'Enterprise NL2SQL',
    imageFirst: false,
    descCardPath: './assets/card-nl2sql-desc.svg',
    imgCardPath: './assets/card-nl2sql-img.svg',
  },
];

export const COMPACT_PROJECTS: CompactProject[] = [
  {
    id: 'mental-health-detection-model',
    name: 'Mental-Health-Detection-Model',
    url: 'https://github.com/itsHarshDabas/Mental-Health-Detection-Model',
    repoLabel: 'itsHarshDabas/Mental-Health-Detection-Model',
    description:
      'AI-powered NLP model to detect early indicators of anxiety and depression from text.',
    stack: 'Jupyter Notebook',
    stars: 5,
    category: 'AI / NLP',
    cardPath: './assets/card-mental-health.svg',
  },
  {
    id: 'daily-notebook',
    name: 'daily-notebook',
    url: 'https://github.com/HarshitBaghel420/daily-notebook',
    repoLabel: 'HarshitBaghel420/daily-notebook',
    description:
      'Daily life tracker app designed to capture habits, ideas, and structured reflections.',
    stack: 'TypeScript',
    category: 'Productivity',
    cardPath: './assets/card-daily-notebook.svg',
  },
  {
    id: 'personal-portfolio',
    name: 'Personal Portfolio',
    url: 'https://portfolio-lovat-xi-2ueo7qkxry.vercel.app/',
    repoLabel: 'portfolio-lovat-xi-2ueo7qkxry.vercel.app',
    description:
      'Personal web portfolio showcasing projects, engineering notes, and interactive builds.',
    stack: 'Next.js / Vercel',
    category: 'Web Portfolio',
    cardPath: './assets/card-portfolio.svg',
  },
];

export const TYPING_BIO_URL =
  'https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3200&pause=1000&color=FBBF24&center=true&vCenter=true&width=640&lines=Always+write+your+ideas;Building+AI+%26+Full-Stack+Software;TabPulse+%7C+Rotoscope+%7C+NL2SQL+%7C+Next.js';

export const STREAK_CARD_URL =
  'https://streak-stats.demolab.com/?user=HarshitBaghel420&background=13233F&border=3B6998&border_radius=18&stroke=3B6998&ring=FBBF24&fire=F59E0B&currStreakLabel=FBBF24&sideLabels=E2E8F0&currStreakNum=F8FAFC&sideNums=F8FAFC&dates=93C5FD';

export const ABOUT_YAML = `name: Harshit Baghel
handle: "@HarshitBaghel420"
motto: "Always write your ideas"
focus:
  - Browser Tools & Systems (TabPulse / Brouser_Buddy)
  - Computer Vision & Creative Pipelines (Rotoscope)
  - Applied NLP, NL2SQL & Full-Stack Web Apps`;

export function generateReadmeMarkdown(): string {
  const badges = SOCIAL_LINKS.map(
    (s) => `  <a href="${s.url}">
    <img src="${s.badgeUrl}" alt="${s.label}" />
  </a>`
  ).join('\n');

  const zigzagRows = ZIGZAG_PROJECTS.map((proj) => {
    const descAnchor = `  <a href="${proj.url}">
    <img src="${proj.descCardPath}" alt="${proj.name} — description" width="48%" />
  </a>`;
    const imgAnchor = `  <a href="${proj.url}">
    <img src="${proj.imgCardPath}" alt="${proj.name} — preview" width="48%" />
  </a>`;

    const pair = proj.imageFirst
      ? `${imgAnchor}\n  &nbsp;\n${descAnchor}`
      : `${descAnchor}\n  &nbsp;\n${imgAnchor}`;

    return `<p align="center">\n${pair}\n  <br />\n  <sub>Repository: <a href="${proj.url}">${proj.repoLabel}</a></sub>\n</p>`;
  }).join('\n\n');

  const compactRow = COMPACT_PROJECTS.map(
    (proj) => `  <a href="${proj.url}">
    <img src="${proj.cardPath}" alt="${proj.name}" width="32%" />
  </a>`
  ).join('\n');

  const compactLinks = COMPACT_PROJECTS.map(
    (proj) => `<a href="${proj.url}">${proj.repoLabel}</a>`
  ).join(' · ');

  return `<div align="center">
  <img src="./assets/winter-hero.svg" alt="${PROFILE_INFO.name} — ${PROFILE_INFO.motto}" width="100%" />
</div>

<br />

<div align="center">
  <a href="${PROFILE_INFO.githubUrl}">
    <img src="${TYPING_BIO_URL}" alt="${PROFILE_INFO.motto}" />
  </a>
</div>

<div align="center">
${badges}
</div>

<br />

### Cabin Log — Intro

\`\`\`yaml
${ABOUT_YAML}
\`\`\`

### Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Languages & Web** | <img src="${TECH_STACK[0].skillIconsUrl}" alt="Python, TypeScript, JavaScript, React, Next.js, Node.js" /> |
| **AI / ML & Databases** | <img src="${TECH_STACK[1].skillIconsUrl}" alt="PyTorch, TensorFlow, PostgreSQL, SQLite" /> |
| **Tools & OS** | <img src="${TECH_STACK[2].skillIconsUrl}" alt="Git, Linux, VS Code" /> |

---

### Featured Projects

${zigzagRows}

<p align="center">
${compactRow}
  <br />
  <sub>Links: ${compactLinks}</sub>
</p>

---

### GitHub Winter Analytics

<p align="center">
  <img src="./assets/winter-stats.svg" alt="Harshit Baghel Winter Summary & Top Languages" width="100%" />
</p>

<p align="center">
  <img src="./assets/winter-activity-graph.svg" alt="Harshit Baghel 30-Day Contribution Activity Graph" width="100%" />
</p>

<div align="center">
  <img src="${STREAK_CARD_URL}" alt="Harshit Baghel GitHub Streak" />
</div>

<br />

<div align="center">
  <img src="./assets/winter-divider.svg" alt="Winter cabin divider" width="100%" />
</div>

<div align="center">
  <sub><em>"${PROFILE_INFO.motto}"</em> — ${PROFILE_INFO.name} (<a href="${PROFILE_INFO.githubUrl}">${PROFILE_INFO.githubHandle}</a>)</sub>
</div>
`;
}

export interface AuditResult {
  passed: boolean;
  checks: { id: string; label: string; ok: boolean; detail?: string }[];
}

export function auditKitCompliance(files: {
  readme: string;
  heroSvg: string;
  dividerSvg: string;
  cardSvgs: Record<string, string>;
}): AuditResult {
  const allSvgText = [
    files.heroSvg,
    files.dividerSvg,
    ...Object.values(files.cardSvgs),
  ].join('\n');
  const combined = `${files.readme}\n${allSvgText}`;
  const lowerCombined = combined.toLowerCase();

  const requiredStrings = [
    'HARSHIT BAGHEL',
    '@HarshitBaghel420',
    'Always write your ideas',
    'https://portfolio-lovat-xi-2ueo7qkxry.vercel.app/',
    'https://www.linkedin.com/in/harshit-baghel-5039a0381/',
    'https://leetcode.com/Footsurebead',
    'https://github.com/HarshitBaghel420/Brouser_Buddy',
    'https://github.com/HarshitBaghel420/Rotoscope',
    'Mental-Health-Detection-Model',
    'Intelligent-Data-Dictionary-Agent',
    'daily-notebook',
    'Personal Portfolio',
    './assets/winter-hero.svg',
    './assets/winter-divider.svg',
    './assets/winter-stats.svg',
    './assets/winter-activity-graph.svg',
    'readme-typing-svg.demolab.com',
    'skillicons.dev',
  ];

  const missingRequired = requiredStrings.filter(
    (token) => !combined.includes(token)
  );

  const dividerMatches =
    files.readme.match(/\.\/assets\/winter-divider\.svg/g) || [];
  const onlyOneDividerAtEnd =
    dividerMatches.length === 1 &&
    files.readme.lastIndexOf('./assets/winter-divider.svg') >
      files.readme.lastIndexOf('winter-activity-graph.svg');

  const cardEntries = Object.entries(files.cardSvgs);
  const allCardsCurved =
    cardEntries.length >= 11 &&
    cardEntries.every(([, svg]) => svg.includes('rx="18"'));

  const hasForbiddenAssignments =
    lowerCombined.includes('nand2tetris') || lowerCombined.includes('web_dev3');

  const hasSnakeAnimation =
    lowerCombined.includes('snake') || lowerCombined.includes('platane/snk');

  const hasNeonCyan =
    lowerCombined.includes('#00ffff') ||
    lowerCombined.includes('00ffff') ||
    lowerCombined.includes('color=00ffff');

  const heroHasSizeAndKeyframes =
    files.heroSvg.includes('viewBox="0 0 900 280"') &&
    files.heroSvg.includes('@keyframes');

  const dividerHasSizeAndKeyframes =
    files.dividerSvg.includes('viewBox="0 0 900 90"') &&
    files.dividerSvg.includes('#1D3557') &&
    files.dividerSvg.includes('@keyframes');

  const requiredTechIds = [
    'py',
    'ts',
    'js',
    'react',
    'nextjs',
    'nodejs',
    'pytorch',
    'tensorflow',
    'postgres',
    'sqlite',
    'git',
    'linux',
    'vscode',
  ];
  const missingTech = requiredTechIds.filter(
    (tech) => !files.readme.includes(tech)
  );

  const checks = [
    {
      id: 'personal-and-links',
      label:
        'All personal details, TabPulse/Brouser_Buddy, Rotoscope & projects included',
      ok: missingRequired.length === 0,
      detail:
        missingRequired.length > 0
          ? `Missing: ${missingRequired.join(', ')}`
          : undefined,
    },
    {
      id: 'single-end-divider',
      label: 'Animated winter-divider.svg appears only once at the very end',
      ok: onlyOneDividerAtEnd,
    },
    {
      id: 'curvy-svg-cards',
      label:
        'All project & analytics SVG cards use curved rx="18" frames (no square HTML tables)',
      ok: allCardsCurved && !files.readme.includes('<table>'),
    },
    {
      id: 'tech-stack',
      label: 'All 13 requested technologies included via skillicons.dev',
      ok: missingTech.length === 0,
      detail:
        missingTech.length > 0
          ? `Missing tech: ${missingTech.join(', ')}`
          : undefined,
    },
    {
      id: 'exclude-assignments',
      label: 'College/course assignments (Nand2Tetris, Web_dev3_*) excluded',
      ok: !hasForbiddenAssignments,
    },
    {
      id: 'no-snake',
      label: 'No snake animation anywhere in kit',
      ok: !hasSnakeAnimation,
    },
    {
      id: 'no-neon-cyan',
      label: 'No neon cyan (#00FFFF) or cyberpunk styling',
      ok: !hasNeonCyan,
    },
    {
      id: 'hero-and-divider-svg',
      label: 'Hero (900×280) and end divider (900×90) SVGs have CSS @keyframes',
      ok: heroHasSizeAndKeyframes && dividerHasSizeAndKeyframes,
    },
  ];

  return {
    passed: checks.every((c) => c.ok),
    checks,
  };
}
