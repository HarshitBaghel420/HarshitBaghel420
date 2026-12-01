import { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import readmeRaw from '../../README.md?raw';
import workflowRaw from '../../.github/workflows/update-winter-stats.yml?raw';
import statsScriptRaw from '../../scripts/update-winter-stats.mjs?raw';
import dividerSvgRaw from '../../assets/winter-divider.svg?raw';
import statsSvgRaw from '../../assets/winter-stats.svg?raw';
import activitySvgRaw from '../../assets/winter-activity-graph.svg?raw';
import { copyTextToClipboard, downloadTextFile } from '../utils/fileActions';

type FileKey =
  | 'readme'
  | 'workflow'
  | 'script'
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
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7F6678]/35 pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#F7ECE5] sm:text-3xl">
            Deliverable Source Files
          </h1>
          <p className="mt-1 text-sm text-[#EDE4EA]">
            Ready to commit directly to the{' '}
            <span className="font-mono text-[#E9A773]">
              HarshitBaghel420/HarshitBaghel420
            </span>{' '}
            profile repository.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7F6678] bg-[#22192B] px-3.5 py-2 text-xs font-medium text-[#F7ECE5] hover:border-[#E9A773] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E9A773]" aria-hidden="true" />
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
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#9E472A] px-3.5 py-2 text-xs font-semibold text-[#F7ECE5] hover:bg-[#DB754C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download {active.downloadName}</span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#7F6678]/55 bg-[#0D1117]">
        {/* File selector bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7F6678]/40 bg-[#22192B] px-4 py-2.5">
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
                      ? 'bg-[#16101E] text-[#E9A773] border border-[#7F6678]'
                      : 'text-[#EDE4EA] hover:text-[#F7ECE5]'
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{FILES[key].path}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[#DAA48D] tabular-nums">
            {lineCount} lines
          </span>
        </div>

        <pre className="max-h-[620px] overflow-auto p-5 font-mono text-xs leading-relaxed text-[#EDE4EA]">
          <code>{active.content}</code>
        </pre>
      </div>
    </section>
  );
}
