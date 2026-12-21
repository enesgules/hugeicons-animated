'use client';

import { useState } from 'react';

export function CopySnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative min-w-0 max-w-full">
      <pre className="max-w-full overflow-x-auto rounded-2xl border border-[#E5E5E3] bg-[#F7F7F5] p-4 pr-16 font-mono text-[11px] leading-5 text-[#2C4A0F] sm:text-xs">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard.writeText(code);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        }}
        className="absolute right-2 top-2 rounded-lg bg-white px-2 py-1 font-mono text-[10px] font-semibold text-[#696D6E] shadow-[0_0_0_1px_rgba(20,24,18,0.08)] hover:text-[#141812] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7A22]"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
