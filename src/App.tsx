import { useState } from 'react';
import readmeRaw from '../README.md?raw';
import { ActiveTab, TopBar } from './components/TopBar';
import { ProfilePreview } from './components/ProfilePreview';
import { AssetInspector } from './components/AssetInspector';
import { MarkdownViewer } from './components/MarkdownViewer';
import { ComplianceChecklist } from './components/ComplianceChecklist';
import { PROFILE_INFO } from './data/profileKit';
import { copyTextToClipboard } from './utils/fileActions';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('preview');
  const [copiedReadme, setCopiedReadme] = useState(false);

  const handleCopyReadme = async () => {
    const ok = await copyTextToClipboard(readmeRaw);
    if (ok) {
      setCopiedReadme(true);
      window.setTimeout(() => setCopiedReadme(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#16101E] text-[#F7ECE5] flex flex-col">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onCopyReadme={handleCopyReadme}
        copiedReadme={copiedReadme}
      />

      <main className="flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'preview' && <ProfilePreview />}
        {activeTab === 'assets' && <AssetInspector />}
        {activeTab === 'markdown' && <MarkdownViewer />}
        {activeTab === 'checklist' && <ComplianceChecklist />}
      </main>

      <footer className="border-t border-[#7F6678]/35 py-6 px-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-[#DAA48D]">
          <span>
            {PROFILE_INFO.name} · &ldquo;{PROFILE_INFO.motto}&rdquo;
          </span>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E9A773] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E9A773] transition-colors"
            >
              Portfolio
            </a>
            <a
              href={PROFILE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E9A773] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE_INFO.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E9A773] transition-colors"
            >
              LeetCode
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
