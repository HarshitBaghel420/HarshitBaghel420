import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  auditKitCompliance,
  COMPACT_PROJECTS,
  generateReadmeMarkdown,
  TECH_STACK,
  ZIGZAG_PROJECTS,
} from './profileKit.ts';

const rootDir = path.resolve(import.meta.dirname, '../..');
const readmeOnDisk = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');
const heroGifStat = fs.statSync(path.join(rootDir, 'assets/winter-hero.gif'));
const dividerSvgOnDisk = fs.readFileSync(
  path.join(rootDir, 'assets/winter-divider.svg'),
  'utf8'
);

const cardFiles = [
  'card-tabpulse-desc.svg',
  'card-tabpulse-img.svg',
  'card-rotoscope-img.svg',
  'card-rotoscope-desc.svg',
  'card-nl2sql-desc.svg',
  'card-nl2sql-img.svg',
  'card-mental-health.svg',
  'card-daily-notebook.svg',
  'card-portfolio.svg',
  'winter-stats.svg',
  'winter-activity-graph.svg',
];

const cardSvgs: Record<string, string> = {};
for (const file of cardFiles) {
  cardSvgs[file] = fs.readFileSync(path.join(rootDir, 'assets', file), 'utf8');
}

test('generateReadmeMarkdown matches README.md on disk exactly', () => {
  assert.equal(readmeOnDisk.replaceAll('\r\n', '\n'), generateReadmeMarkdown());
});

test('the profile links to the canonical TabPulse repository', () => {
  assert.equal(ZIGZAG_PROJECTS[0].url, 'https://github.com/HarshitBaghel420/Browser_buddy');
  assert.match(generateReadmeMarkdown(), /\[TabPulse\]\(https:\/\/github\.com\/HarshitBaghel420\/Browser_buddy\)/);
  assert.doesNotMatch(readmeOnDisk, /Brouser_Buddy/i);
});

test('projects without a public repository still have a title and preview', () => {
  const markdown = generateReadmeMarkdown();
  assert.match(markdown, /^### Rotoscope$/m);
  assert.match(markdown, /<img src="\.\/assets\/card-rotoscope-img\.svg"/);
  assert.doesNotMatch(markdown, /github\.com\/HarshitBaghel420\/Rotoscope/i);
});

test('zigzag projects follow alternating left/right sketch with TabPulse and Rotoscope', () => {
  assert.equal(ZIGZAG_PROJECTS.length, 3);
  assert.equal(ZIGZAG_PROJECTS[0].name, 'TabPulse');
  assert.equal(ZIGZAG_PROJECTS[0].imageFirst, false);
  assert.equal(ZIGZAG_PROJECTS[1].name, 'Rotoscope');
  assert.equal(ZIGZAG_PROJECTS[1].imageFirst, true);
  assert.equal(
    ZIGZAG_PROJECTS[2].name,
    'Intelligent Data Dictionary Agent'
  );
  assert.equal(ZIGZAG_PROJECTS[2].imageFirst, false);
  assert.equal(COMPACT_PROJECTS.length, 3);
});

test('tech stack covers all 23 tools including C++, SQL, and MERN', () => {
  const totalTools = TECH_STACK.reduce((sum, cat) => sum + cat.items.length, 0);
  assert.equal(totalTools, 23);
});

test('the tech stack sits between the Cabin Log and featured projects', () => {
  const sections = Array.from(readmeOnDisk.matchAll(/^## (.+)$/gm), ([, heading]) => heading);
  assert.deepEqual(sections.slice(0, 3), ['Cabin Log', 'Tech Stack', 'Featured Projects']);
});

test('deliverables on disk pass every winter-cabin compliance check', () => {
  const result = auditKitCompliance({
    readme: readmeOnDisk,
    hasHeroGif: heroGifStat.size > 10000,
    dividerSvg: dividerSvgOnDisk,
    cardSvgs,
  });
  assert.equal(
    result.passed,
    true,
    `Failed checks: ${JSON.stringify(result.checks.filter((c) => !c.ok))}`
  );
  assert.equal(
    cardSvgs['card-mental-health.svg'].includes('Mental-Health-Detection-Model'),
    true
  );
});
