import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import heroSvgUrl from '../../assets/winter-hero.svg';
import dividerSvgUrl from '../../assets/winter-divider.svg';
import heroSvgRaw from '../../assets/winter-hero.svg?raw';
import dividerSvgRaw from '../../assets/winter-divider.svg?raw';
import { copyTextToClipboard, downloadTextFile } from '../utils/fileActions';

type BackdropMode = 'github-dark' | 'winter-navy' | 'paper-light';

const BACKDROP_STYLES: Record<BackdropMode, { label: string; bg: string }> = {
  'github-dark': { label: 'GitHub Dark', bg: '#0D1117' },
  'winter-navy': { label: 'Winter Navy', bg: '#13233F' },
  'paper-light': { label: 'GitHub Light', bg: '#F8FAFC' },
};

export function AssetInspector() {
  const [backdrop, setBackdrop] = useState<BackdropMode>('github-dark');
  const [copiedId, setCopiedId] = useState<'hero' | 'divider' | null>(null);

  const handleCopy = async (id: 'hero' | 'divider', content: string) => {
    const ok = await copyTextToClipboard(content);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <section
      aria-label="Pixel-Art SVG Asset Inspector"
      className="mx-auto max-w-5xl space-y-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#3B6998]/30 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Animated Pixel-Art SVG Assets
          </h1>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Pure vector pixel-art with CSS <span className="font-mono text-[#FBBF24]">@keyframes</span> — zero external runtime dependencies.
          </p>
        </div>

        {/* Backdrop Switcher */}
        <div
          role="group"
          aria-label="Preview backdrop contrast"
          className="inline-flex items-center gap-1 rounded-lg border border-[#3B6998]/50 bg-[#13233F] p-1"
        >
          {(Object.keys(BACKDROP_STYLES) as BackdropMode[]).map((mode) => {
            const active = backdrop === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setBackdrop(mode)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FBBF24] text-[#0B172A] font-semibold'
                    : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                }`}
              >
                {BACKDROP_STYLES[mode].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Banner Card */}
      <article className="rounded-xl border border-[#3B6998]/55 bg-[#13233F] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              assets/winter-hero.svg
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#93C5FD]">
              900 × 280 viewBox · Falling Snow · Chimney Smoke · Flickering Cabin Windows · Frozen Lake
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy('hero', heroSvgRaw)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B6998] bg-[#0B172A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedId === 'hero' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Copied SVG</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy SVG</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadTextFile('winter-hero.svg', heroSvgRaw, 'image/svg+xml')
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2D6A4F] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#377F5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div
          className="rounded-lg border border-[#3B6998]/40 p-4 sm:p-6 transition-colors"
          style={{ backgroundColor: BACKDROP_STYLES[backdrop].bg }}
        >
          <img
            src={heroSvgUrl}
            alt="winter-hero.svg preview"
            className="mx-auto block w-full max-w-[900px] h-auto"
          />
        </div>
      </article>

      {/* Divider Banner Card */}
      <article className="rounded-xl border border-[#3B6998]/55 bg-[#13233F] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              assets/winter-divider.svg
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#93C5FD]">
              900 × 90 viewBox · #1D3557 Deep Navy · Center Snow-Covered Cabin · Falling Pixel Snow
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy('divider', dividerSvgRaw)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B6998] bg-[#0B172A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedId === 'divider' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Copied SVG</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy SVG</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  'winter-divider.svg',
                  dividerSvgRaw,
                  'image/svg+xml'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2D6A4F] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#377F5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div
          className="rounded-lg border border-[#3B6998]/40 p-4 sm:p-6 transition-colors"
          style={{ backgroundColor: BACKDROP_STYLES[backdrop].bg }}
        >
          <img
            src={dividerSvgUrl}
            alt="winter-divider.svg preview"
            className="mx-auto block w-full max-w-[900px] h-auto"
          />
        </div>
      </article>
    </section>
  );
}
