export interface SocialLink {
  id: 'github' | 'portfolio' | 'linkedin' | 'leetcode';
  label: string;
  handle: string;
  url: string;
  badgeColor: string;
  badgeUrl: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  url: string;
  description: string;
  stack: string;
  stars?: number;
  category: 'AI / NLP' | 'Data / NL2SQL' | 'Productivity' | 'Web Portfolio';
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
  focusAreas: ['NLP & Applied AI', 'NL2SQL Systems', 'TypeScript & Next.js'],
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

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'mental-health-detection-model',
    name: 'Mental-Health-Detection-Model',
    url: 'https://github.com/itsHarshDabas/Mental-Health-Detection-Model',
    description:
      'AI-powered NLP model to detect early indicators of anxiety and depression from text.',
    stack: 'Jupyter Notebook',
    stars: 5,
    category: 'AI / NLP',
  },
  {
    id: 'intelligent-data-dictionary-agent',
    name: 'Intelligent-Data-Dictionary-Agent',
    url: 'https://github.com/itsHarshDabas/Intelligent-Data-Dictionary-Agent',
    description:
      'Full-stack NL2SQL app to connect enterprise databases, generate data docs, and query in plain English.',
    stack: 'Python',
    stars: 2,
    category: 'Data / NL2SQL',
  },
  {
    id: 'daily-notebook',
    name: 'daily-notebook',
    url: 'https://github.com/HarshitBaghel420/daily-notebook',
    description:
      'Daily life tracker app designed to capture habits, notes, and everyday reflections.',
    stack: 'TypeScript',
    category: 'Productivity',
  },
  {
    id: 'personal-portfolio',
    name: 'Personal Portfolio',
    url: 'https://portfolio-lovat-xi-2ueo7qkxry.vercel.app/',
    description:
      'Personal web portfolio showcasing projects, engineering notes, and interactive builds.',
    stack: 'Next.js / Vercel',
    category: 'Web Portfolio',
  },
];

export const TYPING_BIO_URL =
  'https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3200&pause=1000&color=FBBF24&center=true&vCenter=true&width=640&lines=Always+write+your+ideas;Building+AI+%26+Full-Stack+Software;NL2SQL+%7C+NLP+%7C+TypeScript+%7C+Next.js';

export const STATS_URLS = {
  githubStats:
    'https://github-readme-stats.vercel.app/api?username=HarshitBaghel420&show_icons=true&bg_color=13233F&border_color=3B6998&title_color=FBBF24&text_color=E2E8F0&icon_color=93C5FD&hide_border=false',
  topLangs:
    'https://github-readme-stats.vercel.app/api/top-langs/?username=HarshitBaghel420&layout=compact&bg_color=13233F&border_color=3B6998&title_color=FBBF24&text_color=E2E8F0&hide_border=false',
  streakStats:
    'https://streak-stats.demolab.com/?user=HarshitBaghel420&background=13233F&border=3B6998&stroke=3B6998&ring=FBBF24&fire=F59E0B&currStreakLabel=FBBF24&sideLabels=E2E8F0&currStreakNum=F8FAFC&sideNums=F8FAFC&dates=93C5FD&bg_color=13233F&border_color=3B6998&title_color=FBBF24&text_color=E2E8F0',
  activityGraph:
    'https://github-readme-activity-graph.vercel.app/graph?username=HarshitBaghel420&bg_color=13233F&border_color=3B6998&color=E2E8F0&line=FBBF24&point=BAE6FD&area=true&area_color=2D6A4F&title_color=FBBF24&text_color=E2E8F0&hide_border=false',
} as const;

export const ABOUT_YAML = `name: Harshit Baghel
handle: "@HarshitBaghel420"
motto: "Always write your ideas"
focus:
  - Applied NLP & Machine Learning
  - NL2SQL & Data Engineering
  - Full-Stack Web Apps (TypeScript / Next.js)
currently_building:
  - Intelligent Data Dictionary Agent
  - daily-notebook`;

