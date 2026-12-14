import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { DocCodeBlock } from '../types/docs';

export const CodeBlock: React.FC<{ block: DocCodeBlock }> = ({ block }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy method
      const textarea = document.createElement('textarea');
      textarea.value = block.code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200 dark:border-cyan-500/20 bg-slate-900 dark:bg-[#060B19] shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 dark:border-cyan-500/15 bg-slate-950/70 dark:bg-[#091126]">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
          <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">{block.filename || block.language}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 dark:hover:bg-cyan-500/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed text-slate-100 font-mono docs-scrollbar">
        <code>{block.code}</code>
      </pre>
    </div>
  );
};
