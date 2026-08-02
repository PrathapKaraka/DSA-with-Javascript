import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'javascript' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden card-modern border-white/30 dark:border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-950/90 dark:from-slate-900/95 dark:to-slate-950/95 -mx-4 sm:mx-0 shadow-xl hover:shadow-2xl smooth-transition">
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10 dark:border-white/10 bg-gradient-to-r from-blue-500/10 to-purple-600/10 gap-2">
        <span className="text-xs font-bold text-blue-300 uppercase tracking-widest truncate flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"></span>
          {language}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className={cn(
            "h-8 px-3 text-xs flex-shrink-0 rounded-lg smooth-transition",
            copied
              ? "bg-green-500/20 text-green-300 hover:bg-green-500/30"
              : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
          )}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 mr-1.5 text-green-400" />
              <span className="hidden xs:inline">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 mr-1.5" />
              <span className="hidden xs:inline">Copy</span>
            </>
          )}
        </Button>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto scrollbar-thin text-xs sm:text-sm bg-[#0f172a] dark:bg-[#0f172a]">
        <code className={cn("font-mono text-slate-100 leading-relaxed", `language-${language}`)}>
          {code.trim()}
        </code>
      </pre>
    </div>
  );
}