export function generateReadmeMarkdown(): string {
  const badges = SOCIAL_LINKS.map(
    (s) => `  <a href="${s.url}">
    <img src="${s.badgeUrl}" alt="${s.label}" />
  </a>`
  ).join('\n');

  const p1 = FEATURED_PROJECTS[0];
  const p2 = FEATURED_PROJECTS[1];
  const p3 = FEATURED_PROJECTS[2];
  const p4 = FEATURED_PROJECTS[3];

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

### Cabin Log — About

\`\`\`yaml
${ABOUT_YAML}
\`\`\`

<div align="center">
  <img src="./assets/winter-divider.svg" alt="Winter cabin divider" width="100%" />
</div>

### Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Languages & Web** | <img src="${TECH_STACK[0].skillIconsUrl}" alt="Python, TypeScript, JavaScript, React, Next.js, Node.js" /> |
| **AI / ML & Databases** | <img src="${TECH_STACK[1].skillIconsUrl}" alt="PyTorch, TensorFlow, PostgreSQL, SQLite" /> |
| **Tools & OS** | <img src="${TECH_STACK[2].skillIconsUrl}" alt="Git, Linux, VS Code" /> |

<div align="center">
  <img src="./assets/winter-divider.svg" alt="Winter cabin divider" width="100%" />
</div>

### Featured Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="${p1.url}">${p1.name}</a></h4>
      <p>${p1.description}</p>
      <p><sub><strong>Stack:</strong> ${p1.stack} · ★ ${p1.stars}</sub></p>
    </td>
    <td width="50%" valign="top">
      <h4><a href="${p2.url}">${p2.name}</a></h4>
      <p>${p2.description}</p>
      <p><sub><strong>Stack:</strong> ${p2.stack} · ★ ${p2.stars}</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4><a href="${p3.url}">${p3.name}</a></h4>
      <p>${p3.description}</p>
      <p><sub><strong>Stack:</strong> ${p3.stack}</sub></p>
    </td>
    <td width="50%" valign="top">
      <h4><a href="${p4.url}">${p4.name}</a></h4>
      <p>${p4.description}</p>
      <p><sub><strong>Stack:</strong> ${p4.stack}</sub></p>
    </td>
  </tr>
</table>

<div align="center">
  <img src="./assets/winter-divider.svg" alt="Winter cabin divider" width="100%" />
</div>

### GitHub Winter Analytics

<div align="center">
  <img height="168" src="${STATS_URLS.githubStats}" alt="Harshit Baghel GitHub Stats" />
  <img height="168" src="${STATS_URLS.topLangs}" alt="Harshit Baghel Top Languages" />
</div>

<br />

<div align="center">
  <img src="${STATS_URLS.streakStats}" alt="Harshit Baghel GitHub Streak" />
</div>

<br />

<div align="center">
  <img src="${STATS_URLS.activityGraph}" alt="Harshit Baghel Activity Graph" width="100%" />
</div>

<br />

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
}): AuditResult {
  const combined = `${files.readme}\n${files.heroSvg}\n${files.dividerSvg}`;
  const lowerCombined = combined.toLowerCase();

  const requiredStrings = [
    'HARSHIT BAGHEL',
    '@HarshitBaghel420',
    'Always write your ideas',
    'https://portfolio-lovat-xi-2ueo7qkxry.vercel.app/',
    'https://www.linkedin.com/in/harshit-baghel-5039a0381/',
    'https://leetcode.com/Footsurebead',
    'Mental-Health-Detection-Model',
    'Intelligent-Data-Dictionary-Agent',
    'daily-notebook',
    'Personal Portfolio',
    './assets/winter-hero.svg',
    './assets/winter-divider.svg',
    'readme-typing-svg.demolab.com',
    'skillicons.dev',
    'bg_color=13233F',
    'border_color=3B6998',
    'title_color=FBBF24',
    'text_color=E2E8F0',
  ];

  const missingRequired = requiredStrings.filter(
    (token) => !combined.includes(token)
  );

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
      label: 'All personal details, links, projects & winter-navy stats included',
      ok: missingRequired.length === 0,
      detail:
        missingRequired.length > 0
          ? `Missing: ${missingRequired.join(', ')}`
          : undefined,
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
      id: 'hero-svg-spec',
      label: 'winter-hero.svg is 900x280 with CSS @keyframes',
      ok: heroHasSizeAndKeyframes,
    },
    {
      id: 'divider-svg-spec',
      label: 'winter-divider.svg is 900x90 on #1D3557 with CSS @keyframes',
      ok: dividerHasSizeAndKeyframes,
    },
  ];

  return {
    passed: checks.every((c) => c.ok),
    checks,
  };
}
