import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');
const PROJECTS_DIR = path.join(ASSETS_DIR, 'projects');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildDescriptionCard({
  eyebrow,
  title,
  lines,
  footerLeft,
  footerRight,
  accentColor = '#FBBF24',
  titleSize = 20,
  starCount = null,
}) {
  const textLines = lines
    .map(
      (line, i) =>
        `<text x="28" y="${108 + i * 24}" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="14" fill="#E2E8F0">${escapeXml(line)}</text>`
    )
    .join('\n  ');

  const starBadge =
    typeof starCount === 'number'
      ? `<g transform="translate(88, 234)">
      <polygon points="6,0 7.8,3.8 12,4.4 9,7.3 9.7,11.5 6,9.5 2.3,11.5 3,7.3 0,4.4 4.2,3.8" fill="#FBBF24" />
      <text x="16" y="10" font-family="'JetBrains Mono', monospace" font-size="11.5" font-weight="600" fill="#FBBF24">${starCount}</text>
    </g>`
      : '';

  const rightFontSize = footerRight.length > 25 ? 10 : 11;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 270" width="430" height="270" role="img" aria-label="${escapeXml(title)}">
  <rect x="1" y="1" width="428" height="268" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <!-- Subtle corner snow pixel detail -->
  <rect x="394" y="20" width="4" height="4" fill="#BAE6FD" opacity="0.55" />
  <rect x="402" y="28" width="3" height="3" fill="#93C5FD" opacity="0.4" />

  <text x="28" y="38" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600" letter-spacing="1.2" fill="#93C5FD">
    ${escapeXml(eyebrow)}
  </text>

  <text x="28" y="68" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="${titleSize}" font-weight="700" fill="${accentColor}">
    ${escapeXml(title)}
  </text>

  <!-- Accent rule -->
  <rect x="28" y="80" width="54" height="3" rx="1.5" fill="${accentColor}" />
  <rect x="88" y="80" width="14" height="3" rx="1.5" fill="#2D6A4F" />

  ${textLines}

  <line x1="28" y1="220" x2="402" y2="220" stroke="#3B6998" stroke-opacity="0.38" stroke-width="1" />

  <text x="28" y="244" font-family="'JetBrains Mono', monospace" font-size="11" fill="#BAE6FD">
    ${escapeXml(footerLeft)}
  </text>
  ${starBadge}
  <text x="402" y="244" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="${rightFontSize}" font-weight="600" fill="${accentColor}">
    ${escapeXml(footerRight)}
  </text>
</svg>
`;
}

function buildCompactCard({
  eyebrow,
  title,
  titleSize = 15.5,
  lines,
  footerLeft,
  footerRight = 'Repo ->',
  starCount = null,
}) {
  const body = lines
    .map(
      (line, i) =>
        `<text x="22" y="${84 + i * 20}" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="12.5" fill="#E2E8F0">${escapeXml(line)}</text>`
    )
    .join('\n  ');

  const starEl =
    typeof starCount === 'number'
      ? `<g transform="translate(238, 22)">
      <polygon points="5.5,0 7.1,3.4 11,4 8.2,6.7 8.9,10.5 5.5,8.7 2.1,10.5 2.8,6.7 0,4 3.9,3.4" fill="#FBBF24" />
      <text x="15" y="9.5" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#FBBF24">${starCount}</text>
    </g>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 284 168" width="284" height="168" role="img" aria-label="${escapeXml(title)}">
  <rect x="1" y="1" width="282" height="166" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <text x="22" y="32" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600" fill="#93C5FD">
    ${escapeXml(eyebrow)}
  </text>
  ${starEl}

  <text x="22" y="56" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="${titleSize}" font-weight="700" fill="#FBBF24">
    ${escapeXml(title)}
  </text>

  ${body}

  <line x1="22" y1="130" x2="262" y2="130" stroke="#3B6998" stroke-opacity="0.35" />
  <text x="22" y="150" font-family="'JetBrains Mono', monospace" font-size="10.5" fill="#BAE6FD">
    ${escapeXml(footerLeft)}
  </text>
  <text x="262" y="150" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600" fill="#FBBF24">
    ${escapeXml(footerRight)}
  </text>
</svg>
`;
}

function buildTabPulseImgCard(tabpulseB64) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 270" width="430" height="270" role="img" aria-label="TabPulse Browser Extension Screenshot">
  <defs>
    <clipPath id="tabpulse-shot-clip">
      <rect x="238" y="14" width="174" height="242" rx="12" ry="12" />
    </clipPath>
  </defs>

  <rect x="1" y="1" width="428" height="268" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <!-- Left Side Highlight Panel -->
  <text x="24" y="38" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600" letter-spacing="1.1" fill="#93C5FD">
    LIVE EXTENSION UI
  </text>
  <text x="24" y="64" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="19" font-weight="700" fill="#F8FAFC">
    TabPulse Popup
  </text>
  <rect x="24" y="76" width="46" height="3" rx="1.5" fill="#FBBF24" />

  <g transform="translate(24, 100)">
    <rect x="0" y="0" width="194" height="44" rx="10" fill="#0B172A" stroke="#3B6998" stroke-opacity="0.45" />
    <text x="14" y="19" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">TAB HEALTH</text>
    <text x="14" y="35" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="700" fill="#FBBF24">74 Open · 72 Frozen</text>

    <rect x="0" y="54" width="194" height="44" rx="10" fill="#0B172A" stroke="#3B6998" stroke-opacity="0.45" />
    <text x="14" y="73" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">MEMORY RECLAIMED</text>
    <text x="14" y="89" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="700" fill="#BAE6FD">~8.5 GB in 715 ms</text>

    <rect x="0" y="108" width="194" height="44" rx="10" fill="#0B172A" stroke="#2D6A4F" stroke-opacity="0.8" />
    <text x="14" y="127" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">PRIVACY</text>
    <text x="14" y="143" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700" fill="#F8FAFC">Local only · 0 calls</text>
  </g>

  <!-- Right Side Framed Extension Screenshot -->
  <rect x="237" y="13" width="176" height="244" rx="13" ry="13" fill="#0B172A" stroke="#3B6998" stroke-width="1.2" />
  <image
    href="data:image/jpeg;base64,${tabpulseB64}"
    x="238"
    y="14"
    width="174"
    height="242"
    preserveAspectRatio="xMidYMid meet"
    clip-path="url(#tabpulse-shot-clip)"
  />
</svg>
`;
}

