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
  duskPlum: '#22192B',
  ridgePlum: '#2E223A',
  deepNight: '#16101E',
  mauveBorder: '#7F6678',
  peachMist: '#DAA48D',
  frostPeach: '#F3C8B2',
  terracotta: '#DB754C',
  sunsetAmber: '#E9A773',
  sienna: '#9E472A',
  snowCream: '#F7ECE5',
  slateText: '#EDE4EA',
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
  roleSummary: 'C++ · MERN · SQL · AI & Systems Builder',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'portfolio',
    label: 'Portfolio',
    handle: 'portfolio-lovat-xi',
    url: PROFILE_INFO.portfolioUrl,
    badgeColor: '#E9A773',
    badgeUrl:
      'https://img.shields.io/badge/Portfolio-E9A773?style=for-the-badge&logo=vercel&logoColor=16101E',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'harshit-baghel',
    url: PROFILE_INFO.linkedinUrl,
    badgeColor: '#2E223A',
    badgeUrl:
      'https://img.shields.io/badge/LinkedIn-2E223A?style=for-the-badge&logo=linkedin&logoColor=F7ECE5',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'Footsurebead',
    url: PROFILE_INFO.leetcodeUrl,
    badgeColor: '#9E472A',
    badgeUrl:
      'https://img.shields.io/badge/LeetCode-9E472A?style=for-the-badge&logo=leetcode&logoColor=F7ECE5',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@HarshitBaghel420',
    url: PROFILE_INFO.githubUrl,
    badgeColor: '#22192B',
    badgeUrl:
      'https://img.shields.io/badge/GitHub-22192B?style=for-the-badge&logo=github&logoColor=F7ECE5',
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    category: 'Languages',
    items: [
      { id: 'cpp', label: 'C++' },
      { id: 'py', label: 'Python' },
      { id: 'ts', label: 'TypeScript' },
      { id: 'js', label: 'JavaScript' },
      { id: 'html', label: 'HTML5' },
      { id: 'css', label: 'CSS3' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=cpp,py,ts,js,html,css&theme=dark',
  },
  {
    category: 'MERN & Web Frameworks',
    items: [
      { id: 'mongodb', label: 'MongoDB' },
      { id: 'express', label: 'Express.js' },
      { id: 'react', label: 'React' },
      { id: 'nodejs', label: 'Node.js' },
      { id: 'nextjs', label: 'Next.js' },
      { id: 'tailwind', label: 'Tailwind CSS' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=mongodb,express,react,nodejs,nextjs,tailwind&theme=dark',
  },
  {
    category: 'SQL, Databases & AI / ML',
    items: [
      { id: 'postgres', label: 'PostgreSQL' },
      { id: 'mysql', label: 'MySQL (SQL)' },
      { id: 'sqlite', label: 'SQLite' },
      { id: 'pytorch', label: 'PyTorch' },
      { id: 'tensorflow', label: 'TensorFlow' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=postgres,mysql,sqlite,pytorch,tensorflow&theme=dark',
  },
  {
    category: 'Tools & Dev Environment',
    items: [
      { id: 'git', label: 'Git' },
      { id: 'github', label: 'GitHub' },
      { id: 'docker', label: 'Docker' },
      { id: 'postman', label: 'Postman' },
      { id: 'linux', label: 'Linux' },
      { id: 'vscode', label: 'VS Code' },
    ],
    skillIconsUrl:
      'https://skillicons.dev/icons?i=git,github,docker,postman,linux,vscode&theme=dark',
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
  'https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3200&pause=1000&color=E9A773&center=true&vCenter=true&width=640&lines=Always+write+your+ideas;C%2B%2B+%7C+MERN+Stack+%7C+SQL+%7C+AI+Systems;TabPulse+%7C+Rotoscope+%7C+NL2SQL+%7C+Next.js';

export const STREAK_CARD_URL =
  'https://streak-stats.demolab.com/?user=HarshitBaghel420&background=22192B&border=7F6678&border_radius=18&stroke=7F6678&ring=E9A773&fire=DB754C&currStreakLabel=E9A773&sideLabels=EDE4EA&currStreakNum=F7ECE5&sideNums=F7ECE5&dates=DAA48D';

export const ABOUT_YAML = `name: Harshit Baghel
handle: "@HarshitBaghel420"
motto: "Always write your ideas"
stack: C++ · MERN · SQL · Python · TypeScript
focus:
  - Browser Tools & Systems (TabPulse / Brouser_Buddy)
  - Computer Vision & Creative Pipelines (Rotoscope)
  - Full-Stack MERN, NL2SQL & Applied AI Apps`;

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
  <img src="./assets/winter-hero.gif" alt="${PROFILE_INFO.name} — ${PROFILE_INFO.motto}" width="100%" />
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
| **Languages** | <img src="${TECH_STACK[0].skillIconsUrl}" alt="C++, Python, TypeScript, JavaScript, HTML5, CSS3" /> |
| **MERN & Web Frameworks** | <img src="${TECH_STACK[1].skillIconsUrl}" alt="MongoDB, Express.js, React, Node.js, Next.js, Tailwind CSS" /> |
| **SQL, Databases & AI / ML** | <img src="${TECH_STACK[2].skillIconsUrl}" alt="PostgreSQL, MySQL, SQLite, PyTorch, TensorFlow" /> |
| **Tools & Dev Environment** | <img src="${TECH_STACK[3].skillIconsUrl}" alt="Git, GitHub, Docker, Postman, Linux, VS Code" /> |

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
  hasHeroGif: boolean;
  dividerSvg: string;
  cardSvgs: Record<string, string>;
}): AuditResult {
  const allSvgText = [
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
    './assets/winter-hero.gif',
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

  const dividerHasSizeAndKeyframes =
    files.dividerSvg.includes('viewBox="0 0 900 90"') &&
    files.dividerSvg.includes('#22192B') &&
    files.dividerSvg.includes('@keyframes');

  const requiredTechIds = [
    'cpp',
    'py',
    'ts',
    'js',
    'html',
    'css',
    'mongodb',
    'express',
    'react',
    'nodejs',
    'nextjs',
    'tailwind',
    'postgres',
    'mysql',
    'sqlite',
    'pytorch',
    'tensorflow',
    'git',
    'github',
    'docker',
    'postman',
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
      label:
        'Expanded tech stack (23 tools: C++, SQL, MERN, AI/ML & DevOps) included via skillicons.dev',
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
      id: 'hero-and-divider-media',
      label:
        'Animated winter-hero.gif (900×340) and closing winter-divider.svg (900×90) ready',
      ok: files.hasHeroGif && dividerHasSizeAndKeyframes,
    },
  ];

  return {
    passed: checks.every((c) => c.ok),
    checks,
  };
}
