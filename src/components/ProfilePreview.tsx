import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import heroSvgUrl from '../../assets/winter-hero.svg';
import dividerSvgUrl from '../../assets/winter-divider.svg';
import cardTabpulseDescUrl from '../../assets/card-tabpulse-desc.svg';
import cardTabpulseImgUrl from '../../assets/card-tabpulse-img.svg';
import cardRotoscopeImgUrl from '../../assets/card-rotoscope-img.svg';
import cardRotoscopeDescUrl from '../../assets/card-rotoscope-desc.svg';
import cardNl2sqlDescUrl from '../../assets/card-nl2sql-desc.svg';
import cardNl2sqlImgUrl from '../../assets/card-nl2sql-img.svg';
import cardMentalHealthUrl from '../../assets/card-mental-health.svg';
import cardDailyNotebookUrl from '../../assets/card-daily-notebook.svg';
import cardPortfolioUrl from '../../assets/card-portfolio.svg';
import {
  ABOUT_YAML,
  COMPACT_PROJECTS,
  PROFILE_INFO,
  SOCIAL_LINKS,
  TECH_STACK,
  ZIGZAG_PROJECTS,
} from '../data/profileKit';
import { WinterStatsCards } from './WinterStatsCards';

const TYPING_LINES = [
  'Always write your ideas',
  'Building AI & Full-Stack Software',
  'TabPulse | Rotoscope | NL2SQL | Next.js',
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

const ZIGZAG_ASSETS: Record<string, { desc: string; img: string }> = {
  tabpulse: { desc: cardTabpulseDescUrl, img: cardTabpulseImgUrl },
  rotoscope: { desc: cardRotoscopeDescUrl, img: cardRotoscopeImgUrl },
  'intelligent-data-dictionary-agent': {
    desc: cardNl2sqlDescUrl,
    img: cardNl2sqlImgUrl,
  },
};

const COMPACT_ASSETS: Record<string, string> = {
  'mental-health-detection-model': cardMentalHealthUrl,
  'daily-notebook': cardDailyNotebookUrl,
  'personal-portfolio': cardPortfolioUrl,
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
          <span className="whitespace-nowrap">Curvy SVG Cards</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">3 Zigzag Rows + 3 Compact</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">1 End Divider</span>
        </div>
      </div>

      {/* GitHub Markdown Canvas */}
      <div className="rounded-2xl border border-[#3B6998]/60 bg-[#0D1117] p-5 sm:p-8 shadow-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#3B6998]/25 pb-3 text-xs text-[#93C5FD]">
          <span className="font-mono whitespace-nowrap">
            HarshitBaghel420 / README.md
          </span>
          <span className="font-mono text-[#CBD5E1] whitespace-nowrap">
            GitHub Profile Render
          </span>
        </div>

        <div className="space-y-8">
          {/* 1. Top Hero SVG Banner */}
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
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 font-mono text-xs font-semibold tracking-wider uppercase border border-[#3B6998]/45 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isAmber ? 'text-[#13233F]' : 'text-[#F8FAFC]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                </a>
              );
            })}
          </div>

          {/* 4. Cabin Log — Intro YAML */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              Cabin Log — Intro
            </h2>
            <pre className="overflow-x-auto rounded-xl border border-[#3B6998]/45 bg-[#13233F] p-4 font-mono text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
              <code>{ABOUT_YAML}</code>
            </pre>
          </div>

          {/* 5. Tech Stack Table */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              Tech Stack
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#3B6998]/45 bg-[#13233F]/50">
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
                                className="inline-flex items-center gap-2 rounded-lg border border-[#3B6998]/50 bg-[#13233F] px-2.5 py-1.5"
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

          <hr className="border-[#3B6998]/30" />

          {/* 6. Featured Projects: 3 Alternating Zigzag Rows + Compact 3-Card Row */}
          <div className="space-y-5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              Featured Projects
            </h2>

            <div className="space-y-6">
              {ZIGZAG_PROJECTS.map((proj) => {
                const pair = ZIGZAG_ASSETS[proj.id];
                const descEl = (
                  <a
                    key={`${proj.id}-desc`}
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.name} project details`}
                    className="block transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-[18px]"
                  >
                    <img
                      src={pair.desc}
                      alt={`${proj.name} — description`}
                      className="block w-full h-auto"
                    />
                  </a>
                );
                const imgEl = (
                  <a
                    key={`${proj.id}-img`}
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.name} visual preview`}
                    className="block transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-[18px]"
                  >
                    <img
                      src={pair.img}
                      alt={`${proj.name} — preview`}
                      className="block w-full h-auto"
                    />
                  </a>
                );

                return (
                  <div key={proj.id} className="space-y-2">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {proj.imageFirst ? (
                        <>
                          {imgEl}
                          {descEl}
                        </>
                      ) : (
                        <>
                          {descEl}
                          {imgEl}
                        </>
                      )}
                    </div>
                    <div className="text-center">
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#93C5FD] hover:text-[#FBBF24] transition-colors"
                      >
                        <span>{proj.repoLabel}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact 3-Card Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {COMPACT_PROJECTS.map((proj) => (
                <div key={proj.id} className="space-y-1.5">
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={proj.name}
                    className="block transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-[18px]"
                  >
                    <img
                      src={COMPACT_ASSETS[proj.id]}
                      alt={proj.name}
                      className="block w-full h-auto"
                    />
                  </a>
                  <div className="text-center">
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[#93C5FD] hover:text-[#FBBF24] transition-colors max-w-full"
                    >
                      <span className="break-all">{proj.repoLabel}</span>
                      <ExternalLink className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-[#3B6998]/30" />

          {/* 7. GitHub Winter Analytics */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC] border-b border-[#3B6998]/30 pb-2">
              GitHub Winter Analytics
            </h2>
            <WinterStatsCards />
          </div>

          {/* 8. Single Animated Divider ONLY at the end */}
          <div className="pt-2 overflow-hidden rounded-lg">
            <img
              src={dividerSvgUrl}
              alt="Minimalist winter cabin pixel divider"
              className="block w-full h-auto"
            />
          </div>

          <p className="text-center font-mono text-xs text-[#93C5FD]">
            <em>&ldquo;{PROFILE_INFO.motto}&rdquo;</em> — {PROFILE_INFO.name} (
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FBBF24] hover:underline"
            >
              {PROFILE_INFO.githubHandle}
            </a>
            )
          </p>
        </div>
      </div>
    </section>
  );
}
