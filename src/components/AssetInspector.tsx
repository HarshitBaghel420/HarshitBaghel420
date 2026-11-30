import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import heroSvgUrl from '../../assets/winter-hero.svg';
import dividerSvgUrl from '../../assets/winter-divider.svg';
import statsSvgUrl from '../../assets/winter-stats.svg';
import activitySvgUrl from '../../assets/winter-activity-graph.svg';
import cardTabpulseDescUrl from '../../assets/card-tabpulse-desc.svg';
import cardTabpulseImgUrl from '../../assets/card-tabpulse-img.svg';
import cardRotoscopeImgUrl from '../../assets/card-rotoscope-img.svg';
import cardRotoscopeDescUrl from '../../assets/card-rotoscope-desc.svg';
import cardNl2sqlDescUrl from '../../assets/card-nl2sql-desc.svg';
import cardNl2sqlImgUrl from '../../assets/card-nl2sql-img.svg';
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
import { copyTextToClipboard, downloadTextFile } from '../utils/fileActions';

type BackdropMode = 'github-dark' | 'winter-navy' | 'paper-light';

const BACKDROP_STYLES: Record<BackdropMode, { label: string; bg: string }> = {
  'github-dark': { label: 'GitHub Dark', bg: '#0D1117' },
  'winter-navy': { label: 'Winter Navy', bg: '#13233F' },
  'paper-light': { label: 'GitHub Light', bg: '#F8FAFC' },
};

const INSPECTOR_ITEMS = [
  {
    id: 'hero',
    title: 'assets/winter-hero.svg',
    meta: '900 × 280 viewBox · Top Hero Banner · Animated Snow, Chimney Smoke, Cabin & Frozen Lake',
    url: heroSvgUrl,
    raw: heroSvgRaw,
    filename: 'winter-hero.svg',
    maxWidthClass: 'max-w-[900px]',
  },
  {
    id: 'stats',
    title: 'assets/winter-stats.svg',
    meta: '880 × 196 viewBox · rx="18" Curved Summary + Top Languages · Auto-synced via GitHub Action',
    url: statsSvgUrl,
    raw: statsSvgRaw,
    filename: 'winter-stats.svg',
    maxWidthClass: 'max-w-[880px]',
  },
  {
    id: 'activity',
    title: 'assets/winter-activity-graph.svg',
    meta: '880 × 224 viewBox · rx="18" Curved 30-Day Contribution Graph · Zero External Vercel Outages',
    url: activitySvgUrl,
    raw: activitySvgRaw,
    filename: 'winter-activity-graph.svg',
    maxWidthClass: 'max-w-[880px]',
  },
  {
    id: 'tabpulse-desc',
    title: 'assets/card-tabpulse-desc.svg',
    meta: '430 × 270 viewBox · rx="18" Zigzag Row 1 Left · TabPulse (Brouser_Buddy)',
    url: cardTabpulseDescUrl,
    raw: cardTabpulseDescRaw,
    filename: 'card-tabpulse-desc.svg',
    maxWidthClass: 'max-w-[430px]',
  },
  {
    id: 'tabpulse-img',
    title: 'assets/card-tabpulse-img.svg',
    meta: '430 × 270 viewBox · rx="18" Zigzag Row 1 Right · Framed TabPulse Popup Screenshot',
    url: cardTabpulseImgUrl,
    raw: cardTabpulseImgRaw,
    filename: 'card-tabpulse-img.svg',
    maxWidthClass: 'max-w-[430px]',
  },
  {
    id: 'rotoscope-img',
    title: 'assets/card-rotoscope-img.svg',
    meta: '430 × 270 viewBox · rx="18" Zigzag Row 2 Left · Framed Green Rotoscope Output',
    url: cardRotoscopeImgUrl,
    raw: cardRotoscopeImgRaw,
    filename: 'card-rotoscope-img.svg',
    maxWidthClass: 'max-w-[430px]',
  },
  {
    id: 'rotoscope-desc',
    title: 'assets/card-rotoscope-desc.svg',
    meta: '430 × 270 viewBox · rx="18" Zigzag Row 2 Right · Rotoscope Pipeline',
    url: cardRotoscopeDescUrl,
    raw: cardRotoscopeDescRaw,
    filename: 'card-rotoscope-desc.svg',
    maxWidthClass: 'max-w-[430px]',
  },
  {
    id: 'nl2sql-desc',
    title: 'assets/card-nl2sql-desc.svg',
    meta: '430 × 270 viewBox · rx="18" Zigzag Row 3 Left · Intelligent-Data-Dictionary-Agent',
    url: cardNl2sqlDescUrl,
    raw: cardNl2sqlDescRaw,
    filename: 'card-nl2sql-desc.svg',
    maxWidthClass: 'max-w-[430px]',
  },
  {
    id: 'nl2sql-img',
    title: 'assets/card-nl2sql-img.svg',
    meta: '430 × 270 viewBox · rx="18" Zigzag Row 3 Right · NL2SQL Pipeline Diagram',
    url: cardNl2sqlImgUrl,
    raw: cardNl2sqlImgRaw,
    filename: 'card-nl2sql-img.svg',
    maxWidthClass: 'max-w-[430px]',
  },
  {
    id: 'divider',
    title: 'assets/winter-divider.svg',
    meta: '900 × 90 viewBox · #1D3557 Deep Navy · Closing Divider (Placed Only at End)',
    url: dividerSvgUrl,
    raw: dividerSvgRaw,
    filename: 'winter-divider.svg',
    maxWidthClass: 'max-w-[900px]',
  },
];

export function AssetInspector() {
  const [backdrop, setBackdrop] = useState<BackdropMode>('github-dark');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, content: string) => {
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
            Curvy SVG Cards &amp; Pixel-Art Assets
          </h1>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Self-contained <span className="font-mono text-[#FBBF24]">rx=&quot;18&quot;</span> vector cards and animated banners that render reliably on GitHub.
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

      <div className="space-y-6">
        {INSPECTOR_ITEMS.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-[#3B6998]/55 bg-[#13233F] p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {item.title}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-[#93C5FD]">
                  {item.meta}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.raw)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B6998] bg-[#0B172A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedId === item.id ? (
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
                    downloadTextFile(item.filename, item.raw, 'image/svg+xml')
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
                src={item.url}
                alt={`${item.title} preview`}
                className={`mx-auto block w-full ${item.maxWidthClass} h-auto`}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
