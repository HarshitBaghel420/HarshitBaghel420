import { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import readmeRaw from '../../README.md?raw';
import workflowRaw from '../../.github/workflows/update-winter-stats.yml?raw';
import statsScriptRaw from '../../scripts/update-winter-stats.mjs?raw';
import heroSvgRaw from '../../assets/winter-hero.svg?raw';
import dividerSvgRaw from '../../assets/winter-divider.svg?raw';
import statsSvgRaw from '../../assets/winter-stats.svg?raw';
import activitySvgRaw from '../../assets/winter-activity-graph.svg?raw';
import { copyTextToClipboard, downloadTextFile } from '../utils/fileActions';

type FileKey =
  | 'readme'
  | 'workflow'
  | 'script'
  | 'hero'
  | 'stats'
  | 'activity'
  | 'divider';

const FILES: Record<
  FileKey,
  { path: string; downloadName: string; mime: string; content: string }
> = {
  readme: {
    path: 'README.md',
    downloadName: 'README.md',
    mime: 'text/markdown;charset=utf-8',
    content: readmeRaw,
  },
  workflow: {
    path: '.github/workflows/update-winter-stats.yml',
    downloadName: 'update-winter-stats.yml',
    mime: 'text/yaml;charset=utf-8',
    content: workflowRaw,
  },
  script: {
    path: 'scripts/update-winter-stats.mjs',
    downloadName: 'update-winter-stats.mjs',
    mime: 'text/javascript;charset=utf-8',
    content: statsScriptRaw,
  },
  hero: {
    path: 'assets/winter-hero.svg',
    downloadName: 'winter-hero.svg',
    mime: 'image/svg+xml',
    content: heroSvgRaw,
  },
  stats: {
    path: 'assets/winter-stats.svg',
    downloadName: 'winter-stats.svg',
    mime: 'image/svg+xml',
    content: statsSvgRaw,
  },
  activity: {
    path: 'assets/winter-activity-graph.svg',
    downloadName: 'winter-activity-graph.svg',
    mime: 'image/svg+xml',
    content: activitySvgRaw,
  },
  divider: {
    path: 'assets/winter-divider.svg',
    downloadName: 'winter-divider.svg',
    mime: 'image/svg+xml',
    content: dividerSvgRaw,
  },
};

export function MarkdownViewer() {
  const [selectedFile, setSelectedFile] = useState<FileKey>('readme');
  const [copied, setCopied] = useState(false);

  const active = FILES[selectedFile];
  const lineCount = active.content.split('\n').length;

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(active.content);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      aria-label="Deliverable Source Files"
      className="mx-auto max-w-5xl space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#3B6998]/30 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Deliverable Source Files
          </h1>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Ready to commit directly to the{' '}
            <span className="font-mono text-[#FBBF24]">
              HarshitBaghel420/HarshitBaghel420
            </span>{' '}
            profile repository.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B6998] bg-[#13233F] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                <span>Copied File</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Source</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile(active.downloadName, active.content, active.mime)
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2D6A4F] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#377F5F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download {active.downloadName}</span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#3B6998]/55 bg-[#0D1117]">
        {/* File selector bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B6998]/40 bg-[#13233F] px-4 py-2.5">
          <div
            role="tablist"
            aria-label="Deliverable files"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(Object.keys(FILES) as FileKey[]).map((key) => {
              const isSelected = selectedFile === key;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedFile(key);
                    setCopied(false);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0B172A] text-[#FBBF24] border border-[#3B6998]'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{FILES[key].path}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
            {lineCount} lines
          </span>
        </div>

        <pre className="max-h-[620px] overflow-auto p-5 font-mono text-xs leading-relaxed text-[#E2E8F0]">
          <code>{active.content}</code>
        </pre>
      </div>
    </section>
  );
}
