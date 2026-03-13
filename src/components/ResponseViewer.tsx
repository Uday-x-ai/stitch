import React, { useState } from 'react';

interface ResponseViewerProps {
  status: string;
  statusCode: number;
  timeMs: number;
  data: string;
}

export const ResponseViewer: React.FC<ResponseViewerProps> = ({ status, statusCode, timeMs, data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(data).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-slate-950 rounded-2xl overflow-hidden shadow-xl" data-purpose="response-json">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/50 bg-slate-900/30">
        <div className="flex items-center gap-2">
          {statusCode >= 200 && statusCode < 300 ? (
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></span>
          ) : (
            <span className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.5)]"></span>
          )}
          <span className={`text-[10px] font-bold ${statusCode >= 200 && statusCode < 300 ? 'text-emerald-400' : 'text-rose-400'} uppercase tracking-widest`}>
            {statusCode} {status}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] text-slate-500 font-mono">{timeMs}ms</span>
          <button
            onClick={handleCopy}
            className="text-slate-500 hover:text-white transition-all p-1"
            data-purpose="copy-code-btn"
            title="Copy response"
          >
            {copied ? (
              <span className="material-symbols-outlined text-[16px] text-emerald-400">check</span>
            ) : (
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
            )}
          </button>
        </div>
      </div>
      <div className="p-5 overflow-x-auto no-scrollbar">
        <pre className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: data }} />
      </div>
    </div>
  );
};