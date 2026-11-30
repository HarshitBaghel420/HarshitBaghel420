import { CheckCircle2, XCircle } from 'lucide-react';
import readmeRaw from '../../README.md?raw';
import heroSvgRaw from '../../assets/winter-hero.svg?raw';
import dividerSvgRaw from '../../assets/winter-divider.svg?raw';
import statsSvgRaw from '../../assets/winter-stats.svg?raw';
import activitySvgRaw from '../../assets/winter-activity-graph.svg?raw';
import cardTabpulseDescRaw from '../../assets/card-tabpulse-desc.svg?raw';
import cardTabpulseImgRaw from '../../assets/card-tabpulse-img.svg?raw';
import cardRotoscopeImgRaw from '../../assets/card-rotoscope-img.svg?raw';
import cardRotoscopeDescRaw from '../../assets/card-rotoscope-desc.svg?raw';
import cardNl2sqlDescRaw from '../../assets/card-nl2sql-desc.svg?raw';
import cardNl2sqlImgRaw from '../../assets/card-nl2sql-img.svg?raw';
import cardMentalHealthRaw from '../../assets/card-mental-health.svg?raw';
import cardDailyNotebookRaw from '../../assets/card-daily-notebook.svg?raw';
import cardPortfolioRaw from '../../assets/card-portfolio.svg?raw';
import { auditKitCompliance, WINTER_PALETTE } from '../data/profileKit';

const SWATCHES = [
  { name: 'Midnight Navy', hex: WINTER_PALETTE.midnightNavy },
  { name: 'Deep Frost Navy', hex: WINTER_PALETTE.deepNavy },
  { name: 'Divider Navy', hex: WINTER_PALETTE.dividerNavy },
  { name: 'Pine Forest', hex: WINTER_PALETTE.pineGreen },
  { name: 'Frost Blue', hex: WINTER_PALETTE.frostBlue },
  { name: 'Warm Amber', hex: WINTER_PALETTE.warmAmber },
  { name: 'Snow White', hex: WINTER_PALETTE.snowWhite },
];

export function ComplianceChecklist() {
  const audit = auditKitCompliance({
    readme: readmeRaw,
    heroSvg: heroSvgRaw,
    dividerSvg: dividerSvgRaw,
    cardSvgs: {
      'card-tabpulse-desc.svg': cardTabpulseDescRaw,
      'card-tabpulse-img.svg': cardTabpulseImgRaw,
      'card-rotoscope-img.svg': cardRotoscopeImgRaw,
      'card-rotoscope-desc.svg': cardRotoscopeDescRaw,
      'card-nl2sql-desc.svg': cardNl2sqlDescRaw,
      'card-nl2sql-img.svg': cardNl2sqlImgRaw,
      'card-mental-health.svg': cardMentalHealthRaw,
      'card-daily-notebook.svg': cardDailyNotebookRaw,
      'card-portfolio.svg': cardPortfolioRaw,
      'winter-stats.svg': statsSvgRaw,
      'winter-activity-graph.svg': activitySvgRaw,
    },
  });

  return (
    <section
      aria-label="Kit Verification and Setup Guide"
      className="mx-auto max-w-5xl space-y-8"
    >
      <div className="border-b border-[#3B6998]/30 pb-5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          Specification &amp; Publish Checklist
        </h1>
        <p className="mt-1 text-sm text-[#CBD5E1]">
          Automated checks against your winter-cabin theme rules, curved SVG cards, and GitHub Action analytics setup.
        </p>
      </div>

      {/* Compliance Checks */}
      <div className="rounded-xl border border-[#3B6998]/55 bg-[#13233F] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Kit Compliance Verification
          </h2>
          <span className="font-mono text-xs font-semibold text-[#FBBF24]">
            {audit.checks.filter((c) => c.ok).length}/{audit.checks.length} Passed
          </span>
        </div>

        <ul className="divide-y divide-[#3B6998]/30">
          {audit.checks.map((check) => (
            <li
              key={check.id}
              className="flex items-start gap-3 py-3 text-sm text-[#E2E8F0]"
            >
              {check.ok ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]"
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-medium text-[#F8FAFC]">{check.label}</p>
                {check.detail && (
                  <p className="mt-0.5 font-mono text-xs text-red-300">
                    {check.detail}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Palette Verification */}
      <div className="rounded-xl border border-[#3B6998]/55 bg-[#13233F] p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          Winter Cabin Color Palette
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className="rounded-lg border border-[#3B6998]/45 bg-[#0B172A] p-2.5"
            >
              <div
                className="h-10 w-full rounded border border-[#3B6998]/30"
                style={{ backgroundColor: swatch.hex }}
              />
              <p className="mt-2 text-xs font-medium text-[#F8FAFC] truncate">
                {swatch.name}
              </p>
              <p className="font-mono text-[11px] text-[#93C5FD]">
                {swatch.hex}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Publish Instructions */}
      <div className="rounded-xl border border-[#3B6998]/55 bg-[#13233F] p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
          Deploy to GitHub Profile Repository
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-[#E2E8F0]">
          <li>
            Commit <span className="font-mono text-[#93C5FD]">README.md</span>,{' '}
            the <span className="font-mono text-[#93C5FD]">assets/</span>{' '}
            directory,{' '}
            <span className="font-mono text-[#93C5FD]">
              scripts/update-winter-stats.mjs
            </span>
            , and{' '}
            <span className="font-mono text-[#93C5FD]">
              .github/workflows/update-winter-stats.yml
            </span>{' '}
            to{' '}
            <span className="font-mono text-[#FBBF24]">
              HarshitBaghel420/HarshitBaghel420
            </span>
            .
          </li>
          <li>
            In GitHub repository Settings → Actions → General, verify Workflow
            permissions allow{' '}
            <span className="font-mono text-[#93C5FD]">
              Read and write permissions
            </span>{' '}
            so the action can commit updated stats SVGs.
          </li>
          <li>
            Trigger{' '}
            <span className="font-mono text-[#FBBF24]">
              Update Winter Stats &amp; Activity Graph
            </span>{' '}
            once from the Actions tab (or wait for the 12-hour schedule) to
            sync live contribution numbers into{' '}
            <span className="font-mono text-[#93C5FD]">
              assets/winter-stats.svg
            </span>{' '}
            and{' '}
            <span className="font-mono text-[#93C5FD]">
              assets/winter-activity-graph.svg
            </span>
            .
          </li>
        </ol>
      </div>
    </section>
  );
}
