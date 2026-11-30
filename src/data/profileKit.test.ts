import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  auditKitCompliance,
  FEATURED_PROJECTS,
  generateReadmeMarkdown,
  TECH_STACK,
} from './profileKit';

const rootDir = path.resolve(import.meta.dirname, '../..');
const readmeOnDisk = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');
const heroSvgOnDisk = fs.readFileSync(
  path.join(rootDir, 'assets/winter-hero.svg'),
  'utf8'
);
const dividerSvgOnDisk = fs.readFileSync(
  path.join(rootDir, 'assets/winter-divider.svg'),
  'utf8'
);

test('generateReadmeMarkdown matches README.md on disk exactly', () => {
  assert.equal(readmeOnDisk.trim(), generateReadmeMarkdown().trim());
});

test('featured projects contain exactly 4 non-assignment projects', () => {
  assert.equal(FEATURED_PROJECTS.length, 4);
  const names = FEATURED_PROJECTS.map((p) => p.name);
  assert.deepEqual(names, [
    'Mental-Health-Detection-Model',
    'Intelligent-Data-Dictionary-Agent',
    'daily-notebook',
    'Personal Portfolio',
  ]);
});

test('tech stack covers all 13 requested tools', () => {
  const totalTools = TECH_STACK.reduce((sum, cat) => sum + cat.items.length, 0);
  assert.equal(totalTools, 13);
});

test('deliverables on disk pass every winter-cabin compliance check', () => {
  const result = auditKitCompliance({
    readme: readmeOnDisk,
    heroSvg: heroSvgOnDisk,
    dividerSvg: dividerSvgOnDisk,
  });
  assert.equal(
    result.passed,
    true,
    `Failed checks: ${JSON.stringify(result.checks.filter((c) => !c.ok))}`
  );
});
