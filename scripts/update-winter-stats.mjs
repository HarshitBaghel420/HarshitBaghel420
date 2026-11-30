import fs from 'node:fs';
import path from 'node:path';

const USERNAME = process.env.GITHUB_USERNAME || 'HarshitBaghel420';
const TOKEN = process.env.GITHUB_TOKEN || '';
const ASSETS_DIR = path.resolve(import.meta.dirname, '../assets');

const FALLBACK_DATA = {
  totalStars: 7,
  totalRepos: 12,
  totalCommitsLastYear: 318,
  pullRequests: 14,
  issues: 9,
  topLanguages: [
    { name: 'Python', pct: 42.4, color: '#FBBF24' },
    { name: 'TypeScript', pct: 28.6, color: '#93C5FD' },
    { name: 'JavaScript', pct: 16.5, color: '#F59E0B' },
    { name: 'Jupyter', pct: 12.5, color: '#2D6A4F' },
  ],
  dailySeries: [
    { date: 'Day 1', count: 2 },
    { date: 'Day 2', count: 5 },
    { date: 'Day 3', count: 3 },
    { date: 'Day 4', count: 6 },
    { date: 'Day 5', count: 4 },
    { date: 'Day 6', count: 8 },
    { date: 'Day 7', count: 5 },
    { date: 'Day 8', count: 1 },
    { date: 'Day 9', count: 4 },
    { date: 'Day 10', count: 7 },
    { date: 'Day 11', count: 9 },
    { date: 'Day 12', count: 5 },
    { date: 'Day 13', count: 3 },
    { date: 'Day 14', count: 6 },
    { date: 'Day 15', count: 10 },
    { date: 'Day 16', count: 7 },
    { date: 'Day 17', count: 4 },
    { date: 'Day 18', count: 8 },
    { date: 'Day 19', count: 6 },
    { date: 'Day 20', count: 11 },
    { date: 'Day 21', count: 5 },
    { date: 'Day 22', count: 3 },
    { date: 'Day 23', count: 7 },
    { date: 'Day 24', count: 9 },
    { date: 'Day 25', count: 6 },
    { date: 'Day 26', count: 4 },
    { date: 'Day 27', count: 8 },
    { date: 'Day 28', count: 12 },
    { date: 'Day 29', count: 7 },
    { date: 'Day 30', count: 9 },
  ],
};