function buildRotoscopeImgCard(rotoscopeB64) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 270" width="430" height="270" role="img" aria-label="Rotoscope Project Output Frame">
  <defs>
    <clipPath id="roto-clip">
      <rect x="14" y="14" width="402" height="214" rx="13" ry="13" />
    </clipPath>
  </defs>

  <rect x="1" y="1" width="428" height="268" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <rect x="13" y="13" width="404" height="216" rx="14" ry="14" fill="#0B172A" stroke="#2D6A4F" stroke-width="1.5" />
  <image
    href="data:image/png;base64,${rotoscopeB64}"
    x="14"
    y="14"
    width="402"
    height="214"
    preserveAspectRatio="xMidYMid slice"
    clip-path="url(#roto-clip)"
  />

  <text x="20" y="250" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600" fill="#93C5FD">
    OUTPUT FRAME · TWO-TONE SILHOUETTE
  </text>
  <text x="410" y="250" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#FBBF24">
    Rotoscope
  </text>
</svg>
`;
}

function buildNl2SqlImgCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 270" width="430" height="270" role="img" aria-label="Intelligent Data Dictionary Agent NL2SQL Architecture">
  <rect x="1" y="1" width="428" height="268" rx="18" ry="18" fill="#13233F" stroke="#3B6998" stroke-width="1.5" />

  <text x="24" y="36" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600" letter-spacing="1.1" fill="#93C5FD">
    NL2SQL &amp; SCHEMA PIPELINE
  </text>
  <text x="24" y="60" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="18" font-weight="700" fill="#F8FAFC">
    Natural Language to Enterprise SQL
  </text>

  <!-- Step 1 -->
  <rect x="24" y="84" width="382" height="44" rx="11" fill="#0B172A" stroke="#3B6998" stroke-opacity="0.55" />
  <text x="40" y="103" font-family="'JetBrains Mono', monospace" font-size="10" fill="#93C5FD">01 · INPUT QUERY</text>
  <text x="40" y="119" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="12.5" fill="#F8FAFC">&quot;Show monthly revenue by region for Q4&quot;</text>

  <!-- Connector -->
  <line x1="215" y1="128" x2="215" y2="144" stroke="#FBBF24" stroke-width="2" />

  <!-- Step 2 -->
  <rect x="24" y="144" width="382" height="44" rx="11" fill="#0B172A" stroke="#2D6A4F" stroke-width="1.4" />
  <text x="40" y="163" font-family="'JetBrains Mono', monospace" font-size="10" fill="#FBBF24">02 · DATA DICTIONARY AGENT</text>
  <text x="40" y="179" font-family="'Segoe UI', Ubuntu, sans-serif" font-size="12.5" fill="#E2E8F0">Schema Crawler · Column Docs · Context Grounding</text>

  <!-- Connector -->
  <line x1="215" y1="188" x2="215" y2="204" stroke="#FBBF24" stroke-width="2" />

  <!-- Step 3 -->
  <rect x="24" y="204" width="382" height="44" rx="11" fill="#0B172A" stroke="#3B6998" stroke-opacity="0.55" />
  <text x="40" y="223" font-family="'JetBrains Mono', monospace" font-size="10" fill="#BAE6FD">03 · VERIFIED SQL OUTPUT</text>
  <text x="40" y="239" font-family="'JetBrains Mono', monospace" font-size="11.5" fill="#FBBF24">SELECT region, SUM(total) FROM sales GROUP BY 1;</text>
</svg>
`;
}

