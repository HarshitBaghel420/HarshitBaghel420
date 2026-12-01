import { Check, Copy } from 'lucide-react';

export type ActiveTab = 'preview' | 'assets' | 'markdown' | 'checklist';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onCopyReadme: () => void;
  copiedReadme: boolean;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'preview', label: 'Preview' },
  { id: 'assets', label: 'Assets' },
  { id: 'markdown', label: 'Markdown' },
  { id: 'checklist', label: 'Checklist' },
];

export function TopBar({
  activeTab,
  onSelectTab,
  onCopyReadme,
  copiedReadme,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#7F6678]/35 bg-[#16101E]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 py-3 sm:px-6 sm:py-3.5">
        <button
          type="button"
          onClick={() => onSelectTab('preview')}
          className="font-display text-lg font-bold tracking-tight text-[#F7ECE5] whitespace-nowrap shrink-0 hover:text-[#E9A773] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A773] rounded cursor-pointer"
        >
          Harshit Baghel
        </button>

        <nav
          aria-label="Kit sections"
          className="hidden sm:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A773] rounded cursor-pointer ${
                  isActive
                    ? 'text-[#E9A773]'
                    : 'text-[#DAA48D] hover:text-[#F7ECE5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E9A773]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onCopyReadme}
            className="inline-flex items-center gap-2 rounded-lg bg-[#E9A773] px-3.5 py-2 sm:px-4 text-xs font-semibold text-[#16101E] hover:bg-[#DB754C] hover:text-[#F7ECE5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8B2] cursor-pointer"
          >
            {copiedReadme ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied README.md</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy README.md</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation strip so all 4 tabs fit without clipping */}
      <nav
        aria-label="Mobile kit sections"
        className="flex sm:hidden items-center justify-between border-t border-[#7F6678]/25 px-4 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 rounded transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#E9A773] bg-[#22192B]'
                  : 'text-[#DAA48D] hover:text-[#F7ECE5]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
