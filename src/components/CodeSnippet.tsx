import React, { useState } from 'react';

interface CodeBlockProps {
  content: string;
  tabs?: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export const CodeSnippet: React.FC<CodeBlockProps> = ({ content, tabs, activeTab, onTabChange }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl" data-purpose="code-example">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-700/50">
        <div className="flex gap-4">
          {tabs ? (
            tabs.map(tab => (
              <button
                key={tab}
                onClick={() => onTabChange && onTabChange(tab)}
                className={`text-xs font-bold pb-1.5 pt-1 transition-colors ${activeTab === tab ? 'text-white border-b-2 border-brand-500' : 'text-slate-400 hover:text-white'}`}
              >
                {tab}
              </button>
            ))
          ) : (
             <span className="text-xs font-bold text-white pb-1.5 pt-1">Code</span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="text-slate-400 hover:text-white transition-all active:scale-90 p-1 rounded hover:bg-slate-700/50 flex items-center gap-1.5"
          data-purpose="copy-code-btn"
          title="Copy code"
        >
          {copied ? (
            <span className="material-symbols-outlined text-[18px] text-emerald-400">check</span>
          ) : (
            <span className="material-symbols-outlined text-[18px]">content_copy</span>
          )}
          <span className="text-[10px] font-bold uppercase tracking-wider hidden xs:block">Copy</span>
        </button>
      </div>
      <div className="p-4 overflow-x-auto no-scrollbar relative group">
        <pre className="text-sm text-slate-300">
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
};