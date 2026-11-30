import { CheckCircle2, XCircle } from 'lucide-react';
import readmeRaw from '../../README.md?raw';
import heroSvgRaw from '../../assets/winter-hero.svg?raw';
import dividerSvgRaw from '../../assets/winter-divider.svg?raw';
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
          Automated checks against your winter-cabin theme rules and GitHub repository deployment steps.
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
            Ensure your special profile repository{' '}
            <span className="font-mono text-[#FBBF24]">
              HarshitBaghel420/HarshitBaghel420
            </span>{' '}
            exists on GitHub.
          </li>
          <li>
            Place <span className="font-mono text-[#93C5FD]">README.md</span> at
            the repository root and place{' '}
            <span className="font-mono text-[#93C5FD]">winter-hero.svg</span>{' '}
            and{' '}
            <span className="font-mono text-[#93C5FD]">winter-divider.svg</span>{' '}
            inside <span className="font-mono text-[#93C5FD]">assets/</span>.
          </li>
          <li>
            Commit and push to <span className="font-mono text-[#93C5FD]">main</span>{' '}
            so GitHub renders the animated SVGs and stats cards on your profile page.
          </li>
        </ol>
      </div>
    </section>
  );
}
