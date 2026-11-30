import { useEffect, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import heroSvgUrl from '../../assets/winter-hero.svg';
import dividerSvgUrl from '../../assets/winter-divider.svg';
import {
  ABOUT_YAML,
  FEATURED_PROJECTS,
  PROFILE_INFO,
  SOCIAL_LINKS,
  TECH_STACK,
} from '../data/profileKit';
import { WinterStatsCards } from './WinterStatsCards';

const TYPING_LINES = [
  'Always write your ideas',
  'Building AI & Full-Stack Software',
  'NL2SQL | NLP | TypeScript | Next.js',
];

const TECH_ABBR: Record<string, { code: string; accent: string }> = {
  py: { code: 'Py', accent: '#FBBF24' },
  ts: { code: 'TS', accent: '#93C5FD' },
  js: { code: 'JS', accent: '#FDE68A' },
  react: { code: 'Re', accent: '#BAE6FD' },
  nextjs: { code: 'Nx', accent: '#F8FAFC' },
  nodejs: { code: 'Nd', accent: '#2D6A4F' },
  pytorch: { code: 'PT', accent: '#F59E0B' },
  tensorflow: { code: 'TF', accent: '#FBBF24' },
  postgres: { code: 'PG', accent: '#93C5FD' },
  sqlite: { code: 'SQ', accent: '#BAE6FD' },
  git: { code: 'Gt', accent: '#F59E0B' },
  linux: { code: 'Lx', accent: '#E2E8F0' },
  vscode: { code: 'VS', accent: '#93C5FD' },
};

export function ProfilePreview() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(TYPING_LINES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const currentLine = TYPING_LINES[lineIndex];
    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charCount === currentLine.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentLine.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentLine.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setLineIndex((i) => (i + 1) % TYPING_LINES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, lineIndex]);

  const visibleText = TYPING_LINES[lineIndex].slice(0, charCount);

  return (
    <section
      aria-label="GitHub Profile README Preview"
      className="mx-auto max-w-5xl space-y-8"
    >
      {/* Clean intro header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#3B6998]/30 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Winter Cabin Profile Kit
          </h1>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Live preview of <span className="font-mono text-[#93C5FD]">README.md</span>{' '}
            for{' '}
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#FBBF24] hover:underline"
            >
              {PROFILE_INFO.githubHandle}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#93C5FD] font-mono">
          <span className="whitespace-nowrap">3 Deliverables</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">4 Featured Projects</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">13 Stack Tools</span>
        </div>
      </div>

      {/* GitHub Markdown Canvas */}
      <div className="rounded-xl border border-[#3B6998]/60 bg-[#0D1117] p-5 sm:p-8 shadow-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#3B6998]/25 pb-3 text-xs text-[#93C5FD]">
          <span className="font-mono whitespace-nowrap">
            HarshitBaghel420 / README.md
          </span>
          <span className="font-mono text-[#CBD5E1] whitespace-nowrap">
            GitHub Profile Render
          </span>
        </div>

        <div className="space-y-8">
          {/* 1. Hero SVG Banner */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={heroSvgUrl}
              alt={`${PROFILE_INFO.name} — ${PROFILE_INFO.motto}`}
              className="block w-full h-auto"
            />
          </div>

          {/* 2. Typing Bio SVG Preview */}
          <div className="flex flex-col items-center justify-center py-1 text-center">
            <p
              className="min-h-[1.75rem] font-mono text-base font-semibold tracking-wide text-[#FBBF24] sm:text-lg"
              aria-live="off"
            >
              {visibleText}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[#FBBF24]"
              />
            </p>
          </div>

          {/* 3. Winter Social Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SOCIAL_LINKS.map((link) => {
              const isAmber = link.id === 'portfolio';
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: link.badgeColor }}
                  className={`inline-flex items-center gap-2 rounded px-3.5 py-2 font-mono text-xs font-semibold tracking-wider uppercase border border-[#3B6998]/45 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isAmber ? 'text-[#13233F]' : 'text-[#F8FAFC]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                </a>
              );
            })}
          </div>

          {/* 4. Cabin Log — About YAML */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              Cabin Log — About
            </h2>
            <pre className="overflow-x-auto rounded-lg border border-[#3B6998]/45 bg-[#13233F] p-4 font-mono text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
              <code>{ABOUT_YAML}</code>
            </pre>
          </div>

          {/* 5. Winter Divider SVG */}
          <div className="overflow-hidden rounded-lg">
            <img
              src={dividerSvgUrl}
              alt="Minimalist winter cabin pixel divider"
              className="block w-full h-auto"
            />
          </div>

          {/* 6. Tech Stack Table */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              Tech Stack
            </h2>
            <div className="overflow-x-auto rounded-lg border border-[#3B6998]/45 bg-[#13233F]/50">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#3B6998]/40 bg-[#13233F]">
                    <th className="px-4 py-3 font-semibold text-[#FBBF24] w-48">
                      Domain
                    </th>
                    <th className="px-4 py-3 font-semibold text-[#FBBF24]">
                      Technologies
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3B6998]/30">
                  {TECH_STACK.map((row) => (
                    <tr key={row.category}>
                      <td className="px-4 py-3.5 font-medium text-[#F8FAFC] align-middle">
                        {row.category}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {row.items.map((tech) => {
                            const meta = TECH_ABBR[tech.id] ?? {
                              code: tech.label.slice(0, 2),
                              accent: '#93C5FD',
                            };
                            return (
                              <div
                                key={tech.id}
                                className="inline-flex items-center gap-2 rounded-md border border-[#3B6998]/50 bg-[#13233F] px-2.5 py-1.5"
                              >
                                <span
                                  className="inline-flex h-5 w-5 items-center justify-center rounded-xs bg-[#0B172A] font-mono text-[10px] font-bold"
                                  style={{ color: meta.accent }}
                                >
                                  {meta.code}
                                </span>
                                <span className="text-xs font-medium text-[#E2E8F0]">
                                  {tech.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 7. Winter Divider SVG */}
          <div className="overflow-hidden rounded-lg">
            <img
              src={dividerSvgUrl}
              alt="Minimalist winter cabin pixel divider"
              className="block w-full h-auto"
            />
          </div>

          {/* 8. Featured Projects 2x2 Grid */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              Featured Projects
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FEATURED_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-lg border border-[#3B6998]/55 bg-[#13233F] p-5 transition-colors hover:border-[#FBBF24]/70"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-[#93C5FD]">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#FBBF24] transition-colors"
                        >
                          <span>{project.name}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0 opacity-75"
                            aria-hidden="true"
                          />
                        </a>
                      </h3>
                      {typeof project.stars === 'number' && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#FBBF24] tabular-nums shrink-0">
                          <Star className="h-3.5 w-3.5 fill-[#FBBF24]" aria-hidden="true" />
                          <span>{project.stars}</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#3B6998]/30 pt-3 font-mono text-xs text-[#BAE6FD]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.stack}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 9. Winter Divider SVG */}
          <div className="overflow-hidden rounded-lg">
            <img
              src={dividerSvgUrl}
              alt="Minimalist winter cabin pixel divider"
              className="block w-full h-auto"
            />
          </div>

          {/* 10. GitHub Winter Analytics */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              GitHub Winter Analytics
            </h2>
            <WinterStatsCards />
          </div>
        </div>
      </div>
    </section>
  );
}