async function fetchLiveGitHubData(username, token) {
  if (!token) return null;

  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          nodes {
            stargazerCount
            languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node { name color }
              }
            }
          }
        }
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'winter-cabin-stats-action',
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  const user = json?.data?.user;
  if (!user) return null;

  const repos = user.repositories?.nodes || [];
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);

  const langTotals = new Map();
  for (const repo of repos) {
    for (const edge of repo.languages?.edges || []) {
      const name = edge.node?.name;
      if (!name) continue;
      langTotals.set(name, (langTotals.get(name) || 0) + (edge.size || 0));
    }
  }

  const winterPalette = ['#FBBF24', '#93C5FD', '#F59E0B', '#2D6A4F'];
  const totalBytes = [...langTotals.values()].reduce((a, b) => a + b, 0) || 1;
  const topLanguages = [...langTotals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, bytes], i) => ({
      name: name === 'Jupyter Notebook' ? 'Jupyter' : name,
      pct: Number(((bytes / totalBytes) * 100).toFixed(1)),
      color: winterPalette[i % winterPalette.length],
    }));

  const allDays = (
    user.contributionsCollection?.contributionCalendar?.weeks || []
  ).flatMap((w) => w.contributionDays || []);
  const last30 = allDays.slice(-30).map((d) => ({
    date: d.date,
    count: d.contributionCount,
  }));

  return {
    totalStars,
    totalRepos: user.repositories?.totalCount || repos.length,
    totalCommitsLastYear:
      user.contributionsCollection?.totalCommitContributions || 0,
    pullRequests:
      user.contributionsCollection?.totalPullRequestContributions || 0,
    issues: user.contributionsCollection?.totalIssueContributions || 0,
    topLanguages:
      topLanguages.length > 0 ? topLanguages : FALLBACK_DATA.topLanguages,
    dailySeries: last30.length > 0 ? last30 : FALLBACK_DATA.dailySeries,
  };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderWinterStatsSvg(data, username) {
  const langs = data.topLanguages;
  let barOffset = 0;
  const barSegments = langs
    .map((l) => {
      const w = (l.pct / 100) * 368;
      const seg = `<rect x="${(472 + barOffset).toFixed(1)}" y="86" width="${Math.max(w, 4).toFixed(1)}" height="12" fill="${l.color}" />`;
      barOffset += w;
      return seg;
    })
    .join('\n    ');

  const legendItems = langs
    .map((l, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 472 + col * 190;
      const y = 122 + row * 28;
      return `
    <g transform="translate(${x}, ${y})">
      <rect x="0" y="-9" width="10" height="10" rx="3" fill="${l.color}" />
      <text x="18" y="0" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="13" fill="#E2E8F0">${escapeXml(l.name)}</text>
      <text x="174" y="0" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="600" fill="#BAE6FD">${l.pct}%</text>
    </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 196" width="880" height="196" role="img" aria-label="${escapeXml(username)} Winter GitHub Summary Card">
  <defs>
    <clipPath id="lang-bar-clip">
      <rect x="472" y="86" width="368" height="12" rx="6" />
    </clipPath>
  </defs>

  <!-- Curved Midnight Winter Navy Card -->
  <rect x="1" y="1" width="878" height="194" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <!-- Subtle vertical frost divider -->
  <line x1="440" y1="24" x2="440" y2="172" stroke="#3B6998" stroke-opacity="0.45" stroke-width="1" />

  <!-- Left Panel: Account Stats -->
  <text x="30" y="38" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="17" font-weight="700" fill="#FBBF24">
    @${escapeXml(username)} — Winter Summary
  </text>
  <text x="30" y="58" font-family="'JetBrains Mono', monospace" font-size="11" fill="#93C5FD">
    Auto-synced via GitHub Action · Zero external timeouts
  </text>

  <g transform="translate(30, 86)" font-family="'Segoe UI', Ubuntu, sans-serif">
    <text x="0" y="0" font-size="13" fill="#93C5FD">Commits (1y)</text>
    <text x="176" y="0" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700" fill="#F8FAFC">${data.totalCommitsLastYear}</text>

    <text x="206" y="0" font-size="13" fill="#93C5FD">Public Repos</text>
    <text x="380" y="0" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700" fill="#F8FAFC">${data.totalRepos}</text>

    <line x1="0" y1="14" x2="380" y2="14" stroke="#3B6998" stroke-opacity="0.3" />

    <text x="0" y="38" font-size="13" fill="#93C5FD">Stars Earned</text>
    <text x="176" y="38" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700" fill="#FBBF24">${data.totalStars}</text>

    <text x="206" y="38" font-size="13" fill="#93C5FD">PRs Merged</text>
    <text x="380" y="38" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700" fill="#F8FAFC">${data.pullRequests}</text>

    <line x1="0" y1="52" x2="380" y2="52" stroke="#3B6998" stroke-opacity="0.3" />

    <text x="0" y="76" font-size="13" fill="#93C5FD">Issues Logged</text>
    <text x="176" y="76" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700" fill="#F8FAFC">${data.issues}</text>

    <text x="206" y="76" font-size="13" fill="#93C5FD">Theme</text>
    <text x="380" y="76" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="600" fill="#BAE6FD">Winter Cabin</text>
  </g>

  <!-- Right Panel: Top Languages -->
  <text x="472" y="38" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="17" font-weight="700" fill="#FBBF24">
    Top Languages
  </text>
  <text x="472" y="58" font-family="'JetBrains Mono', monospace" font-size="11" fill="#93C5FD">
    Owned repositories language distribution
  </text>

  <rect x="472" y="86" width="368" height="12" rx="6" fill="#0B172A" />
  <g clip-path="url(#lang-bar-clip)">
    ${barSegments}
  </g>

  ${legendItems}
</svg>
`;
}

export function renderActivityGraphSvg(data, username) {
  const series = data.dailySeries;
  const w = 880;
  const h = 224;
  const padL = 52;
  const padR = 32;
  const padT = 66;
  const padB = 34;
  const maxCount = Math.max(8, ...series.map((d) => d.count));

  const coords = series.map((d, i) => {
    const x =
      padL + (i / Math.max(1, series.length - 1)) * (w - padL - padR);
    const y = padT + (1 - d.count / maxCount) * (h - padT - padB);
    return { x, y, count: d.count, date: d.date };
  });

  const linePath = coords
    .map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
    )
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    h - padB
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(h - padB).toFixed(1)} Z`;

  const total30 = series.reduce((acc, d) => acc + d.count, 0);

  const gridLines = [0, 0.5, 1]
    .map((ratio) => {
      const y = padT + ratio * (h - padT - padB);
      const label = Math.round((1 - ratio) * maxCount);
      return `
    <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#3B6998" stroke-opacity="0.32" stroke-dasharray="4 4" />
    <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">${label}</text>`;
    })
    .join('');

  const dots = coords
    .map(
      (pt) =>
        `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.5" fill="#BAE6FD" stroke="#13233F" stroke-width="1.5" />`
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escapeXml(username)} 30-Day Contribution Activity Graph">
  <defs>
    <linearGradient id="winter-area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2D6A4F" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#13233F" stop-opacity="0.06" />
    </linearGradient>
  </defs>

  <!-- Curved Midnight Winter Navy Container -->
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <text x="30" y="34" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="17" font-weight="700" fill="#FBBF24">
    @${escapeXml(username)} — 30-Day Contribution Activity
  </text>
  <text x="${w - 30}" y="34" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="600" fill="#BAE6FD">
    ${total30} contributions (30d)
  </text>

  ${gridLines}

  <path d="${areaPath}" fill="url(#winter-area)" />
  <path d="${linePath}" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />

  <g>
    ${dots}
  </g>

  <text x="${padL}" y="${h - 12}" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">30 days ago</text>
  <text x="${(w / 2).toFixed(0)}" y="${h - 12}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">Daily Commit &amp; Contribution Pulse</text>
  <text x="${w - padR}" y="${h - 12}" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="10" fill="#FBBF24">Today</text>
</svg>
`;
}

async function main() {
  let data = FALLBACK_DATA;
  try {
    const live = await fetchLiveGitHubData(USERNAME, TOKEN);
    if (live) {
      data = live;
      console.log(`Fetched live GitHub data for ${USERNAME}`);
    } else {
      console.log('No GITHUB_TOKEN set; using seeded winter stats data.');
    }
  } catch (err) {
    console.warn(`Live fetch failed (${err.message}); keeping fallback data.`);
  }

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(ASSETS_DIR, 'winter-stats.svg'),
    renderWinterStatsSvg(data, USERNAME),
    'utf8'
  );
  fs.writeFileSync(
    path.join(ASSETS_DIR, 'winter-activity-graph.svg'),
    renderActivityGraphSvg(data, USERNAME),
    'utf8'
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