function main() {
  const tabpulseB64 = fs
    .readFileSync(path.join(PROJECTS_DIR, 'tabpulse-popup.jpg'))
    .toString('base64');
  const rotoscopeB64 = fs
    .readFileSync(path.join(PROJECTS_DIR, 'rotoscope-preview.png'))
    .toString('base64');

  const outputs = {
    'card-tabpulse-desc.svg': buildDescriptionCard({
      eyebrow: '01 · BROWSER EXTENSION',
      title: 'TabPulse (Brouser_Buddy)',
      lines: [
        'Tab health at a glance for Brave & Chrome.',
        'Groups tabs by domain, detects duplicates,',
        'and freezes idle tabs locally to reclaim',
        'gigabytes of RAM with zero network calls.',
      ],
      footerLeft: 'JavaScript · Chrome',
      footerRight: 'HarshitBaghel420/Brouser_Buddy ->',
    }),
    'card-tabpulse-img.svg': buildTabPulseImgCard(tabpulseB64),
    'card-rotoscope-img.svg': buildRotoscopeImgCard(rotoscopeB64),
    'card-rotoscope-desc.svg': buildDescriptionCard({
      eyebrow: '02 · COMPUTER VISION',
      title: 'Rotoscope',
      lines: [
        'Stylized silhouette and rotoscope filter',
        'that transforms portraits and video frames',
        'into bold two-tone graphic keyframes with',
        'clean contrast thresholding and edge flow.',
      ],
      footerLeft: 'Python · OpenCV',
      footerRight: 'HarshitBaghel420/Rotoscope ->',
    }),
    'card-nl2sql-desc.svg': buildDescriptionCard({
      eyebrow: '03 · ENTERPRISE NL2SQL',
      title: 'Intelligent-Data-Dictionary-Agent',
      titleSize: 17.5,
      lines: [
        'Full-stack NL2SQL workspace that connects',
        'to enterprise databases, generates living',
        'data documentation, and translates plain',
        'English questions into verified SQL.',
      ],
      footerLeft: 'Python ·',
      starCount: 2,
      footerRight: 'itsHarshDabas/Repo ->',
    }),
    'card-nl2sql-img.svg': buildNl2SqlImgCard(),
    'card-mental-health.svg': buildCompactCard({
      eyebrow: 'AI / NLP',
      title: 'Mental-Health-Detection-Model',
      titleSize: 13.5,
      lines: [
        'NLP classifier detecting early',
        'signals of anxiety & depression.',
      ],
      footerLeft: 'Jupyter Notebook',
      footerRight: 'itsHarshDabas ->',
      starCount: 5,
    }),
    'card-daily-notebook.svg': buildCompactCard({
      eyebrow: 'PRODUCTIVITY',
      title: 'daily-notebook',
      lines: [
        'Daily life tracker for habits,',
        'ideas, and structured reflections.',
      ],
      footerLeft: 'TypeScript',
      footerRight: 'Open Repo ->',
    }),
    'card-portfolio.svg': buildCompactCard({
      eyebrow: 'WEB PORTFOLIO',
      title: 'Personal Portfolio',
      lines: [
        'Interactive engineering showcase',
        'deployed live on Vercel.',
      ],
      footerLeft: 'Next.js / Vercel',
      footerRight: 'Visit Site ->',
    }),
  };

  for (const [filename, content] of Object.entries(outputs)) {
    fs.writeFileSync(path.join(ASSETS_DIR, filename), content, 'utf8');
  }
  console.log(`Generated ${Object.keys(outputs).length} rounded SVG cards.`);
}

main();
